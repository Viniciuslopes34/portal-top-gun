import { createClient } from "npm:@supabase/supabase-js@2.99.1";
const origin = "https://portal-atendimentos-bug-busters.bbsone-2952.chatgpt.site";
const cors = { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin", "Content-Type": "application/json", "Cache-Control": "no-store" };
const reply = (status: number, data: unknown) => new Response(JSON.stringify(data), { status, headers: cors });
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, {status: 204, headers:cors});
  if (req.method !== "POST") return reply(405, {error:"Método não permitido."});
  if (req.headers.get("Origin") !== origin) return reply(403,{error:"Origem não autorizada."});
  const header=req.headers.get("Authorization") || "";
  if (!header.startsWith("Bearer ")) return reply(401,{error:"Entre novamente."});
  const url=Deno.env.get("SUPABASE_URL"), secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !secret) return reply(500,{error:"Serviço indisponível."});
  const admin=createClient(url, secret,{auth:{persistSession:false,autoRefreshToken:false}});
  const { data:auth, error:authErr }=await admin.auth.getUser(header.slice(7));
  if (authErr || !auth.user || !auth.user.email_confirmed_at) return reply(401,{error:"Entre novamente."});
  const { data:role, error:roleErr }=await admin.from("portal_user_admins").select("user_id").eq("user_id",auth.user.id).maybeSingle();
  if (roleErr || !role) return reply(403,{error:"Somente administradores podem gerenciar usuários."});
  let body; try { body=await req.json(); } catch { return reply(400,{error:"Solicitação inválida."}); }
  if (body.action === "list") {
    const { data, error }=await admin.auth.admin.listUsers({page:1,perPage:200});
    if (error) return reply(500,{error:"Não foi possível consultar os usuários."});
    return reply(200,{users:data.users.map(u=>({id:u.id,email:u.email,confirmed:!!u.email_confirmed_at}))});
  }
  if (body.action === "delete") {
    const target = typeof body.user_id === "string" ? body.user_id : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(target)) return reply(400,{error:"Usuário inválido."});
    if (target === auth.user.id) return reply(400,{error:"Você não pode excluir sua própria conta."});
    const { data: targetRole, error: targetRoleErr } = await admin.from("portal_user_admins").select("user_id").eq("user_id",target).maybeSingle();
    if (targetRoleErr) return reply(500,{error:"Não foi possível verificar a permissão."});
    if (targetRole && auth.user.email?.toLowerCase() !== "vinicius.silva@bugbusters.com.br") return reply(403,{error:"Somente o proprietário pode excluir outra conta administradora."});
    const { error } = await admin.auth.admin.deleteUser(target);
    if (error) return reply(400,{error:"Não foi possível excluir a conta."});
    return reply(200,{ok:true});
  }
  if (body.action !== "create") return reply(400,{error:"Ação inválida."});
  const email=typeof body.email==="string"?body.email.trim().toLowerCase():"";
  const password=typeof body.password==="string"?body.password:"";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254 || password.length<12 || password.length>128) return reply(400,{error:"Informe um e-mail válido e uma senha com pelo menos 12 caracteres."});
  const { error }=await admin.auth.admin.createUser({email,password,email_confirm:true});
  if (error) return reply(400,{error:"Não foi possível criar a conta. Confira o e-mail e as regras de senha."});
  return reply(200,{ok:true});
});

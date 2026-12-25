import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function source(path){return readFile(new URL(`../${path}`,import.meta.url),"utf8")}

test("admin authentication has per-IP throttling and expiring unique sessions",async()=>{
  const [login,auth]=await Promise.all([source("app/api/admin/login/route.ts"),source("lib/jummah-auth.ts")]);
  assert.match(login,/admin_login_blocks/);assert.match(login,/900000/);assert.match(login,/3600000/);assert.match(login,/ipHash/);
  assert.match(login,/recent>=3/);assert.match(login,/after\?\.recent\?\?0\)>=3/);
  assert.match(auth,/crypto\.randomUUID\(\)/);assert.match(auth,/iat/);assert.match(auth,/exp/);assert.match(auth,/payload\.exp>now/);assert.match(auth,/AUTH_SESSION_SECRET/);
  // The login's IP hashing lives in lib/security.ts (moved out of the removed membership code), still keyed by MEMBERSHIP_HMAC_SECRET.
  const security=await source("lib/security.ts");
  assert.match(login,/import \{[^}]*hashIp[^}]*\} from "@\/lib\/security"/);
  assert.match(security,/export async function hashIp/);assert.match(security,/MEMBERSHIP_HMAC_SECRET/);
});

test("sensitive routes use no-store and admin writes verify origin",async()=>{
  for(const path of ["app/api/admin/login/route.ts","app/api/admin/jummah/route.ts"])assert.match(await source(path),/jsonNoStore/);
  for(const path of ["app/api/admin/login/route.ts","app/api/admin/logout/route.ts","app/api/admin/jummah/route.ts"])assert.match(await source(path),/requireSameOrigin/);
});

test("memberships are removed: no member code, card or codes left",async()=>{
  const {access}=await import("node:fs/promises");
  const gone=["app/api/membership","app/api/member","app/api/discounts","app/api/admin/discounts","app/admin/discounts","app/membership/wallet-generator.tsx","app/perks/podur-verification.tsx","components/member-notice.tsx","lib/google-wallet.ts","lib/members.ts","lib/member-discounts.ts","lib/membership-lifecycle.ts","lib/supabase-server.ts"];
  for(const path of gone)await assert.rejects(access(new URL(`../${path}`,import.meta.url)),`${path} should be deleted`);
  const [perks,membership,pkg]=await Promise.all([source("app/perks/page.tsx"),source("app/membership/page.tsx"),source("package.json")]);
  assert.doesNotMatch(perks,/PODUR|Cali's|PodurVerification|ULISOC20|ULISOC10|<iframe|output=embed/);
  assert.match(membership,/redirect\("\/perks"\)/);
  assert.doesNotMatch(pkg,/@supabase\//);
});

test("site-wide browser protections include CSP and anti-framing",async()=>{
  const worker=await source("next.config.ts");
  for(const header of ["Strict-Transport-Security","X-Content-Type-Options","Referrer-Policy","Permissions-Policy","X-Frame-Options","Content-Security-Policy"])assert.match(worker,new RegExp(header));
  assert.match(worker,/frame-ancestors 'none'/);
});

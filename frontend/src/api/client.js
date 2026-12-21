// Single place that talks to the backend. Adds the login token and turns errors into messages.
export async function api(path,{method='GET',body}={}){
  const t=localStorage.getItem('gf');
  const r=await fetch('/api'+path,{method,headers:{'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:body?JSON.stringify(body):undefined});
  const d=await r.json().catch(()=>({}));
  if(!r.ok){if(r.status===401&&t){localStorage.removeItem('gf');window.dispatchEvent(new Event('gf-logout'))}throw new Error(d.error||'Request failed')}
  return d}

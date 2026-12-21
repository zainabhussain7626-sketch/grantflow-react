export default function ComplianceTab({v}){const c=v.compliance;
return <div className="card"><div className="meter" style={{color:c.score>=80?'var(--moss)':c.score>=50?'var(--ochre)':'var(--brick)'}}>{c.score}%</div><p>Compliance score from required fields, ethics and financial rules.</p>
{c.checks.map((k,i)=><div key={i} className={'ck '+(k.ok?'ok':'no')}><span>{k.ok?'Met':'Missing'}</span><span>{k.t}</span></div>)}</div>}

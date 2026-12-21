export const money=n=>'$'+Math.round(+n||0).toLocaleString();
export const label=s=>String(s).replace(/_/g,' ');

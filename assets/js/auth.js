/*
  Authentification Supabase (compte gratuit, connexion et déconnexion).
  Les profils détaillés, adhésions, paiements et autorisations admin nécessitent
  les tables/politiques SQL décrites dans README-DEPLOIEMENT.md.
*/
(function(){
  const url=window.SIKA_SUPABASE_URL, key=window.SIKA_SUPABASE_ANON_KEY;
  if(!window.supabase || !url || !key || url.startsWith("REMPLACER")) return;
  window.sikaClient=window.supabase.createClient(url,key);
})();

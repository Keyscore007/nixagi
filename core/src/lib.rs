// nixagi Rust core: router, tools, loop. Dashboard stays web.
pub mod router {
    #[derive(Clone,Debug)]
    pub struct Model { pub provider:&'static str, pub model:&'static str, pub env:&'static str }
    pub const CHAIN:&[Model]=&[
        Model{provider:"openrouter",model:"nvidia/nemotron-3-ultra-550b-a55b:free",env:"OPENROUTER_API_KEY"},
        Model{provider:"groq",model:"openai/gpt-oss-120b",env:"GROQ_API_KEY"},
        Model{provider:"openrouter",model:"recursive/flint-v1.1:free",env:"OPENROUTER_API_KEY"},
        Model{provider:"gemini",model:"gemini-2.5-flash",env:"GEMINI_API_KEY"},
    ];
    #[derive(Debug,PartialEq)]
    pub enum Outcome { Done{provider:String,model:String,out:String}, Queued{reason:String} }
    pub fn run<F>(has_key:&dyn Fn(&str)->bool, mut call:F)->Outcome
      where F:FnMut(&Model)->Result<String,String> {
        let candidates:Vec<&Model>=CHAIN.iter().filter(|m|has_key(m.env)).collect();
        if candidates.is_empty(){return Outcome::Queued{reason:"no S-tier model available; waiting, no downgrade".into()};}
        for m in candidates {
            match call(m){ Ok(out)=>return Outcome::Done{provider:m.provider.into(),model:m.model.into(),out},
              Err(e)=>{ let s=e.to_lowercase();
                if !(s.contains("429")||s.contains("rate")||s.contains("quota")||s.contains("503")||s.contains("timeout")){
                  return Outcome::Queued{reason:format!("hard error: {e}")}; } } }
        }
        Outcome::Queued{reason:"all S-tier limited; waiting".into()}
    }
}
pub mod tools {
    use std::path::{Path,PathBuf};
    const PROTECTED:&[&str]=&["docs/SAFETY_LOCKS.md","src/safety.js","evals/","test/",".github/workflows/","scripts/check-locks.sh"];
    pub fn guard(root:&Path,p:&str)->Result<PathBuf,String>{
        let rel=p.replace('\\',"/");
        if rel.contains(".."){return Err("path escape blocked".into());}
        if PROTECTED.iter().any(|x|rel==*x||rel.starts_with(x)){
            return Err(format!("safety lock: protected path {rel}"));}
        Ok(root.join(p))
    }
    pub fn write(root:&Path,p:&str,c:&str)->Result<(),String>{
        let f=guard(root,p)?;
        if let Some(d)=f.parent(){std::fs::create_dir_all(d).map_err(|e|e.to_string())?;}
        std::fs::write(f,c).map_err(|e|e.to_string())
    }
    pub fn read(root:&Path,p:&str)->Result<String,String>{
        std::fs::read_to_string(guard(root,p)?).map_err(|e|e.to_string())
    }
}
pub mod agent_loop {
    #[derive(Debug,PartialEq)]
    pub enum Status { Done, Failed, ChangesRequested }
    pub fn run<Plan,Edit,Test,Review>(mut plan:Plan,mut edit:Edit,mut test:Test,mut review:Review,max_fix:u32)
      ->(Status,u32)
      where Plan:FnMut()->String, Edit:FnMut(&str,Option<&str>)->String,
            Test:FnMut(&str)->(bool,String), Review:FnMut(&str)->bool {
        let p=plan(); let mut result=edit(&p,None); let mut attempts=0;
        loop { let (pass,msg)=test(&result);
            if pass{break;}
            if attempts>=max_fix{return (Status::Failed,attempts);}
            attempts+=1; result=edit(&p,Some(&msg)); }
        if review(&result){(Status::Done,attempts)}else{(Status::ChangesRequested,attempts)}
    }
}
#[cfg(test)]
mod tests{
    use super::*;
    #[test] fn router_queues_no_downgrade(){
        let r=router::run(&|_|false,|_|Ok("x".into()));
        assert!(matches!(r,router::Outcome::Queued{..}));}
    #[test] fn router_switches_on_429(){
        let mut n=0;
        let r=router::run(&|_|true,|_|{n+=1;if n==1{Err("429 rate".into())}else{Ok("ok".into())}});
        assert!(matches!(r,router::Outcome::Done{out,..} if out=="ok"));}
    #[test] fn tools_block_protected(){
        let d=std::env::temp_dir().join("nixagi-test");
        assert!(tools::write(&d,"docs/SAFETY_LOCKS.md","x").is_err());
        tools::write(&d,"src/a.rs","hello").unwrap();
        assert_eq!(tools::read(&d,"src/a.rs").unwrap(),"hello");}
    #[test] fn loop_fixes_then_reviews(){
        let mut tries=0;
        let (s,a)=agent_loop::run(||"p".into(),|_,_|"e".into(),
          |_|{tries+=1;(tries>1,"fail".into())},|_|true,3);
        assert_eq!(s,agent_loop::Status::Done);assert_eq!(a,1);}
}
pub mod evals { pub fn level_pct(eval_pct:f64)->f64{ (eval_pct/90.0*100.0).min(100.0) } }

// Worker binary: checks S-tier keys, queues if none. HTTP model calls
// added with reqwest in Sprint 1 live-run step (keys in env only).
fn main(){
    let task=std::env::args().skip(1).collect::<Vec<_>>().join(" ");
    let r=nixagi_core::router::run(&|e|std::env::var(e).map(|v|!v.is_empty()).unwrap_or(false),
        |m|Err(format!("live call pending keys/wiring for {}",m.model)));
    println!("task: {task}\noutcome: {r:?}");
}

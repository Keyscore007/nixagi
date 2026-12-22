// All nixagi agents. Each runs via the S-tier Router; no downgrade.
const AGENTS = [
  {id:'manager', job:'Own the goal, assign work, report status'},
  {id:'planner', job:'Break goals into ordered, testable steps'},
  {id:'coder', job:'Implement code changes'},
  {id:'reviewer', job:'Review diffs for bugs and scope'},
  {id:'tester', job:'Run and write tests, verify live behaviour'},
  {id:'debugger', job:'Reproduce failures and fix root causes'},
  {id:'scout-models', job:'Find powerful free models and quotas'},
  {id:'scout-skills', job:'Find useful skills, tools and repos'},
  {id:'ranker-skills', job:'Rank skills/models by quality, cost and risk'},
  {id:'memory', job:'Store and recall project facts and decisions'},
  {id:'overseer', job:'Watch runs, stop loops, escalate blockers'},
  {id:'freewill', job:'Propose proactive improvements within policy'},
  {id:'content', job:'Write posts, docs and copy'},
  {id:'animation', job:'Create animation and video assets'},
  {id:'voice', job:'Voice scripts, TTS and audio checks'},
  {id:'social', job:'Plan and draft social media activity'},
  {id:'ecommerce', job:'Product, listing and store operations'},
  {id:'security', job:'Secrets, permissions and safety checks'},
];
function agentById(id){return AGENTS.find(a=>a.id===id)||null;}
module.exports={AGENTS,agentById};

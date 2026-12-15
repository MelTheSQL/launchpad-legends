export function getRevolvingQuotes(displayName?: string | null): string[] {
  const name = displayName?.trim() || 'Mel';

  return [
    '"Are you feeling stressed and overwhelmed?"',
    '"Buy XRP!!"',
    `"Are you ok? ${name}... You ok?"`,
    '"Go to G. ...Which cluster - A?? Go to G, please. ...Which cluster - H?? I said G, as in George. ...Copy, heading to Charlie."',
    '"Team, good afternoon..."',
    '"Whole Foods is here!"',
    '"I don\'t speak Chinese..."',
    '"I\'m not even sure if birds are real. No, I\'m serious..."',
    '"RTS stands for Ready to Sit, right?"',
    '"The RTS app is virtually open."',
    '"Collateral (noun) - an asset pledged as security for a loan; (adjective) - secondary, indirect, or side-by-side"',
    '"We\'re being radio butt-dialed…"',
    '"Sweedom!"',
    '"Cluster E is virtualized! (Mel screams in the distance)"',
    '"I don\'t have an ego (Charlene)"',
    '"I don\'t do cats!"',
    '"How\'s bags on C? .....You mean the cluster you\'re in with me?"',
  ];
}
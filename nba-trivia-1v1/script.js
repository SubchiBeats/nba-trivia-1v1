const SEASONS = {
  '1950s': [
    ['1950','Minneapolis Lakers','Syracuse Nationals',null,null],['1951','Rochester Royals','New York Knicks',null,null],['1952','Minneapolis Lakers','New York Knicks',null,null],['1953','Minneapolis Lakers','New York Knicks',null,null],['1954','Minneapolis Lakers','Syracuse Nationals',null,null],['1955','Syracuse Nationals','Fort Wayne Pistons',null,null],['1956','Philadelphia Warriors','Fort Wayne Pistons','Bob Pettit',null],['1957','Boston Celtics','St. Louis Hawks','Bob Cousy',null],['1958','St. Louis Hawks','Boston Celtics','Bill Russell',null],['1959','Boston Celtics','Minneapolis Lakers','Bob Pettit',null]
  ],
  '1960s': [
    ['1960','Boston Celtics','St. Louis Hawks','Wilt Chamberlain',null],['1961','Boston Celtics','St. Louis Hawks','Bill Russell',null],['1962','Boston Celtics','Los Angeles Lakers','Bill Russell',null],['1963','Boston Celtics','Los Angeles Lakers','Bill Russell',null],['1964','Boston Celtics','San Francisco Warriors','Oscar Robertson',null],['1965','Boston Celtics','Los Angeles Lakers','Bill Russell',null],['1966','Boston Celtics','Los Angeles Lakers','Wilt Chamberlain',null],['1967','Philadelphia 76ers','San Francisco Warriors','Wilt Chamberlain',null],['1968','Boston Celtics','Los Angeles Lakers','Wilt Chamberlain',null],['1969','Boston Celtics','Los Angeles Lakers','Wes Unseld','Jerry West']
  ],
  '1970s': [
    ['1970','New York Knicks','Los Angeles Lakers','Willis Reed','Willis Reed'],['1971','Milwaukee Bucks','Baltimore Bullets','Kareem Abdul-Jabbar','Kareem Abdul-Jabbar'],['1972','Los Angeles Lakers','New York Knicks','Kareem Abdul-Jabbar','Wilt Chamberlain'],['1973','New York Knicks','Los Angeles Lakers','Dave Cowens','Willis Reed'],['1974','Boston Celtics','Milwaukee Bucks','Kareem Abdul-Jabbar','John Havlicek'],['1975','Golden State Warriors','Washington Bullets','Bob McAdoo','Rick Barry'],['1976','Boston Celtics','Phoenix Suns','Kareem Abdul-Jabbar','Jo Jo White'],['1977','Portland Trail Blazers','Philadelphia 76ers','Kareem Abdul-Jabbar','Bill Walton'],['1978','Washington Bullets','Seattle SuperSonics','Bill Walton','Wes Unseld'],['1979','Seattle SuperSonics','Washington Bullets','Moses Malone','Dennis Johnson']
  ],
  '1980s': [
    ['1980','Los Angeles Lakers','Philadelphia 76ers','Kareem Abdul-Jabbar','Magic Johnson'],['1981','Boston Celtics','Houston Rockets','Julius Erving','Cedric Maxwell'],['1982','Los Angeles Lakers','Philadelphia 76ers','Moses Malone','Magic Johnson'],['1983','Philadelphia 76ers','Los Angeles Lakers','Moses Malone','Moses Malone'],['1984','Boston Celtics','Los Angeles Lakers','Larry Bird','Larry Bird'],['1985','Los Angeles Lakers','Boston Celtics','Larry Bird','Kareem Abdul-Jabbar'],['1986','Boston Celtics','Houston Rockets','Larry Bird','Larry Bird'],['1987','Los Angeles Lakers','Boston Celtics','Magic Johnson','Magic Johnson'],['1988','Los Angeles Lakers','Detroit Pistons','Michael Jordan','James Worthy'],['1989','Detroit Pistons','Los Angeles Lakers','Magic Johnson','Joe Dumars']
  ],
  '1990s': [
    ['1990','Detroit Pistons','Portland Trail Blazers','Magic Johnson','Isiah Thomas'],['1991','Chicago Bulls','Los Angeles Lakers','Michael Jordan','Michael Jordan'],['1992','Chicago Bulls','Portland Trail Blazers','Michael Jordan','Michael Jordan'],['1993','Chicago Bulls','Phoenix Suns','Charles Barkley','Michael Jordan'],['1994','Houston Rockets','New York Knicks','Hakeem Olajuwon','Hakeem Olajuwon'],['1995','Houston Rockets','Orlando Magic','David Robinson','Hakeem Olajuwon'],['1996','Chicago Bulls','Seattle SuperSonics','Michael Jordan','Michael Jordan'],['1997','Chicago Bulls','Utah Jazz','Karl Malone','Michael Jordan'],['1998','Chicago Bulls','Utah Jazz','Michael Jordan','Michael Jordan'],['1999','San Antonio Spurs','New York Knicks','Karl Malone','Tim Duncan']
  ],
  '2000s': [
    ['2000','Los Angeles Lakers','Indiana Pacers','Shaquille O\'Neal','Shaquille O\'Neal'],['2001','Los Angeles Lakers','Philadelphia 76ers','Allen Iverson','Shaquille O\'Neal'],['2002','Los Angeles Lakers','New Jersey Nets','Tim Duncan','Shaquille O\'Neal'],['2003','San Antonio Spurs','New Jersey Nets','Tim Duncan','Tim Duncan'],['2004','Detroit Pistons','Los Angeles Lakers','Kevin Garnett','Chauncey Billups'],['2005','San Antonio Spurs','Detroit Pistons','Steve Nash','Tim Duncan'],['2006','Miami Heat','Dallas Mavericks','Steve Nash','Dwyane Wade'],['2007','San Antonio Spurs','Cleveland Cavaliers','Dirk Nowitzki','Tony Parker'],['2008','Boston Celtics','Los Angeles Lakers','Kobe Bryant','Paul Pierce'],['2009','Los Angeles Lakers','Orlando Magic','LeBron James','Kobe Bryant']
  ],
  '2010s': [
    ['2010','Los Angeles Lakers','Boston Celtics','LeBron James','Kobe Bryant'],['2011','Dallas Mavericks','Miami Heat','Derrick Rose','Dirk Nowitzki'],['2012','Miami Heat','Oklahoma City Thunder','LeBron James','LeBron James'],['2013','Miami Heat','San Antonio Spurs','LeBron James','LeBron James'],['2014','San Antonio Spurs','Miami Heat','Kevin Durant','Kawhi Leonard'],['2015','Golden State Warriors','Cleveland Cavaliers','Stephen Curry','Andre Iguodala'],['2016','Cleveland Cavaliers','Golden State Warriors','Stephen Curry','LeBron James'],['2017','Golden State Warriors','Cleveland Cavaliers','Russell Westbrook','Kevin Durant'],['2018','Golden State Warriors','Cleveland Cavaliers','James Harden','Kevin Durant'],['2019','Toronto Raptors','Golden State Warriors','Giannis Antetokounmpo','Kawhi Leonard']
  ],
  '2020s': [
    ['2020','Los Angeles Lakers','Miami Heat','Giannis Antetokounmpo','LeBron James'],['2021','Milwaukee Bucks','Phoenix Suns','Nikola Jokić','Giannis Antetokounmpo'],['2022','Golden State Warriors','Boston Celtics','Nikola Jokić','Stephen Curry'],['2023','Denver Nuggets','Miami Heat','Joel Embiid','Nikola Jokić'],['2024','Boston Celtics','Dallas Mavericks','Nikola Jokić','Jaylen Brown'],['2025','Oklahoma City Thunder','Indiana Pacers','Shai Gilgeous-Alexander','Shai Gilgeous-Alexander']
  ]
};

const VARIETY_QUESTIONS = [
  q('easy','1950s','League history','Which team played the New York Knicks in the NBA’s first official game in 1946?','Toronto Huskies',['Boston Celtics','Toronto Huskies','Minneapolis Lakers','Philadelphia Warriors']),
  q('medium','1950s','Records','Which early NBA star was nicknamed “Mr. Basketball”?','George Mikan',['George Mikan','Bob Cousy','Dolph Schayes','Bill Sharman']),
  q('easy','1950s','Teams','Which franchise dominated the early 1950s behind George Mikan?','Minneapolis Lakers',['Minneapolis Lakers','Boston Celtics','New York Knicks','Rochester Royals']),
  q('hard','1950s','Fun facts','Which team won the 1951 NBA title?','Rochester Royals',['Rochester Royals','Syracuse Nationals','Fort Wayne Pistons','New York Knicks']),
  q('medium','1950s','Awards','Who won the first official NBA MVP award in 1956?','Bob Pettit',['Bob Pettit','Bill Russell','Bob Cousy','Dolph Schayes']),
  q('hard','1950s','Teams','The Syracuse Nationals later became which NBA franchise?','Philadelphia 76ers',['Philadelphia 76ers','Atlanta Hawks','Washington Wizards','Detroit Pistons']),
  q('medium','1950s','Fun facts','Which Celtics guard helped define the flashy ball-handling style of the 1950s?','Bob Cousy',['Bob Cousy','Sam Jones','K.C. Jones','Tom Heinsohn']),
  q('hard','1950s','Records','Which player was one of the NBA’s first dominant rebounders and later became a Celtics legend?','Bill Russell',['Bill Russell','Jerry West','Elgin Baylor','Oscar Robertson']),
  q('medium','1950s','Teams','The Fort Wayne Pistons eventually became which modern team?','Detroit Pistons',['Detroit Pistons','Indiana Pacers','Cleveland Cavaliers','Chicago Bulls']),
  q('easy','1950s','Fun facts','What position did George Mikan primarily play?','Center',['Center','Point guard','Shooting guard','Small forward']),

  q('easy','1960s','Records','Who scored 100 points in a single NBA game in 1962?','Wilt Chamberlain',['Wilt Chamberlain','Bill Russell','Jerry West','Oscar Robertson']),
  q('medium','1960s','Records','Who averaged a triple-double for the 1961-62 season?','Oscar Robertson',['Oscar Robertson','Jerry West','Elgin Baylor','Wilt Chamberlain']),
  q('hard','1960s','Records','Who won Finals MVP in 1969 despite being on the losing team?','Jerry West',['Jerry West','Wilt Chamberlain','Elgin Baylor','Bill Russell']),
  q('easy','1960s','Championship streaks','Which team won eight straight NBA titles from 1959 to 1966?','Boston Celtics',['Boston Celtics','Los Angeles Lakers','Philadelphia 76ers','New York Knicks']),
  q('medium','1960s','Records','Which player has the most career rebounds in NBA history?','Wilt Chamberlain',['Wilt Chamberlain','Bill Russell','Kareem Abdul-Jabbar','Moses Malone']),
  q('hard','1960s','Fun facts','Who was the first coach to win NBA titles with two different teams?','Alex Hannum',['Alex Hannum','Red Auerbach','Pat Riley','Phil Jackson']),
  q('medium','1960s','League history','Which player was the NBA logo silhouette widely modeled after?','Jerry West',['Jerry West','Oscar Robertson','Bob Cousy','Elgin Baylor']),
  q('easy','1960s','Rivalries','Which two teams met repeatedly in the Finals during the 1960s?','Celtics and Lakers',['Celtics and Lakers','Bulls and Jazz','Heat and Spurs','Knicks and Nets']),
  q('medium','1960s','Records','Which Celtics legend won 11 championships as a player?','Bill Russell',['Bill Russell','Sam Jones','John Havlicek','Bob Cousy']),
  q('hard','1960s','Draft','Which Hall of Famer was selected first overall in the 1960 NBA Draft?','Oscar Robertson',['Oscar Robertson','Jerry Lucas','Walt Bellamy','Willis Reed']),

  q('easy','1970s','Records','Who recorded the first official quadruple-double in NBA history?','Nate Thurmond',['Nate Thurmond','Bill Walton','Kareem Abdul-Jabbar','Wes Unseld']),
  q('medium','1970s','Fun facts','Which player was known for the skyhook?','Kareem Abdul-Jabbar',['Kareem Abdul-Jabbar','Julius Erving','George Gervin','Moses Malone']),
  q('medium','1970s','Nicknames','Which player was nicknamed “The Iceman”?','George Gervin',['George Gervin','Walt Frazier','Rick Barry','Pete Maravich']),
  q('easy','1970s','Fun facts','Which ABA icon was nicknamed Dr. J?','Julius Erving',['Julius Erving','Moses Malone','Artis Gilmore','David Thompson']),
  q('medium','1970s','Records','Which Lakers team holds the NBA record with a 33-game winning streak?','1971-72 Lakers',['1971-72 Lakers','1976-77 Blazers','1979-80 Lakers','1972-73 Knicks']),
  q('hard','1970s','Fun facts','Which player was Finals MVP for the 1975 Warriors?','Rick Barry',['Rick Barry','Jamaal Wilkes','Phil Smith','Clifford Ray']),
  q('medium','1970s','Teams','Which franchise won its only NBA title in 1977 behind Bill Walton?','Portland Trail Blazers',['Portland Trail Blazers','Phoenix Suns','Denver Nuggets','Seattle SuperSonics']),
  q('hard','1970s','Fun facts','Which 1976 Finals game between the Celtics and Suns is often called one of the greatest games ever?','Game 5',['Game 5','Game 1','Game 3','Game 7']),
  q('medium','1970s','Records','Who led the NBA in scoring many times with the San Antonio Spurs in the late 1970s?','George Gervin',['George Gervin','David Thompson','Pete Maravich','Rick Barry']),
  q('easy','1970s','Teams','Which team won the 1978 NBA championship?','Washington Bullets',['Washington Bullets','Seattle SuperSonics','Boston Celtics','Phoenix Suns']),

  q('easy','1980s','Rivalries','Which rivalry defined much of the 1980s NBA?','Lakers vs Celtics',['Lakers vs Celtics','Bulls vs Jazz','Heat vs Knicks','Spurs vs Suns']),
  q('easy','1980s','Draft','Which team drafted Larry Bird?','Boston Celtics',['Boston Celtics','Los Angeles Lakers','Indiana Pacers','Philadelphia 76ers']),
  q('medium','1980s','Draft','Who was the first foreign-born player selected first overall in the NBA Draft?','Hakeem Olajuwon',['Hakeem Olajuwon','Dirk Nowitzki','Yao Ming','Pau Gasol']),
  q('medium','1980s','Nicknames','Which player was nicknamed “The Human Highlight Film”?','Dominique Wilkins',['Dominique Wilkins','Clyde Drexler','James Worthy','Alex English']),
  q('hard','1980s','Team leaders','Who is the Denver Nuggets’ classic 1980s scoring star?','Alex English',['Alex English','Dan Issel','Fat Lever','Kiki Vandeweghe']),
  q('medium','1980s','Fun facts','Which rookie famously started at center in the 1980 Finals Game 6?','Magic Johnson',['Magic Johnson','Larry Bird','James Worthy','Kareem Abdul-Jabbar']),
  q('hard','1980s','Records','Who won the 1988 Slam Dunk Contest in Chicago?','Michael Jordan',['Michael Jordan','Dominique Wilkins','Clyde Drexler','Spud Webb']),
  q('easy','1980s','Teams','Which team was known as the “Bad Boys”?','Detroit Pistons',['Detroit Pistons','Chicago Bulls','New York Knicks','Boston Celtics']),
  q('medium','1980s','Awards','Who won three straight MVP awards from 1984 to 1986?','Larry Bird',['Larry Bird','Magic Johnson','Michael Jordan','Moses Malone']),
  q('hard','1980s','Fun facts','Which 5-foot-7 guard won the 1986 Slam Dunk Contest?','Spud Webb',['Spud Webb','Muggsy Bogues','Nate Robinson','Terrell Brandon']),

  q('easy','1990s','Team leaders','Who is the Chicago Bulls’ all-time leading scorer?','Michael Jordan',['Michael Jordan','Scottie Pippen','Derrick Rose','Bob Love']),
  q('medium','1990s','Nicknames','Which player was known as “The Mailman”?','Karl Malone',['Karl Malone','Patrick Ewing','David Robinson','Charles Barkley']),
  q('easy','1990s','Records','How many championships did Michael Jordan win with the Bulls?','6',['6','5','7','4']),
  q('medium','1990s','Team leaders','Who is the San Antonio Spurs’ all-time leading scorer?','Tim Duncan',['Tim Duncan','David Robinson','George Gervin','Tony Parker']),
  q('hard','1990s','Contracts','Which player’s 1997-98 salary was famously over $30 million for one season?','Michael Jordan',['Michael Jordan','Patrick Ewing','Shaquille O\'Neal','Karl Malone']),
  q('medium','1990s','Family','Which player is Kobe Bryant’s father?','Joe Bryant',['Joe Bryant','Rick Barry','Dell Curry','Mychal Thompson']),
  q('easy','1990s','Fun facts','Which center was nicknamed “The Dream”?','Hakeem Olajuwon',['Hakeem Olajuwon','Shaquille O\'Neal','David Robinson','Patrick Ewing']),
  q('medium','1990s','Records','Who is the NBA’s all-time leader in assists?','John Stockton',['John Stockton','Magic Johnson','Chris Paul','Jason Kidd']),
  q('medium','1990s','Records','Who is the NBA’s all-time leader in steals?','John Stockton',['John Stockton','Michael Jordan','Gary Payton','Chris Paul']),
  q('hard','1990s','Draft','Which player was drafted first overall in 1992?','Shaquille O\'Neal',['Shaquille O\'Neal','Alonzo Mourning','Christian Laettner','Jimmy Jackson']),

  q('easy','2000s','Team leaders','Who is the Dallas Mavericks’ all-time leading scorer?','Dirk Nowitzki',['Dirk Nowitzki','Luka Dončić','Jason Terry','Mark Aguirre']),
  q('easy','2000s','Team leaders','Who is the Miami Heat’s all-time leading scorer?','Dwyane Wade',['Dwyane Wade','LeBron James','Alonzo Mourning','Chris Bosh']),
  q('medium','2000s','Contracts','Which player signed a famous six-year, $126 million contract with Minnesota in 1997?','Kevin Garnett',['Kevin Garnett','Shaquille O\'Neal','Tim Duncan','Allen Iverson']),
  q('medium','2000s','Family','Which pair of brothers both won NBA titles and are Spanish basketball legends?','Pau and Marc Gasol',['Pau and Marc Gasol','Brook and Robin Lopez','Jrue and Justin Holiday','Marcus and Markieff Morris']),
  q('easy','2000s','Fun facts','Kobe Bryant wore which two jersey numbers with the Lakers?','8 and 24',['8 and 24','23 and 45','3 and 13','6 and 23']),
  q('medium','2000s','Awards','Who won back-to-back MVP awards in 2005 and 2006?','Steve Nash',['Steve Nash','Kobe Bryant','Dirk Nowitzki','Tim Duncan']),
  q('hard','2000s','Fun facts','Who was the first European-born player to win NBA MVP?','Dirk Nowitzki',['Dirk Nowitzki','Pau Gasol','Tony Parker','Peja Stojaković']),
  q('easy','2000s','Records','Which player is known as “The Big Fundamental”?','Tim Duncan',['Tim Duncan','Kevin Garnett','Dirk Nowitzki','Yao Ming']),
  q('medium','2000s','Draft','Which player was drafted first overall in 2003?','LeBron James',['LeBron James','Carmelo Anthony','Dwyane Wade','Chris Bosh']),
  q('hard','2000s','Fun facts','Who won Finals MVP for the 2004 Detroit Pistons?','Chauncey Billups',['Chauncey Billups','Ben Wallace','Richard Hamilton','Tayshaun Prince']),

  q('easy','2010s','Records','Who became the NBA’s first unanimous MVP in 2016?','Stephen Curry',['Stephen Curry','LeBron James','Kevin Durant','James Harden']),
  q('easy','2010s','Team leaders','Who is the Golden State Warriors’ all-time leading scorer?','Stephen Curry',['Stephen Curry','Wilt Chamberlain','Rick Barry','Klay Thompson']),
  q('medium','2010s','Records','Who averaged a triple-double during his 2016-17 MVP season?','Russell Westbrook',['Russell Westbrook','James Harden','LeBron James','Chris Paul']),
  q('medium','2010s','Family','Which NBA brothers are Stephen and Seth?','The Curry brothers',['The Curry brothers','The Ball brothers','The Gasol brothers','The Lopez brothers']),
  q('hard','2010s','Contracts','Who signed the NBA’s first designated veteran supermax contract in 2017?','Stephen Curry',['Stephen Curry','James Harden','Russell Westbrook','John Wall']),
  q('easy','2010s','Nicknames','Which player is nicknamed “The Greek Freak”?','Giannis Antetokounmpo',['Giannis Antetokounmpo','Nikola Jokić','Luka Dončić','Joel Embiid']),
  q('medium','2010s','Family','Which family produced NBA brothers Lonzo, LaMelo, and LiAngelo?','Ball family',['Ball family','Curry family','Holiday family','Morris family']),
  q('hard','2010s','Fun facts','Which player won 2015 Finals MVP despite not starting every game of that season?','Andre Iguodala',['Andre Iguodala','Draymond Green','Klay Thompson','Stephen Curry']),
  q('medium','2010s','Records','Which player passed Ray Allen for the most career made threes?','Stephen Curry',['Stephen Curry','James Harden','Klay Thompson','Damian Lillard']),
  q('easy','2010s','Teams','Which team came back from a 3-1 deficit to win the 2016 Finals?','Cleveland Cavaliers',['Cleveland Cavaliers','Golden State Warriors','Miami Heat','Toronto Raptors']),

  q('easy','2020s','Records','Who is the NBA’s all-time leading scorer?','LeBron James',['LeBron James','Kareem Abdul-Jabbar','Karl Malone','Kobe Bryant']),
  q('medium','2020s','Contracts','Which player signed the NBA’s first $300 million-plus contract in 2023?','Jaylen Brown',['Jaylen Brown','Jayson Tatum','Nikola Jokić','Giannis Antetokounmpo']),
  q('easy','2020s','Family','Which Antetokounmpo brother is a two-time NBA MVP?','Giannis Antetokounmpo',['Giannis Antetokounmpo','Thanasis Antetokounmpo','Kostas Antetokounmpo','Alex Antetokounmpo']),
  q('medium','2020s','Fun facts','Which center is nicknamed “The Joker”?','Nikola Jokić',['Nikola Jokić','Joel Embiid','Domantas Sabonis','Rudy Gobert']),
  q('medium','2020s','Family','Which father-son pair includes an NBA Hall of Famer and a modern All-Star center?','Arvydas and Domantas Sabonis',['Arvydas and Domantas Sabonis','Dell and Stephen Curry','Rick and Brent Barry','Mychal and Klay Thompson']),
  q('easy','2020s','Team leaders','Who is the Lakers’ all-time leading scorer?','Kobe Bryant',['Kobe Bryant','LeBron James','Kareem Abdul-Jabbar','Jerry West']),
  q('medium','2020s','Records','Which player has the most career triple-doubles in NBA history?','Russell Westbrook',['Russell Westbrook','Oscar Robertson','Magic Johnson','Nikola Jokić']),
  q('medium','2020s','Family','Which three brothers all played for the same team, the Indiana Pacers, during the 2019-20 season?','Holiday brothers',['Holiday brothers','Curry brothers','Morris twins','Ball brothers']),
  q('hard','2020s','Draft','Which player was selected first overall in the 2023 NBA Draft?','Victor Wembanyama',['Victor Wembanyama','Brandon Miller','Scoot Henderson','Amen Thompson']),
  q('medium','2020s','Records','Which player won the 2023-24 NBA MVP award?','Nikola Jokić',['Nikola Jokić','Shai Gilgeous-Alexander','Luka Dončić','Giannis Antetokounmpo'])
];

function q(difficulty, era, category, question, answer, choices){ return {difficulty, era, category, question, answer, choices}; }
function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }
function uniq(arr){ return [...new Set(arr.filter(Boolean))]; }
function choices(correct,pool){ return shuffle([correct,...shuffle(uniq(pool).filter(x=>x!==correct)).slice(0,3)]); }

function buildSeasonQuestions(){
  const bank=[];
  Object.entries(SEASONS).forEach(([era,seasons])=>{
    const teams=uniq(seasons.flatMap(s=>[s[1],s[2]]));
    const mvps=uniq(seasons.map(s=>s[3]));
    const fmvps=uniq(seasons.map(s=>s[4]));
    const matchups=uniq(seasons.map(s=>`${s[1]} vs ${s[2]}`));
    seasons.forEach(([year,champ,runner,mvp,fmvp])=>{
      bank.push(q('easy',era,'Champions',`Who won the NBA championship in ${year}?`,champ,choices(champ,teams)));
      bank.push(q('easy',era,'Champions',`Which team finished as NBA runner-up in ${year}?`,runner,choices(runner,teams)));
      bank.push(q('medium',era,'Champions',`Which team did the ${champ} defeat in the ${year} NBA Finals?`,runner,choices(runner,teams)));
      bank.push(q('hard',era,'Champions',`Which Finals matchup happened in ${year}?`,`${champ} vs ${runner}`,choices(`${champ} vs ${runner}`,matchups)));
      bank.push(q('medium',era,'Champions',`In ${year}, which team was on top of the NBA?`,champ,choices(champ,teams)));
      if(mvp){
        bank.push(q('medium',era,'Awards',`Who won NBA MVP in ${year}?`,mvp,choices(mvp,mvps)));
        bank.push(q('hard',era,'Awards',`Which player was regular-season MVP during the ${year} title season?`,mvp,choices(mvp,mvps)));
      }
      if(fmvp){
        bank.push(q('medium',era,'Awards',`Who won Finals MVP in ${year}?`,fmvp,choices(fmvp,fmvps)));
        bank.push(q('hard',era,'Awards',`Which player earned Finals MVP when the ${champ} won in ${year}?`,fmvp,choices(fmvp,fmvps)));
      }
    });
  });
  return bank;
}

const QUESTION_BANK = [...buildSeasonQuestions(), ...VARIETY_QUESTIONS];

const els={
  difficulty:document.getElementById('difficultyFilter'),era:document.getElementById('eraFilter'),length:document.getElementById('lengthFilter'),timerFilter:document.getElementById('timerFilter'),
  newGame:document.getElementById('newGameBtn'),pause:document.getElementById('pauseBtn'),sound:document.getElementById('soundBtn'),cheer:document.getElementById('cheerBtn'),menu:document.getElementById('menuBtn'),
  qNum:document.getElementById('questionNumber'),total:document.getElementById('totalQuestions'),shot:document.getElementById('shotClockValue'),courtClock:document.getElementById('courtClock'),
  userScore:document.getElementById('userScore'),cpuScore:document.getElementById('cpuScore'),correct:document.getElementById('correctCount'),wrong:document.getElementById('wrongCount'),accuracy:document.getElementById('accuracy'),matching:document.getElementById('matchingCount'),
  meta:document.getElementById('metaLine'),streakLine:document.getElementById('streakLine'),question:document.getElementById('questionText'),answers:document.getElementById('answers'),feedback:document.getElementById('feedback'),next:document.getElementById('nextBtn'),
  court:document.getElementById('court'),audience:document.getElementById('audience'),player:document.getElementById('player'),cpu:document.getElementById('cpu'),leftHoop:document.getElementById('leftHoop'),rightHoop:document.getElementById('rightHoop'),ball:document.getElementById('shotBall'),playText:document.getElementById('playText'),burst:document.getElementById('scoreBurst'),
  crowdLevel:document.getElementById('crowdLevel'),crowdBar:document.getElementById('crowdBar'),commentary:document.getElementById('commentaryText'),dialog:document.getElementById('startDialog'),startDialog:document.getElementById('startFromDialogBtn'),closeDialog:document.getElementById('closeStartBtn')
};

let game={questions:[],index:0,user:0,cpu:0,correct:0,wrong:0,streak:0,answered:false,animating:false,timeLeft:24,timerSeconds:24,paused:false};
let interval=null; let audioCtx=null; let soundOn=true; let cheerOn=true;
const comments={correct:['Splash. That one was clean.','Bucket. You knew that one.','Trivia jumper is pure.','Count it. The crowd felt that.'],wrong:['CPU gets a free lane.','That one rims out. CPU scores.','Missed read. The CPU converts.','Tough miss. They got you there.'],timeout:['Shot clock violation. CPU scores.','The clock wins that possession.','Too slow. CPU takes the bucket.'],streak:['Heat check territory.','The crowd is getting loud.','You are cooking now.'],start:['Tip-off. Let’s test your NBA knowledge.','Arena is live. First possession.','New game. Lock in.']};

function setComment(t){els.commentary.textContent=t;}
function pool(){ const d=els.difficulty.value,e=els.era.value; return QUESTION_BANK.filter(q=>(d==='all'||q.difficulty===d)&&(e==='all'||q.era===e)); }
function updatePool(){ els.matching.textContent=pool().length; }
function balancedSelect(items,limit){
  const groups={}; items.forEach(q=>{(groups[q.category]??=[]).push(q)}); Object.values(groups).forEach(g=>shuffle(g));
  const cats=shuffle(Object.keys(groups)); const out=[]; let safety=0;
  while(out.length<Math.min(limit,items.length)&&safety<5000){ for(const c of cats){ if(groups[c]?.length&&out.length<limit) out.push(groups[c].pop()); } safety++; }
  return shuffle(out);
}
function newGame(){
  const p=pool(); const len=Math.min(Number(els.length.value),p.length); game={questions:balancedSelect(p,len),index:0,user:0,cpu:0,correct:0,wrong:0,streak:0,answered:false,animating:false,timeLeft:Number(els.timerFilter.value),timerSeconds:Number(els.timerFilter.value),paused:false};
  els.total.textContent=game.questions.length; els.pause.textContent='Pause'; els.playText.textContent='TIP OFF'; setComment(comments.start[Math.floor(Math.random()*comments.start.length)]); updateStats(); renderQ();
}
function renderQ(){
  const q=game.questions[game.index]; if(!q) return; game.answered=false; clearTimer();
  els.qNum.textContent=game.index+1; els.meta.textContent=`${q.difficulty.toUpperCase()} • ${q.era} • ${q.category}`; els.streakLine.textContent=`Streak ${game.streak}`; els.question.textContent=q.question; els.feedback.textContent=''; els.feedback.className='feedback'; els.next.classList.add('hidden'); els.answers.innerHTML='';
  shuffle(q.choices).forEach((choice,i)=>{ const b=document.createElement('button'); b.type='button'; b.className='answer-btn'; b.dataset.choice=choice; b.innerHTML=`<span class="answer-key">${i+1}</span>${choice}`; b.onclick=()=>answer(choice,b); els.answers.appendChild(b); });
  startClock();
}
function answer(choice,btn){ if(game.answered||game.animating||game.paused)return; clearTimer(); game.answered=true; const q=game.questions[game.index], ok=choice===q.answer; [...els.answers.children].forEach(b=>{b.disabled=true;if(b.dataset.choice===q.answer)b.classList.add('correct')});
  if(ok){ game.user++; game.correct++; game.streak++; btn.classList.add('correct'); els.feedback.textContent='Correct. Your player scores.'; els.feedback.classList.add('good'); setComment(game.streak>=3?comments.streak[Math.floor(Math.random()*comments.streak.length)]:comments.correct[Math.floor(Math.random()*comments.correct.length)]); playTone('good'); animatePlay('user'); }
  else{ game.cpu++; game.wrong++; game.streak=0; btn.classList.add('wrong'); els.feedback.textContent=`Wrong. Correct answer: ${q.answer}. CPU scores.`; els.feedback.classList.add('bad'); setComment(comments.wrong[Math.floor(Math.random()*comments.wrong.length)]); playTone('bad'); animatePlay('cpu'); }
  updateStats(); els.next.textContent=game.index===game.questions.length-1?'Show Final Score':'Next Question'; els.next.classList.remove('hidden');
}
function timeout(){ if(game.answered||game.animating||game.paused)return; game.answered=true; const q=game.questions[game.index]; [...els.answers.children].forEach(b=>{b.disabled=true;if(b.dataset.choice===q.answer)b.classList.add('correct')}); game.cpu++; game.wrong++; game.streak=0; els.feedback.textContent=`Shot clock expired. Correct answer: ${q.answer}.`; els.feedback.className='feedback bad'; setComment(comments.timeout[Math.floor(Math.random()*comments.timeout.length)]); playTone('bad'); updateStats(); animatePlay('cpu'); els.next.textContent=game.index===game.questions.length-1?'Show Final Score':'Next Question'; els.next.classList.remove('hidden'); }
function startClock(){ game.timerSeconds=Number(els.timerFilter.value); game.timeLeft=game.timerSeconds; renderClock(); if(game.timerSeconds===0)return; interval=setInterval(()=>{ if(game.paused||game.answered||game.animating)return; game.timeLeft--; renderClock(); if(game.timeLeft<=3&&game.timeLeft>0)playTone('tick'); if(game.timeLeft<=0){clearTimer();timeout();}},1000); }
function clearTimer(){ if(interval) clearInterval(interval); interval=null; }
function renderClock(){ const off=game.timerSeconds===0; els.shot.textContent=off?'Off':game.timeLeft; els.courtClock.textContent=off?'OFF':game.timeLeft; els.courtClock.classList.toggle('off',off); }
function updateStats(){
  els.userScore.textContent=game.user; els.cpuScore.textContent=game.cpu; els.correct.textContent=game.correct; els.wrong.textContent=game.wrong; els.streakLine.textContent=`Streak ${game.streak}`; const attempts=game.correct+game.wrong; els.accuracy.textContent=attempts?`${Math.round(game.correct/attempts*100)}%`:'0%'; const crowd=Math.min(100,Math.max(5,game.correct*8+game.streak*12-(game.wrong*3))); els.crowdBar.style.width=`${crowd}%`; els.crowdLevel.textContent=crowd>80?'Roaring':crowd>55?'Loud':crowd>30?'Buzzing':'Quiet'; els.court.classList.toggle('hot',game.streak>=3);
}
function animatePlay(side){
  game.animating=true; const scorer=side==='user'?els.player:els.cpu, defender=side==='user'?els.cpu:els.player, hoop=side==='user'?els.rightHoop:els.leftHoop; scorer.classList.remove('drive-right','drive-left'); defender.classList.remove('shake'); hoop.classList.remove('flash'); void scorer.offsetWidth; scorer.classList.add(side==='user'?'drive-right':'drive-left'); defender.classList.add('shake'); els.playText.textContent=side==='user'?'YOU SCORED':'CPU SCORED'; els.burst.textContent=side==='user'?'+1 YOU':'+1 CPU'; els.burst.classList.remove('hidden'); els.burst.classList.add('show');
  const court=els.court.getBoundingClientRect(), sr=scorer.getBoundingClientRect(), hr=hoop.getBoundingClientRect(); const sx=(side==='user'?sr.right-20:sr.left+12)-court.left, sy=sr.top+sr.height*.56-court.top, ex=hr.left+hr.width*.64-court.left, ey=hr.top+hr.height*.58-court.top, mx=(sx+ex)/2, ay=Math.max(28,Math.min(sy,ey)-100);
  els.ball.classList.remove('hidden'); els.ball.style.transform=`translate(${sx}px,${sy}px)`; const shot=els.ball.animate([{transform:`translate(${sx}px,${sy}px)`},{transform:`translate(${mx}px,${ay}px)`},{transform:`translate(${ex}px,${ey}px)`}],{duration:850,easing:'ease-in-out',fill:'forwards'});
  shot.onfinish=()=>{ hoop.classList.add('flash'); cheer(); playTone('swish'); setTimeout(()=>{els.ball.classList.add('hidden'); els.burst.classList.add('hidden'); els.burst.classList.remove('show'); hoop.classList.remove('flash'); scorer.classList.remove('drive-right','drive-left'); defender.classList.remove('shake'); els.playText.textContent='NEXT PLAY'; game.animating=false;},420); };
}
function next(){ if(game.animating||game.paused)return; if(game.index<game.questions.length-1){ game.index++; renderQ(); } else { clearTimer(); const res=game.user>game.cpu?'You won the 1v1!':game.user<game.cpu?'CPU won this run.':'It ended in a tie.'; els.meta.textContent='GAME OVER'; els.question.textContent=`${res} Final score: You ${game.user}, CPU ${game.cpu}.`; els.answers.innerHTML=''; els.feedback.textContent='Start a new game to run it back.'; els.feedback.className='feedback'; els.next.classList.add('hidden'); els.playText.textContent='FINAL'; }}
function togglePause(){ game.paused=!game.paused; els.pause.textContent=game.paused?'Resume':'Pause'; setComment(game.paused?'Paused. Catch your breath.':'Back on the floor.'); }
function ensureAudio(){ if(!audioCtx) audioCtx=new(window.AudioContext||window.webkitAudioContext)(); }
function playTone(type){ if(!soundOn)return; try{ ensureAudio(); const now=audioCtx.currentTime, o=audioCtx.createOscillator(), g=audioCtx.createGain(); o.connect(g); g.connect(audioCtx.destination); o.type=type==='bad'?'square':'triangle'; const freq={good:[520,760],bad:[260,130],tick:[880,880],swish:[440,900]}[type]||[400,600]; o.frequency.setValueAtTime(freq[0],now); o.frequency.linearRampToValueAtTime(freq[1],now+.16); g.gain.setValueAtTime(.0001,now); g.gain.linearRampToValueAtTime(type==='tick'?.025:.06,now+.01); g.gain.exponentialRampToValueAtTime(.0001,now+.22); o.start(now); o.stop(now+.24);}catch(e){} }
function cheer(){ els.audience.classList.remove('cheer'); void els.audience.offsetWidth; els.audience.classList.add('cheer'); if(!cheerOn)return; try{ ensureAudio(); const now=audioCtx.currentTime; for(let i=0;i<18;i++){ const o=audioCtx.createOscillator(), g=audioCtx.createGain(); o.connect(g); g.connect(audioCtx.destination); o.type='sawtooth'; o.frequency.setValueAtTime(180+Math.random()*420,now+i*.006); g.gain.setValueAtTime(.0001,now+i*.006); g.gain.linearRampToValueAtTime(.012+Math.random()*.012,now+.03+i*.006); g.gain.exponentialRampToValueAtTime(.0001,now+.42+Math.random()*.25); o.start(now+i*.006); o.stop(now+.7); }}catch(e){} }
function key(e){ if(['SELECT','BUTTON'].includes(e.target.tagName))return; if(e.key>='1'&&e.key<='4'){const b=[...els.answers.querySelectorAll('.answer-btn')][Number(e.key)-1]; if(b&&!b.disabled)b.click();} if(e.key==='Enter'&&!els.next.classList.contains('hidden'))els.next.click(); if(e.key.toLowerCase()==='p')togglePause(); }

els.newGame.onclick=newGame; els.next.onclick=next; els.pause.onclick=togglePause; els.menu.onclick=()=>els.dialog.showModal(); els.startDialog.onclick=()=>{els.dialog.close();newGame();}; els.closeDialog.onclick=()=>els.dialog.close();
els.sound.onclick=()=>{soundOn=!soundOn; els.sound.textContent=`SFX ${soundOn?'On':'Off'}`; els.sound.setAttribute('aria-pressed',String(soundOn));};
els.cheer.onclick=()=>{cheerOn=!cheerOn; els.cheer.textContent=`Cheer ${cheerOn?'On':'Off'}`; els.cheer.setAttribute('aria-pressed',String(cheerOn));};
['change','input'].forEach(ev=>[els.difficulty,els.era,els.length,els.timerFilter].forEach(el=>el.addEventListener(ev,updatePool))); window.addEventListener('keydown',key);
updatePool(); newGame(); setTimeout(()=>{try{els.dialog.showModal()}catch(e){}},250);

var _STRINGS={
'Ad':{
'Mobile':{
'Preroll':{
'ReadyIn':'The\x20game\x20is\x20ready\x20in\x20','Loading':'Your\x20game\x20is\x20loading...','Close':'Close'
},'Header':{
'ReadyIn':'The\x20game\x20is\x20ready\x20in\x20','Loading':'Your\x20game\x20is\x20loading...','Close':'Close'
},'End':{
'ReadyIn':'Advertisement\x20ends\x20in\x20','Loading':'Please\x20wait\x20...','Close':'Close'
}
}
},'Splash':{
'Loading':'Loading\x20...','LogoLine1':'Some\x20text\x20here','LogoLine2':'','LogoLine3':'none','Title':'Choose\x20Your\x20Own\x20Adventure','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'Yes':'Yes','No':'No','OK':'OK','Setting':'SETTINGS','Pause':'PAUSE','Confirm':'CONFIRM','Select':'Select','Selected':'Selected','Replay':'REPLAY','BtContinue':'Continue','ReadNow':'Read\x20Now!','Random':'Random','ChangeAppearance':'CHANGE\x20APPEARANCE','ChangeName':'Change\x20Name','EnterName':'FOR\x20THE\x20MAIN\x20CHARACTER','EnterName2':'Enter\x20a\x20Name\x20for\x20the\x20Main\x20Character','MainStory':'Main\x20Story','MoreGame':'More\x20Games','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','Continue':'Continue\x20last\x20scene?','Max12':'Max\x2012\x20characters','ReplayMessage':'REPLAY\x20resets\x20your\x20current\x20progress.','ReplayCost':'REPLAY\x20costs\x20you\x20%h\x20hearts.','FullStory':'Full\x20Story','Locked':'Locked','UnlockStory':'Unlock\x20Story','UnlockStoryCost':'Unlock\x20this\x20story\x20costs\x20you\x20%h','NotEnoughHearts':'You\x20need\x20%h\x20to\x20unlock\x20this\x20story.\x20Earn\x20more!','Hearts':'hearts','Wealth':'coins','Chapter':'Chapter\x20'
},'Results':{
'Title':'High\x20score'
}
};
var _STORIES=[{
'title':'Chapter\x201','intro':'maincharacter\x20is\x20an\x20ordinary\x20girl\x20who\x20moves\x20into\x20a\x20new\x20town\x20due\x20to\x20her\x20mother\x27s\x20work.\x20Life\x20goes\x20on\x20as\x20usual\x20until\x20she\x20finds\x20out\x20that\x20her\x20handsome\x20classmate\x20is\x20actually\x20a\x20prince\x20in\x20disguise.','replayCost':0x5,'endSceneNo':0x176,'data':[{
'no':0x1,'bg':0x7,'dialogue':'*Yawn.*','character':0x0,'pos':0x1,'emo':0x2,'anim':-0x1,'options':[],'scene':0x5,'sfx':0x12
},{
'no':0x5,'bg':0x7,'dialogue':'Wow.\x20I\x20haven\x27t\x20slept\x20that\x20well\x20since\x20god\x20knows\x20when.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x6
},{
'no':0x6,'bg':0x7,'dialogue':'Well,\x20I\x20guess\x20it\x27s\x20a\x20weekend\x20and\x20I\x27ve\x20earned\x20myself\x20a\x20bit\x20more\x20dreamland\x20time.','character':0x0,'pos':0x1,'emo':0x2,'anim':-0x1,'options':[],'scene':0x7
},{
'no':0x7,'bg':0x7,'dialogue':'I\x27ll\x20just\x20sneak\x20back\x20inside\x20these\x20luxurious\x20satin\x20sheets\x20and...','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x8
},{
'no':0x8,'bg':0x7,'dialogue':'Wait.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x9
},{
'no':0x9,'bg':0x7,'dialogue':'...luxurious\x20satin\x20sheets....','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0xa
},{
'no':0xa,'bg':0x7,'dialogue':'Luxurious.\x20Satin.\x20Sheets?!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xb,'shaking':0x1
},{
'no':0xb,'bg':0x7,'dialogue':'I\x20don\x27t\x20have\x20luxurious\x20satin\x20sheets!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xc
},{
'no':0xc,'bg':0x7,'dialogue':'Where\x20am\x20I?','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xd,'bgPanning':0x0
},{
'no':0xd,'bg':0x7,'dialogue':'...','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xe,'bgPanning':0x1
},{
'no':0xe,'bg':0x7,'dialogue':'You\x20look\x20around\x20the\x20bedroom\x20in\x20a\x20state\x20of\x20panic.\x20','options':[],'scene':0xf
},{
'no':0xf,'bg':0x7,'dialogue':'You\x20couldn\x27t\x20remember\x20what\x20you\x20did\x20the\x20night\x20before\x20nor\x20how\x20you\x20got\x20here.','options':[],'scene':0x10
},{
'no':0x10,'bg':0x7,'dialogue':'But\x20there\x27s\x20no\x20way\x20you\x20could\x20afford\x20such\x20an\x20expensive\x20hotel\x20room.','options':[],'scene':0x11
},{
'no':0x11,'bg':0x7,'dialogue':'What\x20do\x20you\x20do?','options':[{
'text':'Panic','scene':0x12,'item1':0x4,'item2':0x2,'action':-0x1
},{
'text':'Stay\x20Calm','scene':0x14,'item1':0xa,'item2':0x5,'action':-0x1
}],'scene':0x12
},{
'no':0x12,'bg':0x7,'dialogue':'You\x20went\x20in\x20a\x20state\x20of\x20panic.','options':[],'scene':0x13
},{
'no':0x13,'bg':0x7,'dialogue':'Oh,\x20no\x20no\x20no\x20no.\x20Where\x20am\x20I?\x20Don\x27t\x20tell\x20me\x20I\x20got\x20kidnapped?!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x19
},{
'no':0x14,'bg':0x7,'dialogue':'You\x20decided\x20to\x20stay\x20calm\x20and\x20assess\x20your\x20situation.','options':[],'scene':0x15
},{
'no':0x15,'bg':0x7,'dialogue':'I\x20don\x27t\x20remember\x20how\x20I\x20got\x20here.\x20What\x20was\x20I\x20doing\x20yesterday?','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x16
},{
'no':0x16,'bg':0x7,'dialogue':'You\x20tried\x20to\x20remember\x20the\x20events\x20of\x20the\x20previous\x20day,\x20but\x20nothing\x20came\x20to\x20mind.','options':[],'scene':0x17
},{
'no':0x17,'bg':0x7,'dialogue':'I...\x20don\x27t\x20remember\x20a\x20thing.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x18
},{
'no':0x18,'bg':0x7,'dialogue':'Did\x20I\x20get\x20kidnapped?!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x19
},{
'no':0x19,'bg':0x7,'dialogue':'But\x20why\x20am\x20I\x20not\x20tied\x20up?\x20I\x20don\x27t\x20see\x20any\x20bruises\x20on\x20me\x20either.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x1a
},{
'no':0x1a,'bg':0x7,'dialogue':'If\x20not,\x20then\x20did\x20I\x20rent\x20this\x20hotel\x20in\x20a\x20drunken\x20state\x20or\x20something?','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x1b
},{
'no':0x1b,'bg':0x7,'dialogue':'NOOOOOOOOOOO!!!\x20That\x27s\x20even\x20worse!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x1c,'shaking':0x1
},{
'no':0x1c,'bg':0x7,'dialogue':'This\x20place\x20looks\x20insanely\x20expensive!\x20What\x20am\x20I\x20going\x20to--','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x1d
},{
'no':0x1d,'bg':0x7,'dialogue':'Ahem.','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x1e
},{
'no':0x1e,'bg':0x7,'dialogue':'--DOOooOoO.\x20AHHHH!!\x20','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x1f
},{
'no':0x1f,'bg':0x7,'dialogue':'Ahem.\x20*Cough*','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x20
},{
'no':0x20,'bg':0x7,'dialogue':'Maybe\x20I\x20can\x20ask\x20them\x20to\x20let\x20me\x20off?\x20Maybe\x20it\x20will\x20work.','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x21
},{
'no':0x21,'bg':0x7,'dialogue':'And\x20if\x20it\x20doesn\x27t,\x20then\x20I\x27ll\x20have\x20to\x20sell\x20my\x20kidneys\x20or\x20something.','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x22
},{
'no':0x22,'bg':0x7,'dialogue':'Oh\x20what\x20cruel--','character':0x0,'pos':0x1,'emo':0x5,'anim':-0x1,'options':[],'scene':0x23
},{
'no':0x23,'bg':0x7,'dialogue':'AHEM!','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x24,'shaking':0x1
},{
'no':0x24,'bg':0x7,'dialogue':'The\x20loud\x20sound\x20startled\x20you\x20enough\x20to\x20cause\x20you\x20to\x20fall\x20off\x20of\x20the\x20bed','options':[],'scene':0x25
},{
'no':0x25,'bg':0x7,'dialogue':'and\x20onto\x20the\x20cold\x20hard,\x20yet\x20equally\x20luxurious\x20marble\x20floors.\x20','options':[],'scene':0x26
},{
'no':0x26,'bg':0x7,'dialogue':'Ouch!','character':0x0,'pos':0x1,'emo':0x5,'anim':-0x1,'options':[],'scene':0x27,'shaking':0x1
},{
'no':0x27,'bg':0x7,'dialogue':'HEY!\x20What\x20gives?\x20Can\x27t\x20you\x20see\x20I\x27m\x20busy\x20panicking\x20over\x20here?!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x28
},{
'no':0x28,'bg':0x7,'dialogue':'...','character':0x6,'pos':0x0,'emo':0x6,'anim':-0x1,'options':[],'scene':0x29
},{
'no':0x29,'bg':0x7,'dialogue':'The\x20man\x20kept\x20on\x20wordlessly\x20staring\x20at\x20you\x20from\x20behind\x20the\x20enormous\x20footboard\x20of\x20the\x20bed.','options':[],'scene':0x2a
},{
'no':0x2a,'bg':0x7,'dialogue':'Though\x20he\x20didn\x27t\x20say\x20anything,\x20you\x20could\x20feel\x20the\x20disdain\x20in\x20his\x20eyes.','options':[],'scene':0x2b
},{
'no':0x2b,'bg':0x7,'dialogue':'Hmmmm...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2c
},{
'no':0x2c,'bg':0x7,'dialogue':'Displeased\x20by\x20the\x20man\x27s\x20animosity,\x20you\x20decide\x20to\x20apprehend\x20him.','options':[],'scene':0x2d
},{
'no':0x2d,'bg':0x7,'dialogue':'You\x20walked\x20towards\x20the\x20man.\x20still\x20partially\x20hidden\x20by\x20the\x20footboard.','options':[],'scene':0x2e
},{
'no':0x2e,'bg':0x7,'dialogue':'Hey\x20you--','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2f,'shaking':0x1
},{
'no':0x2f,'bg':0x7,'dialogue':'OMG!!','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x30
},{
'no':0x30,'bg':0x7,'dialogue':'As\x20you\x20swerved\x20across\x20the\x20edge\x20of\x20the\x20bed,\x20you\x20came\x20face\x20to\x20face\x20with\x20the\x20reality\x20that...','options':[],'scene':0x31
},{
'no':0x31,'bg':0x7,'dialogue':'This\x20man\x20is\x20wearing\x20nothing\x20but\x20a\x20towel.','options':[],'scene':0x32
},{
'no':0x32,'bg':0x7,'dialogue':'What\x20the\x20heck!\x20Wait,\x20who\x20are\x20you?!','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x33
},{
'no':0x33,'bg':0x7,'dialogue':'Don\x27t\x20tell\x20me...','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x34
},{
'no':0x34,'bg':0x7,'dialogue':'*Sigh*','character':0x6,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x35
},{
'no':0x35,'bg':0x7,'dialogue':'Do\x20you\x20ever\x20shut\x20up?\x20Or\x20at\x20least\x20take\x20longer\x20pauses?','character':0x6,'pos':0x0,'emo':0x6,'anim':-0x1,'options':[],'scene':0x36
},{
'no':0x36,'bg':0x7,'dialogue':'HEY!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x37
},{
'no':0x37,'bg':0x7,'dialogue':'Well...\x20I\x20guess\x20it\x27s\x20true\x20that\x20I\x20tend\x20to\x20talk\x20a\x20lot.','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x38
},{
'no':0x38,'bg':0x7,'dialogue':'WAIT!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x39,'shaking':0x1
},{
'no':0x39,'bg':0x7,'dialogue':'That\x27s\x20not\x20the\x20point\x20here!\x20Who\x20are\x20you?!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x3a
},{
'no':0x3a,'bg':0x7,'dialogue':'No,\x20wait!\x20Even\x20more\x20than\x20that,\x20why\x20are\x20you\x20STILL\x20standing\x20there\x20naked?!','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x3b
},{
'no':0x3b,'bg':0x7,'dialogue':'I\x27m\x20allowed\x20to\x20wear\x20whatever\x20I\x20please\x20within\x20my\x20own\x20room.','character':0x6,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x3c
},{
'no':0x3c,'bg':0x7,'dialogue':'And\x20shouldn\x27t\x20you\x20be\x20showing\x20me\x20a\x20little\x20more\x20respect?','character':0x6,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x3d
},{
'no':0x3d,'bg':0x7,'dialogue':'HAAA?\x20Respect?\x20What\x27s\x20so\x20respectful\x20about\x20a\x20half-naked\x20handsome\x20guy?!','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x3e
},{
'no':0x3e,'bg':0x7,'dialogue':'Perhaps\x20the\x20fact\x20that\x20I\x20am\x20the\x20crowned\x20prince\x20of\x20Vakovia?','character':0x6,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x3f
},{
'no':0x3f,'bg':0x7,'dialogue':'Vakovia?\x20What\x27s\x20that?\x20Sounds\x20like\x20some\x20made-up\x20count--','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x40
},{
'no':0x40,'bg':0x7,'dialogue':'You\x20paused\x20for\x20a\x20second.','options':[],'scene':0x41
},{
'no':0x41,'bg':0x7,'dialogue':'Wait\x20that\x27s\x20right,\x20I--','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x42
},{
'no':0x42,'bg':0x0,'dialogue':'2\x20days\x20prior','options':[],'scene':0x43
},{
'no':0x43,'bg':0x0,'dialogue':'Jaxberry,\x20outskirts\x20of\x20Vakovia','options':[],'scene':0x44
},{
'no':0x44,'bg':0x5,'dialogue':'*RIIIIIIIIING*\x20*RIIIIIIIIING*','options':[],'scene':0x45,'sfx':0x11
},{
'no':0x45,'bg':0x5,'dialogue':'I\x20don\x27t...\x20want.\x20to.\x20get\x20up.\x20yet.','character':0x0,'pos':0x1,'emo':0x2,'anim':-0x1,'options':[],'scene':0x46
},{
'no':0x46,'bg':0x5,'dialogue':'*RIIIIIIIIING*\x20*RIIIIIIIIING*','options':[],'scene':0x47,'sfx':0x11
},{
'no':0x47,'bg':0x5,'dialogue':'ARGH!\x20Stop\x20ringing!','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x48,'sfx':0x9,'shaking':0x1
},{
'no':0x48,'bg':0x5,'dialogue':'You\x20threw\x20a\x20pillow\x20at\x20the\x20unsuspecting\x20alarm\x20clock.','options':[],'scene':0x49
},{
'no':0x49,'bg':0x5,'dialogue':'Goose!\x20Wake\x20up,\x20don\x27t\x20you\x20dare\x20skip\x20your\x20first\x20day\x20at\x20a\x20new\x20school!','character':0x3,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x4a
},{
'no':0x4a,'bg':0x5,'dialogue':'Tsk.\x20Just\x20whose\x20fault\x20is\x20it\x20that\x20it\x27s\x20my\x20first\x20day\x20at\x20a\x20new\x20school.','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x4b
},{
'no':0x4b,'bg':0x5,'dialogue':'Don\x27t\x20make\x20me\x20come\x20up\x20there!','character':0x3,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x4c
},{
'no':0x4c,'bg':0x5,'dialogue':'OKAY,\x20OKAY!\x20I\x27m\x20awake,\x20Mom!\x20GEEZ!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x4d
},{
'no':0x4d,'bg':0x5,'dialogue':'Can\x27t\x20a\x20girl\x20get\x20a\x20break\x20around\x20here.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x4e
},{
'no':0x4e,'bg':0x5,'dialogue':'You\x20reached\x20towards\x20the\x20nightstand\x20and\x20grabbed\x20your\x20phone.','options':[],'scene':0x4f
},{
'no':0x4f,'bg':0x5,'dialogue':'Unlocking\x20the\x20screen,\x20you\x20check\x20to\x20see\x20if\x20anyone\x20had\x20sent\x20you\x20a\x20text.','options':[],'scene':0x50
},{
'no':0x50,'bg':0x6,'dialogue':'...','options':[],'scene':0x51,'sfx':0x10
},{
'no':0x51,'bg':0x5,'dialogue':'Figures.\x20','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x52
},{
'no':0x52,'bg':0x5,'dialogue':'...','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x53
},{
'no':0x53,'bg':0x5,'dialogue':'It\x27s\x20not\x20like\x20I\x20stayed\x20there\x20long\x20enough\x20to\x20have\x20anyone\x20miss\x20me\x20anyway.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x54
},{
'no':0x54,'bg':0x5,'dialogue':'Well,\x20new\x20day,\x20new\x20town,\x20new\x20school!\x0aNow!\x20What\x20should\x20I\x20wear\x20for\x20my\x20grand\x20entrance?','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[{
'text':'Change\x20appearance','scene':0x58,'item1':0x0,'item2':0x0,'action':0x1
}],'scene':0x58
},{
'no':0x58,'bg':0x5,'dialogue':'Right!\x20Looking\x20great\x20me!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x59
},{
'no':0x59,'bg':0x5,'dialogue':'And\x20just\x20on\x20time\x20to\x20get\x20to\x20school--','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x5a
},{
'no':0x5a,'bg':0x5,'dialogue':'Looking\x20at\x20your\x20watch,\x20you\x20notice\x20that\x20it\x27s\x20quarter\x20to\x208...\x20meaning-','options':[],'scene':0x5b
},{
'no':0x5b,'bg':0x5,'dialogue':'Oh\x20no!\x20I\x27ll\x20be\x20late!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x5c
},{
'no':0x5c,'bg':0x0,'dialogue':'You\x20quickly\x20made\x20your\x20way\x20downstairs.','options':[],'scene':0x5d,'sfx':-0x1
},{
'no':0x5d,'bg':0x4,'dialogue':'I\x20told\x20you\x20to\x20wake\x20up\x20on\x20time.','character':0x3,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x5e
},{
'no':0x5e,'bg':0x4,'dialogue':'Gah!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x5f,'shaking':0x1
},{
'no':0x5f,'bg':0x4,'dialogue':'M-Mom...\x20I\x20thought\x20you\x20would\x27ve\x20left\x20by\x20now.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x60
},{
'no':0x60,'bg':0x4,'dialogue':'W-well,\x20I\x20guess\x20I\x27ll\x20be\x20running\x20off\x20now\x20or\x20I\x27ll\x20be\x20la--','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x61
},{
'no':0x61,'bg':0x4,'dialogue':'You\x27re\x20not\x20getting\x20off\x20that\x20easy.','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x62
},{
'no':0x62,'bg':0x4,'dialogue':'I\x27ll\x20drop\x20you\x20off.\x20','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x63
},{
'no':0x63,'bg':0x4,'dialogue':'...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x64
},{
'no':0x64,'bg':0x0,'dialogue':'You\x20follow\x20your\x20mom\x20out\x20of\x20the\x20house\x20and\x20into\x20the\x20car\x20without\x20a\x20peep.','options':[],'scene':0x65
},{
'no':0x65,'bg':0x0,'dialogue':'***\x20Car\x20Door\x20Closing\x20***','options':[],'scene':0x66,'sfx':0xc
},{
'no':0x66,'bg':0x0,'dialogue':'You\x20hear\x20the\x20sound\x20of\x20a\x20car\x20engine…','options':[],'scene':0x67,'sfx':0xd
},{
'no':0x67,'bg':0x0,'dialogue':'***\x20Car\x20Moving\x20***','options':[],'scene':0x68,'sfx':0xe
},{
'no':0x68,'bg':0x3,'dialogue':'...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x69
},{
'no':0x69,'bg':0x3,'dialogue':'...','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x6a
},{
'no':0x6a,'bg':0x3,'dialogue':'Listen,\x20Goose,\x20I\x27m\x20sorry\x20that\x20we\x20had\x20to\x20move\x20again.','character':0x3,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x6b
},{
'no':0x6b,'bg':0x3,'dialogue':'It\x27s\x20all\x20right,\x20Mom.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x6c
},{
'no':0x6c,'bg':0x3,'dialogue':'...','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x6d
},{
'no':0x6d,'bg':0x3,'dialogue':'Goose,\x20I\x27m--','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x6e
},{
'no':0x6e,'bg':0x3,'dialogue':'I\x20said\x20it\x27s\x20okay,\x20Mom.','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x6f
},{
'no':0x6f,'bg':0x3,'dialogue':'And\x20stop\x20calling\x20me\x20Goose.\x20I\x27m\x20not\x20a\x20kid\x20anymore.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x70
},{
'no':0x70,'bg':0x3,'dialogue':'Right.','character':0x3,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x71
},{
'no':0x71,'bg':0x3,'dialogue':'The\x20tension\x20was\x20thick\x20inside\x20the\x20car.','options':[],'scene':0x72
},{
'no':0x72,'bg':0x3,'dialogue':'You\x20and\x20your\x20mom\x20haven\x27t\x20had\x20the\x20best\x20relationship\x20ever\x20since\x20your\x20dad','options':[],'scene':0x73
},{
'no':0x73,'bg':0x3,'dialogue':'went\x20and\x20abandoned\x20the\x20both\x20of\x20you\x20a\x20couple\x20of\x20years\x20ago.','options':[],'scene':0x74
},{
'no':0x74,'bg':0x3,'dialogue':'Everything\x20happened\x20so\x20fast\x20that\x20you\x20couldn\x27t\x20remember\x20much\x20of\x20what\x20happened.','options':[],'scene':0x75
},{
'no':0x75,'bg':0x3,'dialogue':'It\x20was\x20like\x20one\x20day\x20you\x20were\x20one\x20happy\x20family\x20and\x20then\x20you\x20weren\x27t.','options':[],'scene':0x76
},{
'no':0x76,'bg':0x3,'dialogue':'Part\x20of\x20you\x20blamed\x20yourself\x20for\x20why\x20your\x20dad\x20left\x20and\x20the\x20other\x20part...\x20blamed\x20your\x20mom.','options':[],'scene':0x77,'sfx':0xa
},{
'no':0x77,'bg':0x3,'dialogue':'Here\x20we\x20go\x20then,\x20Jaxberry\x20Highschool.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x78
},{
'no':0x78,'bg':0x3,'dialogue':'Have\x20a\x20good--','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x79,'sfx':0xb,'shaking':0x1
},{
'no':0x79,'bg':0x3,'dialogue':'--day...','character':0x3,'pos':0x0,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x7b
},{
'no':0x7b,'bg':0x2,'dialogue':'...','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x7c
},{
'no':0x7c,'bg':0x2,'dialogue':'She\x20just\x20had\x20to--','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x7d
},{
'no':0x7d,'bg':0x2,'dialogue':'Well,\x20never\x20mind.\x20','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x7e
},{
'no':0x7e,'bg':0x2,'dialogue':'I\x20should\x20act\x20all\x20glum\x20on\x20the\x20first\x20day.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x7f
},{
'no':0x7f,'bg':0x2,'dialogue':'Gotta\x20make\x20a\x20decent\x20impression\x20and\x20all...\x20that--','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x80
},{
'no':0x80,'bg':0x2,'dialogue':'What\x20in\x20the\x20world.','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x81
},{
'no':0x81,'bg':0x2,'dialogue':'Across\x20the\x20hallway\x20you\x20see\x20a\x20girl\x20carrying\x20books\x20much\x20higher\x20than\x20her\x20line\x20of\x20sight.','options':[],'scene':0x82
},{
'no':0x82,'bg':0x2,'dialogue':'It\x20was\x20obvious\x20that\x20it\x20was\x20an\x20accident\x20waiting\x20to\x20happen.','options':[],'scene':0x83
},{
'no':0x83,'bg':0x2,'dialogue':'What\x20will\x20you\x20do?','options':[{
'text':'Help','scene':0x84,'item1':0xf,'item2':0xa,'action':-0x1
},{
'text':'Ignore','scene':0x87,'item1':0x2,'item2':0x4,'action':-0x1
}],'scene':0x84
},{
'no':0x84,'bg':0x2,'dialogue':'You\x20decided\x20to\x20help\x20out.','options':[],'scene':0x85
},{
'no':0x85,'bg':0x2,'dialogue':'Weaving\x20your\x20way\x20across\x20the\x20hallway,\x20you\x20slowly\x20approach\x20the\x20girl.','options':[],'scene':0x86
},{
'no':0x86,'bg':0x2,'dialogue':'WAA!','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x8a,'sfx':0x9,'shaking':0x1
},{
'no':0x87,'bg':0x2,'dialogue':'You\x20decided\x20to\x20ignore\x20the\x20girl.','options':[],'scene':0x88
},{
'no':0x88,'bg':0x2,'dialogue':'Standing\x20from\x20where\x20you\x20are,\x20you\x20watched\x20the\x20scene\x20unfold.','options':[],'scene':0x89
},{
'no':0x89,'bg':0x2,'dialogue':'WAA!','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x8a,'sfx':0x9,'shaking':0x1
},{
'no':0x8a,'bg':0x2,'dialogue':'As\x20expected,\x20it\x20didn\x27t\x20take\x20long\x20before\x20the\x20girl\x20accidentally\x20hit\x20an\x20open\x20locker','options':[],'scene':0x8b
},{
'no':0x8b,'bg':0x2,'dialogue':'and\x20toppled\x20herself\x20over\x20along\x20with\x20her\x20books.','options':[],'scene':0x8c
},{
'no':0x8c,'bg':0x2,'dialogue':'Now\x20you\x20really\x20don\x27t\x20have\x20a\x20choice\x20but\x20to\x20help\x20out.','options':[],'scene':0x8d
},{
'no':0x8d,'bg':0x2,'dialogue':'Ouchouchouch.','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x8e
},{
'no':0x8e,'bg':0x2,'dialogue':'Hey,\x20are\x20you\x20okay?','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x8f
},{
'no':0x8f,'bg':0x2,'dialogue':'AH!\x20Y-yes,\x20I\x27m\x20f-fine!','character':0x6,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0x90,'shaking':0x1
},{
'no':0x90,'bg':0x2,'dialogue':'Here,\x20let\x20me\x20help\x20you\x20out.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x91
},{
'no':0x91,'bg':0x0,'dialogue':'You\x20helped\x20the\x20girl\x20pick\x20her\x20books\x20up.','options':[],'scene':0x92
},{
'no':0x92,'bg':0x2,'dialogue':'You\x20know,\x20there\x27s\x20no\x20way\x20you\x20can\x20carry\x20all\x20of\x20these\x20by\x20yourself.','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x93
},{
'no':0x93,'bg':0x2,'dialogue':'Let\x20me\x20help\x20you\x20out.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x94
},{
'no':0x94,'bg':0x2,'dialogue':'Eh?!\x20Y-You\x20really\x20don\x27t\x20have\x20to...','character':0x6,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x95
},{
'no':0x95,'bg':0x2,'dialogue':'Come\x20on!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x96
},{
'no':0x96,'bg':0x2,'dialogue':'No\x20need\x20to\x20be\x20shy!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x97
},{
'no':0x97,'bg':0x2,'dialogue':'But\x20um--\x20we\x20don\x27t\x20even\x20know\x20each\x20other.','character':0x6,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0x98
},{
'no':0x98,'bg':0x2,'dialogue':'Is\x20that\x20what\x20you\x27re\x20worried\x20about?','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x99
},{
'no':0x99,'bg':0x2,'dialogue':'You\x20sure\x20are\x20an\x20odd\x20one.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x9a
},{
'no':0x9a,'bg':0x2,'dialogue':'All\x20right\x20then!\x20My\x20name\x20is...maincharacter.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x9b
},{
'no':0x9b,'bg':0x2,'dialogue':'and\x20you\x20are?','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x9c
},{
'no':0x9c,'bg':0x2,'dialogue':'L-Lisa.','character':0x6,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0x9d
},{
'no':0x9d,'bg':0x2,'dialogue':'Right,\x20Lisa.\x20It\x27s\x20nice\x20to\x20meet\x20you,\x20let\x27s\x20be\x20friends!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x9e
},{
'no':0x9e,'bg':0x2,'dialogue':'Eh?!','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x9f
},{
'no':0x9f,'bg':0x2,'dialogue':'So\x20how\x20long\x20have\x20you\x20been\x20at\x20this\x20school?','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xa0
},{
'no':0xa0,'bg':0x2,'dialogue':'(You\x27re\x20moving\x20onto\x20the\x20next\x20topic\x20just\x20like\x20that?)','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0xa1
},{
'no':0xa1,'bg':0x2,'dialogue':'S-since\x20I\x20started\x20schooling.','character':0x2,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0xa2
},{
'no':0xa2,'bg':0x2,'dialogue':'Oh?','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xa3
},{
'no':0xa3,'bg':0x2,'dialogue':'I\x20see,\x20so\x20you\x27re\x20a\x20local.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xa4
},{
'no':0xa4,'bg':0x2,'dialogue':'Yes...\x20that\x27s\x20right.','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xa5
},{
'no':0xa5,'bg':0x2,'dialogue':'So,\x20what\x27s\x20the\x20school\x20like?','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xa6
},{
'no':0xa6,'bg':0x2,'dialogue':'Um...\x20normal?\x20I\x20guess...','character':0x2,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0xa7
},{
'no':0xa7,'bg':0x2,'dialogue':'What\x20do\x20you\x20mean\x20by\x20normal?','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0xa8
},{
'no':0xa8,'bg':0x2,'dialogue':'That\x27s\x20such\x20a\x20broad\x20term!','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xa9
},{
'no':0xa9,'bg':0x2,'dialogue':'Ah!\x20Well...','character':0x2,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0xaa
},{
'no':0xaa,'bg':0x2,'dialogue':'What\x20do\x20you\x20want\x20to\x20know?','character':0x2,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0xab
},{
'no':0xab,'bg':0x2,'dialogue':'What\x20about\x20the\x20student\x20body?','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0xac
},{
'no':0xac,'bg':0x2,'dialogue':'You\x20mean\x20the\x20cliques?','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xad
},{
'no':0xad,'bg':0x2,'dialogue':'Yeah,\x20that!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xae
},{
'no':0xae,'bg':0x2,'dialogue':'Hmmm,\x20well\x20there\x27s\x20the\x20\x22nerds\x22\x20as\x20you\x27d\x20call\x20us.','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xaf
},{
'no':0xaf,'bg':0x2,'dialogue':'Did\x20you\x20just\x20group\x20yourself?','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb0
},{
'no':0xb0,'bg':0x2,'dialogue':'W-well...\x20it\x27s\x20better\x20to\x20be\x20honest,\x20right?','character':0x2,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0xb1
},{
'no':0xb1,'bg':0x2,'dialogue':'That\x27s\x20true.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb2
},{
'no':0xb2,'bg':0x2,'dialogue':'Anyway,\x20the\x20nerds\x20don\x27t\x20really\x20associate\x20with\x20other\x20people.','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb3
},{
'no':0xb3,'bg':0x2,'dialogue':'They\x27ll\x20just\x20be\x20absorbed\x20in\x20their\x20own\x20world\x20and\x20all\x20that.','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb4
},{
'no':0xb4,'bg':0x2,'dialogue':'Vakovia\x20actually\x20takes\x20good\x20care\x20of\x20their\x20scholars,\x20as\x20the\x20king\x20always\x20said--','character':0x2,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xb5
},{
'no':0xb5,'bg':0x2,'dialogue':'\x22Scholars\x20pave\x20the\x20way\x20to\x20the\x20future!\x22','character':0x2,'pos':0x0,'emo':0xf,'anim':-0x1,'options':[],'scene':0xb6
},{
'no':0xb6,'bg':0x2,'dialogue':'If\x20your\x20grades\x20are\x20good,\x20you\x27ll\x20be\x20given\x20a\x20full\x20scholarship.','character':0x2,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xb7
},{
'no':0xb7,'bg':0x2,'dialogue':'Hey,\x20you\x20should\x20try\x20applying\x20for\x20it!','character':0x2,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xb8
},{
'no':0xb8,'bg':0x2,'dialogue':'Yeah,\x20but\x20scholarships\x20mean\x20studying\x20and...','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xb9
},{
'no':0xb9,'bg':0x2,'dialogue':'...studying\x20is\x20a\x20little...','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xba
},{
'no':0xba,'bg':0x2,'dialogue':'I-I\x20understand.\x20','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0xbb
},{
'no':0xbb,'bg':0x2,'dialogue':'Still,\x20it\x20seems\x20like...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[{
'text':'Life\x27s\x20not\x20bad.','scene':0xbc,'item1':0xa,'item2':0x5,'action':-0x1
},{
'text':'No\x20bullies?','scene':0xbe,'item1':0xa,'item2':0x5,'action':-0x1
}],'scene':0xbc
},{
'no':0xbc,'bg':0x2,'dialogue':'Life\x20for\x20the\x20studious\x20isn\x27t\x20so\x20bad\x20here.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xbd
},{
'no':0xbd,'bg':0x2,'dialogue':'I\x20suppose\x20not.\x20','character':0x2,'pos':0x0,'emo':0x3,'anim':-0x1,'options':[],'scene':0xbf
},{
'no':0xbe,'bg':0x2,'dialogue':'There\x20isn\x27t\x20any\x20bullying\x20happening\x20here?','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xbf
},{
'no':0xbf,'bg':0x2,'dialogue':'We\x20do\x20have\x20our\x20fair\x20of\x20troubles,\x20but\x20there\x27s\x20definitely\x20nothing\x20like\x20the\x20TV\x20stuff\x20here.','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xc0
},{
'no':0xc0,'bg':0x2,'dialogue':'At\x20least\x20not\x20in\x20the\x20way\x20you\x20would\x20expect,\x20I\x20mean\x20the\x20jocks--','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xc1
},{
'no':0xc1,'bg':0x2,'dialogue':'How\x20do\x20I\x20put\x20this?...','character':0x2,'pos':0x0,'emo':0x3,'anim':-0x1,'options':[],'scene':0xc2
},{
'no':0xc2,'bg':0x2,'dialogue':'Are\x20bullies?','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xc3
},{
'no':0xc3,'bg':0x2,'dialogue':'No...\x20they\x27re\x20pretty\x20much\x20leave\x20us\x20alone.\x20','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xc4
},{
'no':0xc4,'bg':0x2,'dialogue':'It\x27s\x20true\x20that\x20there\x20are\x20bullies\x20but\x20they\x20don\x27t\x20really\x20pick\x20on\x20people\x20based\x20on\x20the\x20cliques.','character':0x2,'pos':0x0,'emo':0x3,'anim':-0x1,'options':[],'scene':0xc5
},{
'no':0xc5,'bg':0x2,'dialogue':'Oh\x20wow...','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[{
'text':'Can\x27t\x20imagine\x20that','scene':0xc6,'item1':0xa,'item2':0x5,'action':-0x1
},{
'text':'So\x20who\x20are\x20the\x20bullies?','scene':0xc9,'item1':0xa,'item2':0x5,'action':-0x1
}],'scene':0xc6
},{
'no':0xc6,'bg':0x2,'dialogue':'I\x20gotta\x20be\x20honest.\x20I\x20really\x20can\x27t\x20imagine\x20that.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xc7
},{
'no':0xc7,'bg':0x2,'dialogue':'I\x20assume\x20that\x20would\x20be\x20the\x20case\x20for\x20anyone\x20who\x20didn\x27t\x20grow\x20up\x20here.\x20','character':0x2,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xc8
},{
'no':0xc8,'bg':0x2,'dialogue':'So\x20there\x20aren\x27t\x20any\x20groupies\x20here,\x20huh?','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0xca
},{
'no':0xc9,'bg':0x2,'dialogue':'So\x20typical\x20bullies\x20don\x27t\x20exist\x20here?','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xca
},{
'no':0xca,'bg':0x2,'dialogue':'No,\x20I\x20wouldn\x27t\x20say\x20that\x20either.\x20Technically\x20there\x27s--','character':0x2,'pos':0x0,'emo':0x3,'anim':-0x1,'options':[],'scene':0xcb
},{
'no':0xcb,'bg':0x2,'dialogue':'!!!','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0xcc,'shaking':0x1
},{
'no':0xcc,'bg':0x2,'dialogue':'As\x20you\x20round\x20the\x20corner\x20on\x20the\x20hallway,\x20you\x20chance\x20upon\x20an\x20unsightly\x20scene.','options':[],'scene':0xcd
},{
'no':0xcd,'bg':0x2,'dialogue':'A\x20group\x20of\x20elite\x20looking\x20girls\x20are\x20ganging\x20up\x20on\x20two\x20students.','options':[],'scene':0xce
},{
'no':0xce,'bg':0x2,'dialogue':'At\x20the\x20back\x20of\x20the\x20group\x20stood\x20a\x20tall\x20blonde\x20girl\x20who\x20is\x20pretty\x20enough\x20to\x20pass\x20as\x20a\x20model.','options':[],'scene':0xcf
},{
'no':0xcf,'bg':0x2,'dialogue':'You\x20instinctively\x20knew\x20that\x20the\x20girl\x20was\x20the\x20\x22Queen\x20Bee\x22\x20of\x20the\x20school.','options':[],'scene':0xd0
},{
'no':0xd0,'bg':0x2,'dialogue':'There\x27s\x20that.','character':0x2,'pos':0x0,'emo':0xd,'anim':-0x1,'options':[],'scene':0xd1
},{
'no':0xd1,'bg':0x2,'dialogue':'The\x20queen\x20bee,\x20huh?','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd2
},{
'no':0xd2,'bg':0x2,'dialogue':'Yes...\x20It\x27s\x20better\x20for\x20you\x20not\x20to\x20inter--','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd3,'sfx':0x8
},{
'no':0xd3,'bg':0x2,'dialogue':'You\x20didn\x27t\x20even\x20wait\x20long\x20enough\x20for\x20Lisa\x20to\x20finish\x20her\x20sentence.','options':[],'scene':0xd4
},{
'no':0xd4,'bg':0x2,'dialogue':'Confidently\x20moving\x20forward,\x20you\x20throw\x20yourself\x20right\x20onto\x20the\x20oven\x20in\x20hopes\x20of\x20thwarting\x20the\x20bullies.','options':[],'scene':0xd5
},{
'no':0xd5,'bg':0x2,'dialogue':'Heeeeeey\x20there.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xd6
},{
'no':0xd6,'bg':0x2,'dialogue':'Who\x20are\x20you?','character':0xa,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xd7
},{
'no':0xd7,'bg':0x2,'dialogue':'I\x20haven\x27t\x20seen\x20her\x20face\x20around\x20here.','character':0xb,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xd8
},{
'no':0xd8,'bg':0x2,'dialogue':'A\x20new\x20student?\x20You\x20better\x20back\x20off\x20if\x20you\x20know\x20what\x27s\x20good\x20for\x20you!','character':0xa,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xd9
},{
'no':0xd9,'bg':0x2,'dialogue':'Now,\x20now.\x20Let\x27s\x20not\x20resort\x20to\x20violence\x20here.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xda
},{
'no':0xda,'bg':0x2,'dialogue':'I\x27m\x20sure\x20you\x27re\x20not\x20petty\x20enough\x20to\x20bully\x20a\x20transfer\x20student.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xdb
},{
'no':0xdb,'bg':0x2,'dialogue':'What?!\x20Who\x20do\x20you\x20think\x20you\x20are?!','character':0xa,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xdc
},{
'no':0xdc,'bg':0x2,'dialogue':'Yeah!\x20You\x20want\x20to\x20start\x20something\x20here?!','character':0xb,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xdd
},{
'no':0xdd,'bg':0x2,'dialogue':'Should\x20we\x20teach\x20this\x20girl\x20a\x20lesson,\x20Faith?','character':0xa,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xde
},{
'no':0xde,'bg':0x2,'dialogue':'The\x20blonde\x20girl\x20looks\x20you\x20dead\x20in\x20the\x20eye.\x20There\x20was\x20anger\x20in\x20them\x20but\x20her\x20calm\x20face\x20remained\x20unmoving.','options':[],'scene':0xdf
},{
'no':0xdf,'bg':0x2,'dialogue':'No,\x20let\x27s\x20go.\x20Class\x20will\x20start\x20soon.','character':0xc,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xe0
},{
'no':0xe0,'bg':0x2,'dialogue':'HMPF!\x20Next\x20time\x20you\x20won\x27t\x20be\x20so\x20lucky,\x20new\x20girl!','character':0xa,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xe1
},{
'no':0xe1,'bg':0x2,'dialogue':'Yeah,\x20yeah.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xe2,'sfx':0x8
},{
'no':0xe2,'bg':0x2,'dialogue':'You\x20turn\x20your\x20attention\x20towards\x20the\x20girls\x20that\x20were\x20being\x20bullied,\x20but\x20they\x20were\x20nowhere\x20to\x20be\x20found.','options':[],'scene':0xe3
},{
'no':0xe3,'bg':0x2,'dialogue':'Why\x20would\x20you\x20do\x20that?','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0xe4
},{
'no':0xe4,'bg':0x2,'dialogue':'What\x20do\x20you\x20mean?','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xe5
},{
'no':0xe5,'bg':0x2,'dialogue':'Going\x20against\x20Faith\x20and\x20her\x20gang.','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0xe6
},{
'no':0xe6,'bg':0x2,'dialogue':'They\x27re\x20going\x20to\x20target\x20you\x20now!','character':0x2,'pos':0x0,'emo':0x3,'anim':-0x1,'options':[],'scene':0xe7
},{
'no':0xe7,'bg':0x2,'dialogue':'Ah,\x20well.\x20You\x20can\x27t\x20just\x20ignore\x20people\x20in\x20need,\x20right?','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xe8
},{
'no':0xe8,'bg':0x2,'dialogue':'(This\x20person...\x20is\x20she\x20an\x20idiot?)','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xe9
},{
'no':0xe9,'bg':0x2,'dialogue':'So\x20I\x20take\x20it\x20that\x20the\x20school\x20bully?','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xea
},{
'no':0xea,'bg':0x2,'dialogue':'?!','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0xeb
},{
'no':0xeb,'bg':0x2,'dialogue':'Yes,\x20that\x27s\x20correct\x20and-','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xec
},{
'no':0xec,'bg':0x2,'dialogue':'*RIIIIIIIIIIIING*\x20*RIIIIIIIIIIIING*','options':[],'scene':0xed,'sfx':0x7
},{
'no':0xed,'bg':0x2,'dialogue':'Oh,\x20no.\x20We\x20have\x20to\x20hurry\x20or\x20we\x27ll\x20be\x20late!','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0xee
},{
'no':0xee,'bg':0x2,'dialogue':'NONONONO!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xef
},{
'no':0xef,'bg':0x2,'dialogue':'I\x20can\x27t\x20be\x20late!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xf0
},{
'no':0xf0,'bg':0x2,'dialogue':'You\x20dash\x20across\x20the\x20hallway,\x20albeit\x20clumsily,\x20causing\x20you\x20to\x20lose\x20your\x20balance\x20and\x20propel\x20straight\x20towards\x20another\x20person.','options':[],'scene':0xf1
},{
'no':0xf1,'bg':0x2,'dialogue':'W-Watch\x20out!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xf2
},{
'no':0xf2,'bg':0x0,'dialogue':'You\x20close\x20your\x20eyes\x20and\x20brace\x20for\x20impact,\x20but\x20none\x20came.','options':[],'scene':0xf3
},{
'no':0xf3,'bg':0x0,'dialogue':'Whoa\x20there.','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xf4
},{
'no':0xf4,'bg':0x0,'dialogue':'Are\x20you\x20all\x20right?','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0xf5
},{
'no':0xf5,'bg':0x0,'dialogue':'(Huh?)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xf6
},{
'no':0xf6,'bg':0x2,'dialogue':'Hello?','character':0x6,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xf7
},{
'no':0xf7,'bg':0x2,'dialogue':'You\x20open\x20your\x20eyes\x20and\x20the\x20first\x20thing\x20that\x20you\x20saw\x20were\x20emerald\x20green\x20eyes,\x20then\x20a\x20finely\x20chiseled\x20face','options':[],'scene':0xf8
},{
'no':0xf8,'bg':0x2,'dialogue':'and\x20before\x20you\x20knew\x20it,\x20you\x20realized\x20your\x20face\x20was\x20burning\x20up\x20and\x20you\x20had\x20just\x20completely\x20stayed\x20in','options':[],'scene':0xf9
},{
'no':0xf9,'bg':0x2,'dialogue':'the\x20arms\x20of\x20this\x20random\x20handsome\x20guy\x20for\x20a\x20good\x20few\x20seconds.','options':[],'scene':0xfa
},{
'no':0xfa,'bg':0x2,'dialogue':'Gah!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xfb
},{
'no':0xfb,'bg':0x2,'dialogue':'You\x20quickly\x20collected\x20yourself.','options':[],'scene':0xfc
},{
'no':0xfc,'bg':0x2,'dialogue':'I-I\x27m\x20sorry\x20about\x20that.','character':0x0,'pos':0x1,'emo':0x9,'anim':-0x1,'options':[],'scene':0xfd
},{
'no':0xfd,'bg':0x2,'dialogue':'Don\x27t\x20mention\x20it.\x20Please\x20do\x20be\x20careful\x20next\x20time\x20though.','character':0x6,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xfe
},{
'no':0xfe,'bg':0x2,'dialogue':'See\x20you\x20later\x20then.','character':0x6,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xff
},{
'no':0xff,'bg':0x2,'dialogue':'R-right!\x20Thank\x20you!','character':0x0,'pos':0x1,'emo':0x9,'anim':-0x1,'options':[],'scene':0x100
},{
'no':0x100,'bg':0x2,'dialogue':'The\x20guy\x20waves\x20at\x20you\x20with\x20his\x20back\x20turned.','options':[],'scene':0x101
},{
'no':0x101,'bg':0x2,'dialogue':'He\x20has\x20an\x20odd\x20sense\x20of\x20refinement\x20about\x20him\x20and\x20you\x20could\x20feel\x20your\x20heart\x20flutter\x20at\x20the\x20sight\x20of\x20him.','options':[],'scene':0x102
},{
'no':0x102,'bg':0x2,'dialogue':'Even\x20worse,\x20you\x20felt\x20like\x20you\x20would\x27ve\x20melted\x20against\x20his\x20green\x20eyes.','options':[],'scene':0x103
},{
'no':0x103,'bg':0x2,'dialogue':'*Pant*\x20maincharacter...\x20*pant*','character':0x2,'pos':0x0,'emo':0x4,'anim':-0x1,'options':[],'scene':0x104
},{
'no':0x104,'bg':0x2,'dialogue':'You...\x20ran...\x20so...\x20*pant*\x20fast...','character':0x2,'pos':0x0,'emo':0x4,'anim':-0x1,'options':[],'scene':0x105
},{
'no':0x105,'bg':0x2,'dialogue':'Lisa...\x20I\x20think\x20I\x20just\x20met\x20the\x20most\x20handsome\x20man\x20alive.','character':0x0,'pos':0x1,'emo':0x9,'anim':-0x1,'options':[],'scene':0x106
},{
'no':0x106,'bg':0x2,'dialogue':'Wha-?','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x107
},{
'no':0x107,'bg':0x0,'dialogue':'You\x20and\x20Lisa\x20quickly\x20made\x20your\x20way\x20into\x20the\x20classroom.','options':[],'scene':0x108
},{
'no':0x108,'bg':0x0,'dialogue':'Luckily\x20the\x20professor\x20wasn\x27t\x20in\x20yet,\x20so\x20you\x20were\x20technically...\x20not\x20late.','options':[],'scene':0x109
},{
'no':0x109,'bg':0x1,'dialogue':'*Thwak*','options':[],'scene':0x10a
},{
'no':0x10a,'bg':0x1,'dialogue':'*Thwak*\x20*Thwak*','options':[],'scene':0x10b
},{
'no':0x10b,'bg':0x1,'dialogue':'Please\x20stop!','character':0x2,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x10c
},{
'no':0x10c,'bg':0x1,'dialogue':'Write\x20your\x20number\x20on\x20a\x20paper\x20and\x20throw\x20it\x20over.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x10d
},{
'no':0x10d,'bg':0x1,'dialogue':'What?','character':0x2,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x10e
},{
'no':0x10e,'bg':0x1,'dialogue':'Write.\x20your.\x20number.\x20on.\x20a.\x20paper.\x20and.\x20throw.\x20it.\x20over.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x10f
},{
'no':0x10f,'bg':0x1,'dialogue':'???...\x20Oh.','character':0x2,'pos':0x0,'emo':0x3,'anim':-0x1,'options':[],'scene':0x110
},{
'no':0x110,'bg':0x1,'dialogue':'You\x20see\x20Lisa\x20scribble\x20over\x20a\x20piece\x20of\x20paper\x20and\x20not\x20long\x20after,\x20she\x20throws\x20it\x20over\x20to\x20you.','options':[],'scene':0x111
},{
'no':0x111,'bg':0x1,'dialogue':'Upon\x20recieving\x20the\x20note,\x20you\x20take\x20her\x20number\x20and\x20save\x20it\x20on\x20your\x20phone.','options':[],'scene':0x112
},{
'no':0x112,'bg':0x6,'dialogue':'','options':[{
'text':'Text\x20with\x20Lisa!','scene':0x113,'item1':0x0,'item2':0x0,'action':0x2
}],'scene':0x113
},{
'no':0x113,'bg':0x1,'dialogue':'Miss\x20Smith,\x20is\x20that\x20a\x20mobile\x20phone\x20I\x20spot?','character':0x5,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x114
},{
'no':0x114,'bg':0x1,'dialogue':'Nononono,\x20professor.\x20Of\x20course\x20not!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x115
},{
'no':0x115,'bg':0x1,'dialogue':'I\x20would\x20never!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x116
},{
'no':0x116,'bg':0x1,'dialogue':'Then\x20that\x20conspicuous\x20light\x20beaming\x20from\x20under\x20your\x20desk\x20is\x20NOT\x20a\x20mobile\x20phone?','character':0x5,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x117
},{
'no':0x117,'bg':0x1,'dialogue':'Ah,\x20well,\x20that\x20is--\x20er...','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[{
'text':'Deny','scene':0x118,'item1':0x5,'item2':0x5,'action':-0x1
},{
'text':'Give\x20up','scene':0x119,'item1':0xa,'item2':0x5,'action':-0x1
}],'scene':0x118
},{
'no':0x118,'bg':0x1,'dialogue':'No?','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x11a
},{
'no':0x119,'bg':0x1,'dialogue':'Sorry,\x20professor...','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x11a
},{
'no':0x11a,'bg':0x1,'dialogue':'*Sigh*\x20Very\x20well\x20then,\x20since\x20you\x20are--','character':0x5,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x11b
},{
'no':0x11b,'bg':0x1,'dialogue':'*Knock*\x20*Knock*','options':[],'scene':0x11c,'sfx':0x5
},{
'no':0x11c,'bg':0x1,'dialogue':'Hmm?','character':0x5,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x11d,'sfx':0x6
},{
'no':0x11d,'bg':0x1,'dialogue':'And\x20who\x20might\x20you\x20be?','character':0x5,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x11e
},{
'no':0x11e,'bg':0x1,'dialogue':'We\x27re\x20sorry\x20for\x20barging\x20in\x20like\x20this,\x20however\x20we\x20have\x20business\x20with\x20the\x20student\x20named\x20Chance\x20Norman.','character':0x6,'pos':0x1,'emo':0xa,'anim':-0x1,'options':[],'scene':0x11f
},{
'no':0x11f,'bg':0x1,'dialogue':'Is\x20he\x20in\x20this\x20class?','character':0x6,'pos':0x1,'emo':0xa,'anim':-0x1,'options':[],'scene':0x120
},{
'no':0x120,'bg':0x1,'dialogue':'(With\x20Chance?\x20Oh,\x20is\x20he\x20a\x20delinquent\x20or\x20something?)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x121
},{
'no':0x121,'bg':0x1,'dialogue':'Ah,\x20Chance.\x20Yes.','character':0x5,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x122
},{
'no':0x122,'bg':0x1,'dialogue':'Mr.\x20Norman,\x20come\x20here.','character':0x5,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x123
},{
'no':0x123,'bg':0x1,'dialogue':'...','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x124
},{
'no':0x124,'bg':0x1,'dialogue':'You\x20watch\x20as\x20Chance\x20moves\x20towards\x20the\x20front\x20of\x20the\x20classroom.','options':[],'scene':0x125
},{
'no':0x125,'bg':0x1,'dialogue':'He\x20is\x20clearly\x20unhappy\x20with\x20being\x20called\x20upon\x20but\x20it\x20looks\x20like\x20he\x20knew\x20who\x20the\x20uniformed\x20men\x20were.','options':[],'scene':0x126
},{
'no':0x126,'bg':0x1,'dialogue':'As\x20Chance\x20stood\x20in\x20front\x20of\x20the\x20uniformed\x20men,\x20they\x20started\x20kneeling\x20one\x20by\x20one.','options':[],'scene':0x127
},{
'no':0x127,'bg':0x1,'dialogue':'!!!\x20(What\x27s\x20going\x20on\x20here?)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x128
},{
'no':0x128,'bg':0x1,'dialogue':'Your\x20Royal\x20Highness,\x20Prince\x20Andre\x20Chance\x20Dion\x20Vakovia','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x129
},{
'no':0x129,'bg':0x1,'dialogue':'We\x20come\x20here\x20under\x20the\x20orders\x20of\x20you\x20grandmother,\x20Queen\x20Elizabeth.','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x12a
},{
'no':0x12a,'bg':0x1,'dialogue':'In\x20light\x20of\x20your\x20father\x27s\x20illness,\x20she\x20asks\x20that\x20you\x20return\x20home\x20immediately!','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x12b
},{
'no':0x12b,'bg':0x1,'dialogue':'...I\x20refuse.','character':0x1,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x12c
},{
'no':0x12c,'bg':0x1,'dialogue':'But\x20Prince\x20Andre!','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x12d
},{
'no':0x12d,'bg':0x1,'dialogue':'There,\x20there,\x20Mortimer.\x20','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x12e
},{
'no':0x12e,'bg':0x1,'dialogue':'...','character':0x1,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x12f
},{
'no':0x12f,'bg':0x1,'dialogue':'What\x20the\x20heck...','character':0x7,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x130
},{
'no':0x130,'bg':0x1,'dialogue':'That\x27s\x20the\x20Queen\x20Mother.','character':0x8,'pos':0x1,'emo':0xa,'anim':-0x1,'options':[],'scene':0x131
},{
'no':0x131,'bg':0x1,'dialogue':'No\x20way...\x20so\x20he\x20really\x20is\x20the\x20prince?','character':0x7,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x132
},{
'no':0x132,'bg':0x1,'dialogue':'Grandmother,\x20what\x20are\x20you\x20doing\x20here?','character':0x1,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x133
},{
'no':0x133,'bg':0x1,'dialogue':'Is\x20that\x20any\x20way\x20to\x20greet\x20your\x20old\x20grandmother,\x20boy?','character':0x4,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x134
},{
'no':0x134,'bg':0x1,'dialogue':'Of\x20course.\x20My\x20apologies.','character':0x1,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x135
},{
'no':0x135,'bg':0x1,'dialogue':'Greetings,\x20grandmother.','character':0x1,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x136
},{
'no':0x136,'bg':0x1,'dialogue':'Chance\x20bends\x20slightly\x20as\x20if\x20to\x20bow.','options':[],'scene':0x137
},{
'no':0x137,'bg':0x1,'dialogue':'I\x20knew\x20you\x20would\x20be\x20far\x20too\x20stubborn\x20to\x20listen\x20to\x20Mortimer\x20and\x20his\x20men,\x20so\x20here\x20I\x20am.','character':0x4,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x138
},{
'no':0x138,'bg':0x1,'dialogue':'Was\x20this\x20really\x20necessary?','character':0x1,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x139
},{
'no':0x139,'bg':0x1,'dialogue':'It\x20would\x20be\x20better\x20if\x20we\x20were\x20to\x20talk\x20in\x20private.','character':0x4,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x13a
},{
'no':0x13a,'bg':0x1,'dialogue':'I\x20understand.\x20Please\x20spare\x20me\x20a\x20second\x20to\x20collect\x20my\x20belongings.','character':0x1,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x13b
},{
'no':0x13b,'bg':0x1,'dialogue':'That\x20will\x20not\x20be\x20necessary.','character':0x4,'pos':0x0,'emo':0xe,'anim':-0x1,'options':[],'scene':0x13c
},{
'no':0x13c,'bg':0x1,'dialogue':'Chance\x20stood\x20still\x20for\x20a\x20while\x20before\x20finally\x20moving\x20again.','options':[],'scene':0x13d,'sfx':0x4
},{
'no':0x13d,'bg':0x1,'dialogue':'The\x20noise\x20inside\x20the\x20classroom\x20was\x20so\x20overwhelming\x20to\x20the\x20point\x20that\x20even\x20you\x20couldn\x27t\x20hear\x20a\x20single\x20thing','options':[],'scene':0x13e,'sfx':0x4
},{
'no':0x13e,'bg':0x1,'dialogue':'that\x20they\x20were\x20talking\x20about.','options':[],'scene':0x13f,'sfx':0x4
},{
'no':0x13f,'bg':0x1,'dialogue':'But\x20it\x27s\x20obvious\x20that\x20Chance\x20was\x20upset\x20about\x20something.','options':[],'scene':0x140,'sfx':0x4
},{
'no':0x140,'bg':0x1,'dialogue':'Meanwhile\x20the\x20students\x20just\x20got\x20louder\x20and\x20louder.\x20You\x20could\x20hear\x20everything\x20from\x20cheering,\x20to\x20crying','options':[],'scene':0x141,'sfx':0x4
},{
'no':0x141,'bg':0x1,'dialogue':'every\x20shutter\x20of\x20the\x20camera.\x20There\x20was\x20too\x20much\x20going\x20on\x20and\x20just\x20as\x20quickly\x20as\x20the\x20royal\x20entourage\x20came,\x20they\x20left','options':[],'scene':0x142,'sfx':0x4
},{
'no':0x142,'bg':0x1,'dialogue':'taking\x20Chance\x20along\x20with\x20them.','options':[],'scene':0x143,'sfx':0x4
},{
'no':0x143,'bg':0x1,'dialogue':'Without\x20a\x20second\x20to\x20spare,\x20the\x20students\x20followed\x20them\x20outside.\x20All\x20except\x20for\x20you,\x20Lisa\x20and','options':[],'scene':0x144
},{
'no':0x144,'bg':0x1,'dialogue':'a\x20few\x20other\x20students\x20who\x20didn\x27t\x20seem\x20all\x20that\x20interested\x20in\x20what\x20was\x20happening.','options':[],'scene':0x145
},{
'no':0x145,'bg':0x1,'dialogue':'You\x20couldn\x27t\x20help\x20but\x20feel\x20intrigued\x20when\x20you\x20heard\x20the\x20blades\x20of\x20a\x20helicopter\x20shredding\x20through\x20the\x20wind.','options':[],'scene':0x146,'sfx':-0x1
},{
'no':0x146,'bg':0x1,'dialogue':'Looking\x20out\x20the\x20window,\x20you\x20see\x20Chance\x20staring\x20back\x20at\x20the\x20school\x20almost\x20as\x20if\x20yearning.','options':[],'scene':0x147
},{
'no':0x147,'bg':0x1,'dialogue':'Then\x20with\x20one\x20last\x20look,\x20he\x20turned\x20back\x20and\x20entered\x20the\x20helicopter.','options':[],'scene':0x148
},{
'no':0x148,'bg':0x1,'dialogue':'And\x20before\x20you\x20knew\x20it,\x20the\x20riot\x20and\x20frenzy\x20had\x20also\x20died\x20down.','options':[],'scene':0x149
},{
'no':0x149,'bg':0x1,'dialogue':'What\x20just\x20happened?','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x14b
},{
'no':0x14b,'bg':0x6,'dialogue':'','options':[{
'text':'Text\x20with\x20Lisa!','scene':0x14c,'item1':0x0,'item2':0x0,'action':0x2
}],'scene':0x14c
},{
'no':0x14c,'bg':0x0,'dialogue':'You\x20put\x20the\x20phone\x20down\x20and\x20switch\x20on\x20the\x20TV.','options':[],'scene':0x14d,'sfx':-0x1
},{
'no':0x14d,'bg':0x8,'dialogue':'A\x20prince,\x20huh?','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x14e
},{
'no':0x14e,'bg':0x8,'dialogue':'He\x20looked\x20so\x20sad.','character':0x0,'pos':0x1,'emo':0x3,'anim':-0x1,'options':[],'scene':0x14f
},{
'no':0x14f,'bg':0x8,'dialogue':'Well,\x20not\x20my\x20business.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x150
},{
'no':0x150,'bg':0x8,'dialogue':'WHAT\x20is\x20my\x20business\x20though\x20is\x20this\x20tub\x20of\x20strawberry\x20ice\x20cream!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x151
},{
'no':0x151,'bg':0x8,'dialogue':'You\x20begin\x20eating\x20your\x20ice\x20cream\x20while\x20flipping\x20through\x20the\x20channels.','options':[],'scene':0x152
},{
'no':0x152,'bg':0x8,'dialogue':'By\x20chance\x20you\x20land\x20on\x20the\x20news\x20and\x20immediately\x20saw\x20Chance\x27s\x20name\x20on\x20the\x20headlines.','options':[],'scene':0x153
},{
'no':0x153,'bg':0x8,'dialogue':'Unable\x20to\x20resist,\x20you\x20continue\x20watching\x20as\x20the\x20news\x20anchor\x20comments\x20on\x20what\x20was\x20happening.','options':[],'scene':0x154
},{
'no':0x154,'bg':0x8,'dialogue':'And\x20here\x20we\x20have\x20the\x20crowned\x20prince\x20of\x20Vakovia,\x20Prince\x20Andre\x20Chance\x20Dion\x20Vakovia.','character':0x9,'pos':0x0,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x155
},{
'no':0x155,'bg':0x8,'dialogue':'He\x27s\x20been\x20keeping\x20a\x20low\x20profile\x20at\x20a\x20school\x20on\x20the\x20outskirts\x20of\x20the\x20kingdom\x20and\x20I\x27m\x20sure\x20that\x20all','character':0x9,'pos':0x0,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x156
},{
'no':0x156,'bg':0x8,'dialogue':'of\x20his\x20ex-classmates\x20were\x20in\x20shock\x20after\x20the\x20Queen\x20Mother\x20herself\x20went\x20to\x20fetch\x20him!','character':0x9,'pos':0x0,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x157
},{
'no':0x157,'bg':0x8,'dialogue':'I\x20know\x20I\x27d\x20be\x20Shock\x20if\x20I\x20was\x20there!','character':0x9,'pos':0x0,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x158
},{
'no':0x158,'bg':0x8,'dialogue':'The\x20reason\x20for\x20his\x20abrupt\x20return\x20seems\x20to\x20have\x20something\x20to\x20do\x20with\x20the\x20King\x27s\x20illness,\x20but\x20even\x20more\x20surprising','character':0x9,'pos':0x0,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x159
},{
'no':0x159,'bg':0x8,'dialogue':'is\x20the\x20fact\x20that\x20he\x20seems\x20to\x20have\x20already\x20chosen\x20a\x20bride\x20and\x20would\x20be\x20princess!','character':0x9,'pos':0x0,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x15a
},{
'no':0x15a,'bg':0x8,'dialogue':'The\x20Prince\x20sure\x20does\x20ticks\x20off\x20his\x20to-do\x20list\x20in\x20quite\x20a\x20whirlwind!','character':0x9,'pos':0x0,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x15b
},{
'no':0x15b,'bg':0x8,'dialogue':'Marrying\x20already?!\x20Isn\x27t\x20he\x20a\x20little\x20young?\x20','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x15c
},{
'no':0x15c,'bg':0x8,'dialogue':'I\x20guess\x20royals\x20have\x20it\x20rough,\x20huh?','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x15d
},{
'no':0x15d,'bg':0x8,'dialogue':'The\x20most\x20likely\x20candidate\x20would\x20be\x20Princess\x20Suzette\x20from\x20the\x20neighboring\x20country!\x20And\x20that\x20is\x20what\x20everyone\x20is\x20banking\x20on.','character':0x9,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x15e
},{
'no':0x15e,'bg':0x8,'dialogue':'But\x20I\x20guess\x20we\x27ll\x20know\x20in\x20just\x20a\x20few\x20seconds\x20as\x20the\x20Prince\x20takes\x20the\x20podium.','character':0x9,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x15f
},{
'no':0x15f,'bg':0x8,'dialogue':'Good\x20evening,\x20everyone.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x160
},{
'no':0x160,'bg':0x8,'dialogue':'I\x27m\x20sure\x20you\x27re\x20all\x20wondering\x20why\x20my\x20ascension\x20has\x20been\x20pushed\x20forward,\x20and\x20I\x27m\x20sure\x20that\x20all\x20of\x20you\x20are\x20aware','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x161
},{
'no':0x161,'bg':0x8,'dialogue':'that\x20my\x20father\x20has\x20been\x20ill\x20of\x20health\x20as\x20of\x20late.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x162
},{
'no':0x162,'bg':0x8,'dialogue':'It\x20has\x20come\x20to\x20a\x20point\x20that\x20he\x20wishes\x20to\x20retire\x20from\x20his\x20duties\x20and\x20as\x20such,\x20I\x20am\x20being\x20called\x20upon\x20to\x20take\x20the\x20throne.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x163
},{
'no':0x163,'bg':0x8,'dialogue':'Loud\x20cheers\x20could\x20be\x20heard\x20from\x20the\x20TV.','options':[],'scene':0x164
},{
'no':0x164,'bg':0x8,'dialogue':'I\x20know\x20that\x20a\x20lot\x20of\x20you\x20are\x20looking\x20forward\x20towards\x20the\x20union\x20between\x20Vakovia\x20and\x20the\x20neighboring\x20country\x20of\x20Lancaster.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x165
},{
'no':0x165,'bg':0x8,'dialogue':'I\x20will\x20answer\x20both\x20of\x20these\x20lingering\x20questions\x20today.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x166
},{
'no':0x166,'bg':0x8,'dialogue':'First,\x20you\x20will\x20be\x20glad\x20to\x20know\x20that\x20my\x20father,\x20King\x20Adelbert\x20II\x20is\x20steadily\x20recovering\x20and\x20will\x20be\x20around\x20for\x20years\x20to\x20come.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x167
},{
'no':0x167,'bg':0x8,'dialogue':'Second,\x20unfortunately,\x20you\x20will\x20not\x20see\x20a\x20union\x20between\x20Vakovia\x20and\x20Lancaster.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x168
},{
'no':0x168,'bg':0x8,'dialogue':'Though\x20we\x20will\x20remain\x20in\x20friendly\x20relations,\x20a\x20marriage\x20between\x20the\x20houses\x20is\x20not\x20set\x20to\x20happen\x20for\x20I\x20have\x20already','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x169
},{
'no':0x169,'bg':0x8,'dialogue':'been\x20promised\x20to\x20another.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x16a
},{
'no':0x16a,'bg':0x8,'dialogue':'!!!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x16b
},{
'no':0x16b,'bg':0x8,'dialogue':'Oh\x20ho.\x20I\x20wonder\x20who\x20the\x20lucky\x20girl\x20is.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x16c
},{
'no':0x16c,'bg':0x8,'dialogue':'Still,\x20I\x20gotta\x20admit\x20that\x27s\x20one\x20gutsy\x20prince.\x20He\x27s\x20going\x20against\x20expectations\x20for\x20his\x20true\x20love.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x16d
},{
'no':0x16d,'bg':0x8,'dialogue':'How\x20romantic.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x16e
},{
'no':0x16e,'bg':0x8,'dialogue':'The\x20woman\x20who\x20is\x20to\x20be\x20the\x20new\x20crowned\x20princess\x20and\x20my\x20bride\x20is\x20none\x20other\x20than...','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x16f
},{
'no':0x16f,'bg':0x8,'dialogue':'Miss\x20maincharacter\x20Smith!','character':0x1,'pos':0x0,'emo':0x6,'anim':-0x1,'options':[],'scene':0x170
},{
'no':0x170,'bg':0x8,'dialogue':'...','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x171
},{
'no':0x171,'bg':0x8,'dialogue':'You\x20sat\x20there\x20mouth\x20wide\x20open\x20as\x20your\x20spoon\x20full\x20of\x20ice\x20cream\x20dropped\x20from\x20your\x20hand\x20and\x20on\x20your\x20leg.','options':[],'scene':0x172,'sfx':0x0
},{
'no':0x172,'bg':0x8,'dialogue':'Not\x20even\x20the\x20coldness\x20of\x20the\x20ice\x20cream,\x20nor\x20the\x20loud\x20cheering\x20on\x20the\x20TV\x20could\x20snap\x20you\x20our\x20of\x20your\x20shock.','options':[],'scene':0x173,'sfx':0x1
},{
'no':0x173,'bg':0x8,'dialogue':'...','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x174,'bgPanning':0x0
},{
'no':0x174,'bg':0x8,'dialogue':'...','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x175,'bgPanning':0x1
},{
'no':0x175,'bg':0x8,'dialogue':'SAY\x20WHAT?!','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x176,'shaking':0x1
},{
'no':0x176,'bg':-0x1,'dialogue':'','options':[{
'text':'Back\x20To\x20Menu','scene':0x177,'item1':0x0,'item2':0x0,'action':0x0
}],'scene':0x177
}]
},{
'title':'Chapter\x202','intro':'Blessings\x20in\x20disguise\x20or\x20just\x20plain\x20disaster,\x20maincharacter\x20was\x20chosen\x20by\x20the\x20prince\x20as\x20his\x20new\x20bride\x20to\x20be.\x20Now\x20she\x27ll\x20be\x20acquainted\x20with\x20the\x20prince,\x20whether\x20she\x20wants\x20it\x20or\x20not.','replayCost':0xa,'endSceneNo':0x127,'data':[{
'no':0x1,'bg':0x8,'dialogue':'The\x20woman\x20who\x20is\x20to\x20be\x20the\x20new\x20crowned\x20princess\x20and\x20my\x20bride\x20is\x20none\x20other\x20than...','character':0x1,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2
},{
'no':0x2,'bg':0x8,'dialogue':'Miss\x20maincharacter\x20Smith!','character':0x1,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x4
},{
'no':0x4,'bg':0x0,'dialogue':'Ouch!','character':0x0,'pos':0x1,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x5
},{
'no':0x5,'bg':0x5,'dialogue':'Huh?','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[{
'text':'Look\x20around','scene':0x6,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x6
},{
'no':0x6,'bg':0x5,'dialogue':'','character':0x0,'pos':0x1,'emo':-0x1,'anim':-0x1,'options':[],'scene':0x7,'bgPanning':0x0
},{
'no':0x7,'bg':0x5,'dialogue':'Phew.\x20Of\x20course,\x20it\x20was\x20just\x20a\x20dream.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x8,'bgPanning':0x1
},{
'no':0x8,'bg':0x5,'dialogue':'Geez.\x20I\x20got\x20myself\x20all\x20worked\x20up\x20so\x20early\x20in\x20the\x20morning.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x9
},{
'no':0x9,'bg':0x5,'dialogue':'*Yawn*','character':0x0,'pos':0x1,'emo':0x2,'anim':-0x1,'options':[],'scene':0xa
},{
'no':0xa,'bg':0x5,'dialogue':'What\x20time\x20is\x20it...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[{
'text':'Reach\x20for\x20your\x20phone','scene':0xb,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0xb
},{
'no':0xb,'bg':0x5,'dialogue':'6\x20AM?\x20Wow...\x20it\x27s\x20still\x20so\x20early.','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xc
},{
'no':0xc,'bg':0x5,'dialogue':'It\x27s\x20probably\x20not\x20a\x20good\x20idea\x20to\x20go\x20back\x20to\x20sleep\x20now.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd
},{
'no':0xd,'bg':0x5,'dialogue':'If\x20I\x20do,\x20I\x20might\x20wake\x20up\x20too\x20late...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xe
},{
'no':0xe,'bg':0x5,'dialogue':'What\x20should\x20I\x20do?','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[{
'text':'Make\x20breakfast','scene':0xf,'item1':0x5,'item2':0x5,'action':-0x1
},{
'text':'Study\x20a\x20bit','scene':0x11,'item1':0x5,'item2':0x5,'action':-0x1
}],'scene':0xf
},{
'no':0xf,'bg':0x5,'dialogue':'I\x20guess\x20I\x27ll\x20just\x20make\x20breakfast...','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x10
},{
'no':0x10,'bg':0x5,'dialogue':'Or\x20so\x20I\x27d\x20like\x20to\x20say\x20but...\x20I\x27d\x20probably\x20end\x20up\x20making\x20burnt\x20food.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x11
},{
'no':0x11,'bg':0x5,'dialogue':'Yeah,\x20I\x20should\x20study\x20instead.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x12
},{
'no':0x12,'bg':0x5,'dialogue':'I\x27m\x20not\x20that\x20smart\x20so\x20I\x20should\x20at\x20least\x20put\x20some\x20effort\x20in\x20it.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x13
},{
'no':0x13,'bg':-0x1,'dialogue':'Study\x20which\x20subject?','options':[{
'text':'Math','scene':0x14,'item1':0x3,'item2':0x3,'action':-0x1
},{
'text':'Chemistry','scene':0x18,'item1':0x3,'item2':0x3,'action':-0x1
}],'scene':0x14
},{
'no':0x14,'bg':0x5,'dialogue':'Bah.\x20Math...','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x15
},{
'no':0x15,'bg':0x5,'dialogue':'I\x20really\x20hate\x20it,\x20but\x20I\x20guess\x20I\x20have\x20to.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x16
},{
'no':0x16,'bg':0x5,'dialogue':'You\x20spent\x20a\x20good\x20hour\x20learning\x20your\x20Xs\x20and\x20Ys...','options':[],'scene':0x17
},{
'no':0x17,'bg':0x5,'dialogue':'The\x20math\x20type,\x20not\x20the\x20teenage\x20woe\x20ones.','options':[],'scene':0x21
},{
'no':0x18,'bg':0x5,'dialogue':'Chemistry,\x20huh...\x20I\x20love\x20this\x20subject.\x20','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x19
},{
'no':0x19,'bg':0x5,'dialogue':'You\x20immediately\x20sat\x20down\x20and\x20started\x20reading\x20your\x20school\x20book...','options':[],'scene':0x1a
},{
'no':0x1a,'bg':0x5,'dialogue':'Hmmm...\x20I\x20see.\x20','character':0x0,'pos':0x1,'emo':0xe,'anim':-0x1,'options':[],'scene':0x1b
},{
'no':0x1b,'bg':0x5,'dialogue':'So\x20if\x20I\x20expand\x20this\x20formula\x20for\x20Sodium\x20Bicarbonate\x20it\x20turns\x20into\x20something\x20like...','character':0x0,'pos':0x1,'emo':0xe,'anim':-0x1,'options':[],'scene':0x1c
},{
'no':0x1c,'bg':0x5,'dialogue':'NaHCO3!\x0d\x0a','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x1d
},{
'no':0x1d,'bg':0x5,'dialogue':'Let\x27s\x20see.','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x1e,'sfx':0x13
},{
'no':0x1e,'bg':0x5,'dialogue':'Yup!\x20I\x20got\x20the\x20right\x20answer!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x1f
},{
'no':0x1f,'bg':0x5,'dialogue':'...','options':[],'scene':0x20,'sfx':0x14
},{
'no':0x20,'bg':0x5,'dialogue':'Oh!\x20I\x20got\x20so\x20absorbed\x20in\x20studying\x20that\x20I\x20didn\x27t\x20notice\x20the\x20time.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x21
},{
'no':0x21,'bg':0x5,'dialogue':'I\x20guess\x20I\x20should\x20start\x20getting\x20ready\x20for\x20school.\x0aWhat\x20should\x20I\x20wear\x20today?','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[{
'text':'Change\x20appearance','scene':0x25,'item1':0x0,'item2':0x0,'action':0x1
}],'scene':0x25
},{
'no':0x25,'bg':0x5,'dialogue':'Not\x20bad,\x20even\x20if\x20I\x20do\x20say\x20so\x20myself!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x26
},{
'no':0x26,'bg':0x5,'dialogue':'That\x27s\x20odd.\x20Mom\x27s\x20not\x20screeching\x20her\x20throat\x20out.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x27
},{
'no':0x27,'bg':0x5,'dialogue':'She\x20probably\x20had\x20a\x20late\x20night\x20in...\x20maybe\x20I\x20should\x20just\x20commute.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[{
'text':'Wake\x20Mom','scene':0x28,'item1':0xa,'item2':0xa,'action':-0x1
},{
'text':'Sneak\x20out','scene':0x37,'item1':0x5,'item2':0x5,'action':-0x1
}],'scene':0x28
},{
'no':0x28,'bg':0x5,'dialogue':'HEY\x20MOOOOOOOOOOOOOOM!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x29
},{
'no':0x29,'bg':0x0,'dialogue':'You\x20knocked\x20on\x20your\x20Mom\x27s\x20door\x20and\x20asked\x20her\x20to\x20take\x20you\x20to\x20school.','options':[],'scene':0x2a
},{
'no':0x2a,'bg':0x0,'dialogue':'It\x20took\x20a\x20while\x20but\x20she\x20finally\x20got\x20ready\x20and\x20drove\x20you\x20there.','options':[],'scene':0x2b,'sfx':0xe
},{
'no':0x2b,'bg':0x3,'dialogue':'Sigh...','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2c
},{
'no':0x2c,'bg':0x3,'dialogue':'You\x20look\x20over\x20towards\x20your\x20mom\x20and\x20she\x20definitely\x20looks\x20tired.','options':[],'scene':0x2d
},{
'no':0x2d,'bg':0x3,'dialogue':'(Maybe\x20I\x20shouldn\x27t\x20have\x20asked\x20her\x20to\x20drive\x20me\x20to\x20school.)','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2e
},{
'no':0x2e,'bg':0x3,'dialogue':'(She\x20looks\x20terrible...\x20I\x20kind\x20of\x20feel\x20bad\x20now.)','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x2f
},{
'no':0x2f,'bg':0x3,'dialogue':'What\x27s\x20wrong?','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Quickly\x20look\x20away','scene':0x30,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x30
},{
'no':0x30,'bg':0x3,'dialogue':'Nothing!','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x31
},{
'no':0x31,'bg':0x3,'dialogue':'(Bah!\x20She\x20caught\x20me.\x20I\x27d\x20rather\x20be\x20dead\x20than\x20admit\x20I\x27m\x20worried.)','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x32
},{
'no':0x32,'bg':0x3,'dialogue':'I\x20see.','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x33
},{
'no':0x33,'bg':0x3,'dialogue':'Well,\x20we\x27re\x20here.\x20Have\x20fun\x20at\x20school,\x20Goose.','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x34
},{
'no':0x34,'bg':0x3,'dialogue':'Mom!\x20I\x20told\x20you\x20not\x20to\x20call\x20me\x20that!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x35
},{
'no':0x35,'bg':0x3,'dialogue':'Right,\x20right.','character':0x3,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x36
},{
'no':0x36,'bg':0x3,'dialogue':'Geez!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x57,'sfx':0xb
},{
'no':0x37,'bg':0x9,'dialogue':'You\x20decided\x20to\x20let\x20your\x20mom\x20rest\x20and\x20commute\x20to\x20school\x20instead.','options':[],'scene':0x38
},{
'no':0x38,'bg':0x9,'dialogue':'Urk...','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x39,'bgPanning':0x0
},{
'no':0x39,'bg':0x9,'dialogue':'Maybe\x20this\x20wasn\x27t\x20such\x20a\x20good\x20idea...','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x3a,'bgPanning':0x1
},{
'no':0x3a,'bg':0x9,'dialogue':'I...\x20have\x20no\x20idea\x20where\x20I\x20am.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x3b
},{
'no':0x3b,'bg':0x9,'dialogue':'I\x27ll\x20be\x20late\x20if\x20I\x20don\x27t\x20do\x20something\x20quick.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[{
'text':'Walk\x20around\x20a\x20bit\x20more.','scene':0x3c,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x3c
},{
'no':0x3c,'bg':0x9,'dialogue':'Hmm,\x20maybe\x20I\x20should\x20go...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[{
'text':'Left','scene':0x3d,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'Right','scene':0x3d,'item1':0x3,'item2':0x3,'action':-0x1
}],'scene':0x3d
},{
'no':0x3d,'bg':0x0,'dialogue':'You\x20continued\x20walking.','options':[],'scene':0x3e,'sfx':0x8
},{
'no':0x3e,'bg':0x9,'dialogue':'Huh?!\x20This\x20looks\x20like\x20the\x20same\x20street\x20as\x20before!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x3f
},{
'no':0x3f,'bg':0x9,'dialogue':'That\x20was\x20obviously\x20the\x20wrong\x20way\x20then!\x20So\x20I\x27ll\x20just\x20go...','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[{
'text':'Left','scene':0x40,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'Right','scene':0x40,'item1':0x2,'item2':0x2,'action':-0x1
}],'scene':0x40
},{
'no':0x40,'bg':0x0,'dialogue':'You\x20continued\x20walking\x20again.','options':[],'scene':0x41,'sfx':0x8
},{
'no':0x41,'bg':0x9,'dialogue':'N-no\x20way...\x20I\x27m\x20back\x20here\x20again?','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x42
},{
'no':0x42,'bg':0x9,'dialogue':'Is\x20this\x20some\x20sort\x20of\x20magical\x20RPG\x20where\x20there\x27s\x20a\x20magical\x20road\x20or\x20something?!','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x43,'shaking':0x1
},{
'no':0x43,'bg':0x9,'dialogue':'Maybe\x20I\x27ll\x20starve\x20and\x20die\x20out\x20here\x20and\x20I\x27ll\x20never\x20be\x20able\x20to-','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x44
},{
'no':0x44,'bg':0x9,'dialogue':'You\x20sure\x20are\x20energetic\x20in\x20the\x20morning.','character':0x6,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x45
},{
'no':0x45,'bg':0x9,'dialogue':'Huh?!\x20I\x27m\x20busy\x20lamenting\x20my\x20unfortunate\x20and\x20untimely\x20death\x20here.','character':0x0,'pos':0x1,'emo':0x5,'anim':-0x1,'options':[],'scene':0x46
},{
'no':0x46,'bg':0x9,'dialogue':'Besides\x20who\x20are\x20you\x20to-','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x47
},{
'no':0x47,'bg':0x9,'dialogue':'You\x20turn\x20around\x20to\x20identify\x20who\x27s\x20scolding\x20you.','options':[],'scene':0x48
},{
'no':0x48,'bg':0x9,'dialogue':'Please,\x20stop\x20fooling\x20around\x20or\x20you\x27ll\x20be\x20late.','character':0x2,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x49
},{
'no':0x49,'bg':0x9,'dialogue':'O-oh!\x20Lisa!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[{
'text':'Rush\x20her','scene':0x4a,'item1':0x3,'item2':0x3,'action':-0x1
},{
'text':'Approach\x20her\x20calmly','scene':0x4e,'item1':0x5,'item2':0x5,'action':-0x1
}],'scene':0x4a
},{
'no':0x4a,'bg':0x9,'dialogue':'You\x20acted\x20on\x20instict\x20and\x20ran\x20towards\x20Lisa,\x20nearly\x20tackling\x20her\x20small\x20frame\x20to\x20the\x20floor.','options':[],'scene':0x4b
},{
'no':0x4b,'bg':0x9,'dialogue':'H-hey!\x20That\x20hurts!','character':0x2,'pos':0x0,'emo':0x6,'anim':-0x1,'options':[],'scene':0x4c,'shaking':0x1
},{
'no':0x4c,'bg':0x9,'dialogue':'Lisa!','character':0x0,'pos':0x1,'emo':0x5,'anim':-0x1,'options':[],'scene':0x4d
},{
'no':0x4d,'bg':0x9,'dialogue':'Please,\x20let\x20me\x20go.\x20This\x20is\x20inappropriate\x20public\x20conduct!','character':0x2,'pos':0x0,'emo':0x6,'anim':-0x1,'options':[],'scene':0x4e
},{
'no':0x4e,'bg':0x9,'dialogue':'You\x20decided\x20to\x20approach\x20Lisa\x20in\x20a\x20more\x20civilized\x20way.','options':[],'scene':0x4f
},{
'no':0x4f,'bg':0x9,'dialogue':'Lisa,\x20you\x27re\x20my\x20savior.\x20I\x20thought\x20I\x27d\x20die\x20all\x20alone\x20out\x20here\x20because\x20of\x20this\x20magical\x20road!','character':0x0,'pos':0x1,'emo':0x5,'anim':-0x1,'options':[],'scene':0x50
},{
'no':0x50,'bg':0x9,'dialogue':'Magical\x20road?','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x51
},{
'no':0x51,'bg':0x9,'dialogue':'Are\x20you\x20a\x20videogame\x20addict\x20or\x20something?','character':0x2,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x52
},{
'no':0x52,'bg':0x9,'dialogue':'This\x20road\x20is\x20sort\x20of\x20a\x20roundabout,\x20but\x20you\x27ll\x20find\x20an\x20exit\x20near\x20that\x20store\x20over\x20there.','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x53
},{
'no':0x53,'bg':0x9,'dialogue':'Oh!\x20I\x20get\x20it\x20now!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x54
},{
'no':0x54,'bg':0x9,'dialogue':'Come\x20on.\x20I\x27ll\x20show\x20you\x20the\x20path\x20so\x20you\x20don\x27t\x20get\x20lost\x20next\x20time.\x20','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Nod','scene':0x55,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x55
},{
'no':0x55,'bg':0x9,'dialogue':'All\x20right!\x20Thanks!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x56
},{
'no':0x56,'bg':0x0,'dialogue':'You\x20follow\x20Lisa\x20to\x20school\x20and\x20arrive\x20at\x20school\x20with\x20time\x20to\x20spare.','options':[],'scene':0x57
},{
'no':0x57,'bg':0x2,'dialogue':'Tsk...\x20Damn\x20it.\x20I\x20lost\x20my\x20temper\x20again.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x58
},{
'no':0x58,'bg':0x2,'dialogue':'Hmm...','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x59
},{
'no':0x59,'bg':0x2,'dialogue':'SIIIIIIIIIIIIIIIIIIIIIIIIIGH.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x5a
},{
'no':0x5a,'bg':0x2,'dialogue':'Why\x20do\x20you\x20look\x20so\x20glum\x20in\x20the\x20morning?','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x5b
},{
'no':0x5b,'bg':0x2,'dialogue':'Oh,\x20Lisa!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x5c
},{
'no':0x5c,'bg':0x2,'dialogue':'Good\x20morning!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x5d
},{
'no':0x5d,'bg':0x2,'dialogue':'O-oh...\x20Good\x20morning...','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x5e
},{
'no':0x5e,'bg':0x2,'dialogue':'(Wow...\x20her\x20mood\x20can\x20do\x20a\x20total\x20180.\x20Look\x20at\x20that\x20smile.)','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x5f
},{
'no':0x5f,'bg':0x2,'dialogue':'Ah,\x20it\x27s\x20nothing.\x20Just\x20some\x20stuff\x20with\x20my\x20mom,\x20don\x27t\x20worry\x20about\x20it!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x60
},{
'no':0x60,'bg':0x2,'dialogue':'I\x20see...','character':0x2,'pos':0x0,'emo':0x4,'anim':-0x1,'options':[],'scene':0x61
},{
'no':0x61,'bg':0x2,'dialogue':'Speaking\x20of\x20which...\x20what\x27s\x20your\x20full\x20name?','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x62
},{
'no':0x62,'bg':0x2,'dialogue':'Hmm?\x20Why\x20do\x20you\x20ask?','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x63
},{
'no':0x63,'bg':0x2,'dialogue':'No\x20reason\x20in\x20particular.\x20You\x20don\x27t\x20have\x20to\x20say\x20it\x20if\x20you\x20don\x27t\x20want\x20to.','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x64
},{
'no':0x64,'bg':0x2,'dialogue':'Eh...\x20it\x27s\x20not\x20like\x20I\x27m\x20hiding\x20it\x20or\x20anything,\x20I\x20was\x20just\x20curious.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x65
},{
'no':0x65,'bg':0x2,'dialogue':'Oh.','character':0x2,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x66
},{
'no':0x66,'bg':0x2,'dialogue':'maincharacter\x20Smith!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x67
},{
'no':0x67,'bg':0x2,'dialogue':'Pleased\x20to\x20formally\x20meet\x20you,\x20I\x20guess?','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x68
},{
'no':0x68,'bg':0x2,'dialogue':'Ah,\x20so\x20that\x27s\x20your\x20full\x20name.\x20Of\x20course,\x20pleased\x20to\x20meet\x20you\x20t―','character':0x2,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x69
},{
'no':0x69,'bg':0x2,'dialogue':'...!','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x6a,'shaking':0x1
},{
'no':0x6a,'bg':0x2,'dialogue':'maincharacter\x20Smith?!','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x6b
},{
'no':0x6b,'bg':0x2,'dialogue':'Yup!\x20','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x6c
},{
'no':0x6c,'bg':0x2,'dialogue':'Is\x20it\x20that\x20surprising?\x20I\x20mean...\x20I\x20don\x27t\x20think\x20my\x20surname\x20is\x20that\x20unsual\x20or\x20anything...','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x6d
},{
'no':0x6d,'bg':0x2,'dialogue':'You\x27re...\x20completely\x20missing\x20the\x20point\x20here...','character':0x2,'pos':0x0,'emo':0xc,'anim':-0x1,'options':[],'scene':0x6e
},{
'no':0x6e,'bg':0x2,'dialogue':'Huh?','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x6f
},{
'no':0x6f,'bg':0x2,'dialogue':'You\x20suddenly\x20started\x20hearing\x20people\x20chattering\x20around\x20you.','options':[],'scene':0x70,'sfx':0x15
},{
'no':0x70,'bg':0x2,'dialogue':'I\x20think...\x20you\x27ll\x20find\x20out\x20soon\x20enough.','character':0x2,'pos':0x0,'emo':0x4,'anim':-0x1,'options':[],'scene':0x71
},{
'no':0x71,'bg':0x2,'dialogue':'Hey,\x20you\x27re\x20maincharacter\x20Smith,\x20right?','character':0x7,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x72
},{
'no':0x72,'bg':0x2,'dialogue':'Huh?\x20Oh...\x20yeah.','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x73
},{
'no':0x73,'bg':0x2,'dialogue':'Whoa...\x20it\x27s\x20really\x20her.\x20OMG.','character':0x8,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x74
},{
'no':0x74,'bg':0x2,'dialogue':'She\x20kinda\x20looks\x20plain,\x20doesn\x27t\x20she?','character':0x7,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x75
},{
'no':0x75,'bg':0x2,'dialogue':'Yeah!\x20Totally!','character':0x8,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x76
},{
'no':0x76,'bg':0x2,'dialogue':'(I\x20can\x20hear\x20you...)','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x77
},{
'no':0x77,'bg':0x2,'dialogue':'The\x20chatter\x20starts\x20growing\x20louder\x20as\x20more\x20people\x20crowd\x20around\x20you.','options':[],'scene':0x78
},{
'no':0x78,'bg':0x2,'dialogue':'This\x20is\x20really\x20bad...','character':0x2,'pos':0x0,'emo':0x4,'anim':-0x1,'options':[],'scene':0x79
},{
'no':0x79,'bg':0x2,'dialogue':'Hey,\x20let\x27s\x20get\x20out\x20of\x20here.','character':0x2,'pos':0x0,'emo':0x4,'anim':-0x1,'options':[],'scene':0x7a
},{
'no':0x7a,'bg':0x2,'dialogue':'Ah,\x20yeah.','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x7b
},{
'no':0x7b,'bg':0x2,'dialogue':'Hey,\x20can\x20you\x20excuse\x20us?\x20We\x27ve\x20got\x20class\x20to\x20go\x20to.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x7c
},{
'no':0x7c,'bg':0x2,'dialogue':'The\x20students\x20don\x27t\x20seem\x20to\x20care\x20about\x20what\x20you\x20say.','options':[],'scene':0x7d
},{
'no':0x7d,'bg':0x2,'dialogue':'They\x20just\x20continue\x20asking\x20you\x20random\x20questions.\x20','options':[],'scene':0x7e
},{
'no':0x7e,'bg':0x2,'dialogue':'What\x20do\x20you\x20do?','options':[{
'text':'Shout\x20at\x20them','scene':0x7f,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'Run\x20for\x20it','scene':0x7f,'item1':0x4,'item2':0x4,'action':-0x1
}],'scene':0x7f
},{
'no':0x7f,'bg':0x2,'dialogue':'HEY!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x80
},{
'no':0x80,'bg':0x2,'dialogue':'Students!\x20PLEASE!','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x81,'shaking':0x1
},{
'no':0x81,'bg':0x2,'dialogue':'The\x20crowd\x20suddenly\x20goes\x20silent.','options':[],'scene':0x82
},{
'no':0x82,'bg':0x2,'dialogue':'You\x27re\x20here\x20to\x20study,\x20not\x20to\x20involve\x20yourself\x20in\x20pointless\x20gossip.','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x83
},{
'no':0x83,'bg':0x2,'dialogue':'Stop\x20selfishly\x20inconveniencing\x20everyone!','character':0x6,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x84
},{
'no':0x84,'bg':0x2,'dialogue':'The\x20crowd\x20slowly\x20thinned\x20and\x20eventually\x20the\x20hallway\x20was\x20passable\x20again.','options':[],'scene':0x85
},{
'no':0x85,'bg':0x2,'dialogue':'You\x20look\x20for\x20the\x20person\x20who\x20scolded\x20the\x20students\x20and\x20find\x20that\x20it\x27s\x20your\x20professor.','options':[],'scene':0x86
},{
'no':0x86,'bg':0x2,'dialogue':'Uhm.\x20Thanks\x20for\x20the\x20help,\x20Prof.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x87
},{
'no':0x87,'bg':0x2,'dialogue':'The\x20professor\x20doesn\x27t\x20reply\x20to\x20you\x20and\x20instead\x20stares\x20at\x20you,\x20then\x20Lisa.','options':[],'scene':0x88
},{
'no':0x88,'bg':0x2,'dialogue':'Ms.\x20Lisa\x20Thompson,\x20you\x20may\x20return\x20to\x20class.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x89
},{
'no':0x89,'bg':0x2,'dialogue':'As\x20for\x20you\x20maincharacter\x20Smith.\x20Please,\x20follow\x20me.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x8a
},{
'no':0x8a,'bg':0x2,'dialogue':'Huh?\x20But\x20I\x20didn\x27t-','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x8b
},{
'no':0x8b,'bg':0x2,'dialogue':'You\x20look\x20towards\x20Lisa\x20for\x20support,\x20but\x20she\x20already\x20turned\x20and\x20headed\x20for\x20the\x20classroom.','options':[],'scene':0x8c
},{
'no':0x8c,'bg':0x2,'dialogue':'(Traitor!)','character':0x0,'pos':0x1,'emo':0x5,'anim':-0x1,'options':[],'scene':0x8d
},{
'no':0x8d,'bg':0x2,'dialogue':'Is\x20something\x20the\x20matter,\x20Ms.\x20Smith?','character':0x5,'pos':0x0,'emo':0x10,'anim':-0x1,'options':[],'scene':0x8e
},{
'no':0x8e,'bg':0x2,'dialogue':'N-no...\x20not\x20at\x20all\x20ma\x27am.\x20(Everything\x27s\x20wrong!)','character':0x0,'pos':0x1,'emo':0x5,'anim':-0x1,'options':[],'scene':0x8f
},{
'no':0x8f,'bg':0x0,'dialogue':'You\x20wordlessly\x20followed\x20your\x20professor\x20to\x20the\x20faculty.','options':[],'scene':0x90
},{
'no':0x90,'bg':0xa,'dialogue':'Ms.\x20Smith,\x20please.\x20Take\x20a\x20seat.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Thank\x20you','scene':0x93,'item1':0x5,'item2':0x5,'action':-0x1
},{
'text':'I\x20prefer\x20to\x20stand','scene':0x91,'item1':0x1,'item2':0x1,'action':-0x1
}],'scene':0x91
},{
'no':0x91,'bg':0xa,'dialogue':'That\x27s\x20all\x20right,\x20I\x27ll\x20just―','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x92
},{
'no':0x92,'bg':0xa,'dialogue':'...','character':0x5,'pos':0x0,'emo':0x10,'anim':-0x1,'options':[],'scene':0x93
},{
'no':0x93,'bg':0xa,'dialogue':'The\x20professor\x27s\x20murderous\x20glare\x20made\x20you\x20doubt\x20your\x20decision.','options':[],'scene':0x94
},{
'no':0x94,'bg':0xa,'dialogue':'Don\x27t\x20mind\x20if\x20I\x20do.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x95
},{
'no':0x95,'bg':0xa,'dialogue':'Right.\x20I\x27m\x20not\x20sure\x20what\x20you\x20were\x20thinking\x20when\x20you\x20decided\x20to\x20go\x20to\x20school\x20this\x20morning\x20but―','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Huh?','scene':0x96,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x96
},{
'no':0x96,'bg':0xa,'dialogue':'But\x20I\x27ll\x20be\x20marked\x20absent\x20if\x20I―','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x97
},{
'no':0x97,'bg':0xa,'dialogue':'Wha―!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x98,'sfx':0x0,'shaking':0x1
},{
'no':0x98,'bg':0xa,'dialogue':'A\x20pen\x20flew\x20towards\x20you\x20so\x20fast\x20that\x20you\x20barely\x20dodged\x20it.','options':[],'scene':0x99
},{
'no':0x99,'bg':0xa,'dialogue':'Dear\x20student,\x20weren\x27t\x20you\x20taught\x20that\x20it\x27s\x20wrong\x20to\x20cut\x20a\x20person\x20off\x20while\x20they\x27re\x20talking?','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x9a
},{
'no':0x9a,'bg':0xa,'dialogue':'Y-yes,\x20ma\x27am!\x20I\x27m\x20sorry!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x9b
},{
'no':0x9b,'bg':0xa,'dialogue':'(Scary,\x20scary,\x20scary!)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x9c
},{
'no':0x9c,'bg':0xa,'dialogue':'(I\x27ve\x20never\x20seen\x20an\x20educator\x20like\x20this\x20in\x20my\x20entire\x20life!)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x9d
},{
'no':0x9d,'bg':0xa,'dialogue':'(Is\x20this\x20even\x20legal?!)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x9e
},{
'no':0x9e,'bg':0xa,'dialogue':'You\x20mind\x20seems\x20to\x20be\x20wandering\x20again...','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x9f
},{
'no':0x9f,'bg':0xa,'dialogue':'Well,\x20I\x27ll\x20let\x20it\x20slide,\x20but\x20let\x27s\x20get\x20something\x20clear\x20here.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xa0
},{
'no':0xa0,'bg':0xa,'dialogue':'You\x20aren\x27t\x20supposed\x20to\x20attend\x20school\x20today,\x20did\x20no\x20one\x20fetch\x20you\x20at\x20your\x20place?','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'???????','scene':0xa1,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0xa1
},{
'no':0xa1,'bg':0xa,'dialogue':'But\x20like\x20I\x20was\x20saying―','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xa2
},{
'no':0xa2,'bg':0xa,'dialogue':'You\x20saw\x20the\x20professor\x27s\x20arm\x20tense\x20a\x20little\x20and\x20braced\x20yourself\x20for\x20another\x20assassination\x20attempt,\x20but\x20nothing\x20came','options':[],'scene':0xa3
},{
'no':0xa3,'bg':0xa,'dialogue':'and\x20she\x20simply\x20started\x20tapping\x20her\x20pen\x20on\x20the\x20table.','options':[],'scene':0xa4
},{
'no':0xa4,'bg':0xa,'dialogue':'I\x20assume\x20you\x20would\x27ve\x20been\x20informed\x20even\x20if\x20you\x20aren\x27t\x20the\x20type\x20to\x20be\x20watching\x20the\x20news\x20but...','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xa5
},{
'no':0xa5,'bg':0xa,'dialogue':'Seems\x20like\x20you\x20live\x20under\x20a\x20rock\x20and\x20without\x20a\x20telephone\x20at\x20that.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xa6
},{
'no':0xa6,'bg':0xa,'dialogue':'Ms.\x20Smith,\x20an\x20royal\x20announcement\x20was\x20made\x20yesterday\x20by\x20the\x20crowned\x20prince\x20himself.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xa7
},{
'no':0xa7,'bg':0xa,'dialogue':'(Huh?)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xa8
},{
'no':0xa8,'bg':0xa,'dialogue':'In\x20his\x20speech\x20he\x20explained\x20the\x20current\x20status\x20of\x20the\x20country\x20and\x20our\x20political\x20ties...','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xa9
},{
'no':0xa9,'bg':0xa,'dialogue':'(Wasn\x27t\x20this\x20all\x20part\x20of\x20that\x20dream?)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xaa
},{
'no':0xaa,'bg':0xa,'dialogue':'And\x20then\x20he...','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xab
},{
'no':0xab,'bg':0xa,'dialogue':'(Hey,\x20what\x27s\x20happening\x20here?\x20Am\x20I\x20still\x20dreaming?)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xac
},{
'no':0xac,'bg':0xa,'dialogue':'So\x20basically...','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xad
},{
'no':0xad,'bg':0xa,'dialogue':'(...)','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[{
'text':'Pinch\x20yourself','scene':0xae,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0xae
},{
'no':0xae,'bg':0xa,'dialogue':'You\x20have\x20been\x20officially\x20proposed\x20to\x20by\x20a\x20member\x20of\x20the\x20royal\x20family\x20and\x20of\x20course―','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Pinch\x20yourself\x20harder','scene':0xaf,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0xaf
},{
'no':0xaf,'bg':0xa,'dialogue':'(.............)','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb0
},{
'no':0xb0,'bg':0xa,'dialogue':'(It\x20hurts\x20so\x20much...\x20I\x20want\x20to\x20cry...\x20haha...)','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb1
},{
'no':0xb1,'bg':0xa,'dialogue':'What\x27s\x20wrong\x20with\x20your\x20face?','character':0x5,'pos':0x0,'emo':0x10,'anim':-0x1,'options':[],'scene':0xb2
},{
'no':0xb2,'bg':0xa,'dialogue':'N-nothing\x20at\x20all...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb3
},{
'no':0xb3,'bg':0xa,'dialogue':'...\x20Sure.','character':0x5,'pos':0x0,'emo':0x10,'anim':-0x1,'options':[],'scene':0xb4
},{
'no':0xb4,'bg':0xa,'dialogue':'You\x20shouldn\x27t\x20be\x20at\x20school\x20so\x20soon\x20after\x20the\x20engagement\x20announcement.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb5
},{
'no':0xb5,'bg':0xa,'dialogue':'You\x27ll\x20cause\x20a\x20stir\x20and\x20disrupt\x20the\x20classes\x20and\x20we\x20can\x27t―','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb6
},{
'no':0xb6,'bg':0xa,'dialogue':'The\x20professor\x20kept\x20talking\x20about\x20engagements\x20with\x20the\x20crowned\x20prince\x20of\x20Vakovia\x20and\x20all\x20that\x20stuff.','options':[],'scene':0xb7
},{
'no':0xb7,'bg':0xa,'dialogue':'But\x20it\x20all\x20just\x20flew\x20across\x20your\x20head\x20like\x20TV\x20static,\x20you\x20couldn\x27t\x20wrap\x20your\x20head\x20around\x20it.','options':[],'scene':0xb8
},{
'no':0xb8,'bg':0xa,'dialogue':'Do\x20you\x20understand?','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xb9
},{
'no':0xb9,'bg':0xa,'dialogue':'*Knock,\x20knock*','options':[],'scene':0xba,'sfx':0x5
},{
'no':0xba,'bg':0xa,'dialogue':'Excuse\x20me.\x20We\x27re\x20here\x20to\x20fetch\x20Ms.\x20Smith.\x20','character':0xd,'pos':0x1,'emo':0xa,'anim':-0x1,'options':[],'scene':0xbb
},{
'no':0xbb,'bg':0xa,'dialogue':'Oh\x20yes,\x20I\x27ve\x20been\x20informed\x20of\x20your\x20arrival.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xbc
},{
'no':0xbc,'bg':0xa,'dialogue':'I\x27ve\x20clarified\x20her\x20situation\x20and\x20explained\x20the\x20engagement―','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xbd
},{
'no':0xbd,'bg':0xa,'dialogue':'(No,\x20you\x20absolutely\x20did\x20not!)','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0xbe
},{
'no':0xbe,'bg':0xa,'dialogue':'We\x27re\x20grateful\x20for\x20you\x20efforts.','character':0xd,'pos':0x1,'emo':0xa,'anim':-0x1,'options':[],'scene':0xbf
},{
'no':0xbf,'bg':0xa,'dialogue':'No\x20problem,\x20but\x20before\x20that,\x20please\x20show\x20your\x20identifications\x20so\x20we\x20can\x20release\x20her\x20to\x20you.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xc0
},{
'no':0xc0,'bg':0xa,'dialogue':'(WHAT?!\x20Can\x20they\x20legally\x20hand\x20me\x20over\x20to\x20strangers\x20like\x20this?!)','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0xc1
},{
'no':0xc1,'bg':0xa,'dialogue':'(And\x20why\x20am\x20I\x20just\x20shouting\x20in\x20my\x20head\x20instead\x20of\x20speaking\x20up?!\x22)','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0xc2
},{
'no':0xc2,'bg':0xa,'dialogue':'Hey,\x20prof.!\x20I\x20understand\x20what\x20you\x27re\x20saying,\x20but\x20I\x20never\x20agreed\x20to\x20any\x20of\x20this!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xc3
},{
'no':0xc3,'bg':0xa,'dialogue':'And\x20you\x20can\x27t\x20just\x20tell\x20me\x20to\x20go\x20with\x20two\x20random\x20guys\x20dressed\x20in\x20a\x20black\x20suit\x20like\x20they\x27re\x20from\x20some\x202000s\x20movie!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xc4
},{
'no':0xc4,'bg':0xa,'dialogue':'...','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xc5
},{
'no':0xc5,'bg':0xa,'dialogue':'What?','character':0x0,'pos':0x1,'emo':0xe,'anim':-0x1,'options':[],'scene':0xc6
},{
'no':0xc6,'bg':0xa,'dialogue':'You\x20look\x20around\x20and\x20everyone\x20in\x20the\x20faculty\x20seems\x20to\x20be\x20looking\x20at\x20you\x20in\x20shock.','options':[],'scene':0xc7
},{
'no':0xc7,'bg':0xa,'dialogue':'What?!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xc8,'shaking':0x1
},{
'no':0xc8,'bg':0xa,'dialogue':'Well...\x20how\x20do\x20I\x20put\x20this?','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xc9
},{
'no':0xc9,'bg':0xa,'dialogue':'Usually\x20people\x20would\x20jump\x20at\x20the\x20opportunity\x20to\x20be\x20married\x20to\x20a\x20member\x20of\x20the\x20royal\x20family...','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xca
},{
'no':0xca,'bg':0xa,'dialogue':'But\x20you\x27re\x20saying\x20that\x20you\x27re\x20not\x20interested,\x20right?','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xcb
},{
'no':0xcb,'bg':0xa,'dialogue':'Eh?\x20That\x27s\x20what\x20you\x27re\x20wondering\x20about?!','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0xcc
},{
'no':0xcc,'bg':0xa,'dialogue':'Yes,\x20that\x27s\x20right!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xcd
},{
'no':0xcd,'bg':0xa,'dialogue':'I\x20met\x20the\x20guy\x20once!\x20What\x20makes\x20you\x20think\x20I\x27d\x20be\x20so\x20dumb\x20as\x20to\x20agree\x20to\x20a\x20marriage!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xce
},{
'no':0xce,'bg':0xa,'dialogue':'*Knock,\x20knock*','options':[],'scene':0xcf,'sfx':0x5
},{
'no':0xcf,'bg':0xa,'dialogue':'Excuse\x20me.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd0
},{
'no':0xd0,'bg':0xa,'dialogue':'I\x20couldn\x27t\x20help\x20but\x20overhear\x20you\x20all\x20the\x20way\x20to\x20the\x20end\x20of\x20the\x20hallway.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd1
},{
'no':0xd1,'bg':0xa,'dialogue':'I\x20apologize\x20for\x20the\x20trouble\x20my\x20affairs\x20have\x20caused\x20you,\x20Professor.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd2
},{
'no':0xd2,'bg':0xa,'dialogue':'Everyone\x20in\x20the\x20room\x20give\x20a\x20slight\x20bow\x20towards\x20Chance.','options':[{
'text':'Bow','scene':0xd3,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'Stay\x20still','scene':0xd4,'item1':0x3,'item2':0x3,'action':-0x1
}],'scene':0xd3
},{
'no':0xd3,'bg':0xa,'dialogue':'There\x27s\x20no\x20need\x20for\x20formalities.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd5
},{
'no':0xd4,'bg':0xa,'dialogue':'I\x20expected\x20that\x20you\x20would\x20at\x20least\x20try\x20to\x20show\x20some\x20respect\x20but...\x20what\x20an\x20odd\x20woman\x20you\x20are.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd5
},{
'no':0xd5,'bg':0xa,'dialogue':'Your\x20highness,\x20we\x20were\x20just\x20discussing\x20some\x20matters.','character':0x5,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd6
},{
'no':0xd6,'bg':0xa,'dialogue':'Yes,\x20and\x20thank\x20you\x20for\x20your\x20time,\x20however,\x20I\x20will\x20take\x20it\x20from\x20here.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xd7
},{
'no':0xd7,'bg':0xa,'dialogue':'Miss\x20maincharacter,\x20if\x20you\x20would\x20please,\x20walk\x20with\x20me?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Decline','scene':0xd8,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'Accept','scene':0xdd,'item1':0x5,'item2':0x5,'action':-0x1
}],'scene':0xd8
},{
'no':0xd8,'bg':0xa,'dialogue':'Hey,\x20everyone\x20here\x20might\x20know\x20and\x20respect\x20you,\x20but\x20you\x27re\x20as\x20good\x20as\x20a\x20stranger\x20to\x20me―','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xd9
},{
'no':0xd9,'bg':0xa,'dialogue':'and\x20thanks\x20to\x20you\x20I\x27m\x20tangled\x20up\x20in\x20a\x20mess\x20I\x20want\x20no\x20part\x20of!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xda
},{
'no':0xda,'bg':0xa,'dialogue':'I\x20understand\x20your\x20animosity,\x20however,\x20I\x20assure\x20you\x20that\x20I\x20mean\x20no\x20harm\x20and\x20that\x20I\x20will\x20explain\x20the\x20situation.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xdb
},{
'no':0xdb,'bg':0xa,'dialogue':'So,\x20please?','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xdc
},{
'no':0xdc,'bg':0xa,'dialogue':'...\x20(I\x20still\x20don\x27t\x20know\x20if\x20I\x20can\x20trust\x20this\x20guy,\x20but...)','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[{
'text':'Agree','scene':0xdd,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0xdd
},{
'no':0xdd,'bg':0xa,'dialogue':'Okay!\x20I\x27ll\x20listen\x20to\x20what\x20you\x20have\x20to\x20say,\x20but\x20do\x20anything\x20funny\x20and\x20I\x27ll\x20beat\x20the\x20crap\x20out\x20of\x20you!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xde
},{
'no':0xde,'bg':0xa,'dialogue':'Thank\x20you\x20for\x20understanding.\x20Come\x20along\x20then.\x20','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xdf
},{
'no':0xdf,'bg':0x0,'dialogue':'***\x20Door\x20Sliding\x20Open\x20***','options':[],'scene':0xe0,'sfx':0x6
},{
'no':0xe0,'bg':0x2,'dialogue':'You\x20followed\x20Chance\x20out\x20of\x20the\x20room\x20and\x20up\x20a\x20few\x20flight\x20of\x20stairs.','options':[],'scene':0xe1
},{
'no':0xe1,'bg':0x2,'dialogue':'He\x20seemed\x20like\x20a\x20decent\x20fellow,\x20but\x20you\x20were\x20guarded\x20the\x20entire\x20time\x20that\x20you\x20followed\x20him.','options':[],'scene':0xe2
},{
'no':0xe2,'bg':0x2,'dialogue':'Better\x20safe\x20than\x20sorry,\x20right?','options':[],'scene':0xe3
},{
'no':0xe3,'bg':0x2,'dialogue':'Though\x20try\x20as\x20you\x20may,\x20you\x20coudn\x27t\x20keep\x20your\x20entire\x20attention\x20at\x20him.','options':[],'scene':0xe4
},{
'no':0xe4,'bg':0x2,'dialogue':'The\x20whispers\x20of\x20the\x20student\x20body\x20grew\x20louder\x20with\x20each\x20step\x20that\x20you\x20climbed,\x20until\x20finally,\x20you\x20reached\x20your\x20destination.','options':[],'scene':0xe5
},{
'no':0xe5,'bg':0x2,'dialogue':'In\x20here.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xe6,'sfx':0x6
},{
'no':0xe6,'bg':0x0,'dialogue':'You\x20entered\x20the\x20empty\x20classroom.','options':[],'scene':0xe7
},{
'no':0xe7,'bg':0x1,'dialogue':'So,\x20what\x27s\x20this\x20about?\x20What\x27s\x20happening?','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0xe8
},{
'no':0xe8,'bg':0x1,'dialogue':'I\x20barely\x20even\x20know\x20you,\x20actually,\x20let\x20me\x20re-phrase\x20that','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0xe9
},{
'no':0xe9,'bg':0x1,'dialogue':'I\x20spoke\x20to\x20you\x20for\x20like\x202\x20seconds\x20and\x20now\x20I\x20have\x20a\x20royal\x20prince\x20proposing\x20to\x20me\x20over\x20national\x20TV.','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xea
},{
'no':0xea,'bg':0x1,'dialogue':'WHAT\x20is\x20going\x20on?','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xeb
},{
'no':0xeb,'bg':0x1,'dialogue':'I\x20am\x20aware\x20that\x20this\x20must\x20all\x20be\x20very\x20confusing―','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'No\x20shit,\x20Sherlock','scene':0xec,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'Don\x27t\x20interrupt','scene':0xec,'item1':0x3,'item2':0x3,'action':-0x1
}],'scene':0xec
},{
'no':0xec,'bg':0x1,'dialogue':'Wow!\x20I\x20had\x20no\x20idea\x20it\x20wasn\x27t\x20so\x20obviously\x20confusing!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0xed
},{
'no':0xed,'bg':0x1,'dialogue':'Just\x20kidding.\x20OF\x20COURSE\x20IT\x20IS!','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0xee
},{
'no':0xee,'bg':0x1,'dialogue':'I\x20understand\x20and\x20I\x20apologize,\x20but\x20if\x20you\x27ll\x20just\x20let\x20me\x20explain...','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xef
},{
'no':0xef,'bg':0x1,'dialogue':'It\x20was\x20not\x20my\x20choice\x20to\x20announce\x20the\x20engagement,\x20nor\x20was\x20it\x20my\x20intention\x20to...','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Then\x20why\x20the\x20heck!','scene':0xf0,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'So\x20you\x20just\x20made\x20issues\x20on\x20a\x20whim?!','scene':0xf0,'item1':0x3,'item2':0x3,'action':-0x1
}],'scene':0xf0
},{
'no':0xf0,'bg':0x1,'dialogue':'WHAT?!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xf1,'shaking':0x1
},{
'no':0xf1,'bg':0x1,'dialogue':'Please,\x20listen\x20before\x20you\x20shout.\x20','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xf2
},{
'no':0xf2,'bg':0x1,'dialogue':'Why\x20should\x20I!?','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xf3
},{
'no':0xf3,'bg':0x1,'dialogue':'Because\x20we\x20come\x20to\x20an\x20agreement\x20that\x20is\x20beneficial\x20for\x20the\x20both\x20of\x20us.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xf4
},{
'no':0xf4,'bg':0x1,'dialogue':'You\x20have\x20nothing\x20that\x20I\x20want.','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xf5
},{
'no':0xf5,'bg':0x1,'dialogue':'Nothing?\x20Truly?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xf6
},{
'no':0xf6,'bg':0x1,'dialogue':'Does\x20your\x20mother\x20not\x20work\x20herself\x20to\x20death\x20in\x20order\x20to\x20provide\x20for\x20you?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0xf7
},{
'no':0xf7,'bg':0x1,'dialogue':'Suddenly,\x20you\x20start\x20remembering\x20how\x20little\x20your\x20mother\x27s\x20been\x20sleeping\x20and\x20how\x20tired\x20she\x27s\x20been\x20looking.','options':[],'scene':0xf8
},{
'no':0xf8,'bg':0x1,'dialogue':'It\x20seems\x20like\x20the\x20prince\x20thought\x20this\x20would\x20evoke\x20a\x20different\x20emotion\x20from\x20you...\x20but\x20all\x20you\x20could\x20feel\x20was\x20rage.','options':[],'scene':0xf9
},{
'no':0xf9,'bg':0x1,'dialogue':'You\x20disgusting\x20little―!\x20Don\x27t\x20you\x20dare\x20bring\x20my\x20mother\x20into\x20this!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[{
'text':'Slap\x20him','scene':0xfa,'item1':0x3,'item2':0x3,'action':-0x1
},{
'text':'Punch\x20him','scene':0xfc,'item1':0x3,'item2':0x3,'action':-0x1
}],'scene':0xfa
},{
'no':0xfa,'bg':0x1,'dialogue':'You\x20tried\x20to\x20slap\x20Chase,\x20but\x20the\x20force\x20wasn\x27t\x20enough\x20and\x20he\x20ended\x20up\x20catching\x20your\x20arm\x20without\x20breaking\x20a\x20sweat.','options':[],'scene':0xfb
},{
'no':0xfb,'bg':0x1,'dialogue':'TSK!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xfc
},{
'no':0xfc,'bg':0x1,'dialogue':'You\x20threw\x20all\x20of\x20your\x20strength\x20into\x20a\x20punch\x20and\x20went\x20straight\x20for\x20the\x20prince\x27s\x20face.','options':[],'scene':0xfd
},{
'no':0xfd,'bg':0x1,'dialogue':'He\x20tried\x20to\x20parry\x20your\x20blow,\x20but\x20seems\x20like\x20wasn\x27t\x20prepared\x20for\x20the\x20amount\x20of\x20force\x20that\x20an\x20ex-athlete\x20could\x20throw','options':[],'scene':0xfe,'sfx':0x0
},{
'no':0xfe,'bg':0x1,'dialogue':'and\x20he\x20fails\x20to\x20guard\x20against\x20your\x20punch,\x20allowing\x20you\x20to\x20land\x20a\x20clean\x20hit\x20on\x20his\x20face.\x20','options':[],'scene':0xff
},{
'no':0xff,'bg':0x1,'dialogue':'You...','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x100
},{
'no':0x100,'bg':0x1,'dialogue':'What\x20are\x20you\x20going\x20to\x20do?\x20Come\x20on!\x20Try\x20me!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x101
},{
'no':0x101,'bg':0x1,'dialogue':'...','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x102
},{
'no':0x102,'bg':0x1,'dialogue':'The\x20prince\x20said\x20nothing,\x20but\x20his\x20eyes\x20told\x20a\x20different\x20story.','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x103
},{
'no':0x103,'bg':0x1,'dialogue':'You\x20could\x20tell\x20how\x20much\x20he\x20was\x20holding\x20back\x20behind\x20that\x20fair\x20façade\x20of\x20his.','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x104
},{
'no':0x104,'bg':0x1,'dialogue':'Then\x20just\x20as\x20quickly\x20as\x20his\x20temper\x20came...\x20it\x20was\x20gone.','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x105
},{
'no':0x105,'bg':0x1,'dialogue':'Are\x20you\x20done\x20throwing\x20punches?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Like\x20hell\x20I\x20am!','scene':0x106,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x106
},{
'no':0x106,'bg':0x1,'dialogue':'If\x20you\x27re\x20going\x20to\x20behave\x20this\x20way,\x20then\x20you\x20leave\x20me\x20no\x20choice.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x107
},{
'no':0x107,'bg':0x1,'dialogue':'You\x27re\x20probably\x20assuming\x20that\x20this\x20is\x20all\x20I\x20know\x20of\x20you,\x20however,\x20what\x20about\x20your\x20father,\x20Ms.\x20Smith?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x108
},{
'no':0x108,'bg':0x1,'dialogue':'Didn\x27t\x20he\x20disappear\x20on\x20you,\x20do\x20you\x20not\x20wish\x20to\x20find\x20him?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x109
},{
'no':0x109,'bg':0x1,'dialogue':'(This\x20guy...)','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x10a
},{
'no':0x10a,'bg':0x1,'dialogue':'No,\x20I\x20have\x20no\x20wish\x20to\x20find\x20that\x20man.','character':0x0,'pos':0x1,'emo':0xe,'anim':-0x1,'options':[],'scene':0x10b
},{
'no':0x10b,'bg':0x1,'dialogue':'I\x20see...\x20*sigh*','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x10c
},{
'no':0x10c,'bg':0x1,'dialogue':'Do\x20you\x20truly\x20have\x20no\x20wish\x20to\x20cooperate\x20with\x20me,\x20Ms.\x20Smith?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x10d
},{
'no':0x10d,'bg':0x1,'dialogue':'I\x20could\x20make\x20your\x20life\x20a\x20lot\x20easier,\x20for\x20your\x20mother\x27s\x20sake.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x10e
},{
'no':0x10e,'bg':0x1,'dialogue':'That\x27s\x20a\x20tempting\x20proposition,\x20but\x20you\x20won\x27t\x20tempt\x20me.\x20You\x27re\x20way\x20too\x20sketchy.','character':0x0,'pos':0x1,'emo':0xe,'anim':-0x1,'options':[],'scene':0x10f
},{
'no':0x10f,'bg':0x1,'dialogue':'That\x27s\x20unfortunate,\x20but...\x20','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x110
},{
'no':0x110,'bg':0x1,'dialogue':'I\x20guess\x20you\x20leave\x20me\x20no\x20choice.','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x111
},{
'no':0x111,'bg':0x1,'dialogue':'(Somehow...\x20this\x20guy\x20is\x20really\x20scary.)','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x112
},{
'no':0x112,'bg':0x1,'dialogue':'W-What\x20are\x20you\x20planning?','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x113
},{
'no':0x113,'bg':0x1,'dialogue':'You\x20refused\x20my\x20kind\x20gestures,\x20so\x20I\x27m\x20left\x20with\x20taking\x20the\x20extreme\x20measures.','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x114
},{
'no':0x114,'bg':0x1,'dialogue':'It\x20pains\x20me\x20to\x20do\x20this,\x20but\x20you\x20understand\x20that\x20I\x20am\x20royalty,\x20do\x20you\x20not?','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x115
},{
'no':0x115,'bg':0x1,'dialogue':'...','character':0x0,'pos':0x1,'emo':0xe,'anim':-0x1,'options':[],'scene':0x116
},{
'no':0x116,'bg':0x1,'dialogue':'No\x20answer?\x20Well,\x20that\x27s\x20fine.\x20','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x117
},{
'no':0x117,'bg':0x1,'dialogue':'All\x20I\x27m\x20saying\x20is,\x20if\x20your\x20dear\x20mother\x20would\x20accidentally\x20make\x20a\x20mistake\x20that\x20would\x20give\x20her\x20record\x20a\x20permanent\x20strike','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x118
},{
'no':0x118,'bg':0x1,'dialogue':'and\x20she\x20gets\x20fired...\x20I\x20guess\x20she\x27ll\x20have\x20a\x20hard\x20time\x20finding\x20a\x20job\x20and\x20supporting\x20her\x20lovely\x20daughter,\x20right?','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x119
},{
'no':0x119,'bg':0x1,'dialogue':'You\x20little\x20piece\x20of\x20scum!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[{
'text':'Punch\x20him','scene':0x11a,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'Tackle\x20him','scene':0x11d,'item1':0x2,'item2':0x2,'action':-0x1
}],'scene':0x11a
},{
'no':0x11a,'bg':0x1,'dialogue':'You\x20tried\x20to\x20land\x20a\x20punch\x20on\x20Chance,\x20but\x20he\x20deflects\x20it.\x20','options':[],'scene':0x11b
},{
'no':0x11b,'bg':0x1,'dialogue':'Oops,\x20trying\x20to\x20go\x20for\x20my\x20face\x20twice?\x20How\x20unoriginal.\x20','character':0x1,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[{
'text':'Oh\x20yeah?','scene':0x11c,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x11c
},{
'no':0x11c,'bg':0x1,'dialogue':'You\x20manuevered\x20your\x20leg\x20around\x20the\x20royal\x20bastard\x27s\x20leg\x20and\x20managed\x20to\x20push\x20him\x20towards\x20the\x20floor\x20by\x20throwing\x20him\x20off\x20balance.','options':[],'scene':0x11d
},{
'no':0x11d,'bg':0x1,'dialogue':'UGH!','character':0x1,'pos':0x0,'emo':0x6,'anim':-0x1,'options':[{
'text':'Punch\x20him','scene':0x11e,'item1':0x2,'item2':0x2,'action':-0x1
},{
'text':'Kick\x20him','scene':0x11e,'item1':0x2,'item2':0x2,'action':-0x1
}],'scene':0x11e
},{
'no':0x11e,'bg':0x1,'dialogue':'Grit\x20your\x20teeth,\x20your\x20royal\x20shitness.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x11f
},{
'no':0x11f,'bg':0x1,'dialogue':'This\x20is\x20going\x20to\x20hurt~\x20♥','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x120
},{
'no':0x120,'bg':0x1,'dialogue':'Damn\x20it!','character':0x1,'pos':0x0,'emo':0x6,'anim':-0x1,'options':[],'scene':0x121,'sfx':0x6
},{
'no':0x121,'bg':0x1,'dialogue':'Stop\x20her!\x20GRAB\x20HER\x20NOW!','character':0xd,'pos':0x0,'emo':0xa,'anim':-0x1,'options':[],'scene':0x122
},{
'no':0x122,'bg':0x1,'dialogue':'Everything\x20seemed\x20to\x20move\x20in\x20slow\x20motion.','options':[],'scene':0x123
},{
'no':0x123,'bg':0x1,'dialogue':'Your\x20fist\x20headed\x20straight\x20towards\x20the\x20crowned\x20prince\x20who\x27s\x20defenselessly\x20lying\x20on\x20the\x20floor.','options':[],'scene':0x124
},{
'no':0x124,'bg':0x1,'dialogue':'Meanwhile\x20his\x20royal\x20guards\x20scramble\x20to\x20stop\x20you\x20in\x20time.','options':[],'scene':0x125
},{
'no':0x125,'bg':0x1,'dialogue':'Will\x20you\x20be\x20able\x20get\x20your\x20revenge?\x20Or\x20will\x20you\x20be\x20tackled\x20on\x20the\x20ground\x20first?','options':[],'scene':0x126
},{
'no':0x126,'bg':0x1,'dialogue':'Find\x20out\x20in\x20the\x20next\x20chapter!','options':[],'scene':0x127
},{
'no':0x127,'bg':-0x1,'dialogue':'','options':[{
'text':'Back\x20To\x20Menu','scene':0x128,'item1':0x0,'item2':0x0,'action':0x0
}],'scene':0x128
}]
},{
'title':'Chapter\x203','intro':'Conflict\x20between\x20maincharacter\x20and\x20the\x20oh-so\x20handsome\x20prince\x20charming,\x20Chance.\x20An\x20unlikely\x20union,\x20or\x20a\x20disaster\x20in\x20the\x20making?','replayCost':0xf,'endSceneNo':0x48,'data':[{
'no':0x1,'bg':0x0,'dialogue':'Back\x20to\x20present\x20day.','options':[],'scene':0x2
},{
'no':0x2,'bg':0x7,'dialogue':'Do\x20you\x20remember\x20now?','character':0x1,'pos':0x0,'emo':0x11,'anim':-0x1,'options':[],'scene':0x3
},{
'no':0x3,'bg':0x7,'dialogue':'...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x4
},{
'no':0x4,'bg':0x7,'dialogue':'Well?','character':0x1,'pos':0x0,'emo':0x14,'anim':-0x1,'options':[],'scene':0x5
},{
'no':0x5,'bg':0x7,'dialogue':'...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x6,'shaking':0x1
},{
'no':0x6,'bg':0x7,'dialogue':'WHOA!\x20That\x27s\x20right!','character':0x0,'pos':0x1,'emo':0x7,'anim':-0x1,'options':[],'scene':0x7
},{
'no':0x7,'bg':0x7,'dialogue':'Good.\x20Now\x20that\x20you\x20remember,\x20we\x20can\x20finally-','character':0x1,'pos':0x0,'emo':0x16,'anim':-0x1,'options':[],'scene':0x8
},{
'no':0x8,'bg':0x7,'dialogue':'Your\x20bodyguards\x20knocked\x20me\x20out\x20and\x20then\x20carried\x20me\x20here!\x20Then\x20I\x20woke\x20up\x20and\x20tried\x20to\x20fight\x20back\x20and\x20I\x20got\x20knocked\x20out\x20again!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x9
},{
'no':0x9,'bg':0x7,'dialogue':'*Sigh*','character':0x1,'pos':0x0,'emo':0x13,'anim':-0x1,'options':[],'scene':0xa
},{
'no':0xa,'bg':0x7,'dialogue':'I\x20thought\x20we\x20were\x20over\x20this\x20nonsense...\x20but\x20here\x20we\x20go\x20again.','character':0x1,'pos':0x0,'emo':0x13,'anim':-0x1,'options':[],'scene':0xb
},{
'no':0xb,'bg':0x7,'dialogue':'HOW\x20DARE\x20YOU\x20TRY\x20AND!!!-','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0xc
},{
'no':0xc,'bg':0x7,'dialogue':'Enough!\x20You\x20have\x20your\x20circumstances\x20and\x20I\x20have\x20mine.','character':0x1,'pos':0x0,'emo':0x12,'anim':-0x1,'options':[],'scene':0xd
},{
'no':0xd,'bg':0x7,'dialogue':'I\x20don\x27t\x20like\x20this\x20any\x20more\x20than\x20you\x20do,\x20so\x20please,\x20just\x20calm\x20yourself.','character':0x1,'pos':0x0,'emo':0x12,'anim':-0x1,'options':[],'scene':0xe
},{
'no':0xe,'bg':0x7,'dialogue':'I\x27ll\x20get\x20dressed\x20while\x20you\x20simmer\x20down.','character':0x1,'pos':0x0,'emo':0x14,'anim':-0x1,'options':[],'scene':0xf
},{
'no':0xf,'bg':0x7,'dialogue':'What\x20the-','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x10
},{
'no':0x10,'bg':0x7,'dialogue':'Hey!\x20Come\x20back\x20here!\x20I\x27m\x20not\x20done\x20talking\x20to\x20you!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x11
},{
'no':0x11,'bg':0x7,'dialogue':'You\x20shout\x20as\x20loudly\x20as\x20possible,\x20but\x20Chance\x20is\x20ignoring\x20you.','options':[],'scene':0x12
},{
'no':0x12,'bg':0x7,'dialogue':'OMG!\x20You\x20are\x20such\x20a-\x20ARGH!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x13
},{
'no':0x13,'bg':0x7,'dialogue':'After\x20a\x20few\x20more\x20attempts\x20at\x20shouting\x20at\x20Chance,\x20you\x20finally\x20gave\x20up\x20and\x20decided\x20to\x20sit\x20down\x20and\x20take\x20a\x20breather.','options':[],'scene':0x14
},{
'no':0x14,'bg':0x7,'dialogue':'It\x20didn\x27t\x20take\x20long\x20before\x20he\x20appeared\x20in\x20a\x20seemingly\x20better\x20mood.','options':[],'scene':0x15
},{
'no':0x15,'bg':0x7,'dialogue':'Feeling\x20calm\x20yet?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Yes','scene':0x16,'item1':0x0,'item2':0x5,'action':-0x1
},{
'text':'No','scene':0x17,'item1':0x2,'item2':0x0,'action':-0x1
}],'scene':0x16
},{
'no':0x16,'bg':0x7,'dialogue':'Yes...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x17
},{
'no':0x17,'bg':0x7,'dialogue':'*Sigh*','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x18
},{
'no':0x18,'bg':0x7,'dialogue':'I\x27m\x20not\x20saying\x20I\x27m\x20going\x20to\x20cooperate\x20with\x20you\x20but...\x20I\x27ll\x20hear\x20you\x20out\x20at\x20least.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x19
},{
'no':0x19,'bg':0x7,'dialogue':'I\x20don\x27t\x20like\x20how\x20you\x20make\x20it\x20sound\x20as\x20if\x20you\x27ve\x20got\x20the\x20upperhand\x20here...','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x1a
},{
'no':0x1a,'bg':0x7,'dialogue':'Though\x20I\x20guess\x20I\x20have\x20no\x20choice\x20but\x20to\x20comply.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x1b
},{
'no':0x1b,'bg':0x7,'dialogue':'I\x20understand\x20that\x20you\x27ve\x20only\x20recently\x20arrived\x20at\x20Vakovia,\x20correct?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Nod','scene':0x1c,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x1c
},{
'no':0x1c,'bg':0x7,'dialogue':'Yes,\x20that\x27s\x20right.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x1d
},{
'no':0x1d,'bg':0x7,'dialogue':'I\x27ve\x20been\x20here\x20for\x20less\x20than\x20a\x20month,\x20I\x20might\x20add.\x20And\x20I\x27m\x20not\x20really\x20fond\x20of\x20you\x20dragging\x20me\x20into\x20whatever\x20this\x20is.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x1e
},{
'no':0x1e,'bg':0x7,'dialogue':'...','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x1f
},{
'no':0x1f,'bg':0x7,'dialogue':'Chance\x20looks\x20visibly\x20distressed\x20by\x20your\x20comment.','options':[],'scene':0x20
},{
'no':0x20,'bg':0x7,'dialogue':'I\x20admit...\x20to\x20the\x20inconvenience\x20that\x20I\x20have\x20caused\x20you...','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x21
},{
'no':0x21,'bg':0x7,'dialogue':'However,\x20I\x20believe\x20that\x20you\x20would\x20be\x20better\x20off\x20working\x20with\x20me\x20than\x20against\x20me.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x22
},{
'no':0x22,'bg':0x7,'dialogue':'I\x20am\x20the\x20crowned\x20prince\x20and\x20soon\x20I\x20will\x20take\x20up\x20the\x20mantle\x20of\x20king.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x23
},{
'no':0x23,'bg':0x7,'dialogue':'Would\x20it\x20not\x20greatly\x20help\x20your\x20family\x20situation\x20to\x20obliege\x20to\x20the\x20marriage?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'That\x27s\x20true...','scene':0x24,'item1':0x5,'item2':0x0,'action':-0x1
},{
'text':'Get\x20mad.','scene':0x25,'item1':0x0,'item2':0x5,'action':-0x1
}],'scene':0x24
},{
'no':0x24,'bg':0x7,'dialogue':'I\x20guess\x20there\x27s\x20no\x20point\x20in\x20lying\x20since\x20you\x20seem\x20to\x20have\x20done\x20your\x20homework\x20on\x20my\x20background,\x20but...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x25
},{
'no':0x25,'bg':0x7,'dialogue':'It\x20pisses\x20me\x20off\x20that\x20you\x20think\x20you\x20can\x20just\x20go\x20mouthing\x20off\x20at\x20me!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x26
},{
'no':0x26,'bg':0x7,'dialogue':'Do\x20you\x20think\x20I\x27ll\x20agree\x20to\x20marrying\x20you\x20just\x20because\x20it\x27ll\x20my\x20family\x27s\x20life\x20easier?!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x27
},{
'no':0x27,'bg':0x7,'dialogue':'Tsk.\x20Why\x20do\x20you\x20have\x20to\x20be\x20so\x20stubborn\x20about\x20this?\x20You\x20need\x20help\x20and\x20I\x20do\x20too,\x20so\x20why\x20not\x20just\x20go\x20along?','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x28
},{
'no':0x28,'bg':0x7,'dialogue':'You\x20know,\x20you\x27ve\x20really\x20got\x20some\x20nerve!\x20I\x20don\x27t\x20even\x20know\x20why\x20I\x27m\x20being\x20pulled\x20into\x20this\x20melodrama!','character':0x0,'pos':0x1,'emo':0x6,'anim':-0x1,'options':[],'scene':0x29
},{
'no':0x29,'bg':0x7,'dialogue':'You\x20don\x27t\x20need\x20to\x20know.','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x2a
},{
'no':0x2a,'bg':0x7,'dialogue':'That\x27s\x20royal\x20business\x20and\x20not\x20something\x20for\x20you\x20to\x20delve\x20in.','character':0x1,'pos':0x0,'emo':0xb,'anim':-0x1,'options':[],'scene':0x2b
},{
'no':0x2b,'bg':0x7,'dialogue':'You\x20really\x20are\x20annoying,\x20aren\x27t\x20you?\x20You\x20ask\x20me\x20for\x20help,\x20threaten\x20me,\x20then\x20tell\x20me\x20that\x20it\x20isn\x27t\x20my\x20business\x20to\x20know?','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x2c
},{
'no':0x2c,'bg':0x7,'dialogue':'...','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2d
},{
'no':0x2d,'bg':0x7,'dialogue':'What?\x20If\x20you\x27ve\x20got\x20nothing\x20to\x20say,\x20then\x20I\x27m\x20leaving!','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x2e
},{
'no':0x2e,'bg':0x7,'dialogue':'You\x20get\x20up\x20and\x20quickly\x20walk\x20towards\x20the\x20door.','options':[],'scene':0x2f,'sfx':0x8
},{
'no':0x2f,'bg':0x7,'dialogue':'You\x20say\x20that\x20you\x20don\x27t\x20care\x20about\x20your\x20father\x20but...','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x30
},{
'no':0x30,'bg':0x7,'dialogue':'You\x20stop\x20on\x20your\x20tracks\x20almost\x20immediately.','options':[],'scene':0x31
},{
'no':0x31,'bg':0x7,'dialogue':'This\x20again?!\x20How\x20many\x20times\x20do\x20I\x20have\x20to\x20tell\x20you?!\x20I-','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x32
},{
'no':0x32,'bg':0x7,'dialogue':'What\x20if\x20I\x20told\x20you\x20I\x20could\x20help\x20you\x20find\x20out\x20what\x20happened\x20to\x20him\x20and\x20that\x20I\x20guarantee\x20your\x20family\x20is\x20well\x20taken\x20care\x20of?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x33
},{
'no':0x33,'bg':0x7,'dialogue':'That\x27s\x20not\x20a\x20bad\x20deal,\x20is\x20it?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x34
},{
'no':0x34,'bg':0x7,'dialogue':'Even\x20if\x20you\x27re\x20not\x20interested...\x20wouldn\x27t\x20you\x20want\x20to\x20give\x20your\x20mother\x20some\x20peace\x20of\x20mind?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x35
},{
'no':0x35,'bg':0x7,'dialogue':'...','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x36
},{
'no':0x36,'bg':0x7,'dialogue':'Looks\x20like\x20you\x27re\x20considering\x20it\x20a\x20little\x20more\x20now.\x20','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x37
},{
'no':0x37,'bg':0x7,'dialogue':'Look,\x20I\x27m\x20not\x20asking\x20you\x20to\x20do\x20me\x20any\x20favors\x20or\x20to\x20stick\x20with\x20me\x20forever.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x38
},{
'no':0x38,'bg':0x7,'dialogue':'I\x20just\x20need\x20you\x20to\x20pretend\x20to\x20accept\x20the\x20engagement\x20and\x20once\x20my\x20business\x20has\x20concluded,\x20you\x27re\x20free\x20to\x20go.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x39
},{
'no':0x39,'bg':0x7,'dialogue':'Do\x20you\x20understand\x20what\x20I\x27m\x20saying?','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Nod','scene':0x3a,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x3a
},{
'no':0x3a,'bg':0x7,'dialogue':'...All\x20right.\x20Give\x20me\x20some\x20time\x20to\x20think\x20about\x20it.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x3b
},{
'no':0x3b,'bg':0x7,'dialogue':'As\x20much\x20as\x20I\x27d\x20love\x20to\x20give\x20you\x20time.\x20I\x20do\x20need\x20to\x20hear\x20the\x20answer\x20by\x20tomorrow\x20evening.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x3c
},{
'no':0x3c,'bg':0x7,'dialogue':'But\x20that\x27s\x20too\x20soon!','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x3d
},{
'no':0x3d,'bg':0x7,'dialogue':'I\x27m\x20sorry,\x20but\x20I\x20have\x20my\x20own\x20burdens\x20to\x20take\x20care\x20of.\x20','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x3e
},{
'no':0x3e,'bg':0x7,'dialogue':'The\x20car\x20is\x20ready\x20at\x20the\x20lobby,\x20feel\x20free\x20to\x20leave\x20whenever\x20you\x27re\x20ready.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x3f
},{
'no':0x3f,'bg':0x7,'dialogue':'Just\x20ensure\x20that\x20you\x20have\x20your\x20answer\x20set\x20by\x20tomorrow.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x40
},{
'no':0x40,'bg':0x7,'dialogue':'There\x20was\x20an\x20undeniable\x20chill\x20in\x20Chance\x27s\x20tone.\x20You\x20couldn\x27t\x20quite\x20tell\x20if\x20it\x20was\x20cold\x20and\x20unsettling\x20or\x20if','options':[],'scene':0x41
},{
'no':0x41,'bg':0x7,'dialogue':'he\x20sounded\x20worried\x20and\x20uncomfortable...','options':[],'scene':0x42
},{
'no':0x42,'bg':0x7,'dialogue':'Either\x20ways,\x20there\x20isn\x27t\x20much\x20that\x20you\x20can\x20do\x20here\x20now.\x20','options':[{
'text':'Go\x20home.','scene':0x43,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x43
},{
'no':0x43,'bg':0x7,'dialogue':'I\x27m\x20going.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x44
},{
'no':0x44,'bg':0x7,'dialogue':'I\x20pray\x20you\x20come\x20to\x20your\x20senses.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x45
},{
'no':0x45,'bg':0x0,'dialogue':'You\x20hurriedly\x20left\x20the\x20hotel\x20and\x20made\x20your\x20way\x20down\x20to\x20the\x20lobby.','options':[],'scene':0x46
},{
'no':0x46,'bg':0x0,'dialogue':'True\x20to\x20Chance\x27s\x20words,\x20there\x20was\x20a\x20car\x20and\x20a\x20royal\x20guard\x20waiting\x20for\x20you\x20in\x20front\x20of\x20the\x20main\x20doors.','options':[],'scene':0x47
},{
'no':0x47,'bg':0x0,'dialogue':'You\x20hopped\x20inside\x20the\x20car\x20and\x20told\x20the\x20royal\x20guard\x20where\x20your\x20home\x20was.\x20','options':[],'scene':0x48,'sfx':0xe
},{
'no':0x48,'bg':0x0,'dialogue':'You\x20left\x20Chance\x20without\x20a\x20word\x20of\x20goodbye.','options':[{
'text':'Back\x20to\x20menu','scene':0x49,'item1':0x0,'item2':0x0,'action':0x0
}],'scene':0x49
}]
},{
'title':'Chapter\x204','intro':'maincharacter\x20considers\x20Chance’s\x20marriage\x20proposal.\x20Will\x20they,\x20or\x20won’t\x20they\x20get\x20married?\x20What\x20is\x20maincharacter’s\x20agenda,\x20and\x20will\x20Chance\x20get\x20what\x20he\x20wants?','replayCost':0xf,'endSceneNo':0x38,'data':[{
'no':0x1,'bg':0x8,'dialogue':'Oh?\x20Goose,\x20you\x27re\x20back.','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2
},{
'no':0x2,'bg':0x8,'dialogue':'How\x27d\x20your\x20sleepover\x20go?','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x3
},{
'no':0x3,'bg':0x8,'dialogue':'Oh,\x20uhm.\x20Sleepover...?','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x4
},{
'no':0x4,'bg':0x8,'dialogue':'Ah!\x20Yes,\x20it\x20was\x20great!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x5
},{
'no':0x5,'bg':0x8,'dialogue':'(Chance\x20must\x27ve\x20gone\x20and\x20made\x20an\x20excuse\x20for\x20my\x20absence...\x20I\x27d\x20thank\x20him\x20but\x20it\x27s\x20his\x20fault\x20so\x20he\x20owed\x20me\x20that.)','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x6
},{
'no':0x6,'bg':0x8,'dialogue':'It\x27s\x20good\x20to\x20hear\x20that\x20you\x27ve\x20already\x20settled\x20in.','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x7
},{
'no':0x7,'bg':0x8,'dialogue':'If\x20you\x20haven\x27t\x20eaten\x20yet,\x20how\x20about\x20we\x20have\x20lunch\x20together?','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Agree.','scene':0xb,'item1':0x0,'item2':0x5,'action':-0x1
},{
'text':'Refuse.','scene':0x8,'item1':0x5,'item2':0x0,'action':-0x1
}],'scene':0x8
},{
'no':0x8,'bg':0x8,'dialogue':'Uh...\x20I\x27m\x20kind\x20of\x20tired,\x20Mo-','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x9
},{
'no':0x9,'bg':0x8,'dialogue':'Your\x20stomach\x20grumbles\x20loudly\x20before\x20you\x20could\x20even\x20finish\x20the\x20sentence.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xa
},{
'no':0xa,'bg':0x8,'dialogue':'Ahahaha...\x20','character':0x0,'pos':0x1,'emo':0x9,'anim':-0x1,'options':[],'scene':0xb
},{
'no':0xb,'bg':0x8,'dialogue':'Maybe\x20I\x20should\x20have\x20lunch.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xc
},{
'no':0xc,'bg':0x8,'dialogue':'Well,\x20set\x20the\x20table\x20and\x20let\x27s\x20eat\x20then.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0xd
},{
'no':0xd,'bg':0x0,'dialogue':'You\x20agreed\x20and\x20helped\x20set\x20the\x20table.','options':[],'scene':0xe
},{
'no':0xe,'bg':0x4,'dialogue':'Oh\x20wow,\x20Mom.\x20This\x20is\x20really\x20good!','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0xf
},{
'no':0xf,'bg':0x4,'dialogue':'It\x27s\x20been\x20a\x20while\x20since\x20I\x20made\x20this.\x20I\x27m\x20glad\x20I\x20still\x20know\x20how\x20to\x20make\x20it.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x10
},{
'no':0x10,'bg':0x4,'dialogue':'Yup!\x20It\x20tastes\x20just\x20like\x20I\x20remember\x20it.\x20Wasn\x27t\x20this\x20Dad\x27s\x20favori-','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x11
},{
'no':0x11,'bg':0x4,'dialogue':'Your\x20mentally\x20kicked\x20yourself\x20for\x20accidentally\x20mentioning\x20your\x20father.','options':[],'scene':0x12
},{
'no':0x12,'bg':0x4,'dialogue':'Sorry,\x20Mom.\x20I\x20didn\x27t\x20mean\x20to.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x13
},{
'no':0x13,'bg':0x4,'dialogue':'No,\x20it\x27s\x20quite\x20all\x20right.\x20You\x20didn\x27t\x20say\x20anything\x20wrong.','character':0x3,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x14
},{
'no':0x14,'bg':0x4,'dialogue':'Your\x20mom\x20reassured\x20you,\x20but\x20you\x20couldn\x27t\x20get\x20rid\x20of\x20the\x20discomfort\x20in\x20your\x20heart.','options':[],'scene':0x15
},{
'no':0x15,'bg':0x4,'dialogue':'Chance\x20made\x20you\x20an\x20offer...\x20maybe...','options':[{
'text':'Ask\x20about\x20Dad.','scene':0x17,'item1':0x5,'item2':0x5,'action':-0x1
},{
'text':'Leave\x20it\x20for\x20now.','scene':0x16,'item1':0x1,'item2':0x1,'action':-0x1
}],'scene':0x16
},{
'no':0x16,'bg':0x4,'dialogue':'(I\x20shouldn\x27t\x20chicken\x20out.)','options':[],'scene':0x17
},{
'no':0x17,'bg':0x4,'dialogue':'Hey,\x20Mom.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x18
},{
'no':0x18,'bg':0x4,'dialogue':'Yes?','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x19
},{
'no':0x19,'bg':0x4,'dialogue':'About\x20Dad...\x20Do\x20you\x20ever\x20wonder\x20why\x20he\x20just\x20left?','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x1a
},{
'no':0x1a,'bg':0x4,'dialogue':'Why\x20are\x20you\x20suddenly\x20asking\x20about\x20it?','character':0x3,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x1b
},{
'no':0x1b,'bg':0x4,'dialogue':'No\x20reason...\x20I\x20just\x20thought\x20about\x20it.','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x1c
},{
'no':0x1c,'bg':0x4,'dialogue':'*Sigh*','character':0x3,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x1d
},{
'no':0x1d,'bg':0x4,'dialogue':'It\x27s\x20okay\x20if\x20you\x20don\x27t\x20want\x20to\x20talk\x20about\x20it...\x20It\x27s\x20just\x20that-','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x1e
},{
'no':0x1e,'bg':0x4,'dialogue':'I\x20don\x27t\x20know\x20why\x20he\x20left\x20and\x20I\x27ve\x20always\x20thought\x20it\x20was\x20pointless\x20to\x20worry\x20about\x20it.','character':0x3,'pos':0x0,'emo':0x8,'anim':-0x1,'options':[],'scene':0x1f
},{
'no':0x1f,'bg':0x4,'dialogue':'After\x20all,\x20I\x20have\x20you\x20to\x20worry\x20about,\x20Goose.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x20
},{
'no':0x20,'bg':0x4,'dialogue':'Mom...','character':0x0,'pos':0x1,'emo':0x4,'anim':-0x1,'options':[],'scene':0x21
},{
'no':0x21,'bg':0x4,'dialogue':'Now\x20if\x20you\x20have\x20time\x20to\x20worry\x20about\x20the\x20past,\x20why\x20don\x27t\x20you\x20worry\x20about\x20passing\x20your\x20classes\x20instead?','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x22
},{
'no':0x22,'bg':0x4,'dialogue':'You\x20can\x27t\x20keep\x20slacking\x20off,\x20you\x20know!','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x23
},{
'no':0x23,'bg':0x4,'dialogue':'Geez,\x20Mom!\x20I\x20study\x20as\x20much\x20as\x20I\x20can,\x20okay?!','character':0x0,'pos':0x1,'emo':0xb,'anim':-0x1,'options':[],'scene':0x24
},{
'no':0x24,'bg':0x4,'dialogue':'Haha.\x20Sure\x20you\x20do,\x20Goose.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x25
},{
'no':0x25,'bg':0x4,'dialogue':'Be\x20a\x20sweetheart\x20and\x20clean\x20the\x20table\x20for\x20me,\x20okay?\x20I\x27m\x20a\x20little\x20tired\x20today.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x26
},{
'no':0x26,'bg':0x4,'dialogue':'Okay,\x20thanks\x20for\x20making\x20lunch.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x27
},{
'no':0x27,'bg':0x4,'dialogue':'Thank\x20you.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x28
},{
'no':0x28,'bg':0x4,'dialogue':'And\x20Goose...','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x29
},{
'no':0x29,'bg':0x4,'dialogue':'I\x20don\x27t\x20hate\x20your\x20father,\x20if\x20that\x27s\x20what\x20you\x27re\x20thinking.\x20He\x20must\x20have\x20had\x20his\x20reasons\x20for\x20doing\x20what\x20he\x20did.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x2a
},{
'no':0x2a,'bg':0x4,'dialogue':'That\x27s\x20what\x20I\x20choose\x20to\x20believe.','character':0x3,'pos':0x0,'emo':0x1,'anim':-0x1,'options':[],'scene':0x2b
},{
'no':0x2b,'bg':0x4,'dialogue':'Mom...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2c,'sfx':0x8
},{
'no':0x2c,'bg':0x4,'dialogue':'...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2d
},{
'no':0x2d,'bg':0x4,'dialogue':'I\x20don\x27t\x20know\x20what\x20to\x20do.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2e
},{
'no':0x2e,'bg':0x0,'dialogue':'You\x20decided\x20to\x20clean\x20up\x20and\x20then\x20return\x20to\x20your\x20bedroom.','options':[],'scene':0x2f
},{
'no':0x2f,'bg':0x5,'dialogue':'Phew.','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x30
},{
'no':0x30,'bg':0x5,'dialogue':'That\x20was\x20a\x20good\x20meal.','character':0x0,'pos':0x1,'emo':0x1,'anim':-0x1,'options':[],'scene':0x31
},{
'no':0x31,'bg':0x5,'dialogue':'Hmm...','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x32
},{
'no':0x32,'bg':0x6,'dialogue':'Whoa!\x20That\x27s\x20a\x20lot\x20of\x20messages\x20from\x20Lisa.','character':0x0,'pos':0x1,'emo':0xc,'anim':-0x1,'options':[],'scene':0x33,'sfx':0x10
},{
'no':0x33,'bg':0x0,'dialogue':'','options':[{
'text':'Text\x20with\x20Lisa!','scene':0x34,'item1':0x0,'item2':0x0,'action':0x2
}],'scene':0x34
},{
'no':0x34,'bg':0x5,'dialogue':'*SIIIIIIIIIIIIIIIIIGH*','character':0x0,'pos':0x1,'emo':0x8,'anim':-0x1,'options':[],'scene':0x35
},{
'no':0x35,'bg':0x5,'dialogue':'The\x20ends\x20justifying\x20the\x20means,\x20huh?','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x36
},{
'no':0x36,'bg':-0x1,'dialogue':'','options':[{
'text':'Text\x20with\x20Chance!','scene':0x37,'item1':0x0,'item2':0x0,'action':0x2
}],'scene':0x37
},{
'no':0x37,'bg':0x5,'dialogue':'There,\x20I\x20finally\x20agreed\x20to\x20Chance\x27s\x20proposal.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x38
},{
'no':0x38,'bg':0x5,'dialogue':'I\x27m\x20doing\x20this\x20for\x20Mom.\x20\x20I\x20don\x27t\x20want\x20to\x20ever\x20see\x20her\x20suffer\x20again.','character':0x0,'pos':0x1,'emo':0x0,'anim':-0x1,'options':[],'scene':0x39
},{
'no':0x39,'bg':0x0,'dialogue':'End\x20of\x20the\x20game.\x20Thank\x20you\x20for\x20playing!','options':[{
'text':'Back\x20To\x20Menu','scene':0x3a,'item1':0x0,'item2':0x0,'action':0x0
}],'scene':0x3a
}]
},{
'title':'Chapter\x205','intro':'This\x20is\x20the\x20story\x205.\x20It\x20has\x20not\x20been\x20completed\x20yet.','replayCost':0x2,'endSceneNo':0xb,'data':[{
'no':0x1,'bg':0x2,'dialogue':'This\x20scene\x20has\x20no\x20option.\x20Avatar\x20is\x20on\x20the\x20left.','character':0x0,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x2
},{
'no':0x2,'bg':0x2,'dialogue':'This\x20scene\x20has\x20one\x20option.\x20Avatar\x20is\x20on\x20the\x20right.\x0aIt\x20has\x20shaking\x20effect.','character':0x1,'pos':0x1,'emo':0x5,'anim':-0x1,'options':[{
'text':'Yes,\x20that\x27s\x20it.','scene':0x3,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x3,'bgPanning':0x0,'shaking':0x1
},{
'no':0x3,'bg':0x7,'dialogue':'This\x20scene\x20has\x202\x20options.\x20Avatar\x20is\x20on\x20the\x20left.\x20It\x20also\x20has\x20shaking\x20effect.','character':0x0,'pos':0x0,'emo':0x3,'anim':-0x1,'options':[{
'text':'Go\x20to\x20class.','scene':0x4,'item1':0x5,'item2':0x0,'action':-0x1
},{
'text':'Go\x20to\x20canteen.','scene':0x7,'item1':0x0,'item2':0x2,'action':-0x1
}],'scene':0x4,'shaking':0x1
},{
'no':0x4,'bg':0x5,'dialogue':'Hello\x20Liz!','character':0x0,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x5
},{
'no':0x5,'bg':0x5,'dialogue':'Hello\x20Nate!\x20I\x27m\x20smilling.','character':0x1,'pos':0x1,'emo':0x3,'anim':0x0,'options':[],'scene':0x6
},{
'no':0x6,'bg':0x5,'dialogue':'Let\x27s\x20go\x20to\x20the\x20canteen.','character':0x0,'pos':0x0,'emo':0x3,'anim':-0x1,'options':[{
'text':'Okay,\x20let\x27s\x20go.','scene':0x7,'item1':0x0,'item2':0x0,'action':-0x1
}],'scene':0x7
},{
'no':0x7,'bg':0x4,'dialogue':'2\x20beers\x20please!','character':0x0,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[],'scene':0x8
},{
'no':0x8,'bg':0x4,'dialogue':'Err,\x20I\x27d\x20like\x20a\x20glass\x20of\x20orange\x20juice\x20please.','character':0x1,'pos':0x1,'emo':0x2,'anim':-0x1,'options':[],'scene':0x9
},{
'no':0x9,'bg':0x3,'dialogue':'I\x20am\x20being\x20in\x20my\x20bedroom.','character':0x1,'pos':0x0,'emo':0x0,'anim':-0x1,'options':[{
'text':'Change\x20my\x20appearance.','scene':0xa,'item1':0x0,'item2':0x0,'action':0x1
}],'scene':0xa
},{
'no':0xa,'bg':0x0,'dialogue':'This\x20scene\x20has\x20a\x20black\x20background.\x20So\x20scary!\x20Let\x27s\x20go\x20to\x20the\x20Text\x20app.','options':[{
'text':'Text\x20with\x20Nolan!','scene':0xb,'item1':0x0,'item2':0x0,'action':0x2
}],'scene':0xb
},{
'no':0xb,'bg':0x7,'dialogue':'This\x20is\x20the\x20end\x20scene.','character':0x1,'pos':0x0,'emo':0x3,'anim':0x0,'options':[{
'text':'Go\x20home.','scene':0xc,'item1':0x0,'item2':0x0,'action':0x0
}],'scene':0xc
}]
}],_TEXT_MESSAGES=[],_TEXT_MESSAGES1=[{
'character':'MainCharacter','text':'Save\x20my\x20number!','image':''
},{
'character':'Lisa','text':'Okay.','image':''
},{
'character':'Lisa','text':'But\x20you\x20should\x20know\x20we\x27re\x20not\x20allowed\x20to\x20use\x20our\x20phones\x20in\x20class.','image':''
},{
'character':'Lisa','text':'','image':'sad'
},{
'character':'MainCharacter','text':'Of\x20course\x20I\x20know\x20that!','image':''
},{
'character':'MainCharacter','text':'It\x27s\x20not\x20going\x20to\x20stop\x20me\x20though!\x200^0','image':''
},{
'character':'Lisa','text':'You\x27re\x20pretty\x20stubborn,\x20especially\x20considering\x20you\x27re\x20a\x20new\x20student.\x20==;
','image':''
},{
'character':'MainCharacter','text':'Well,\x20yeah.\x20It\x27s\x20my\x20only\x20redeeming\x20quality.\x20:D','image':''
},{
'character':'MainCharacter','text':'','image':'smile'
},{
'character':'MainCharacter','text':'Say,\x20the\x20guy\x20who\x27s\x20sitting\x20on\x20the\x20last\x20seat\x20by\x20the\x20window.','image':''
},{
'character':'MainCharacter','text':'You\x20wouldn\x27t\x20happen\x20to\x20know\x20who\x20he\x20is,\x20right?','image':''
},{
'character':'Lisa','text':'Hmm...\x20hold\x20on\x20one\x20sec.','image':''
},{
'character':'Lisa','text':'That\x27s\x20Chance.\x20Why?','image':''
},{
'character':'MainCharacter','text':'It\x27s\x20the\x20guy\x20that\x20I\x20bumped\x20into\x20earlier.','image':''
},{
'character':'MainCharacter','text':'Isn\x27t\x20he\x20so\x20damn\x20handsome?','image':''
},{
'character':'Lisa','text':'I\x20guess,\x20he\x20is.','image':''
},{
'character':'Lisa','text':'I\x20think\x20he\x20transferred\x20around\x20the\x20same\x20time\x20as\x20Faith\x20did...','image':''
},{
'character':'Lisa','text':'That\x20was\x20around\x202\x20years\x20ago.','image':''
},{
'character':'MainCharacter','text':'OOOOOH.','image':''
},{
'character':'MainCharacter','text':'So\x20he\x27s\x20been\x20here\x20a\x20while,\x20huh?\x20@Q@','image':''
},{
'character':'Lisa','text':'Look\x20up.\x20Teacher.','image':''
}],_TEXT_MESSAGES2=[{
'character':'MainCharacter','text':'So,\x20you\x20didn\x27t\x20know\x20that\x20he\x20was\x20a\x20prince\x20either?','image':''
},{
'character':'Lisa','text':'No,\x20I\x20don\x27t\x20think\x20anyone\x20knew...','image':''
},{
'character':'Lisa','text':'That\x20was\x20actually\x20really\x20surprising.','image':''
},{
'character':'Lisa','text':'Though\x20I\x20thought\x20I\x20saw...','image':''
},{
'character':'MainCharacter','text':'What?','image':''
},{
'character':'Lisa','text':'Nah,\x20that\x20can\x27t\x20be.\x20Don\x27t\x20mind\x20me.','image':''
},{
'character':'Lisa','text':'Anyway,\x20I\x20have\x20to\x20go\x20study.\x20You\x20should\x20do\x20the\x20same.','image':''
},{
'character':'MainCharacter','text':'All\x20right.\x20Good\x20luck\x20and\x20maybe\x20a\x20little\x20bit\x20later.\x20:9','image':''
}],_TEXT_MESSAGES3=[{
'character':'MainCharacter','text':'Whoa,\x20you\x20messeged\x20A\x20LOT.','image':''
},{
'character':'Lisa','text':'Of\x20course,\x20I\x20did!\x20You\x20just\x20disappeared!','image':''
},{
'character':'Lisa','text':'What\x20happened\x20to\x20you?','image':''
},{
'character':'MainCharacter','text':'Oh,\x20it\x20was\x20Chase...\x20but\x20anyway\x20it\x27s\x20no\x20big\x20deal.','image':''
},{
'character':'MainCharacter','text':'Actually,\x20maybe\x20you\x20can\x20help\x20me\x20with\x20something?','image':''
},{
'character':'Lisa','text':'Uh...\x20Sure,\x20I\x20guess.\x20What\x20is\x20it?','image':''
},{
'character':'MainCharacter','text':'There\x27s\x20this\x20thing,\x20and\x20this\x20is\x20hypothetically\x20speaking.','image':''
},{
'character':'MainCharacter','text':'Say\x20that\x20someone\x20offers\x20you\x20a\x20better\x20life\x20and\x20something\x20you\x20could\x20potentially\x20want.\x20','image':''
},{
'character':'MainCharacter','text':'But\x20you\x20have\x20to\x20obey\x20them\x20to\x20do\x20something\x20that\x27s\x20not\x20really\x20THAT\x20bad,\x20but\x20is\x20pretty\x20annoying.','image':''
},{
'character':'MainCharacter','text':'What\x20would\x20you\x20do?','image':''
},{
'character':'Lisa','text':'Hmmmm...\x20It\x20depends\x20on\x20how\x20much\x20I\x20want\x20that\x20thing,\x20I\x20guess.','image':''
},{
'character':'Lisa','text':'Like\x20if\x20I\x20really\x20want\x20it\x20and\x20what\x20I\x20need\x20to\x20do\x20isn\x27t\x20that\x20bad?','image':''
},{
'character':'MainCharacter','text':'Even\x20if\x20it\x27s\x20a\x20super\x20annoying\x20thing?','image':''
},{
'character':'Lisa','text':'Yeah.\x20Ends\x20justifies\x20the\x20means?','image':''
},{
'character':'Lisa','text':'But\x20really,\x20what\x27s\x20this\x20about?','image':''
},{
'character':'Lisa','text':'That\x20doesn\x27t\x20sound\x20like\x20something\x20you\x20think\x20about\x20often.','image':''
},{
'character':'MainCharacter','text':'Are\x20you\x20accusing\x20me\x20of\x20not\x20thinking\x20about\x20things?!\x20:(','image':''
},{
'character':'Lisa','text':'What?\x20No.\x20That\x20wasn\x27t\x20my\x20point.\x20','image':''
},{
'character':'Lisa','text':'It\x27s\x20just\x20that\x20you\x20don\x27t\x20seem\x20like\x20the\x20phylosophical\x20type.','image':''
},{
'character':'MainCharacter','text':'That...\x20kind\x20of\x20sounds\x20like\x20the\x20same\x20thing.\x20:(((((','image':''
},{
'character':'MainCharacter','text':'But\x20you\x27re\x20right.\x20','image':''
},{
'character':'MainCharacter','text':'Thanks.','image':''
},{
'character':'MainCharacter','text':'I\x20guess\x20I\x27ll\x20take\x20a\x20nap\x20and\x20talk\x20to\x20you\x20later!','image':''
},{
'character':'Lisa','text':'All\x20right.','image':''
}],_TEXT_MESSAGES4=[{
'character':'MainCharacter','text':'Hey,\x20your\x20royal\x20jerkiness!','image':''
},{
'character':'Chance','text':'You\x20can\x20at\x20least\x20address\x20me\x20properly.','image':''
},{
'character':'Chance','text':'Or\x20if\x20not,\x20just\x20address\x20me\x20by\x20name.\x20','image':''
},{
'character':'MainCharacter','text':'Whatevs.\x20','image':''
},{
'character':'Chance','text':'Have\x20you\x20thought\x20about\x20it?','image':''
},{
'character':'MainCharacter','text':'Yes.','image':''
},{
'character':'Chance','text':'That\x20was\x20fast.\x20I\x20thought\x20you\x20would\x20take\x20longer.','image':''
},{
'character':'MainCharacter','text':'I\x27ll\x20agree\x20to\x20help\x20you.','image':''
},{
'character':'MainCharacter','text':'But\x20I\x20want\x20to\x20know\x20more\x20about\x20why\x20it\x20HAS\x20to\x20be\x20me.','image':''
},{
'character':'MainCharacter','text':'I\x20don\x27t\x20really\x20trust\x20you,\x20but\x20your\x20offer\x20isn\x27t\x20bad.','image':''
},{
'character':'Chance','text':'I\x20don\x27t\x20need\x20you\x20to\x20trust\x20me.\x20I\x20just\x20need\x20you\x20to\x20play\x20along.','image':''
},{
'character':'Chance','text':'Meet\x20me\x20at\x20the\x20cafe\x20at\x205th\x20street\x20tomorrow.\x20','image':''
},{
'character':'Chance','text':'We\x27ll\x20discuss\x20it\x20further\x20then.','image':''
},{
'character':'Chance','text':'I\x27m\x20busy\x20right\x20now.','image':''
},{
'character':'MainCharacter','text':'Okay,\x20but\x20you\x20better\x20not\x20pull\x20anything\x20funny!','image':''
},{
'character':'Chance','text':'I\x20have\x20no\x20reason\x20to.\x20I\x20only\x20need\x20you\x20to\x20do\x20as\x20I\x20ask.','image':''
},{
'character':'Chance','text':'Nothing\x20more.','image':''
},{
'character':'MainCharacter','text':'Fine.\x20I\x27ll\x20talk\x20to\x20you\x20tomorrow.','image':''
},{
'character':'Chance','text':'Until\x20then.','image':''
},{
'character':'MainCharacter','text':'Also,\x20I\x20agree\x20to\x20marry\x20you\x20:)','image':''
},{
'character':'Chance','text':';
)','image':''
}];
var _SETTINGS={
'API':{
'Enabled':!0x0,'Log':{
'Events':{
'InitializeGame':!0x0,'EndGame':!0x0,'Level':{
'Begin':!0x0,'End':!0x0,'Win':!0x0,'Lose':!0x0,'Draw':!0x0
}
}
}
},'Ad':{
'Mobile':{
'Preroll':{
'Enabled':!0x0,'Duration':0x5,'Width':0x12c,'Height':0xfa,'Rotation':{
'Enabled':!0x1,'Weight':{
'MobileAdInGamePreroll':0x28,'MobileAdInGamePreroll2':0x28,'MobileAdInGamePreroll3':0x14
}
}
},'Header':{
'Enabled':!0x1,'Duration':0x5,'Width':0x140,'Height':0x32,'Rotation':{
'Enabled':!0x1,'Weight':{
'MobileAdInGameHeader':0x28,'MobileAdInGameHeader2':0x28,'MobileAdInGameHeader3':0x14
}
}
},'Footer':{
'Enabled':!0x1,'Duration':0x5,'Width':0x140,'Height':0x32,'Rotation':{
'Enabled':!0x1,'Weight':{
'MobileAdInGameFooter':0x28,'MobileAdInGameFooter2':0x28,'MobileAdInGameFooter3':0x14
}
}
},'End':{
'Enabled':!0x1,'Duration':0x1,'Width':0x12c,'Height':0xfa,'Rotation':{
'Enabled':!0x1,'Weight':{
'MobileAdInGameEnd':0x28,'MobileAdInGameEnd2':0x28,'MobileAdInGameEnd3':0x14
}
}
}
}
},'Language':{
'Default':'en'
},'DeveloperBranding':{
'Splash':{
'Enabled':!0x0
},'Logo':{
'Enabled':!0x0,'Link':'','LinkEnabled':!0x1,'NewWindow':!0x0,'Width':0xa6,'Height':0x3d
}
},'Branding':{
'Splash':{
'Enabled':!0x1
},'Logo':{
'Enabled':!0x1,'Link':'http://google.com','LinkEnabled':!0x0,'NewWindow':!0x0,'Width':0x118,'Height':0x22
}
},'MoreGames':{
'Enabled':!0x0,'Link':'','NewWindow':!0x0
},'Gamecenter':{
'Enabled':!0x0
}
};
var MobileAdInGamePreroll={
'ad_duration':_SETTINGS['Ad']['Mobile']['Preroll']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Preroll']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Preroll']['Height'],'ready_in':_STRINGS['Ad']['Mobile']['Preroll']['ReadyIn'],'loading':_STRINGS['Ad']['Mobile']['Preroll']['Loading'],'close':_STRINGS['Ad']['Mobile']['Preroll']['Close']+'&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
','Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Enabled']){
var _0x230102=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x18b9eb=_0x230102['MobileAdInGamePreroll'],_0x482546=_0x18b9eb+_0x230102['MobileAdInGamePreroll2'],_0x230102=_0x482546+_0x230102['MobileAdInGamePreroll3'],_0x4260aa=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4260aa);
_0x4260aa<=_0x18b9eb?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4260aa<=_0x482546?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4260aa<=_0x230102&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']);
this['overlay']=$('#'+this['selectedOverlayName']);
this['box']=$('#'+this['selectedOverlayName']+'-Box');
this['game']=$('#game');
this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
};
this['box']['width'](this['ad_width']);
this['box']['height'](this['ad_height']);
this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2);
this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2);
this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x38b585){
var _0x2325ae=_0x38b585,_0x4f701d=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x2325ae+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x2325ae--;
0x0>_0x2325ae&&(clearInterval(_0x4f701d),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x33e535=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x13b2bc=_0x33e535['MobileAdInGameHeader'],_0x5f48aa=_0x13b2bc+_0x33e535['MobileAdInGameHeader2'],_0x33e535=_0x5f48aa+_0x33e535['MobileAdInGameHeader3'],_0x217a97=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x217a97);
_0x217a97<=_0x13b2bc?this['selectedOverlayName']='MobileAdInGameHeader':_0x217a97<=_0x5f48aa?this['selectedOverlayName']='MobileAdInGameHeader2':_0x217a97<=_0x33e535&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2c3ef2){
var _0x295e8e=setInterval(function(){
_0x2c3ef2--;
0x0>_0x2c3ef2&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x295e8e));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x1a5c2a=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x3c7ab8=_0x1a5c2a['MobileAdInGameFooter'],_0x7b7f73=_0x3c7ab8+_0x1a5c2a['MobileAdInGameFooter2'],_0x1a5c2a=_0x7b7f73+_0x1a5c2a['MobileAdInGameFooter3'],_0x3ca966=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3ca966);
_0x3ca966<=_0x3c7ab8?this['selectedOverlayName']='MobileAdInGameFooter':_0x3ca966<=_0x7b7f73?this['selectedOverlayName']='MobileAdInGameFooter2':_0x3ca966<=_0x1a5c2a&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3a95f4){
var _0x5de31f=setInterval(function(){
_0x3a95f4--;
0x0>_0x3a95f4&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x5de31f));

},0x3e8);

}
};
var MobileAdInGameEnd={
'ad_duration':_SETTINGS['Ad']['Mobile']['End']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['End']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['End']['Height'],'ready_in':_STRINGS['Ad']['Mobile']['End']['ReadyIn'],'loading':_STRINGS['Ad']['Mobile']['End']['Loading'],'close':_STRINGS['Ad']['Mobile']['End']['Close']+'&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
','Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['End']['Rotation']['Enabled']){
var _0xe65b0e=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x3478b3=_0xe65b0e['MobileAdInGameEnd'],_0x242ee=_0x3478b3+_0xe65b0e['MobileAdInGameEnd2'],_0xe65b0e=_0x242ee+_0xe65b0e['MobileAdInGameEnd3'],_0x1448b5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1448b5);
_0x1448b5<=_0x3478b3?this['selectedOverlayName']='MobileAdInGameEnd':_0x1448b5<=_0x242ee?this['selectedOverlayName']='MobileAdInGameEnd2':_0x1448b5<=_0xe65b0e&&(this['selectedOverlayName']='MobileAdInGameEnd3');
console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']);
this['overlay']=$('#'+this['selectedOverlayName']);
this['box']=$('#'+this['selectedOverlayName']+'-Box');
this['game']=$('#game');
this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
};
this['box']['width'](this['ad_width']);
this['box']['height'](this['ad_height']);
this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2);
this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2);
this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3d17c8){
var _0x389710=_0x3d17c8,_0x5110f0=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x389710+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x389710--;
0x0>_0x389710&&(clearInterval(_0x5110f0),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x4f76f1,_0xfe3d46){
var _0x328f09=function(){
var _0x512ceb=!![];
return function(_0xf034c2,_0x2e683e){
var _0x311c32=_0x512ceb?function(){
if(_0x2e683e){
var _0x5e23a3=_0x2e683e['apply'](_0xf034c2,arguments);
_0x2e683e=null;
return _0x5e23a3;

}
}:function(){

};
_0x512ceb=![];
return _0x311c32;

};

}();
var _0xb1c0b3=_0x328f09(this,function(){
var _0x511473=function(){

};
var _0x190fef=function(){
var _0x415f72;
try{
_0x415f72=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2ad961){
_0x415f72=window;

}return _0x415f72;

};
var _0x25543b=_0x190fef();
if(!_0x25543b['console']){
_0x25543b['console']=function(_0x36fd97){
var _0x3332fd={

};
_0x3332fd['log']=_0x36fd97;
_0x3332fd['warn']=_0x36fd97;
_0x3332fd['debug']=_0x36fd97;
_0x3332fd['info']=_0x36fd97;
_0x3332fd['error']=_0x36fd97;
_0x3332fd['exception']=_0x36fd97;
_0x3332fd['table']=_0x36fd97;
_0x3332fd['trace']=_0x36fd97;
return _0x3332fd;

}(_0x511473);

}else{
_0x25543b['console']['log']=_0x511473;
_0x25543b['console']['warn']=_0x511473;
_0x25543b['console']['debug']=_0x511473;
_0x25543b['console']['info']=_0x511473;
_0x25543b['console']['error']=_0x511473;
_0x25543b['console']['exception']=_0x511473;
_0x25543b['console']['table']=_0x511473;
_0x25543b['console']['trace']=_0x511473;

}
});
_0xb1c0b3();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x4f76f1['document']?_0xfe3d46(_0x4f76f1,!0x0):function(_0x3ece8a){
if(!_0x3ece8a['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0xfe3d46(_0x3ece8a);

}:_0xfe3d46(_0x4f76f1);

}('undefined'!=typeof window?window:this,function(_0x2edd2d,_0x1b42f5){
function _0x4e2214(_0x50dbfc,_0x59db00){
_0x59db00=_0x59db00||_0x2ecf11;
var _0xf2ee6d=_0x59db00['createElement']('script');
_0xf2ee6d['text']=_0x50dbfc;
_0x59db00['head']['appendChild'](_0xf2ee6d)['parentNode']['removeChild'](_0xf2ee6d);

}function _0x37e194(_0x28b42a){
var _0x1b8126=!!_0x28b42a&&'length'in _0x28b42a&&_0x28b42a['length'],_0x1c8bd0=_0x4c120c['type'](_0x28b42a);
return'function'!==_0x1c8bd0&&!_0x4c120c['isWindow'](_0x28b42a)&&('array'===_0x1c8bd0||0x0===_0x1b8126||'number'==typeof _0x1b8126&&0x0<_0x1b8126&&_0x1b8126-0x1 in _0x28b42a);

}function _0x12a131(_0x55ac9d,_0x3dedd4){
return _0x55ac9d['nodeName']&&_0x55ac9d['nodeName']['toLowerCase']()===_0x3dedd4['toLowerCase']();

}function _0x1e8e82(_0x13dd6d,_0x30d460,_0x45ecc2){
return _0x4c120c['isFunction'](_0x30d460)?_0x4c120c['grep'](_0x13dd6d,function(_0x1016f5,_0x53f1e4){
return!!_0x30d460['call'](_0x1016f5,_0x53f1e4,_0x1016f5)!==_0x45ecc2;

}):_0x30d460['nodeType']?_0x4c120c['grep'](_0x13dd6d,function(_0x46c699){
return _0x46c699===_0x30d460!==_0x45ecc2;

}):'string'!=typeof _0x30d460?_0x4c120c['grep'](_0x13dd6d,function(_0x586fd7){
return-0x1<_0x472baa['call'](_0x30d460,_0x586fd7)!==_0x45ecc2;

}):_0x502e9b['test'](_0x30d460)?_0x4c120c['filter'](_0x30d460,_0x13dd6d,_0x45ecc2):(_0x30d460=_0x4c120c['filter'](_0x30d460,_0x13dd6d),_0x4c120c['grep'](_0x13dd6d,function(_0x2335cd){
return-0x1<_0x472baa['call'](_0x30d460,_0x2335cd)!==_0x45ecc2&&0x1===_0x2335cd['nodeType'];

}));

}function _0x4f8272(_0x2304b8,_0x55d5b2){
for(;
(_0x2304b8=_0x2304b8[_0x55d5b2])&&0x1!==_0x2304b8['nodeType'];
);
return _0x2304b8;

}function _0xf848e8(_0x481d5f){
return _0x481d5f;

}function _0x86ce1a(_0x1c4681){
throw _0x1c4681;

}function _0x9befca(_0x2e1aa3,_0x1f9af3,_0x97d9d1,_0x2a4df7){
var _0xbf7f54;
try{
_0x2e1aa3&&_0x4c120c['isFunction'](_0xbf7f54=_0x2e1aa3['promise'])?_0xbf7f54['call'](_0x2e1aa3)['done'](_0x1f9af3)['fail'](_0x97d9d1):_0x2e1aa3&&_0x4c120c['isFunction'](_0xbf7f54=_0x2e1aa3['then'])?_0xbf7f54['call'](_0x2e1aa3,_0x1f9af3,_0x97d9d1):_0x1f9af3['apply'](void 0x0,[_0x2e1aa3]['slice'](_0x2a4df7));

}catch(_0x45344d){
_0x97d9d1['apply'](void 0x0,[_0x45344d]);

}
}function _0x403f34(){
_0x2ecf11['removeEventListener']('DOMContentLoaded',_0x403f34);
_0x2edd2d['removeEventListener']('load',_0x403f34);
_0x4c120c['ready']();

}function _0x26be25(){
this['expando']=_0x4c120c['expando']+_0x26be25['uid']++;

}function _0x5079ef(_0x349033,_0x1075fa,_0x5d1ce8){
var _0x20b7de;
if(void 0x0===_0x5d1ce8&&0x1===_0x349033['nodeType'])if(_0x20b7de='data-'+_0x1075fa['replace'](_0x4f49ed,'-$&')['toLowerCase'](),_0x5d1ce8=_0x349033['getAttribute'](_0x20b7de),'string'==typeof _0x5d1ce8){
try{
_0x5d1ce8='true'===_0x5d1ce8||'false'!==_0x5d1ce8&&('null'===_0x5d1ce8?null:_0x5d1ce8===+_0x5d1ce8+''?+_0x5d1ce8:_0x2b2bac['test'](_0x5d1ce8)?JSON['parse'](_0x5d1ce8):_0x5d1ce8);

}catch(_0x2018b7){

}_0x38a6b7['set'](_0x349033,_0x1075fa,_0x5d1ce8);

}else _0x5d1ce8=void 0x0;
return _0x5d1ce8;

}function _0x1929b2(_0x5e0983,_0x596c80,_0x4f5d68,_0x1f351d){
var _0x1f8393,_0x3b88b2=0x1,_0x100246=0x14,_0x2f1848=_0x1f351d?function(){
return _0x1f351d['cur']();

}:function(){
return _0x4c120c['css'](_0x5e0983,_0x596c80,'');

},_0x59df6a=_0x2f1848(),_0x44195b=_0x4f5d68&&_0x4f5d68[0x3]||(_0x4c120c['cssNumber'][_0x596c80]?'':'px'),_0x4c057c=(_0x4c120c['cssNumber'][_0x596c80]||'px'!==_0x44195b&&+_0x59df6a)&&_0x5465f0['exec'](_0x4c120c['css'](_0x5e0983,_0x596c80));
if(_0x4c057c&&_0x4c057c[0x3]!==_0x44195b){
_0x44195b=_0x44195b||_0x4c057c[0x3];
_0x4f5d68=_0x4f5d68||[];
_0x4c057c=+_0x59df6a||0x1;
do _0x3b88b2=_0x3b88b2||'.5',_0x4c057c/=_0x3b88b2,_0x4c120c['style'](_0x5e0983,_0x596c80,_0x4c057c+_0x44195b);
while(_0x3b88b2!==(_0x3b88b2=_0x2f1848()/_0x59df6a)&&0x1!==_0x3b88b2&&--_0x100246);

}return _0x4f5d68&&(_0x4c057c=+_0x4c057c||+_0x59df6a||0x0,_0x1f8393=_0x4f5d68[0x1]?_0x4c057c+(_0x4f5d68[0x1]+0x1)*_0x4f5d68[0x2]:+_0x4f5d68[0x2],_0x1f351d&&(_0x1f351d['unit']=_0x44195b,_0x1f351d['start']=_0x4c057c,_0x1f351d['end']=_0x1f8393)),_0x1f8393;

}function _0x13d904(_0x555c39,_0x4f3cb3){
for(var _0x2318e7,_0x1075ad,_0x538d38=[],_0x3f7fb0=0x0,_0x320cce=_0x555c39['length'];
_0x3f7fb0<_0x320cce;
_0x3f7fb0++)if(_0x1075ad=_0x555c39[_0x3f7fb0],_0x1075ad['style'])if(_0x2318e7=_0x1075ad['style']['display'],_0x4f3cb3){
if('none'===_0x2318e7&&(_0x538d38[_0x3f7fb0]=_0x1ccd5e['get'](_0x1075ad,'display')||null,_0x538d38[_0x3f7fb0]||(_0x1075ad['style']['display']='')),''===_0x1075ad['style']['display']&&_0x48d998(_0x1075ad)){
_0x2318e7=_0x538d38;
var _0x75ed44=_0x3f7fb0,_0x54bc71,_0x5ddb09=void 0x0;
_0x54bc71=_0x1075ad['ownerDocument'];
var _0x42653e=_0x1075ad['nodeName'];
_0x54bc71=(_0x1075ad=_0x222b31[_0x42653e])?_0x1075ad:(_0x5ddb09=_0x54bc71['body']['appendChild'](_0x54bc71['createElement'](_0x42653e)),_0x1075ad=_0x4c120c['css'](_0x5ddb09,'display'),_0x5ddb09['parentNode']['removeChild'](_0x5ddb09),'none'===_0x1075ad&&(_0x1075ad='block'),_0x222b31[_0x42653e]=_0x1075ad,_0x1075ad);
_0x2318e7[_0x75ed44]=_0x54bc71;

}
}else'none'!==_0x2318e7&&(_0x538d38[_0x3f7fb0]='none',_0x1ccd5e['set'](_0x1075ad,'display',_0x2318e7));
for(_0x3f7fb0=0x0;
_0x3f7fb0<_0x320cce;
_0x3f7fb0++)null!=_0x538d38[_0x3f7fb0]&&(_0x555c39[_0x3f7fb0]['style']['display']=_0x538d38[_0x3f7fb0]);
return _0x555c39;

}function _0x55a17a(_0x213241,_0xd870b3){
var _0x514ed6;
return _0x514ed6='undefined'!=typeof _0x213241['getElementsByTagName']?_0x213241['getElementsByTagName'](_0xd870b3||'*'):'undefined'!=typeof _0x213241['querySelectorAll']?_0x213241['querySelectorAll'](_0xd870b3||'*'):[],void 0x0===_0xd870b3||_0xd870b3&&_0x12a131(_0x213241,_0xd870b3)?_0x4c120c['merge']([_0x213241],_0x514ed6):_0x514ed6;

}function _0x24576b(_0x4b8a39,_0x472329){
for(var _0xd92382=0x0,_0x26dd13=_0x4b8a39['length'];
_0xd92382<_0x26dd13;
_0xd92382++)_0x1ccd5e['set'](_0x4b8a39[_0xd92382],'globalEval',!_0x472329||_0x1ccd5e['get'](_0x472329[_0xd92382],'globalEval'));

}function _0x5bec3e(_0x510136,_0x26b173,_0x19142,_0x43cdae,_0x38eb92){
for(var _0xae1829,_0x53de6e,_0x18ec01,_0x4e5157,_0x45a49f=_0x26b173['createDocumentFragment'](),_0x185d73=[],_0x11a8e9=0x0,_0x5931b2=_0x510136['length'];
_0x11a8e9<_0x5931b2;
_0x11a8e9++)if(_0xae1829=_0x510136[_0x11a8e9],_0xae1829||0x0===_0xae1829)if('object'===_0x4c120c['type'](_0xae1829))_0x4c120c['merge'](_0x185d73,_0xae1829['nodeType']?[_0xae1829]:_0xae1829);
else if(_0x311f70['test'](_0xae1829)){
_0x53de6e=_0x53de6e||_0x45a49f['appendChild'](_0x26b173['createElement']('div'));
_0x18ec01=(_0x3bab1f['exec'](_0xae1829)||['',''])[0x1]['toLowerCase']();
_0x18ec01=_0x11940c[_0x18ec01]||_0x11940c['_default'];
_0x53de6e['innerHTML']=_0x18ec01[0x1]+_0x4c120c['htmlPrefilter'](_0xae1829)+_0x18ec01[0x2];
for(_0x18ec01=_0x18ec01[0x0];
_0x18ec01--;
)_0x53de6e=_0x53de6e['lastChild'];
_0x4c120c['merge'](_0x185d73,_0x53de6e['childNodes']);
_0x53de6e=_0x45a49f['firstChild'];
_0x53de6e['textContent']='';

}else _0x185d73['push'](_0x26b173['createTextNode'](_0xae1829));
_0x45a49f['textContent']='';
for(_0x11a8e9=0x0;
_0xae1829=_0x185d73[_0x11a8e9++];
)if(_0x43cdae&&-0x1<_0x4c120c['inArray'](_0xae1829,_0x43cdae))_0x38eb92&&_0x38eb92['push'](_0xae1829);
else if(_0x4e5157=_0x4c120c['contains'](_0xae1829['ownerDocument'],_0xae1829),_0x53de6e=_0x55a17a(_0x45a49f['appendChild'](_0xae1829),'script'),_0x4e5157&&_0x24576b(_0x53de6e),_0x19142)for(_0x18ec01=0x0;
_0xae1829=_0x53de6e[_0x18ec01++];
)_0x29f644['test'](_0xae1829['type']||'')&&_0x19142['push'](_0xae1829);
return _0x45a49f;

}function _0x346e9d(){
return!0x0;

}function _0x186050(){
return!0x1;

}function _0x2f406a(){
try{
return _0x2ecf11['activeElement'];

}catch(_0x2add57){

}
}function _0x56d911(_0x450915,_0x1cfdeb,_0x55f22d,_0x490e84,_0x5ab03b,_0x53de49){
var _0x337070,_0x4181b2;
if('object'==typeof _0x1cfdeb){
'string'!=typeof _0x55f22d&&(_0x490e84=_0x490e84||_0x55f22d,_0x55f22d=void 0x0);
for(_0x4181b2 in _0x1cfdeb)_0x56d911(_0x450915,_0x4181b2,_0x55f22d,_0x490e84,_0x1cfdeb[_0x4181b2],_0x53de49);
return _0x450915;

}if(null==_0x490e84&&null==_0x5ab03b?(_0x5ab03b=_0x55f22d,_0x490e84=_0x55f22d=void 0x0):null==_0x5ab03b&&('string'==typeof _0x55f22d?(_0x5ab03b=_0x490e84,_0x490e84=void 0x0):(_0x5ab03b=_0x490e84,_0x490e84=_0x55f22d,_0x55f22d=void 0x0)),!0x1===_0x5ab03b)_0x5ab03b=_0x186050;
else if(!_0x5ab03b)return _0x450915;
return 0x1===_0x53de49&&(_0x337070=_0x5ab03b,_0x5ab03b=function(_0x3d7973){
return _0x4c120c()['off'](_0x3d7973),_0x337070['apply'](this,arguments);

},_0x5ab03b['guid']=_0x337070['guid']||(_0x337070['guid']=_0x4c120c['guid']++)),_0x450915['each'](function(){
_0x4c120c['event']['add'](this,_0x1cfdeb,_0x5ab03b,_0x490e84,_0x55f22d);

});

}function _0x1fae7d(_0x5c25a0,_0x7f9b67){
return _0x12a131(_0x5c25a0,'table')&&_0x12a131(0xb!==_0x7f9b67['nodeType']?_0x7f9b67:_0x7f9b67['firstChild'],'tr')?_0x4c120c('>tbody',_0x5c25a0)[0x0]||_0x5c25a0:_0x5c25a0;

}function _0x5ec632(_0x1003a3){
return _0x1003a3['type']=(null!==_0x1003a3['getAttribute']('type'))+'/'+_0x1003a3['type'],_0x1003a3;

}function _0x1d15a1(_0xe14cf9){
var _0x268f08=_0x1fb455['exec'](_0xe14cf9['type']);
return _0x268f08?_0xe14cf9['type']=_0x268f08[0x1]:_0xe14cf9['removeAttribute']('type'),_0xe14cf9;

}function _0x1cdb93(_0x2330e7,_0x55b443){
var _0x205a0e,_0x1cac68,_0x1136da,_0x4bf041,_0x3e374a,_0x43ab4a;
if(0x1===_0x55b443['nodeType']){
if(_0x1ccd5e['hasData'](_0x2330e7)&&(_0x205a0e=_0x1ccd5e['access'](_0x2330e7),_0x1cac68=_0x1ccd5e['set'](_0x55b443,_0x205a0e),_0x43ab4a=_0x205a0e['events']))for(_0x1136da in(delete _0x1cac68['handle'],_0x1cac68['events']={

},_0x43ab4a)){
_0x205a0e=0x0;
for(_0x1cac68=_0x43ab4a[_0x1136da]['length'];
_0x205a0e<_0x1cac68;
_0x205a0e++)_0x4c120c['event']['add'](_0x55b443,_0x1136da,_0x43ab4a[_0x1136da][_0x205a0e]);

}_0x38a6b7['hasData'](_0x2330e7)&&(_0x4bf041=_0x38a6b7['access'](_0x2330e7),_0x3e374a=_0x4c120c['extend']({

},_0x4bf041),_0x38a6b7['set'](_0x55b443,_0x3e374a));

}
}function _0xdd3c19(_0x8ce5e2,_0x1209a1,_0x1c3360,_0x1a8a29){
_0x1209a1=_0xee4000['apply']([],_0x1209a1);
var _0x30356a,_0x4cb8b6,_0x3da0e6,_0x1d9082,_0x120142=0x0,_0x363862=_0x8ce5e2['length'],_0x4b8579=_0x363862-0x1,_0x521b5a=_0x1209a1[0x0],_0x4a3e1c=_0x4c120c['isFunction'](_0x521b5a);
if(_0x4a3e1c||0x1<_0x363862&&'string'==typeof _0x521b5a&&!_0x58493b['checkClone']&&_0x24f15f['test'](_0x521b5a))return _0x8ce5e2['each'](function(_0x552585){
var _0x4f12f0=_0x8ce5e2['eq'](_0x552585);
_0x4a3e1c&&(_0x1209a1[0x0]=_0x521b5a['call'](this,_0x552585,_0x4f12f0['html']()));
_0xdd3c19(_0x4f12f0,_0x1209a1,_0x1c3360,_0x1a8a29);

});
if(_0x363862&&(_0x30356a=_0x5bec3e(_0x1209a1,_0x8ce5e2[0x0]['ownerDocument'],!0x1,_0x8ce5e2,_0x1a8a29),_0x4cb8b6=_0x30356a['firstChild'],0x1===_0x30356a['childNodes']['length']&&(_0x30356a=_0x4cb8b6),_0x4cb8b6||_0x1a8a29)){
_0x4cb8b6=_0x4c120c['map'](_0x55a17a(_0x30356a,'script'),_0x5ec632);
for(_0x3da0e6=_0x4cb8b6['length'];
_0x120142<_0x363862;
_0x120142++)_0x1d9082=_0x30356a,_0x120142!==_0x4b8579&&(_0x1d9082=_0x4c120c['clone'](_0x1d9082,!0x0,!0x0),_0x3da0e6&&_0x4c120c['merge'](_0x4cb8b6,_0x55a17a(_0x1d9082,'script'))),_0x1c3360['call'](_0x8ce5e2[_0x120142],_0x1d9082,_0x120142);
if(_0x3da0e6){
_0x30356a=_0x4cb8b6[_0x4cb8b6['length']-0x1]['ownerDocument'];
_0x4c120c['map'](_0x4cb8b6,_0x1d15a1);
for(_0x120142=0x0;
_0x120142<_0x3da0e6;
_0x120142++)_0x1d9082=_0x4cb8b6[_0x120142],_0x29f644['test'](_0x1d9082['type']||'')&&!_0x1ccd5e['access'](_0x1d9082,'globalEval')&&_0x4c120c['contains'](_0x30356a,_0x1d9082)&&(_0x1d9082['src']?_0x4c120c['_evalUrl']&&_0x4c120c['_evalUrl'](_0x1d9082['src']):_0x4e2214(_0x1d9082['textContent']['replace'](_0x3082fd,''),_0x30356a));

}
}return _0x8ce5e2;

}function _0x152e2e(_0x3c7c8f,_0x404d02,_0x1ded8f){
for(var _0x560750=_0x404d02?_0x4c120c['filter'](_0x404d02,_0x3c7c8f):_0x3c7c8f,_0x2f0c26=0x0;
null!=(_0x404d02=_0x560750[_0x2f0c26]);
_0x2f0c26++)_0x1ded8f||0x1!==_0x404d02['nodeType']||_0x4c120c['cleanData'](_0x55a17a(_0x404d02)),_0x404d02['parentNode']&&(_0x1ded8f&&_0x4c120c['contains'](_0x404d02['ownerDocument'],_0x404d02)&&_0x24576b(_0x55a17a(_0x404d02,'script')),_0x404d02['parentNode']['removeChild'](_0x404d02));
return _0x3c7c8f;

}function _0x269b0c(_0x379432,_0x254ece,_0x3d7d05){
var _0x3d7a3d,_0x349dca,_0x14e2a2,_0x3ccd84,_0x3fcb83=_0x379432['style'];
return _0x3d7d05=_0x3d7d05||_0xa870ed(_0x379432),_0x3d7d05&&(_0x3ccd84=_0x3d7d05['getPropertyValue'](_0x254ece)||_0x3d7d05[_0x254ece],''!==_0x3ccd84||_0x4c120c['contains'](_0x379432['ownerDocument'],_0x379432)||(_0x3ccd84=_0x4c120c['style'](_0x379432,_0x254ece)),!_0x58493b['pixelMarginRight']()&&_0x316d00['test'](_0x3ccd84)&&_0x5a1dcd['test'](_0x254ece)&&(_0x3d7a3d=_0x3fcb83['width'],_0x349dca=_0x3fcb83['minWidth'],_0x14e2a2=_0x3fcb83['maxWidth'],_0x3fcb83['minWidth']=_0x3fcb83['maxWidth']=_0x3fcb83['width']=_0x3ccd84,_0x3ccd84=_0x3d7d05['width'],_0x3fcb83['width']=_0x3d7a3d,_0x3fcb83['minWidth']=_0x349dca,_0x3fcb83['maxWidth']=_0x14e2a2)),void 0x0!==_0x3ccd84?_0x3ccd84+'':_0x3ccd84;

}function _0x3cc730(_0x301a5d,_0x4a1f76){
return{
'get':function(){
return _0x301a5d()?void delete this['get']:(this['get']=_0x4a1f76)['apply'](this,arguments);

}
};

}function _0x1cbadd(_0x77fd7b){
var _0x144520=_0x4c120c['cssProps'][_0x77fd7b];
if(!_0x144520){
var _0x144520=_0x4c120c['cssProps'],_0x18c172;
_0x4b7b2c:if(_0x18c172=_0x77fd7b,!(_0x18c172 in _0x2fc645)){
for(var _0x4064e0=_0x18c172[0x0]['toUpperCase']()+_0x18c172['slice'](0x1),_0x41d85c=_0x2881d7['length'];
_0x41d85c--;
)if(_0x18c172=_0x2881d7[_0x41d85c]+_0x4064e0,_0x18c172 in _0x2fc645)break _0x4b7b2c;
_0x18c172=void 0x0;

}_0x144520=_0x144520[_0x77fd7b]=_0x18c172||_0x77fd7b;

}return _0x144520;

}function _0x1b76af(_0x2d805a,_0x1fb18e,_0x288646){
return(_0x2d805a=_0x5465f0['exec'](_0x1fb18e))?Math['max'](0x0,_0x2d805a[0x2]-(_0x288646||0x0))+(_0x2d805a[0x3]||'px'):_0x1fb18e;

}function _0x2ca7b7(_0x149feb,_0x1a210c,_0x406442,_0x36e61d,_0xee8129){
var _0x380c62=0x0;
for(_0x1a210c=_0x406442===(_0x36e61d?'border':'content')?0x4:'width'===_0x1a210c?0x1:0x0;
0x4>_0x1a210c;
_0x1a210c+=0x2)'margin'===_0x406442&&(_0x380c62+=_0x4c120c['css'](_0x149feb,_0x406442+_0x50d028[_0x1a210c],!0x0,_0xee8129)),_0x36e61d?('content'===_0x406442&&(_0x380c62-=_0x4c120c['css'](_0x149feb,'padding'+_0x50d028[_0x1a210c],!0x0,_0xee8129)),'margin'!==_0x406442&&(_0x380c62-=_0x4c120c['css'](_0x149feb,'border'+_0x50d028[_0x1a210c]+'Width',!0x0,_0xee8129))):(_0x380c62+=_0x4c120c['css'](_0x149feb,'padding'+_0x50d028[_0x1a210c],!0x0,_0xee8129),'padding'!==_0x406442&&(_0x380c62+=_0x4c120c['css'](_0x149feb,'border'+_0x50d028[_0x1a210c]+'Width',!0x0,_0xee8129)));
return _0x380c62;

}function _0x102181(_0x289802,_0x318276,_0x4d0030){
var _0x2924d6,_0xb54e10=_0xa870ed(_0x289802),_0x352cd4=_0x269b0c(_0x289802,_0x318276,_0xb54e10),_0x592c44='border-box'===_0x4c120c['css'](_0x289802,'boxSizing',!0x1,_0xb54e10);
return _0x316d00['test'](_0x352cd4)?_0x352cd4:(_0x2924d6=_0x592c44&&(_0x58493b['boxSizingReliable']()||_0x352cd4===_0x289802['style'][_0x318276]),'auto'===_0x352cd4&&(_0x352cd4=_0x289802['offset'+_0x318276[0x0]['toUpperCase']()+_0x318276['slice'](0x1)]),_0x352cd4=parseFloat(_0x352cd4)||0x0,_0x352cd4+_0x2ca7b7(_0x289802,_0x318276,_0x4d0030||(_0x592c44?'border':'content'),_0x2924d6,_0xb54e10)+'px');

}function _0x5aed88(_0x1b43aa,_0x4f7c45,_0x4f9f62,_0x5b790d,_0x234464){
return new _0x5aed88['prototype']['init'](_0x1b43aa,_0x4f7c45,_0x4f9f62,_0x5b790d,_0x234464);

}function _0x17de4e(){
_0x54a4a5&&(!0x1===_0x2ecf11['hidden']&&_0x2edd2d['requestAnimationFrame']?_0x2edd2d['requestAnimationFrame'](_0x17de4e):_0x2edd2d['setTimeout'](_0x17de4e,_0x4c120c['fx']['interval']),_0x4c120c['fx']['tick']());

}function _0x37faa7(){
return _0x2edd2d['setTimeout'](function(){
_0x40a213=void 0x0;

}),_0x40a213=_0x4c120c['now']();

}function _0x36a231(_0x5f0004,_0x35ba93){
var _0x4106c3,_0xec7e7c=0x0,_0x5b6d8a={
'height':_0x5f0004
};
for(_0x35ba93=_0x35ba93?0x1:0x0;
0x4>_0xec7e7c;
_0xec7e7c+=0x2-_0x35ba93)_0x4106c3=_0x50d028[_0xec7e7c],_0x5b6d8a['margin'+_0x4106c3]=_0x5b6d8a['padding'+_0x4106c3]=_0x5f0004;
return _0x35ba93&&(_0x5b6d8a['opacity']=_0x5b6d8a['width']=_0x5f0004),_0x5b6d8a;

}function _0x1925eb(_0x5c7898,_0x243f88,_0x544bf0){
for(var _0x54743c,_0x217353=(_0x40d8eb['tweeners'][_0x243f88]||[])['concat'](_0x40d8eb['tweeners']['*']),_0x3448ba=0x0,_0x799295=_0x217353['length'];
_0x3448ba<_0x799295;
_0x3448ba++)if(_0x54743c=_0x217353[_0x3448ba]['call'](_0x544bf0,_0x243f88,_0x5c7898))return _0x54743c;

}function _0x40d8eb(_0x12f8e3,_0x2e9735,_0x398274){
var _0x361dd4,_0x33a494,_0x20b661=0x0,_0x412c86=_0x40d8eb['prefilters']['length'],_0x1b4728=_0x4c120c['Deferred']()['always'](function(){
delete _0x44c2f3['elem'];

}),_0x44c2f3=function(){
if(_0x33a494)return!0x1;
for(var _0x37b86e=_0x40a213||_0x37faa7(),_0x37b86e=Math['max'](0x0,_0x71e0de['startTime']+_0x71e0de['duration']-_0x37b86e),_0x1b34f3=0x1-(_0x37b86e/_0x71e0de['duration']||0x0),_0x3665af=0x0,_0x11d215=_0x71e0de['tweens']['length'];
_0x3665af<_0x11d215;
_0x3665af++)_0x71e0de['tweens'][_0x3665af]['run'](_0x1b34f3);
return _0x1b4728['notifyWith'](_0x12f8e3,[_0x71e0de,_0x1b34f3,_0x37b86e]),0x1>_0x1b34f3&&_0x11d215?_0x37b86e:(_0x11d215||_0x1b4728['notifyWith'](_0x12f8e3,[_0x71e0de,0x1,0x0]),_0x1b4728['resolveWith'](_0x12f8e3,[_0x71e0de]),!0x1);

},_0x71e0de=_0x1b4728['promise']({
'elem':_0x12f8e3,'props':_0x4c120c['extend']({

},_0x2e9735),'opts':_0x4c120c['extend'](!0x0,{
'specialEasing':{

},'easing':_0x4c120c['easing']['_default']
},_0x398274),'originalProperties':_0x2e9735,'originalOptions':_0x398274,'startTime':_0x40a213||_0x37faa7(),'duration':_0x398274['duration'],'tweens':[],'createTween':function(_0x58d56f,_0x4fe59f){
var _0x5554de=_0x4c120c['Tween'](_0x12f8e3,_0x71e0de['opts'],_0x58d56f,_0x4fe59f,_0x71e0de['opts']['specialEasing'][_0x58d56f]||_0x71e0de['opts']['easing']);
return _0x71e0de['tweens']['push'](_0x5554de),_0x5554de;

},'stop':function(_0x18498a){
var _0x4421a9=0x0,_0x54986b=_0x18498a?_0x71e0de['tweens']['length']:0x0;
if(_0x33a494)return this;
for(_0x33a494=!0x0;
_0x4421a9<_0x54986b;
_0x4421a9++)_0x71e0de['tweens'][_0x4421a9]['run'](0x1);
return _0x18498a?(_0x1b4728['notifyWith'](_0x12f8e3,[_0x71e0de,0x1,0x0]),_0x1b4728['resolveWith'](_0x12f8e3,[_0x71e0de,_0x18498a])):_0x1b4728['rejectWith'](_0x12f8e3,[_0x71e0de,_0x18498a]),this;

}
});
_0x2e9735=_0x71e0de['props'];
_0x398274=_0x71e0de['opts']['specialEasing'];
var _0x4275e9,_0x15c8ff,_0x46cf65,_0x126738;
for(_0x361dd4 in _0x2e9735)if(_0x4275e9=_0x4c120c['camelCase'](_0x361dd4),_0x15c8ff=_0x398274[_0x4275e9],_0x46cf65=_0x2e9735[_0x361dd4],Array['isArray'](_0x46cf65)&&(_0x15c8ff=_0x46cf65[0x1],_0x46cf65=_0x2e9735[_0x361dd4]=_0x46cf65[0x0]),_0x361dd4!==_0x4275e9&&(_0x2e9735[_0x4275e9]=_0x46cf65,delete _0x2e9735[_0x361dd4]),_0x126738=_0x4c120c['cssHooks'][_0x4275e9],_0x126738&&'expand'in _0x126738)for(_0x361dd4 in(_0x46cf65=_0x126738['expand'](_0x46cf65),delete _0x2e9735[_0x4275e9],_0x46cf65))_0x361dd4 in _0x2e9735||(_0x2e9735[_0x361dd4]=_0x46cf65[_0x361dd4],_0x398274[_0x361dd4]=_0x15c8ff);
else _0x398274[_0x4275e9]=_0x15c8ff;
for(;
_0x20b661<_0x412c86;
_0x20b661++)if(_0x361dd4=_0x40d8eb['prefilters'][_0x20b661]['call'](_0x71e0de,_0x12f8e3,_0x2e9735,_0x71e0de['opts']))return _0x4c120c['isFunction'](_0x361dd4['stop'])&&(_0x4c120c['_queueHooks'](_0x71e0de['elem'],_0x71e0de['opts']['queue'])['stop']=_0x4c120c['proxy'](_0x361dd4['stop'],_0x361dd4)),_0x361dd4;
return _0x4c120c['map'](_0x2e9735,_0x1925eb,_0x71e0de),_0x4c120c['isFunction'](_0x71e0de['opts']['start'])&&_0x71e0de['opts']['start']['call'](_0x12f8e3,_0x71e0de),_0x71e0de['progress'](_0x71e0de['opts']['progress'])['done'](_0x71e0de['opts']['done'],_0x71e0de['opts']['complete'])['fail'](_0x71e0de['opts']['fail'])['always'](_0x71e0de['opts']['always']),_0x4c120c['fx']['timer'](_0x4c120c['extend'](_0x44c2f3,{
'elem':_0x12f8e3,'anim':_0x71e0de,'queue':_0x71e0de['opts']['queue']
})),_0x71e0de;

}function _0x1c410d(_0x152e1b){
return(_0x152e1b['match'](_0x3cafe3)||[])['join']('\x20');

}function _0x2af130(_0x5d6ff4){
return _0x5d6ff4['getAttribute']&&_0x5d6ff4['getAttribute']('class')||'';

}function _0x184063(_0x12dbf2,_0xd09ed,_0x2dfcbe,_0x163517){
var _0x29c394;
if(Array['isArray'](_0xd09ed))_0x4c120c['each'](_0xd09ed,function(_0x5b07e4,_0x5cd938){
_0x2dfcbe||_0x5308f8['test'](_0x12dbf2)?_0x163517(_0x12dbf2,_0x5cd938):_0x184063(_0x12dbf2+'['+('object'==typeof _0x5cd938&&null!=_0x5cd938?_0x5b07e4:'')+']',_0x5cd938,_0x2dfcbe,_0x163517);

});
else if(_0x2dfcbe||'object'!==_0x4c120c['type'](_0xd09ed))_0x163517(_0x12dbf2,_0xd09ed);
else for(_0x29c394 in _0xd09ed)_0x184063(_0x12dbf2+'['+_0x29c394+']',_0xd09ed[_0x29c394],_0x2dfcbe,_0x163517);

}function _0x31a8f4(_0x2959f1){
return function(_0x43be83,_0x58d3be){
'string'!=typeof _0x43be83&&(_0x58d3be=_0x43be83,_0x43be83='*');
var _0x182797,_0x530a18=0x0,_0x2970be=_0x43be83['toLowerCase']()['match'](_0x3cafe3)||[];
if(_0x4c120c['isFunction'](_0x58d3be))for(;
_0x182797=_0x2970be[_0x530a18++];
)'+'===_0x182797[0x0]?(_0x182797=_0x182797['slice'](0x1)||'*',(_0x2959f1[_0x182797]=_0x2959f1[_0x182797]||[])['unshift'](_0x58d3be)):(_0x2959f1[_0x182797]=_0x2959f1[_0x182797]||[])['push'](_0x58d3be);

};

}function _0x3a7014(_0x1f0ded,_0x2161e,_0x585e8c,_0x4c671b){
function _0x42c3ea(_0x250fc7){
var _0x3241f1;
return _0x49f0b2[_0x250fc7]=!0x0,_0x4c120c['each'](_0x1f0ded[_0x250fc7]||[],function(_0x40cc15,_0xdb56d7){
var _0x44c533=_0xdb56d7(_0x2161e,_0x585e8c,_0x4c671b);
return'string'!=typeof _0x44c533||_0x6907ce||_0x49f0b2[_0x44c533]?_0x6907ce?!(_0x3241f1=_0x44c533):void 0x0:(_0x2161e['dataTypes']['unshift'](_0x44c533),_0x42c3ea(_0x44c533),!0x1);

}),_0x3241f1;

}var _0x49f0b2={

},_0x6907ce=_0x1f0ded===_0x300111;
return _0x42c3ea(_0x2161e['dataTypes'][0x0])||!_0x49f0b2['*']&&_0x42c3ea('*');

}function _0x3d24ea(_0x24f5ff,_0x31ce26){
var _0x10ba49,_0x2fac17,_0x1a49fc=_0x4c120c['ajaxSettings']['flatOptions']||{

};
for(_0x10ba49 in _0x31ce26)void 0x0!==_0x31ce26[_0x10ba49]&&((_0x1a49fc[_0x10ba49]?_0x24f5ff:_0x2fac17||(_0x2fac17={

}))[_0x10ba49]=_0x31ce26[_0x10ba49]);
return _0x2fac17&&_0x4c120c['extend'](!0x0,_0x24f5ff,_0x2fac17),_0x24f5ff;

}var _0x3d51b0=[],_0x2ecf11=_0x2edd2d['document'],_0x15a65f=Object['getPrototypeOf'],_0x5ba5e7=_0x3d51b0['slice'],_0xee4000=_0x3d51b0['concat'],_0x44baec=_0x3d51b0['push'],_0x472baa=_0x3d51b0['indexOf'],_0x1dacc3={

},_0x1c43d2=_0x1dacc3['toString'],_0x447b8f=_0x1dacc3['hasOwnProperty'],_0x161880=_0x447b8f['toString'],_0x267e2b=_0x161880['call'](Object),_0x58493b={

},_0x4c120c=function(_0x488c1c,_0x15d899){
return new _0x4c120c['fn']['init'](_0x488c1c,_0x15d899);

},_0x4b6b4f=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x3dbc24=/^-ms-/,_0x22659d=/-([a-z])/g,_0x2762f3=function(_0x4b1a62,_0x4ad4e4){
return _0x4ad4e4['toUpperCase']();

};
_0x4c120c['fn']=_0x4c120c['prototype']={
'jquery':'3.2.1','constructor':_0x4c120c,'length':0x0,'toArray':function(){
return _0x5ba5e7['call'](this);

},'get':function(_0x926baa){
return null==_0x926baa?_0x5ba5e7['call'](this):0x0>_0x926baa?this[_0x926baa+this['length']]:this[_0x926baa];

},'pushStack':function(_0x149f4e){
_0x149f4e=_0x4c120c['merge'](this['constructor'](),_0x149f4e);
return _0x149f4e['prevObject']=this,_0x149f4e;

},'each':function(_0xfa8cf1){
return _0x4c120c['each'](this,_0xfa8cf1);

},'map':function(_0x471817){
return this['pushStack'](_0x4c120c['map'](this,function(_0x1eb1b7,_0x492a07){
return _0x471817['call'](_0x1eb1b7,_0x492a07,_0x1eb1b7);

}));

},'slice':function(){
return this['pushStack'](_0x5ba5e7['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x1457c4){
var _0x18c3be=this['length'];
_0x1457c4=+_0x1457c4+(0x0>_0x1457c4?_0x18c3be:0x0);
return this['pushStack'](0x0<=_0x1457c4&&_0x1457c4<_0x18c3be?[this[_0x1457c4]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x44baec,'sort':_0x3d51b0['sort'],'splice':_0x3d51b0['splice']
};
_0x4c120c['extend']=_0x4c120c['fn']['extend']=function(){
var _0x4a222f,_0x3a3b74,_0x26b9d5,_0x5ec8ce,_0xd74019,_0x176441,_0x30324a=arguments[0x0]||{

},_0x521e74=0x1,_0x4b22fa=arguments['length'],_0x3fa914=!0x1;
'boolean'==typeof _0x30324a&&(_0x3fa914=_0x30324a,_0x30324a=arguments[_0x521e74]||{

},_0x521e74++);
'object'==typeof _0x30324a||_0x4c120c['isFunction'](_0x30324a)||(_0x30324a={

});
for(_0x521e74===_0x4b22fa&&(_0x30324a=this,_0x521e74--);
_0x521e74<_0x4b22fa;
_0x521e74++)if(null!=(_0x4a222f=arguments[_0x521e74]))for(_0x3a3b74 in _0x4a222f)_0x26b9d5=_0x30324a[_0x3a3b74],_0x5ec8ce=_0x4a222f[_0x3a3b74],_0x30324a!==_0x5ec8ce&&(_0x3fa914&&_0x5ec8ce&&(_0x4c120c['isPlainObject'](_0x5ec8ce)||(_0xd74019=Array['isArray'](_0x5ec8ce)))?(_0xd74019?(_0xd74019=!0x1,_0x176441=_0x26b9d5&&Array['isArray'](_0x26b9d5)?_0x26b9d5:[]):_0x176441=_0x26b9d5&&_0x4c120c['isPlainObject'](_0x26b9d5)?_0x26b9d5:{

},_0x30324a[_0x3a3b74]=_0x4c120c['extend'](_0x3fa914,_0x176441,_0x5ec8ce)):void 0x0!==_0x5ec8ce&&(_0x30324a[_0x3a3b74]=_0x5ec8ce));
return _0x30324a;

};
_0x4c120c['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x560b57){
throw Error(_0x560b57);

},'noop':function(){

},'isFunction':function(_0x279eb5){
return'function'===_0x4c120c['type'](_0x279eb5);

},'isWindow':function(_0x547469){
return null!=_0x547469&&_0x547469===_0x547469['window'];

},'isNumeric':function(_0x1638f9){
var _0x547717=_0x4c120c['type'](_0x1638f9);
return('number'===_0x547717||'string'===_0x547717)&&!isNaN(_0x1638f9-parseFloat(_0x1638f9));

},'isPlainObject':function(_0x43ed88){
var _0x5ec5a7,_0x116ec3;
return!(!_0x43ed88||'[object\x20Object]'!==_0x1c43d2['call'](_0x43ed88))&&(!(_0x5ec5a7=_0x15a65f(_0x43ed88))||(_0x116ec3=_0x447b8f['call'](_0x5ec5a7,'constructor')&&_0x5ec5a7['constructor'],'function'==typeof _0x116ec3&&_0x161880['call'](_0x116ec3)===_0x267e2b));

},'isEmptyObject':function(_0x7a124c){
for(var _0x5c9eca in _0x7a124c)return!0x1;
return!0x0;

},'type':function(_0x32a0f4){
return null==_0x32a0f4?_0x32a0f4+'':'object'==typeof _0x32a0f4||'function'==typeof _0x32a0f4?_0x1dacc3[_0x1c43d2['call'](_0x32a0f4)]||'object':typeof _0x32a0f4;

},'globalEval':function(_0xf58ba9){
_0x4e2214(_0xf58ba9);

},'camelCase':function(_0x13b312){
return _0x13b312['replace'](_0x3dbc24,'ms-')['replace'](_0x22659d,_0x2762f3);

},'each':function(_0x46a4a0,_0x3dcdbf){
var _0x298aa5,_0x186319=0x0;
if(_0x37e194(_0x46a4a0))for(_0x298aa5=_0x46a4a0['length'];
_0x186319<_0x298aa5&&!0x1!==_0x3dcdbf['call'](_0x46a4a0[_0x186319],_0x186319,_0x46a4a0[_0x186319]);
_0x186319++);
else for(_0x186319 in _0x46a4a0)if(!0x1===_0x3dcdbf['call'](_0x46a4a0[_0x186319],_0x186319,_0x46a4a0[_0x186319]))break;
return _0x46a4a0;

},'trim':function(_0x2fd896){
return null==_0x2fd896?'':(_0x2fd896+'')['replace'](_0x4b6b4f,'');

},'makeArray':function(_0x59a589,_0x5c1a9c){
var _0x246b21=_0x5c1a9c||[];
return null!=_0x59a589&&(_0x37e194(Object(_0x59a589))?_0x4c120c['merge'](_0x246b21,'string'==typeof _0x59a589?[_0x59a589]:_0x59a589):_0x44baec['call'](_0x246b21,_0x59a589)),_0x246b21;

},'inArray':function(_0x132f95,_0x1f6cc6,_0x531d4e){
return null==_0x1f6cc6?-0x1:_0x472baa['call'](_0x1f6cc6,_0x132f95,_0x531d4e);

},'merge':function(_0x29a0ce,_0x228581){
for(var _0x141814=+_0x228581['length'],_0x15106b=0x0,_0x237ff1=_0x29a0ce['length'];
_0x15106b<_0x141814;
_0x15106b++)_0x29a0ce[_0x237ff1++]=_0x228581[_0x15106b];
return _0x29a0ce['length']=_0x237ff1,_0x29a0ce;

},'grep':function(_0x448869,_0x5bf440,_0x406e19){
for(var _0x13bc34=[],_0x32e58f=0x0,_0x567898=_0x448869['length'],_0x375477=!_0x406e19;
_0x32e58f<_0x567898;
_0x32e58f++)_0x406e19=!_0x5bf440(_0x448869[_0x32e58f],_0x32e58f),_0x406e19!==_0x375477&&_0x13bc34['push'](_0x448869[_0x32e58f]);
return _0x13bc34;

},'map':function(_0x43efc4,_0x515ce8,_0x17a1fc){
var _0x3f9d9d,_0x51004a,_0xb4a3da=0x0,_0x5db5b8=[];
if(_0x37e194(_0x43efc4))for(_0x3f9d9d=_0x43efc4['length'];
_0xb4a3da<_0x3f9d9d;
_0xb4a3da++)_0x51004a=_0x515ce8(_0x43efc4[_0xb4a3da],_0xb4a3da,_0x17a1fc),null!=_0x51004a&&_0x5db5b8['push'](_0x51004a);
else for(_0xb4a3da in _0x43efc4)_0x51004a=_0x515ce8(_0x43efc4[_0xb4a3da],_0xb4a3da,_0x17a1fc),null!=_0x51004a&&_0x5db5b8['push'](_0x51004a);
return _0xee4000['apply']([],_0x5db5b8);

},'guid':0x1,'proxy':function(_0x1e9e26,_0x430f8e){
var _0x1852e2,_0x52f191,_0x41c07f;
if('string'==typeof _0x430f8e&&(_0x1852e2=_0x1e9e26[_0x430f8e],_0x430f8e=_0x1e9e26,_0x1e9e26=_0x1852e2),_0x4c120c['isFunction'](_0x1e9e26))return _0x52f191=_0x5ba5e7['call'](arguments,0x2),_0x41c07f=function(){
return _0x1e9e26['apply'](_0x430f8e||this,_0x52f191['concat'](_0x5ba5e7['call'](arguments)));

},_0x41c07f['guid']=_0x1e9e26['guid']=_0x1e9e26['guid']||_0x4c120c['guid']++,_0x41c07f;

},'now':Date['now'],'support':_0x58493b
});
'function'==typeof Symbol&&(_0x4c120c['fn'][Symbol['iterator']]=_0x3d51b0[Symbol['iterator']]);
_0x4c120c['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x14a7a2,_0xd83c1d){
_0x1dacc3['[object\x20'+_0xd83c1d+']']=_0xd83c1d['toLowerCase']();

});
var _0x2da611,_0x5b32e9=_0x2edd2d,_0x433f13=function(_0x1c1b17,_0x552fbb,_0xe9af3c,_0x106148){
var _0x1cd314,_0x34578a,_0x23e6e6,_0x354372,_0x428d94,_0x4c8322=_0x552fbb&&_0x552fbb['ownerDocument'],_0x43a50f=_0x552fbb?_0x552fbb['nodeType']:0x9;
if(_0xe9af3c=_0xe9af3c||[],'string'!=typeof _0x1c1b17||!_0x1c1b17||0x1!==_0x43a50f&&0x9!==_0x43a50f&&0xb!==_0x43a50f)return _0xe9af3c;
if(!_0x106148&&((_0x552fbb?_0x552fbb['ownerDocument']||_0x552fbb:_0x271018)!==_0x36eeb3&&_0x2fad49(_0x552fbb),_0x552fbb=_0x552fbb||_0x36eeb3,_0xe8df77)){
if(0xb!==_0x43a50f&&(_0x354372=_0x444e63['exec'](_0x1c1b17)))if(_0x1cd314=_0x354372[0x1])if(0x9===_0x43a50f){
if(!(_0x34578a=_0x552fbb['getElementById'](_0x1cd314)))return _0xe9af3c;
if(_0x34578a['id']===_0x1cd314)return _0xe9af3c['push'](_0x34578a),_0xe9af3c;

}else{
if(_0x4c8322&&(_0x34578a=_0x4c8322['getElementById'](_0x1cd314))&&_0x22603d(_0x552fbb,_0x34578a)&&_0x34578a['id']===_0x1cd314)return _0xe9af3c['push'](_0x34578a),_0xe9af3c;

}else{
if(_0x354372[0x2])return _0x3bd315['apply'](_0xe9af3c,_0x552fbb['getElementsByTagName'](_0x1c1b17)),_0xe9af3c;
if((_0x1cd314=_0x354372[0x3])&&_0x4da4ab['getElementsByClassName']&&_0x552fbb['getElementsByClassName'])return _0x3bd315['apply'](_0xe9af3c,_0x552fbb['getElementsByClassName'](_0x1cd314)),_0xe9af3c;

}if(_0x4da4ab['qsa']&&!_0x11ecd9[_0x1c1b17+'\x20']&&(!_0xd316f1||!_0xd316f1['test'](_0x1c1b17))){
if(0x1!==_0x43a50f)_0x4c8322=_0x552fbb,_0x428d94=_0x1c1b17;
else if('object'!==_0x552fbb['nodeName']['toLowerCase']()){
(_0x23e6e6=_0x552fbb['getAttribute']('id'))?_0x23e6e6=_0x23e6e6['replace'](_0x666160,_0x126ba9):_0x552fbb['setAttribute']('id',_0x23e6e6=_0x659d5d);
_0x34578a=_0x230dbb(_0x1c1b17);
for(_0x1cd314=_0x34578a['length'];
_0x1cd314--;
)_0x34578a[_0x1cd314]='#'+_0x23e6e6+'\x20'+_0xe57f78(_0x34578a[_0x1cd314]);
_0x428d94=_0x34578a['join'](',');
_0x4c8322=_0x4aded1['test'](_0x1c1b17)&&_0x49726a(_0x552fbb['parentNode'])||_0x552fbb;

}if(_0x428d94)try{
return _0x3bd315['apply'](_0xe9af3c,_0x4c8322['querySelectorAll'](_0x428d94)),_0xe9af3c;

}catch(_0x2939c1){

}finally{
_0x23e6e6===_0x659d5d&&_0x552fbb['removeAttribute']('id');

}
}
}return _0x52ff87(_0x1c1b17['replace'](_0x1017d6,'$1'),_0x552fbb,_0xe9af3c,_0x106148);

},_0x23855a=function(){
function _0x229572(_0xa71944,_0xed9cd6){
return _0x5c78ca['push'](_0xa71944+'\x20')>_0x2fba60['cacheLength']&&delete _0x229572[_0x5c78ca['shift']()],_0x229572[_0xa71944+'\x20']=_0xed9cd6;

}var _0x5c78ca=[];
return _0x229572;

},_0x13a1fa=function(_0x3728c7){
return _0x3728c7[_0x659d5d]=!0x0,_0x3728c7;

},_0x10f85d=function(_0x517846){
var _0x55031f=_0x36eeb3['createElement']('fieldset');
try{
return!!_0x517846(_0x55031f);

}catch(_0x408c57){
return!0x1;

}finally{
_0x55031f['parentNode']&&_0x55031f['parentNode']['removeChild'](_0x55031f);

}
},_0xdd7ca7=function(_0x401660,_0x534dc1){
for(var _0x27eec9=_0x401660['split']('|'),_0x165455=_0x27eec9['length'];
_0x165455--;
)_0x2fba60['attrHandle'][_0x27eec9[_0x165455]]=_0x534dc1;

},_0x23c144=function(_0x2e33e3,_0x527721){
var _0x6b0f56=_0x527721&&_0x2e33e3,_0x2690d2=_0x6b0f56&&0x1===_0x2e33e3['nodeType']&&0x1===_0x527721['nodeType']&&_0x2e33e3['sourceIndex']-_0x527721['sourceIndex'];
if(_0x2690d2)return _0x2690d2;
if(_0x6b0f56)for(;
_0x6b0f56=_0x6b0f56['nextSibling'];
)if(_0x6b0f56===_0x527721)return-0x1;
return _0x2e33e3?0x1:-0x1;

},_0x4380b1=function(_0x27bf81){
return function(_0x30168d){
return'input'===_0x30168d['nodeName']['toLowerCase']()&&_0x30168d['type']===_0x27bf81;

};

},_0xca237e=function(_0xffebc9){
return function(_0x340f24){
var _0x40dccd=_0x340f24['nodeName']['toLowerCase']();
return('input'===_0x40dccd||'button'===_0x40dccd)&&_0x340f24['type']===_0xffebc9;

};

},_0x533024=function(_0x551477){
return function(_0x46f4ce){
return'form'in _0x46f4ce?_0x46f4ce['parentNode']&&!0x1===_0x46f4ce['disabled']?'label'in _0x46f4ce?'label'in _0x46f4ce['parentNode']?_0x46f4ce['parentNode']['disabled']===_0x551477:_0x46f4ce['disabled']===_0x551477:_0x46f4ce['isDisabled']===_0x551477||_0x46f4ce['isDisabled']!==!_0x551477&&_0x2f2e5c(_0x46f4ce)===_0x551477:_0x46f4ce['disabled']===_0x551477:'label'in _0x46f4ce&&_0x46f4ce['disabled']===_0x551477;

};

},_0x40f899=function(_0x12a973){
return _0x13a1fa(function(_0x2787b9){
return _0x2787b9=+_0x2787b9,_0x13a1fa(function(_0x4105cf,_0x324ff4){
for(var _0x5f3c28,_0x21e362=_0x12a973([],_0x4105cf['length'],_0x2787b9),_0x31c2ea=_0x21e362['length'];
_0x31c2ea--;
)_0x4105cf[_0x5f3c28=_0x21e362[_0x31c2ea]]&&(_0x4105cf[_0x5f3c28]=!(_0x324ff4[_0x5f3c28]=_0x4105cf[_0x5f3c28]));

});

});

},_0x49726a=function(_0x1fdbd5){
return _0x1fdbd5&&'undefined'!=typeof _0x1fdbd5['getElementsByTagName']&&_0x1fdbd5;

},_0x3a7220=function(){

},_0xe57f78=function(_0x1d7226){
for(var _0xd96577=0x0,_0x5f5899=_0x1d7226['length'],_0xcc816b='';
_0xd96577<_0x5f5899;
_0xd96577++)_0xcc816b+=_0x1d7226[_0xd96577]['value'];
return _0xcc816b;

},_0x16dabf=function(_0xefb982,_0x91141a,_0x3ce2e1){
var _0x4819ba=_0x91141a['dir'],_0x1ef27d=_0x91141a['next'],_0x172239=_0x1ef27d||_0x4819ba,_0x1975de=_0x3ce2e1&&'parentNode'===_0x172239,_0x161587=_0x149943++;
return _0x91141a['first']?function(_0x186d0a,_0x4fa343,_0x4e2503){
for(;
_0x186d0a=_0x186d0a[_0x4819ba];
)if(0x1===_0x186d0a['nodeType']||_0x1975de)return _0xefb982(_0x186d0a,_0x4fa343,_0x4e2503);
return!0x1;

}:function(_0x1120ea,_0x386720,_0x2e84d4){
var _0x5ef670,_0x48497c,_0x105b71,_0x11782a=[_0x2ca0e5,_0x161587];
if(_0x2e84d4)for(;
_0x1120ea=_0x1120ea[_0x4819ba];
){
if((0x1===_0x1120ea['nodeType']||_0x1975de)&&_0xefb982(_0x1120ea,_0x386720,_0x2e84d4))return!0x0;

}else for(;
_0x1120ea=_0x1120ea[_0x4819ba];
)if(0x1===_0x1120ea['nodeType']||_0x1975de)if(_0x105b71=_0x1120ea[_0x659d5d]||(_0x1120ea[_0x659d5d]={

}),_0x48497c=_0x105b71[_0x1120ea['uniqueID']]||(_0x105b71[_0x1120ea['uniqueID']]={

}),_0x1ef27d&&_0x1ef27d===_0x1120ea['nodeName']['toLowerCase']())_0x1120ea=_0x1120ea[_0x4819ba]||_0x1120ea;
else{
if((_0x5ef670=_0x48497c[_0x172239])&&_0x5ef670[0x0]===_0x2ca0e5&&_0x5ef670[0x1]===_0x161587)return _0x11782a[0x2]=_0x5ef670[0x2];
if(_0x48497c[_0x172239]=_0x11782a,_0x11782a[0x2]=_0xefb982(_0x1120ea,_0x386720,_0x2e84d4))return!0x0;

}return!0x1;

};

},_0x5c2635=function(_0x48e72d){
return 0x1<_0x48e72d['length']?function(_0x4d68bf,_0x4ea990,_0x317c93){
for(var _0x3159a8=_0x48e72d['length'];
_0x3159a8--;
)if(!_0x48e72d[_0x3159a8](_0x4d68bf,_0x4ea990,_0x317c93))return!0x1;
return!0x0;

}:_0x48e72d[0x0];

},_0x212b3c=function(_0x3521cf,_0x175387,_0x13d031,_0x223d6a,_0x5598b5){
for(var _0x5e7c91,_0x1b1f4c=[],_0x58d6ae=0x0,_0x37dff3=_0x3521cf['length'],_0x511b27=null!=_0x175387;
_0x58d6ae<_0x37dff3;
_0x58d6ae++)(_0x5e7c91=_0x3521cf[_0x58d6ae])&&(_0x13d031&&!_0x13d031(_0x5e7c91,_0x223d6a,_0x5598b5)||(_0x1b1f4c['push'](_0x5e7c91),_0x511b27&&_0x175387['push'](_0x58d6ae)));
return _0x1b1f4c;

},_0xc4a5aa=function(_0x395604,_0x3a1569,_0x48097f,_0x5ce91e,_0x2a924c,_0x59b9b9){
return _0x5ce91e&&!_0x5ce91e[_0x659d5d]&&(_0x5ce91e=_0xc4a5aa(_0x5ce91e)),_0x2a924c&&!_0x2a924c[_0x659d5d]&&(_0x2a924c=_0xc4a5aa(_0x2a924c,_0x59b9b9)),_0x13a1fa(function(_0x4062eb,_0x3de29a,_0x4567bc,_0xae21ea){
var _0x4acef5,_0x6a7636,_0x44b1dd=[],_0x37a50c=[],_0x35483b=_0x3de29a['length'],_0xbbe72b;
if(!(_0xbbe72b=_0x4062eb)){
_0xbbe72b=_0x3a1569||'*';
for(var _0x46bdf9=_0x4567bc['nodeType']?[_0x4567bc]:_0x4567bc,_0x5e2229=[],_0xf9d2f4=0x0,_0x49298c=_0x46bdf9['length'];
_0xf9d2f4<_0x49298c;
_0xf9d2f4++)_0x433f13(_0xbbe72b,_0x46bdf9[_0xf9d2f4],_0x5e2229);
_0xbbe72b=_0x5e2229;

}_0xbbe72b=!_0x395604||!_0x4062eb&&_0x3a1569?_0xbbe72b:_0x212b3c(_0xbbe72b,_0x44b1dd,_0x395604,_0x4567bc,_0xae21ea);
_0x46bdf9=_0x48097f?_0x2a924c||(_0x4062eb?_0x395604:_0x35483b||_0x5ce91e)?[]:_0x3de29a:_0xbbe72b;
if(_0x48097f&&_0x48097f(_0xbbe72b,_0x46bdf9,_0x4567bc,_0xae21ea),_0x5ce91e){
_0x4acef5=_0x212b3c(_0x46bdf9,_0x37a50c);
_0x5ce91e(_0x4acef5,[],_0x4567bc,_0xae21ea);
for(_0x4567bc=_0x4acef5['length'];
_0x4567bc--;
)(_0x6a7636=_0x4acef5[_0x4567bc])&&(_0x46bdf9[_0x37a50c[_0x4567bc]]=!(_0xbbe72b[_0x37a50c[_0x4567bc]]=_0x6a7636));

}if(_0x4062eb){
if(_0x2a924c||_0x395604){
if(_0x2a924c){
_0x4acef5=[];
for(_0x4567bc=_0x46bdf9['length'];
_0x4567bc--;
)(_0x6a7636=_0x46bdf9[_0x4567bc])&&_0x4acef5['push'](_0xbbe72b[_0x4567bc]=_0x6a7636);
_0x2a924c(null,_0x46bdf9=[],_0x4acef5,_0xae21ea);

}for(_0x4567bc=_0x46bdf9['length'];
_0x4567bc--;
)(_0x6a7636=_0x46bdf9[_0x4567bc])&&-0x1<(_0x4acef5=_0x2a924c?_0x3e75ee(_0x4062eb,_0x6a7636):_0x44b1dd[_0x4567bc])&&(_0x4062eb[_0x4acef5]=!(_0x3de29a[_0x4acef5]=_0x6a7636));

}
}else _0x46bdf9=_0x212b3c(_0x46bdf9===_0x3de29a?_0x46bdf9['splice'](_0x35483b,_0x46bdf9['length']):_0x46bdf9),_0x2a924c?_0x2a924c(null,_0x3de29a,_0x46bdf9,_0xae21ea):_0x3bd315['apply'](_0x3de29a,_0x46bdf9);

});

},_0x31fa6c=function(_0x5051c3){
var _0x49939e,_0x101228,_0x5a71c8,_0x379929=_0x5051c3['length'],_0x4b00d5=_0x2fba60['relative'][_0x5051c3[0x0]['type']];
_0x101228=_0x4b00d5||_0x2fba60['relative']['\x20'];
for(var _0xc9a022=_0x4b00d5?0x1:0x0,_0xe8a92d=_0x16dabf(function(_0x4b21e1){
return _0x4b21e1===_0x49939e;

},_0x101228,!0x0),_0x49e220=_0x16dabf(function(_0x3636d2){
return-0x1<_0x3e75ee(_0x49939e,_0x3636d2);

},_0x101228,!0x0),_0x462f6a=[function(_0x3af2ac,_0x848a33,_0x57b2f3){
_0x3af2ac=!_0x4b00d5&&(_0x57b2f3||_0x848a33!==_0xc86e34)||((_0x49939e=_0x848a33)['nodeType']?_0xe8a92d(_0x3af2ac,_0x848a33,_0x57b2f3):_0x49e220(_0x3af2ac,_0x848a33,_0x57b2f3));
return _0x49939e=null,_0x3af2ac;

}];
_0xc9a022<_0x379929;
_0xc9a022++)if(_0x101228=_0x2fba60['relative'][_0x5051c3[_0xc9a022]['type']])_0x462f6a=[_0x16dabf(_0x5c2635(_0x462f6a),_0x101228)];
else{
if(_0x101228=_0x2fba60['filter'][_0x5051c3[_0xc9a022]['type']]['apply'](null,_0x5051c3[_0xc9a022]['matches']),_0x101228[_0x659d5d]){
for(_0x5a71c8=++_0xc9a022;
_0x5a71c8<_0x379929&&!_0x2fba60['relative'][_0x5051c3[_0x5a71c8]['type']];
_0x5a71c8++);
return _0xc4a5aa(0x1<_0xc9a022&&_0x5c2635(_0x462f6a),0x1<_0xc9a022&&_0xe57f78(_0x5051c3['slice'](0x0,_0xc9a022-0x1)['concat']({
'value':'\x20'===_0x5051c3[_0xc9a022-0x2]['type']?'*':''
}))['replace'](_0x1017d6,'$1'),_0x101228,_0xc9a022<_0x5a71c8&&_0x31fa6c(_0x5051c3['slice'](_0xc9a022,_0x5a71c8)),_0x5a71c8<_0x379929&&_0x31fa6c(_0x5051c3=_0x5051c3['slice'](_0x5a71c8)),_0x5a71c8<_0x379929&&_0xe57f78(_0x5051c3));

}_0x462f6a['push'](_0x101228);

}return _0x5c2635(_0x462f6a);

},_0x209cc2,_0x4da4ab,_0x2fba60,_0x44e168,_0x20f8d5,_0x230dbb,_0x47a38d,_0x52ff87,_0xc86e34,_0x2b56ef,_0x4c8081,_0x2fad49,_0x36eeb3,_0x38d257,_0xe8df77,_0xd316f1,_0x2712b9,_0x5b1260,_0x22603d,_0x659d5d='sizzle'+0x1*new Date(),_0x271018=_0x5b32e9['document'],_0x2ca0e5=0x0,_0x149943=0x0,_0x4f095a=_0x23855a(),_0x9b74e1=_0x23855a(),_0x11ecd9=_0x23855a(),_0xe99324=function(_0x51c8d0,_0x2e46bd){
return _0x51c8d0===_0x2e46bd&&(_0x4c8081=!0x0),0x0;

},_0x12b923={

}['hasOwnProperty'],_0x3bcc83=[],_0x6ca620=_0x3bcc83['pop'],_0x2d7673=_0x3bcc83['push'],_0x3bd315=_0x3bcc83['push'],_0x16bd4b=_0x3bcc83['slice'],_0x3e75ee=function(_0x11d69c,_0x3fed79){
for(var _0x35ec69=0x0,_0x4f641d=_0x11d69c['length'];
_0x35ec69<_0x4f641d;
_0x35ec69++)if(_0x11d69c[_0x35ec69]===_0x3fed79)return _0x35ec69;
return-0x1;

},_0x2935fb=/[\x20\t\r\n\f]+/g,_0x1017d6=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x988e0c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x3a4d82=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x4b69a1=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x1e383=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0xbf1759=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x2a82aa={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0xb269fe=/^(?:input|select|textarea|button)$/i,_0x31aacb=/^h\d$/i,_0x2496b2=/^[^{
]+\{
\s*\[native \w/,_0x444e63=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x4aded1=/[+~]/,_0x15f2b9=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x1cce0b=function(_0x5c08e1,_0x5e05ef,_0x2e07ce){
_0x5c08e1='0x'+_0x5e05ef-0x10000;
return _0x5c08e1!==_0x5c08e1||_0x2e07ce?_0x5e05ef:0x0>_0x5c08e1?String['fromCharCode'](_0x5c08e1+0x10000):String['fromCharCode'](_0x5c08e1>>0xa|0xd800,0x3ff&_0x5c08e1|0xdc00);

},_0x666160=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x126ba9=function(_0x1c24a1,_0x45498b){
return _0x45498b?' '===_0x1c24a1?'�':_0x1c24a1['slice'](0x0,-0x1)+'\x5c'+_0x1c24a1['charCodeAt'](_0x1c24a1['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x1c24a1;

},_0x35f1ec=function(){
_0x2fad49();

},_0x2f2e5c=_0x16dabf(function(_0x48e705){
return!0x0===_0x48e705['disabled']&&('form'in _0x48e705||'label'in _0x48e705);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x3bd315['apply'](_0x3bcc83=_0x16bd4b['call'](_0x271018['childNodes']),_0x271018['childNodes']),_0x3bcc83[_0x271018['childNodes']['length']]['nodeType'];

}catch(_0x4de66d){
_0x3bd315={
'apply':_0x3bcc83['length']?function(_0x1d4204,_0x9ac34e){
_0x2d7673['apply'](_0x1d4204,_0x16bd4b['call'](_0x9ac34e));

}:function(_0x450251,_0x340108){
for(var _0x5b734e=_0x450251['length'],_0xa7e850=0x0;
_0x450251[_0x5b734e++]=_0x340108[_0xa7e850++];
);
_0x450251['length']=_0x5b734e-0x1;

}
};

}_0x4da4ab=_0x433f13['support']={

};
_0x20f8d5=_0x433f13['isXML']=function(_0x18797f){
_0x18797f=_0x18797f&&(_0x18797f['ownerDocument']||_0x18797f)['documentElement'];
return!!_0x18797f&&'HTML'!==_0x18797f['nodeName'];

};
_0x2fad49=_0x433f13['setDocument']=function(_0x158a13){
var _0x5ae371,_0x18aecc;
_0x158a13=_0x158a13?_0x158a13['ownerDocument']||_0x158a13:_0x271018;
return _0x158a13!==_0x36eeb3&&0x9===_0x158a13['nodeType']&&_0x158a13['documentElement']?(_0x36eeb3=_0x158a13,_0x38d257=_0x36eeb3['documentElement'],_0xe8df77=!_0x20f8d5(_0x36eeb3),_0x271018!==_0x36eeb3&&(_0x18aecc=_0x36eeb3['defaultView'])&&_0x18aecc['top']!==_0x18aecc&&(_0x18aecc['addEventListener']?_0x18aecc['addEventListener']('unload',_0x35f1ec,!0x1):_0x18aecc['attachEvent']&&_0x18aecc['attachEvent']('onunload',_0x35f1ec)),_0x4da4ab['attributes']=_0x10f85d(function(_0xc2ebf){
return _0xc2ebf['className']='i',!_0xc2ebf['getAttribute']('className');

}),_0x4da4ab['getElementsByTagName']=_0x10f85d(function(_0x29efff){
return _0x29efff['appendChild'](_0x36eeb3['createComment']('')),!_0x29efff['getElementsByTagName']('*')['length'];

}),_0x4da4ab['getElementsByClassName']=_0x2496b2['test'](_0x36eeb3['getElementsByClassName']),_0x4da4ab['getById']=_0x10f85d(function(_0x59a272){
return _0x38d257['appendChild'](_0x59a272)['id']=_0x659d5d,!_0x36eeb3['getElementsByName']||!_0x36eeb3['getElementsByName'](_0x659d5d)['length'];

}),_0x4da4ab['getById']?(_0x2fba60['filter']['ID']=function(_0x2b1c68){
var _0x1aba09=_0x2b1c68['replace'](_0x15f2b9,_0x1cce0b);
return function(_0x3f226b){
return _0x3f226b['getAttribute']('id')===_0x1aba09;

};

},_0x2fba60['find']['ID']=function(_0x29587e,_0x125172){
if('undefined'!=typeof _0x125172['getElementById']&&_0xe8df77){
var _0x5426bd=_0x125172['getElementById'](_0x29587e);
return _0x5426bd?[_0x5426bd]:[];

}
}):(_0x2fba60['filter']['ID']=function(_0x3ff985){
var _0x39a0aa=_0x3ff985['replace'](_0x15f2b9,_0x1cce0b);
return function(_0x189b14){
return(_0x189b14='undefined'!=typeof _0x189b14['getAttributeNode']&&_0x189b14['getAttributeNode']('id'))&&_0x189b14['value']===_0x39a0aa;

};

},_0x2fba60['find']['ID']=function(_0x15ec4a,_0x4dcfcc){
if('undefined'!=typeof _0x4dcfcc['getElementById']&&_0xe8df77){
var _0x201798,_0x96c861,_0xbcef24,_0x55fef1=_0x4dcfcc['getElementById'](_0x15ec4a);
if(_0x55fef1){
if(_0x201798=_0x55fef1['getAttributeNode']('id'),_0x201798&&_0x201798['value']===_0x15ec4a)return[_0x55fef1];
_0xbcef24=_0x4dcfcc['getElementsByName'](_0x15ec4a);
for(_0x96c861=0x0;
_0x55fef1=_0xbcef24[_0x96c861++];
)if(_0x201798=_0x55fef1['getAttributeNode']('id'),_0x201798&&_0x201798['value']===_0x15ec4a)return[_0x55fef1];

}return[];

}
}),_0x2fba60['find']['TAG']=_0x4da4ab['getElementsByTagName']?function(_0x2f4fc3,_0x1b428f){
return'undefined'!=typeof _0x1b428f['getElementsByTagName']?_0x1b428f['getElementsByTagName'](_0x2f4fc3):_0x4da4ab['qsa']?_0x1b428f['querySelectorAll'](_0x2f4fc3):void 0x0;

}:function(_0x49ca04,_0x4cbcdb){
var _0x47338f,_0x360c3d=[],_0x126821=0x0,_0x116b46=_0x4cbcdb['getElementsByTagName'](_0x49ca04);
if('*'===_0x49ca04){
for(;
_0x47338f=_0x116b46[_0x126821++];
)0x1===_0x47338f['nodeType']&&_0x360c3d['push'](_0x47338f);
return _0x360c3d;

}return _0x116b46;

},_0x2fba60['find']['CLASS']=_0x4da4ab['getElementsByClassName']&&function(_0x2e534a,_0x12146f){
if('undefined'!=typeof _0x12146f['getElementsByClassName']&&_0xe8df77)return _0x12146f['getElementsByClassName'](_0x2e534a);

},_0x2712b9=[],_0xd316f1=[],(_0x4da4ab['qsa']=_0x2496b2['test'](_0x36eeb3['querySelectorAll']))&&(_0x10f85d(function(_0x37c0be){
_0x38d257['appendChild'](_0x37c0be)['innerHTML']='<a\x20id=\x27'+_0x659d5d+'\x27></a><select\x20id=\x27'+_0x659d5d+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x37c0be['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0xd316f1['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x37c0be['querySelectorAll']('[selected]')['length']||_0xd316f1['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x37c0be['querySelectorAll']('[id~='+_0x659d5d+'-]')['length']||_0xd316f1['push']('~=');
_0x37c0be['querySelectorAll'](':checked')['length']||_0xd316f1['push'](':checked');
_0x37c0be['querySelectorAll']('a#'+_0x659d5d+'+*')['length']||_0xd316f1['push']('.#.+[+~]');

}),_0x10f85d(function(_0x2ec19f){
_0x2ec19f['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x8a40b6=_0x36eeb3['createElement']('input');
_0x8a40b6['setAttribute']('type','hidden');
_0x2ec19f['appendChild'](_0x8a40b6)['setAttribute']('name','D');
_0x2ec19f['querySelectorAll']('[name=d]')['length']&&_0xd316f1['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x2ec19f['querySelectorAll'](':enabled')['length']&&_0xd316f1['push'](':enabled',':disabled');
_0x38d257['appendChild'](_0x2ec19f)['disabled']=!0x0;
0x2!==_0x2ec19f['querySelectorAll'](':disabled')['length']&&_0xd316f1['push'](':enabled',':disabled');
_0x2ec19f['querySelectorAll']('*,:x');
_0xd316f1['push'](',.*:');

})),(_0x4da4ab['matchesSelector']=_0x2496b2['test'](_0x5b1260=_0x38d257['matches']||_0x38d257['webkitMatchesSelector']||_0x38d257['mozMatchesSelector']||_0x38d257['oMatchesSelector']||_0x38d257['msMatchesSelector']))&&_0x10f85d(function(_0x35c0cc){
_0x4da4ab['disconnectedMatch']=_0x5b1260['call'](_0x35c0cc,'*');
_0x5b1260['call'](_0x35c0cc,'[s!=\x27\x27]:x');
_0x2712b9['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0xd316f1=_0xd316f1['length']&&RegExp(_0xd316f1['join']('|')),_0x2712b9=_0x2712b9['length']&&RegExp(_0x2712b9['join']('|')),_0x5ae371=_0x2496b2['test'](_0x38d257['compareDocumentPosition']),_0x22603d=_0x5ae371||_0x2496b2['test'](_0x38d257['contains'])?function(_0x135904,_0x326282){
var _0x394327=0x9===_0x135904['nodeType']?_0x135904['documentElement']:_0x135904,_0x31ec1d=_0x326282&&_0x326282['parentNode'];
return _0x135904===_0x31ec1d||!(!_0x31ec1d||0x1!==_0x31ec1d['nodeType']||!(_0x394327['contains']?_0x394327['contains'](_0x31ec1d):_0x135904['compareDocumentPosition']&&0x10&_0x135904['compareDocumentPosition'](_0x31ec1d)));

}:function(_0x15d22d,_0x50c112){
if(_0x50c112)for(;
_0x50c112=_0x50c112['parentNode'];
)if(_0x50c112===_0x15d22d)return!0x0;
return!0x1;

},_0xe99324=_0x5ae371?function(_0xccd2ae,_0x9fa912){
if(_0xccd2ae===_0x9fa912)return _0x4c8081=!0x0,0x0;
var _0x26e71b=!_0xccd2ae['compareDocumentPosition']-!_0x9fa912['compareDocumentPosition'];
return _0x26e71b?_0x26e71b:(_0x26e71b=(_0xccd2ae['ownerDocument']||_0xccd2ae)===(_0x9fa912['ownerDocument']||_0x9fa912)?_0xccd2ae['compareDocumentPosition'](_0x9fa912):0x1,0x1&_0x26e71b||!_0x4da4ab['sortDetached']&&_0x9fa912['compareDocumentPosition'](_0xccd2ae)===_0x26e71b?_0xccd2ae===_0x36eeb3||_0xccd2ae['ownerDocument']===_0x271018&&_0x22603d(_0x271018,_0xccd2ae)?-0x1:_0x9fa912===_0x36eeb3||_0x9fa912['ownerDocument']===_0x271018&&_0x22603d(_0x271018,_0x9fa912)?0x1:_0x2b56ef?_0x3e75ee(_0x2b56ef,_0xccd2ae)-_0x3e75ee(_0x2b56ef,_0x9fa912):0x0:0x4&_0x26e71b?-0x1:0x1);

}:function(_0xce4cb6,_0x2727b8){
if(_0xce4cb6===_0x2727b8)return _0x4c8081=!0x0,0x0;
var _0x3e8758,_0x2c800e=0x0;
_0x3e8758=_0xce4cb6['parentNode'];
var _0x23f36d=_0x2727b8['parentNode'],_0xf2cbc5=[_0xce4cb6],_0x367ef1=[_0x2727b8];
if(!_0x3e8758||!_0x23f36d)return _0xce4cb6===_0x36eeb3?-0x1:_0x2727b8===_0x36eeb3?0x1:_0x3e8758?-0x1:_0x23f36d?0x1:_0x2b56ef?_0x3e75ee(_0x2b56ef,_0xce4cb6)-_0x3e75ee(_0x2b56ef,_0x2727b8):0x0;
if(_0x3e8758===_0x23f36d)return _0x23c144(_0xce4cb6,_0x2727b8);
for(_0x3e8758=_0xce4cb6;
_0x3e8758=_0x3e8758['parentNode'];
)_0xf2cbc5['unshift'](_0x3e8758);
for(_0x3e8758=_0x2727b8;
_0x3e8758=_0x3e8758['parentNode'];
)_0x367ef1['unshift'](_0x3e8758);
for(;
_0xf2cbc5[_0x2c800e]===_0x367ef1[_0x2c800e];
)_0x2c800e++;
return _0x2c800e?_0x23c144(_0xf2cbc5[_0x2c800e],_0x367ef1[_0x2c800e]):_0xf2cbc5[_0x2c800e]===_0x271018?-0x1:_0x367ef1[_0x2c800e]===_0x271018?0x1:0x0;

},_0x36eeb3):_0x36eeb3;

};
_0x433f13['matches']=function(_0x30f21d,_0x2cc811){
return _0x433f13(_0x30f21d,null,null,_0x2cc811);

};
_0x433f13['matchesSelector']=function(_0x1153d9,_0x1bf333){
if((_0x1153d9['ownerDocument']||_0x1153d9)!==_0x36eeb3&&_0x2fad49(_0x1153d9),_0x1bf333=_0x1bf333['replace'](_0x4b69a1,'=\x27$1\x27]'),_0x4da4ab['matchesSelector']&&_0xe8df77&&!_0x11ecd9[_0x1bf333+'\x20']&&(!_0x2712b9||!_0x2712b9['test'](_0x1bf333))&&(!_0xd316f1||!_0xd316f1['test'](_0x1bf333)))try{
var _0x4d23ff=_0x5b1260['call'](_0x1153d9,_0x1bf333);
if(_0x4d23ff||_0x4da4ab['disconnectedMatch']||_0x1153d9['document']&&0xb!==_0x1153d9['document']['nodeType'])return _0x4d23ff;

}catch(_0x3a2102){

}return 0x0<_0x433f13(_0x1bf333,_0x36eeb3,null,[_0x1153d9])['length'];

};
_0x433f13['contains']=function(_0x3e2a0f,_0x3ffe1f){
return(_0x3e2a0f['ownerDocument']||_0x3e2a0f)!==_0x36eeb3&&_0x2fad49(_0x3e2a0f),_0x22603d(_0x3e2a0f,_0x3ffe1f);

};
_0x433f13['attr']=function(_0x2f9de8,_0x77a8d4){
(_0x2f9de8['ownerDocument']||_0x2f9de8)!==_0x36eeb3&&_0x2fad49(_0x2f9de8);
var _0x294ce6=_0x2fba60['attrHandle'][_0x77a8d4['toLowerCase']()],_0x294ce6=_0x294ce6&&_0x12b923['call'](_0x2fba60['attrHandle'],_0x77a8d4['toLowerCase']())?_0x294ce6(_0x2f9de8,_0x77a8d4,!_0xe8df77):void 0x0;
return void 0x0!==_0x294ce6?_0x294ce6:_0x4da4ab['attributes']||!_0xe8df77?_0x2f9de8['getAttribute'](_0x77a8d4):(_0x294ce6=_0x2f9de8['getAttributeNode'](_0x77a8d4))&&_0x294ce6['specified']?_0x294ce6['value']:null;

};
_0x433f13['escape']=function(_0x1c32f8){
return(_0x1c32f8+'')['replace'](_0x666160,_0x126ba9);

};
_0x433f13['error']=function(_0x26d63b){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x26d63b);

};
_0x433f13['uniqueSort']=function(_0x299ac4){
var _0x470a9b,_0x2b11f5=[],_0xcdc007=0x0,_0x37d821=0x0;
if(_0x4c8081=!_0x4da4ab['detectDuplicates'],_0x2b56ef=!_0x4da4ab['sortStable']&&_0x299ac4['slice'](0x0),_0x299ac4['sort'](_0xe99324),_0x4c8081){
for(;
_0x470a9b=_0x299ac4[_0x37d821++];
)_0x470a9b===_0x299ac4[_0x37d821]&&(_0xcdc007=_0x2b11f5['push'](_0x37d821));
for(;
_0xcdc007--;
)_0x299ac4['splice'](_0x2b11f5[_0xcdc007],0x1);

}return _0x2b56ef=null,_0x299ac4;

};
_0x44e168=_0x433f13['getText']=function(_0x3b249f){
var _0x5e1d78,_0x3e9b6f='',_0x1ef004=0x0;
if(_0x5e1d78=_0x3b249f['nodeType'])if(0x1===_0x5e1d78||0x9===_0x5e1d78||0xb===_0x5e1d78){
if('string'==typeof _0x3b249f['textContent'])return _0x3b249f['textContent'];
for(_0x3b249f=_0x3b249f['firstChild'];
_0x3b249f;
_0x3b249f=_0x3b249f['nextSibling'])_0x3e9b6f+=_0x44e168(_0x3b249f);

}else{
if(0x3===_0x5e1d78||0x4===_0x5e1d78)return _0x3b249f['nodeValue'];

}else for(;
_0x5e1d78=_0x3b249f[_0x1ef004++];
)_0x3e9b6f+=_0x44e168(_0x5e1d78);
return _0x3e9b6f;

};
_0x2fba60=_0x433f13['selectors']={
'cacheLength':0x32,'createPseudo':_0x13a1fa,'match':_0x2a82aa,'attrHandle':{

},'find':{

},'relative':{
'>':{
'dir':'parentNode','first':!0x0
},'\x20':{
'dir':'parentNode'
},'+':{
'dir':'previousSibling','first':!0x0
},'~':{
'dir':'previousSibling'
}
},'preFilter':{
'ATTR':function(_0x4e3685){
return _0x4e3685[0x1]=_0x4e3685[0x1]['replace'](_0x15f2b9,_0x1cce0b),_0x4e3685[0x3]=(_0x4e3685[0x3]||_0x4e3685[0x4]||_0x4e3685[0x5]||'')['replace'](_0x15f2b9,_0x1cce0b),'~='===_0x4e3685[0x2]&&(_0x4e3685[0x3]='\x20'+_0x4e3685[0x3]+'\x20'),_0x4e3685['slice'](0x0,0x4);

},'CHILD':function(_0x3210a9){
return _0x3210a9[0x1]=_0x3210a9[0x1]['toLowerCase'](),'nth'===_0x3210a9[0x1]['slice'](0x0,0x3)?(_0x3210a9[0x3]||_0x433f13['error'](_0x3210a9[0x0]),_0x3210a9[0x4]=+(_0x3210a9[0x4]?_0x3210a9[0x5]+(_0x3210a9[0x6]||0x1):0x2*('even'===_0x3210a9[0x3]||'odd'===_0x3210a9[0x3])),_0x3210a9[0x5]=+(_0x3210a9[0x7]+_0x3210a9[0x8]||'odd'===_0x3210a9[0x3])):_0x3210a9[0x3]&&_0x433f13['error'](_0x3210a9[0x0]),_0x3210a9;

},'PSEUDO':function(_0x3ae5b4){
var _0x2996ce,_0x496818=!_0x3ae5b4[0x6]&&_0x3ae5b4[0x2];
return _0x2a82aa['CHILD']['test'](_0x3ae5b4[0x0])?null:(_0x3ae5b4[0x3]?_0x3ae5b4[0x2]=_0x3ae5b4[0x4]||_0x3ae5b4[0x5]||'':_0x496818&&_0x1e383['test'](_0x496818)&&(_0x2996ce=_0x230dbb(_0x496818,!0x0))&&(_0x2996ce=_0x496818['indexOf'](')',_0x496818['length']-_0x2996ce)-_0x496818['length'])&&(_0x3ae5b4[0x0]=_0x3ae5b4[0x0]['slice'](0x0,_0x2996ce),_0x3ae5b4[0x2]=_0x496818['slice'](0x0,_0x2996ce)),_0x3ae5b4['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x27bb97){
var _0x11399e=_0x27bb97['replace'](_0x15f2b9,_0x1cce0b)['toLowerCase']();
return'*'===_0x27bb97?function(){
return!0x0;

}:function(_0x253bb9){
return _0x253bb9['nodeName']&&_0x253bb9['nodeName']['toLowerCase']()===_0x11399e;

};

},'CLASS':function(_0x403502){
var _0x1f54b7=_0x4f095a[_0x403502+'\x20'];
return _0x1f54b7||(_0x1f54b7=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x403502+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x4f095a(_0x403502,function(_0x1f21c4){
return _0x1f54b7['test']('string'==typeof _0x1f21c4['className']&&_0x1f21c4['className']||'undefined'!=typeof _0x1f21c4['getAttribute']&&_0x1f21c4['getAttribute']('class')||'');

});

},'ATTR':function(_0x55e983,_0x2812a6,_0xca262e){
return function(_0x25c5da){
_0x25c5da=_0x433f13['attr'](_0x25c5da,_0x55e983);
return null==_0x25c5da?'!='===_0x2812a6:!_0x2812a6||(_0x25c5da+='','='===_0x2812a6?_0x25c5da===_0xca262e:'!='===_0x2812a6?_0x25c5da!==_0xca262e:'^='===_0x2812a6?_0xca262e&&0x0===_0x25c5da['indexOf'](_0xca262e):'*='===_0x2812a6?_0xca262e&&-0x1<_0x25c5da['indexOf'](_0xca262e):'$='===_0x2812a6?_0xca262e&&_0x25c5da['slice'](-_0xca262e['length'])===_0xca262e:'~='===_0x2812a6?-0x1<('\x20'+_0x25c5da['replace'](_0x2935fb,'\x20')+'\x20')['indexOf'](_0xca262e):'|='===_0x2812a6&&(_0x25c5da===_0xca262e||_0x25c5da['slice'](0x0,_0xca262e['length']+0x1)===_0xca262e+'-'));

};

},'CHILD':function(_0x286884,_0x590c39,_0x25b25f,_0x5efce4,_0x5082a8){
var _0xe967e5='nth'!==_0x286884['slice'](0x0,0x3),_0x185c8e='last'!==_0x286884['slice'](-0x4),_0x467b9b='of-type'===_0x590c39;
return 0x1===_0x5efce4&&0x0===_0x5082a8?function(_0x49e15e){
return!!_0x49e15e['parentNode'];

}:function(_0x961acb,_0x2cc629,_0x3ba00f){
var _0x21181c,_0x59986f,_0x122fdf,_0x384efc,_0x2bfbfa,_0x1e2b48;
_0x2cc629=_0xe967e5!==_0x185c8e?'nextSibling':'previousSibling';
var _0x7b066b=_0x961acb['parentNode'],_0x56b7a8=_0x467b9b&&_0x961acb['nodeName']['toLowerCase']();
_0x3ba00f=!_0x3ba00f&&!_0x467b9b;
var _0x568c03=!0x1;
if(_0x7b066b){
if(_0xe967e5){
for(;
_0x2cc629;
){
for(_0x384efc=_0x961acb;
_0x384efc=_0x384efc[_0x2cc629];
)if(_0x467b9b?_0x384efc['nodeName']['toLowerCase']()===_0x56b7a8:0x1===_0x384efc['nodeType'])return!0x1;
_0x1e2b48=_0x2cc629='only'===_0x286884&&!_0x1e2b48&&'nextSibling';

}return!0x0;

}if(_0x1e2b48=[_0x185c8e?_0x7b066b['firstChild']:_0x7b066b['lastChild']],_0x185c8e&&_0x3ba00f){
_0x384efc=_0x7b066b;
_0x122fdf=_0x384efc[_0x659d5d]||(_0x384efc[_0x659d5d]={

});
_0x59986f=_0x122fdf[_0x384efc['uniqueID']]||(_0x122fdf[_0x384efc['uniqueID']]={

});
_0x21181c=_0x59986f[_0x286884]||[];
_0x568c03=(_0x2bfbfa=_0x21181c[0x0]===_0x2ca0e5&&_0x21181c[0x1])&&_0x21181c[0x2];
for(_0x384efc=_0x2bfbfa&&_0x7b066b['childNodes'][_0x2bfbfa];
_0x384efc=++_0x2bfbfa&&_0x384efc&&_0x384efc[_0x2cc629]||(_0x568c03=_0x2bfbfa=0x0)||_0x1e2b48['pop']();
)if(0x1===_0x384efc['nodeType']&&++_0x568c03&&_0x384efc===_0x961acb){
_0x59986f[_0x286884]=[_0x2ca0e5,_0x2bfbfa,_0x568c03];
break;

}
}else if(_0x3ba00f&&(_0x384efc=_0x961acb,_0x122fdf=_0x384efc[_0x659d5d]||(_0x384efc[_0x659d5d]={

}),_0x59986f=_0x122fdf[_0x384efc['uniqueID']]||(_0x122fdf[_0x384efc['uniqueID']]={

}),_0x21181c=_0x59986f[_0x286884]||[],_0x2bfbfa=_0x21181c[0x0]===_0x2ca0e5&&_0x21181c[0x1],_0x568c03=_0x2bfbfa),!0x1===_0x568c03)for(;
(_0x384efc=++_0x2bfbfa&&_0x384efc&&_0x384efc[_0x2cc629]||(_0x568c03=_0x2bfbfa=0x0)||_0x1e2b48['pop']())&&(!(_0x467b9b?_0x384efc['nodeName']['toLowerCase']()===_0x56b7a8:0x1===_0x384efc['nodeType'])||!++_0x568c03||!(_0x3ba00f&&(_0x122fdf=_0x384efc[_0x659d5d]||(_0x384efc[_0x659d5d]={

}),_0x59986f=_0x122fdf[_0x384efc['uniqueID']]||(_0x122fdf[_0x384efc['uniqueID']]={

}),_0x59986f[_0x286884]=[_0x2ca0e5,_0x568c03]),_0x384efc===_0x961acb));
);
return _0x568c03-=_0x5082a8,_0x568c03===_0x5efce4||0x0===_0x568c03%_0x5efce4&&0x0<=_0x568c03/_0x5efce4;

}
};

},'PSEUDO':function(_0x51ddb1,_0x45ca52){
var _0x3911af,_0x535526=_0x2fba60['pseudos'][_0x51ddb1]||_0x2fba60['setFilters'][_0x51ddb1['toLowerCase']()]||_0x433f13['error']('unsupported\x20pseudo:\x20'+_0x51ddb1);
return _0x535526[_0x659d5d]?_0x535526(_0x45ca52):0x1<_0x535526['length']?(_0x3911af=[_0x51ddb1,_0x51ddb1,'',_0x45ca52],_0x2fba60['setFilters']['hasOwnProperty'](_0x51ddb1['toLowerCase']())?_0x13a1fa(function(_0xc97eae,_0x430ebb){
for(var _0x11d5cd,_0x5b5479=_0x535526(_0xc97eae,_0x45ca52),_0x336025=_0x5b5479['length'];
_0x336025--;
)_0x11d5cd=_0x3e75ee(_0xc97eae,_0x5b5479[_0x336025]),_0xc97eae[_0x11d5cd]=!(_0x430ebb[_0x11d5cd]=_0x5b5479[_0x336025]);

}):function(_0x3efe26){
return _0x535526(_0x3efe26,0x0,_0x3911af);

}):_0x535526;

}
},'pseudos':{
'not':_0x13a1fa(function(_0x552f90){
var _0x56308b=[],_0x27420b=[],_0x468578=_0x47a38d(_0x552f90['replace'](_0x1017d6,'$1'));
return _0x468578[_0x659d5d]?_0x13a1fa(function(_0x43be02,_0x46ac7c,_0x3ac5d5,_0x16e238){
var _0x2f6bf0;
_0x3ac5d5=_0x468578(_0x43be02,null,_0x16e238,[]);
for(_0x16e238=_0x43be02['length'];
_0x16e238--;
)(_0x2f6bf0=_0x3ac5d5[_0x16e238])&&(_0x43be02[_0x16e238]=!(_0x46ac7c[_0x16e238]=_0x2f6bf0));

}):function(_0x18d865,_0x52bc44,_0x1d38f8){
return _0x56308b[0x0]=_0x18d865,_0x468578(_0x56308b,null,_0x1d38f8,_0x27420b),_0x56308b[0x0]=null,!_0x27420b['pop']();

};

}),'has':_0x13a1fa(function(_0x2bb5f5){
return function(_0x1458d){
return 0x0<_0x433f13(_0x2bb5f5,_0x1458d)['length'];

};

}),'contains':_0x13a1fa(function(_0x5ca5e3){
return _0x5ca5e3=_0x5ca5e3['replace'](_0x15f2b9,_0x1cce0b),function(_0x1d64ba){
return-0x1<(_0x1d64ba['textContent']||_0x1d64ba['innerText']||_0x44e168(_0x1d64ba))['indexOf'](_0x5ca5e3);

};

}),'lang':_0x13a1fa(function(_0x4d4700){
return _0xbf1759['test'](_0x4d4700||'')||_0x433f13['error']('unsupported\x20lang:\x20'+_0x4d4700),_0x4d4700=_0x4d4700['replace'](_0x15f2b9,_0x1cce0b)['toLowerCase'](),function(_0x392d2b){
var _0x210ac5;
do if(_0x210ac5=_0xe8df77?_0x392d2b['lang']:_0x392d2b['getAttribute']('xml:lang')||_0x392d2b['getAttribute']('lang'))return _0x210ac5=_0x210ac5['toLowerCase'](),_0x210ac5===_0x4d4700||0x0===_0x210ac5['indexOf'](_0x4d4700+'-');
while((_0x392d2b=_0x392d2b['parentNode'])&&0x1===_0x392d2b['nodeType']);
return!0x1;

};

}),'target':function(_0x390ad0){
var _0x1e5cf9=_0x5b32e9['location']&&_0x5b32e9['location']['hash'];
return _0x1e5cf9&&_0x1e5cf9['slice'](0x1)===_0x390ad0['id'];

},'root':function(_0x4ba025){
return _0x4ba025===_0x38d257;

},'focus':function(_0x34e9d4){
return _0x34e9d4===_0x36eeb3['activeElement']&&(!_0x36eeb3['hasFocus']||_0x36eeb3['hasFocus']())&&!(!_0x34e9d4['type']&&!_0x34e9d4['href']&&!~_0x34e9d4['tabIndex']);

},'enabled':_0x533024(!0x1),'disabled':_0x533024(!0x0),'checked':function(_0x55a6d9){
var _0x57b59d=_0x55a6d9['nodeName']['toLowerCase']();
return'input'===_0x57b59d&&!!_0x55a6d9['checked']||'option'===_0x57b59d&&!!_0x55a6d9['selected'];

},'selected':function(_0x467f81){
return _0x467f81['parentNode']&&_0x467f81['parentNode']['selectedIndex'],!0x0===_0x467f81['selected'];

},'empty':function(_0x279c69){
for(_0x279c69=_0x279c69['firstChild'];
_0x279c69;
_0x279c69=_0x279c69['nextSibling'])if(0x6>_0x279c69['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1728c0){
return!_0x2fba60['pseudos']['empty'](_0x1728c0);

},'header':function(_0x589dfc){
return _0x31aacb['test'](_0x589dfc['nodeName']);

},'input':function(_0x4814d9){
return _0xb269fe['test'](_0x4814d9['nodeName']);

},'button':function(_0x1649ce){
var _0x40bd57=_0x1649ce['nodeName']['toLowerCase']();
return'input'===_0x40bd57&&'button'===_0x1649ce['type']||'button'===_0x40bd57;

},'text':function(_0xc512b4){
var _0x254eba;
return'input'===_0xc512b4['nodeName']['toLowerCase']()&&'text'===_0xc512b4['type']&&(null==(_0x254eba=_0xc512b4['getAttribute']('type'))||'text'===_0x254eba['toLowerCase']());

},'first':_0x40f899(function(){
return[0x0];

}),'last':_0x40f899(function(_0xb497a8,_0x4a167c){
return[_0x4a167c-0x1];

}),'eq':_0x40f899(function(_0x426591,_0x646241,_0x42f5a9){
return[0x0>_0x42f5a9?_0x42f5a9+_0x646241:_0x42f5a9];

}),'even':_0x40f899(function(_0x447c05,_0x55837d){
for(var _0x321898=0x0;
_0x321898<_0x55837d;
_0x321898+=0x2)_0x447c05['push'](_0x321898);
return _0x447c05;

}),'odd':_0x40f899(function(_0x4aeac9,_0x2403ac){
for(var _0xd69676=0x1;
_0xd69676<_0x2403ac;
_0xd69676+=0x2)_0x4aeac9['push'](_0xd69676);
return _0x4aeac9;

}),'lt':_0x40f899(function(_0x559b25,_0x2606f8,_0x3979a0){
for(_0x2606f8=0x0>_0x3979a0?_0x3979a0+_0x2606f8:_0x3979a0;
0x0<=--_0x2606f8;
)_0x559b25['push'](_0x2606f8);
return _0x559b25;

}),'gt':_0x40f899(function(_0x15cdee,_0x217eca,_0xb70787){
for(_0xb70787=0x0>_0xb70787?_0xb70787+_0x217eca:_0xb70787;
++_0xb70787<_0x217eca;
)_0x15cdee['push'](_0xb70787);
return _0x15cdee;

})
}
};
_0x2fba60['pseudos']['nth']=_0x2fba60['pseudos']['eq'];
for(_0x209cc2 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2fba60['pseudos'][_0x209cc2]=_0x4380b1(_0x209cc2);
for(_0x209cc2 in{
'submit':!0x0,'reset':!0x0
})_0x2fba60['pseudos'][_0x209cc2]=_0xca237e(_0x209cc2);
_0x3a7220['prototype']=_0x2fba60['filters']=_0x2fba60['pseudos'];
_0x2fba60['setFilters']=new _0x3a7220();
_0x230dbb=_0x433f13['tokenize']=function(_0x1e61d1,_0x2a8015){
var _0x7aaa7c,_0x33c8f6,_0x3a6e18,_0x3209c9,_0x3e3f4a,_0x511d9a,_0xe08710;
if(_0x3e3f4a=_0x9b74e1[_0x1e61d1+'\x20'])return _0x2a8015?0x0:_0x3e3f4a['slice'](0x0);
_0x3e3f4a=_0x1e61d1;
_0x511d9a=[];
for(_0xe08710=_0x2fba60['preFilter'];
_0x3e3f4a;
){
_0x7aaa7c&&!(_0x33c8f6=_0x988e0c['exec'](_0x3e3f4a))||(_0x33c8f6&&(_0x3e3f4a=_0x3e3f4a['slice'](_0x33c8f6[0x0]['length'])||_0x3e3f4a),_0x511d9a['push'](_0x3a6e18=[]));
_0x7aaa7c=!0x1;
(_0x33c8f6=_0x3a4d82['exec'](_0x3e3f4a))&&(_0x7aaa7c=_0x33c8f6['shift'](),_0x3a6e18['push']({
'value':_0x7aaa7c,'type':_0x33c8f6[0x0]['replace'](_0x1017d6,'\x20')
}),_0x3e3f4a=_0x3e3f4a['slice'](_0x7aaa7c['length']));
for(_0x3209c9 in _0x2fba60['filter'])!(_0x33c8f6=_0x2a82aa[_0x3209c9]['exec'](_0x3e3f4a))||_0xe08710[_0x3209c9]&&!(_0x33c8f6=_0xe08710[_0x3209c9](_0x33c8f6))||(_0x7aaa7c=_0x33c8f6['shift'](),_0x3a6e18['push']({
'value':_0x7aaa7c,'type':_0x3209c9,'matches':_0x33c8f6
}),_0x3e3f4a=_0x3e3f4a['slice'](_0x7aaa7c['length']));
if(!_0x7aaa7c)break;

}return _0x2a8015?_0x3e3f4a['length']:_0x3e3f4a?_0x433f13['error'](_0x1e61d1):_0x9b74e1(_0x1e61d1,_0x511d9a)['slice'](0x0);

};
_0x2da611=(_0x47a38d=_0x433f13['compile']=function(_0x280635,_0x2bc95e){
var _0x1537da,_0x282989=[],_0x43ebce=[],_0x2713d8=_0x11ecd9[_0x280635+'\x20'];
if(!_0x2713d8){
_0x2bc95e||(_0x2bc95e=_0x230dbb(_0x280635));
for(_0x1537da=_0x2bc95e['length'];
_0x1537da--;
)_0x2713d8=_0x31fa6c(_0x2bc95e[_0x1537da]),_0x2713d8[_0x659d5d]?_0x282989['push'](_0x2713d8):_0x43ebce['push'](_0x2713d8);
_0x1537da=_0x11ecd9;
var _0x358820=0x0<_0x282989['length'],_0x244893=0x0<_0x43ebce['length'],_0x2713d8=function(_0x52dc7b,_0x56a013,_0x34b68a,_0x56543a,_0x34c4f7){
var _0x2c3376,_0x458ff5,_0x3de04b,_0x9a5363=0x0,_0x371caa='0',_0x49fee9=_0x52dc7b&&[],_0x27a376=[],_0x36b48f=_0xc86e34,_0x4a212b=_0x52dc7b||_0x244893&&_0x2fba60['find']['TAG']('*',_0x34c4f7),_0x53d1eb=_0x2ca0e5+=null==_0x36b48f?0x1:Math['random']()||0.1,_0x1d20a8=_0x4a212b['length'];
for(_0x34c4f7&&(_0xc86e34=_0x56a013===_0x36eeb3||_0x56a013||_0x34c4f7);
_0x371caa!==_0x1d20a8&&null!=(_0x2c3376=_0x4a212b[_0x371caa]);
_0x371caa++){
if(_0x244893&&_0x2c3376){
_0x458ff5=0x0;
for(_0x56a013||_0x2c3376['ownerDocument']===_0x36eeb3||(_0x2fad49(_0x2c3376),_0x34b68a=!_0xe8df77);
_0x3de04b=_0x43ebce[_0x458ff5++];
)if(_0x3de04b(_0x2c3376,_0x56a013||_0x36eeb3,_0x34b68a)){
_0x56543a['push'](_0x2c3376);
break;

}_0x34c4f7&&(_0x2ca0e5=_0x53d1eb);

}_0x358820&&((_0x2c3376=!_0x3de04b&&_0x2c3376)&&_0x9a5363--,_0x52dc7b&&_0x49fee9['push'](_0x2c3376));

}if(_0x9a5363+=_0x371caa,_0x358820&&_0x371caa!==_0x9a5363){
for(_0x458ff5=0x0;
_0x3de04b=_0x282989[_0x458ff5++];
)_0x3de04b(_0x49fee9,_0x27a376,_0x56a013,_0x34b68a);
if(_0x52dc7b){
if(0x0<_0x9a5363)for(;
_0x371caa--;
)_0x49fee9[_0x371caa]||_0x27a376[_0x371caa]||(_0x27a376[_0x371caa]=_0x6ca620['call'](_0x56543a));
_0x27a376=_0x212b3c(_0x27a376);

}_0x3bd315['apply'](_0x56543a,_0x27a376);
_0x34c4f7&&!_0x52dc7b&&0x0<_0x27a376['length']&&0x1<_0x9a5363+_0x282989['length']&&_0x433f13['uniqueSort'](_0x56543a);

}return _0x34c4f7&&(_0x2ca0e5=_0x53d1eb,_0xc86e34=_0x36b48f),_0x49fee9;

},_0x2713d8=_0x358820?_0x13a1fa(_0x2713d8):_0x2713d8,_0x2713d8=_0x1537da(_0x280635,_0x2713d8);
_0x2713d8['selector']=_0x280635;

}return _0x2713d8;

},_0x52ff87=_0x433f13['select']=function(_0x3eec13,_0x54e98a,_0x30dcea,_0x19e879){
var _0x336ccd,_0x4ea510,_0x5d711b,_0xaedc04,_0x3bd107,_0x19a111='function'==typeof _0x3eec13&&_0x3eec13,_0x123844=!_0x19e879&&_0x230dbb(_0x3eec13=_0x19a111['selector']||_0x3eec13);
if(_0x30dcea=_0x30dcea||[],0x1===_0x123844['length']){
if(_0x4ea510=_0x123844[0x0]=_0x123844[0x0]['slice'](0x0),0x2<_0x4ea510['length']&&'ID'===(_0x5d711b=_0x4ea510[0x0])['type']&&0x9===_0x54e98a['nodeType']&&_0xe8df77&&_0x2fba60['relative'][_0x4ea510[0x1]['type']]){
if(_0x54e98a=(_0x2fba60['find']['ID'](_0x5d711b['matches'][0x0]['replace'](_0x15f2b9,_0x1cce0b),_0x54e98a)||[])[0x0],!_0x54e98a)return _0x30dcea;
_0x19a111&&(_0x54e98a=_0x54e98a['parentNode']);
_0x3eec13=_0x3eec13['slice'](_0x4ea510['shift']()['value']['length']);

}for(_0x336ccd=_0x2a82aa['needsContext']['test'](_0x3eec13)?0x0:_0x4ea510['length'];
_0x336ccd--&&!(_0x5d711b=_0x4ea510[_0x336ccd],_0x2fba60['relative'][_0xaedc04=_0x5d711b['type']]);
)if((_0x3bd107=_0x2fba60['find'][_0xaedc04])&&(_0x19e879=_0x3bd107(_0x5d711b['matches'][0x0]['replace'](_0x15f2b9,_0x1cce0b),_0x4aded1['test'](_0x4ea510[0x0]['type'])&&_0x49726a(_0x54e98a['parentNode'])||_0x54e98a))){
if(_0x4ea510['splice'](_0x336ccd,0x1),_0x3eec13=_0x19e879['length']&&_0xe57f78(_0x4ea510),!_0x3eec13)return _0x3bd315['apply'](_0x30dcea,_0x19e879),_0x30dcea;
break;

}
}return(_0x19a111||_0x47a38d(_0x3eec13,_0x123844))(_0x19e879,_0x54e98a,!_0xe8df77,_0x30dcea,!_0x54e98a||_0x4aded1['test'](_0x3eec13)&&_0x49726a(_0x54e98a['parentNode'])||_0x54e98a),_0x30dcea;

},_0x4da4ab['sortStable']=_0x659d5d['split']('')['sort'](_0xe99324)['join']('')===_0x659d5d,_0x4da4ab['detectDuplicates']=!!_0x4c8081,_0x2fad49(),_0x4da4ab['sortDetached']=_0x10f85d(function(_0x3ae686){
return 0x1&_0x3ae686['compareDocumentPosition'](_0x36eeb3['createElement']('fieldset'));

}),_0x10f85d(function(_0xee8ab9){
return _0xee8ab9['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0xee8ab9['firstChild']['getAttribute']('href');

})||_0xdd7ca7('type|href|height|width',function(_0x19acbb,_0x5015c9,_0x4eabcd){
if(!_0x4eabcd)return _0x19acbb['getAttribute'](_0x5015c9,'type'===_0x5015c9['toLowerCase']()?0x1:0x2);

}),_0x4da4ab['attributes']&&_0x10f85d(function(_0x318afd){
return _0x318afd['innerHTML']='<input/>',_0x318afd['firstChild']['setAttribute']('value',''),''===_0x318afd['firstChild']['getAttribute']('value');

})||_0xdd7ca7('value',function(_0x165a71,_0x196f70,_0x472dc0){
if(!_0x472dc0&&'input'===_0x165a71['nodeName']['toLowerCase']())return _0x165a71['defaultValue'];

}),_0x10f85d(function(_0x4c9c07){
return null==_0x4c9c07['getAttribute']('disabled');

})||_0xdd7ca7('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x5a8161,_0x24d1b4,_0x122bd5){
var _0x2c1dab;
if(!_0x122bd5)return!0x0===_0x5a8161[_0x24d1b4]?_0x24d1b4['toLowerCase']():(_0x2c1dab=_0x5a8161['getAttributeNode'](_0x24d1b4))&&_0x2c1dab['specified']?_0x2c1dab['value']:null;

}),_0x433f13);
_0x4c120c['find']=_0x2da611;
_0x4c120c['expr']=_0x2da611['selectors'];
_0x4c120c['expr'][':']=_0x4c120c['expr']['pseudos'];
_0x4c120c['uniqueSort']=_0x4c120c['unique']=_0x2da611['uniqueSort'];
_0x4c120c['text']=_0x2da611['getText'];
_0x4c120c['isXMLDoc']=_0x2da611['isXML'];
_0x4c120c['contains']=_0x2da611['contains'];
_0x4c120c['escapeSelector']=_0x2da611['escape'];
var _0x28318b=function(_0x1ba4f5,_0x69c087,_0x5ff96e){
for(var _0x3839f5=[],_0x70d2da=void 0x0!==_0x5ff96e;
(_0x1ba4f5=_0x1ba4f5[_0x69c087])&&0x9!==_0x1ba4f5['nodeType'];
)if(0x1===_0x1ba4f5['nodeType']){
if(_0x70d2da&&_0x4c120c(_0x1ba4f5)['is'](_0x5ff96e))break;
_0x3839f5['push'](_0x1ba4f5);

}return _0x3839f5;

},_0x2c53b3=function(_0xa6be8b,_0x374042){
for(var _0x47649e=[];
_0xa6be8b;
_0xa6be8b=_0xa6be8b['nextSibling'])0x1===_0xa6be8b['nodeType']&&_0xa6be8b!==_0x374042&&_0x47649e['push'](_0xa6be8b);
return _0x47649e;

},_0x3a49ae=_0x4c120c['expr']['match']['needsContext'],_0x112bba=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x502e9b=/^.[^:#\[\.,]*$/;
_0x4c120c['filter']=function(_0x574135,_0x520410,_0x578234){
var _0x4f00e1=_0x520410[0x0];
return _0x578234&&(_0x574135=':not('+_0x574135+')'),0x1===_0x520410['length']&&0x1===_0x4f00e1['nodeType']?_0x4c120c['find']['matchesSelector'](_0x4f00e1,_0x574135)?[_0x4f00e1]:[]:_0x4c120c['find']['matches'](_0x574135,_0x4c120c['grep'](_0x520410,function(_0x18a922){
return 0x1===_0x18a922['nodeType'];

}));

};
_0x4c120c['fn']['extend']({
'find':function(_0x119ef9){
var _0x10131a,_0x51554c,_0x29de2e=this['length'],_0x1e34e2=this;
if('string'!=typeof _0x119ef9)return this['pushStack'](_0x4c120c(_0x119ef9)['filter'](function(){
for(_0x10131a=0x0;
_0x10131a<_0x29de2e;
_0x10131a++)if(_0x4c120c['contains'](_0x1e34e2[_0x10131a],this))return!0x0;

}));
_0x51554c=this['pushStack']([]);
for(_0x10131a=0x0;
_0x10131a<_0x29de2e;
_0x10131a++)_0x4c120c['find'](_0x119ef9,_0x1e34e2[_0x10131a],_0x51554c);
return 0x1<_0x29de2e?_0x4c120c['uniqueSort'](_0x51554c):_0x51554c;

},'filter':function(_0x56c739){
return this['pushStack'](_0x1e8e82(this,_0x56c739||[],!0x1));

},'not':function(_0x546459){
return this['pushStack'](_0x1e8e82(this,_0x546459||[],!0x0));

},'is':function(_0x3bec08){
return!!_0x1e8e82(this,'string'==typeof _0x3bec08&&_0x3a49ae['test'](_0x3bec08)?_0x4c120c(_0x3bec08):_0x3bec08||[],!0x1)['length'];

}
});
var _0x5ca6b7,_0x97788d=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x4c120c['fn']['init']=function(_0x4341e7,_0x346070,_0x4d8699){
var _0x34675a,_0xbdd3d2;
if(!_0x4341e7)return this;
if(_0x4d8699=_0x4d8699||_0x5ca6b7,'string'==typeof _0x4341e7){
if(_0x34675a='<'===_0x4341e7[0x0]&&'>'===_0x4341e7[_0x4341e7['length']-0x1]&&0x3<=_0x4341e7['length']?[null,_0x4341e7,null]:_0x97788d['exec'](_0x4341e7),!_0x34675a||!_0x34675a[0x1]&&_0x346070)return!_0x346070||_0x346070['jquery']?(_0x346070||_0x4d8699)['find'](_0x4341e7):this['constructor'](_0x346070)['find'](_0x4341e7);
if(_0x34675a[0x1]){
if(_0x346070=_0x346070 instanceof _0x4c120c?_0x346070[0x0]:_0x346070,_0x4c120c['merge'](this,_0x4c120c['parseHTML'](_0x34675a[0x1],_0x346070&&_0x346070['nodeType']?_0x346070['ownerDocument']||_0x346070:_0x2ecf11,!0x0)),_0x112bba['test'](_0x34675a[0x1])&&_0x4c120c['isPlainObject'](_0x346070))for(_0x34675a in _0x346070)_0x4c120c['isFunction'](this[_0x34675a])?this[_0x34675a](_0x346070[_0x34675a]):this['attr'](_0x34675a,_0x346070[_0x34675a]);
return this;

}return _0xbdd3d2=_0x2ecf11['getElementById'](_0x34675a[0x2]),_0xbdd3d2&&(this[0x0]=_0xbdd3d2,this['length']=0x1),this;

}return _0x4341e7['nodeType']?(this[0x0]=_0x4341e7,this['length']=0x1,this):_0x4c120c['isFunction'](_0x4341e7)?void 0x0!==_0x4d8699['ready']?_0x4d8699['ready'](_0x4341e7):_0x4341e7(_0x4c120c):_0x4c120c['makeArray'](_0x4341e7,this);

})['prototype']=_0x4c120c['fn'];
_0x5ca6b7=_0x4c120c(_0x2ecf11);
var _0x139505=/^(?:parents|prev(?:Until|All))/,_0x12eaf6={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x4c120c['fn']['extend']({
'has':function(_0x4ae867){
var _0x15b83b=_0x4c120c(_0x4ae867,this),_0x2e6bf7=_0x15b83b['length'];
return this['filter'](function(){
for(var _0x3a44ff=0x0;
_0x3a44ff<_0x2e6bf7;
_0x3a44ff++)if(_0x4c120c['contains'](this,_0x15b83b[_0x3a44ff]))return!0x0;

});

},'closest':function(_0x48cd5a,_0x5f2a71){
var _0x36058a,_0x49e446=0x0,_0x140848=this['length'],_0x358ba4=[],_0x2aba79='string'!=typeof _0x48cd5a&&_0x4c120c(_0x48cd5a);
if(!_0x3a49ae['test'](_0x48cd5a))for(;
_0x49e446<_0x140848;
_0x49e446++)for(_0x36058a=this[_0x49e446];
_0x36058a&&_0x36058a!==_0x5f2a71;
_0x36058a=_0x36058a['parentNode'])if(0xb>_0x36058a['nodeType']&&(_0x2aba79?-0x1<_0x2aba79['index'](_0x36058a):0x1===_0x36058a['nodeType']&&_0x4c120c['find']['matchesSelector'](_0x36058a,_0x48cd5a))){
_0x358ba4['push'](_0x36058a);
break;

}return this['pushStack'](0x1<_0x358ba4['length']?_0x4c120c['uniqueSort'](_0x358ba4):_0x358ba4);

},'index':function(_0xc53155){
return _0xc53155?'string'==typeof _0xc53155?_0x472baa['call'](_0x4c120c(_0xc53155),this[0x0]):_0x472baa['call'](this,_0xc53155['jquery']?_0xc53155[0x0]:_0xc53155):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x2cad98,_0xc08ca7){
return this['pushStack'](_0x4c120c['uniqueSort'](_0x4c120c['merge'](this['get'](),_0x4c120c(_0x2cad98,_0xc08ca7))));

},'addBack':function(_0x3fd939){
return this['add'](null==_0x3fd939?this['prevObject']:this['prevObject']['filter'](_0x3fd939));

}
});
_0x4c120c['each']({
'parent':function(_0x30ff1e){
return(_0x30ff1e=_0x30ff1e['parentNode'])&&0xb!==_0x30ff1e['nodeType']?_0x30ff1e:null;

},'parents':function(_0x348cc0){
return _0x28318b(_0x348cc0,'parentNode');

},'parentsUntil':function(_0x124fc6,_0x3a79b0,_0x2d747e){
return _0x28318b(_0x124fc6,'parentNode',_0x2d747e);

},'next':function(_0x3e8726){
return _0x4f8272(_0x3e8726,'nextSibling');

},'prev':function(_0x360fcb){
return _0x4f8272(_0x360fcb,'previousSibling');

},'nextAll':function(_0x575df6){
return _0x28318b(_0x575df6,'nextSibling');

},'prevAll':function(_0x5f06b6){
return _0x28318b(_0x5f06b6,'previousSibling');

},'nextUntil':function(_0x525ce9,_0x1696f5,_0x342a7e){
return _0x28318b(_0x525ce9,'nextSibling',_0x342a7e);

},'prevUntil':function(_0x46ae2e,_0x30a74f,_0x3e2f5b){
return _0x28318b(_0x46ae2e,'previousSibling',_0x3e2f5b);

},'siblings':function(_0x14a78f){
return _0x2c53b3((_0x14a78f['parentNode']||{

})['firstChild'],_0x14a78f);

},'children':function(_0x20c910){
return _0x2c53b3(_0x20c910['firstChild']);

},'contents':function(_0x981c21){
return _0x12a131(_0x981c21,'iframe')?_0x981c21['contentDocument']:(_0x12a131(_0x981c21,'template')&&(_0x981c21=_0x981c21['content']||_0x981c21),_0x4c120c['merge']([],_0x981c21['childNodes']));

}
},function(_0xa7b106,_0x4f4221){
_0x4c120c['fn'][_0xa7b106]=function(_0x52ec4c,_0x5a4a16){
var _0x481db0=_0x4c120c['map'](this,_0x4f4221,_0x52ec4c);
return'Until'!==_0xa7b106['slice'](-0x5)&&(_0x5a4a16=_0x52ec4c),_0x5a4a16&&'string'==typeof _0x5a4a16&&(_0x481db0=_0x4c120c['filter'](_0x5a4a16,_0x481db0)),0x1<this['length']&&(_0x12eaf6[_0xa7b106]||_0x4c120c['uniqueSort'](_0x481db0),_0x139505['test'](_0xa7b106)&&_0x481db0['reverse']()),this['pushStack'](_0x481db0);

};

});
var _0x3cafe3=/[^\x20\t\r\n\f]+/g;
_0x4c120c['Callbacks']=function(_0x1f1033){
var _0x1e45b7;
if('string'==typeof _0x1f1033){
var _0x36e6dc={

};
_0x1e45b7=(_0x4c120c['each'](_0x1f1033['match'](_0x3cafe3)||[],function(_0x4a28ab,_0x51b5b2){
_0x36e6dc[_0x51b5b2]=!0x0;

}),_0x36e6dc);

}else _0x1e45b7=_0x4c120c['extend']({

},_0x1f1033);
_0x1f1033=_0x1e45b7;
var _0x54f6a2,_0x387269,_0x53a36d,_0x338542,_0x3efa1a=[],_0x58a5b4=[],_0x3c77e1=-0x1,_0x17696a=function(){
_0x338542=_0x338542||_0x1f1033['once'];
for(_0x53a36d=_0x54f6a2=!0x0;
_0x58a5b4['length'];
_0x3c77e1=-0x1)for(_0x387269=_0x58a5b4['shift']();
++_0x3c77e1<_0x3efa1a['length'];
)!0x1===_0x3efa1a[_0x3c77e1]['apply'](_0x387269[0x0],_0x387269[0x1])&&_0x1f1033['stopOnFalse']&&(_0x3c77e1=_0x3efa1a['length'],_0x387269=!0x1);
_0x1f1033['memory']||(_0x387269=!0x1);
_0x54f6a2=!0x1;
_0x338542&&(_0x3efa1a=_0x387269?[]:'');

},_0xc493f={
'add':function(){
return _0x3efa1a&&(_0x387269&&!_0x54f6a2&&(_0x3c77e1=_0x3efa1a['length']-0x1,_0x58a5b4['push'](_0x387269)),function _0x185c25(_0x1ee238){
_0x4c120c['each'](_0x1ee238,function(_0x351fe0,_0x2c7193){
_0x4c120c['isFunction'](_0x2c7193)?_0x1f1033['unique']&&_0xc493f['has'](_0x2c7193)||_0x3efa1a['push'](_0x2c7193):_0x2c7193&&_0x2c7193['length']&&'string'!==_0x4c120c['type'](_0x2c7193)&&_0x185c25(_0x2c7193);

});

}(arguments),_0x387269&&!_0x54f6a2&&_0x17696a()),this;

},'remove':function(){
return _0x4c120c['each'](arguments,function(_0xcc9539,_0x3eefef){
for(var _0x32d508;
-0x1<(_0x32d508=_0x4c120c['inArray'](_0x3eefef,_0x3efa1a,_0x32d508));
)_0x3efa1a['splice'](_0x32d508,0x1),_0x32d508<=_0x3c77e1&&_0x3c77e1--;

}),this;

},'has':function(_0x1a6553){
return _0x1a6553?-0x1<_0x4c120c['inArray'](_0x1a6553,_0x3efa1a):0x0<_0x3efa1a['length'];

},'empty':function(){
return _0x3efa1a&&(_0x3efa1a=[]),this;

},'disable':function(){
return _0x338542=_0x58a5b4=[],_0x3efa1a=_0x387269='',this;

},'disabled':function(){
return!_0x3efa1a;

},'lock':function(){
return _0x338542=_0x58a5b4=[],_0x387269||_0x54f6a2||(_0x3efa1a=_0x387269=''),this;

},'locked':function(){
return!!_0x338542;

},'fireWith':function(_0xc92c15,_0x497cce){
return _0x338542||(_0x497cce=_0x497cce||[],_0x497cce=[_0xc92c15,_0x497cce['slice']?_0x497cce['slice']():_0x497cce],_0x58a5b4['push'](_0x497cce),_0x54f6a2||_0x17696a()),this;

},'fire':function(){
return _0xc493f['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x53a36d;

}
};
return _0xc493f;

};
_0x4c120c['extend']({
'Deferred':function(_0x53cb68){
var _0x2ca43=[['notify','progress',_0x4c120c['Callbacks']('memory'),_0x4c120c['Callbacks']('memory'),0x2],['resolve','done',_0x4c120c['Callbacks']('once\x20memory'),_0x4c120c['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x4c120c['Callbacks']('once\x20memory'),_0x4c120c['Callbacks']('once\x20memory'),0x1,'rejected']],_0x1a0613='pending',_0x52865e={
'state':function(){
return _0x1a0613;

},'always':function(){
return _0x25fb7d['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x5458d6){
return _0x52865e['then'](null,_0x5458d6);

},'pipe':function(){
var _0x34f25c=arguments;
return _0x4c120c['Deferred'](function(_0x336ad3){
_0x4c120c['each'](_0x2ca43,function(_0x3abe97,_0x581d93){
var _0x4c90a1=_0x4c120c['isFunction'](_0x34f25c[_0x581d93[0x4]])&&_0x34f25c[_0x581d93[0x4]];
_0x25fb7d[_0x581d93[0x1]](function(){
var _0x21790f=_0x4c90a1&&_0x4c90a1['apply'](this,arguments);
_0x21790f&&_0x4c120c['isFunction'](_0x21790f['promise'])?_0x21790f['promise']()['progress'](_0x336ad3['notify'])['done'](_0x336ad3['resolve'])['fail'](_0x336ad3['reject']):_0x336ad3[_0x581d93[0x0]+'With'](this,_0x4c90a1?[_0x21790f]:arguments);

});

});
_0x34f25c=null;

})['promise']();

},'then':function(_0x5112f0,_0xdecbf0,_0x479b28){
function _0x2c1b50(_0x23bd05,_0x2b82e6,_0x236753,_0x4dc388){
return function(){
var _0x493580=this,_0x3bc7ba=arguments,_0x48304c=function(){
var _0x22178c,_0x350f23;
if(!(_0x23bd05<_0x20bde5)){
if(_0x22178c=_0x236753['apply'](_0x493580,_0x3bc7ba),_0x22178c===_0x2b82e6['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x350f23=_0x22178c&&('object'==typeof _0x22178c||'function'==typeof _0x22178c)&&_0x22178c['then'];
_0x4c120c['isFunction'](_0x350f23)?_0x4dc388?_0x350f23['call'](_0x22178c,_0x2c1b50(_0x20bde5,_0x2b82e6,_0xf848e8,_0x4dc388),_0x2c1b50(_0x20bde5,_0x2b82e6,_0x86ce1a,_0x4dc388)):(_0x20bde5++,_0x350f23['call'](_0x22178c,_0x2c1b50(_0x20bde5,_0x2b82e6,_0xf848e8,_0x4dc388),_0x2c1b50(_0x20bde5,_0x2b82e6,_0x86ce1a,_0x4dc388),_0x2c1b50(_0x20bde5,_0x2b82e6,_0xf848e8,_0x2b82e6['notifyWith']))):(_0x236753!==_0xf848e8&&(_0x493580=void 0x0,_0x3bc7ba=[_0x22178c]),(_0x4dc388||_0x2b82e6['resolveWith'])(_0x493580,_0x3bc7ba));

}
},_0x4c3499=_0x4dc388?_0x48304c:function(){
try{
_0x48304c();

}catch(_0x4ce3ca){
_0x4c120c['Deferred']['exceptionHook']&&_0x4c120c['Deferred']['exceptionHook'](_0x4ce3ca,_0x4c3499['stackTrace']),_0x23bd05+0x1>=_0x20bde5&&(_0x236753!==_0x86ce1a&&(_0x493580=void 0x0,_0x3bc7ba=[_0x4ce3ca]),_0x2b82e6['rejectWith'](_0x493580,_0x3bc7ba));

}
};
_0x23bd05?_0x4c3499():(_0x4c120c['Deferred']['getStackHook']&&(_0x4c3499['stackTrace']=_0x4c120c['Deferred']['getStackHook']()),_0x2edd2d['setTimeout'](_0x4c3499));

};

}var _0x20bde5=0x0;
return _0x4c120c['Deferred'](function(_0x3e1598){
_0x2ca43[0x0][0x3]['add'](_0x2c1b50(0x0,_0x3e1598,_0x4c120c['isFunction'](_0x479b28)?_0x479b28:_0xf848e8,_0x3e1598['notifyWith']));
_0x2ca43[0x1][0x3]['add'](_0x2c1b50(0x0,_0x3e1598,_0x4c120c['isFunction'](_0x5112f0)?_0x5112f0:_0xf848e8));
_0x2ca43[0x2][0x3]['add'](_0x2c1b50(0x0,_0x3e1598,_0x4c120c['isFunction'](_0xdecbf0)?_0xdecbf0:_0x86ce1a));

})['promise']();

},'promise':function(_0x299a41){
return null!=_0x299a41?_0x4c120c['extend'](_0x299a41,_0x52865e):_0x52865e;

}
},_0x25fb7d={

};
return _0x4c120c['each'](_0x2ca43,function(_0x5412bc,_0x5c7581){
var _0x49dfe8=_0x5c7581[0x2],_0x20c5bf=_0x5c7581[0x5];
_0x52865e[_0x5c7581[0x1]]=_0x49dfe8['add'];
_0x20c5bf&&_0x49dfe8['add'](function(){
_0x1a0613=_0x20c5bf;

},_0x2ca43[0x3-_0x5412bc][0x2]['disable'],_0x2ca43[0x0][0x2]['lock']);
_0x49dfe8['add'](_0x5c7581[0x3]['fire']);
_0x25fb7d[_0x5c7581[0x0]]=function(){
return _0x25fb7d[_0x5c7581[0x0]+'With'](this===_0x25fb7d?void 0x0:this,arguments),this;

};
_0x25fb7d[_0x5c7581[0x0]+'With']=_0x49dfe8['fireWith'];

}),_0x52865e['promise'](_0x25fb7d),_0x53cb68&&_0x53cb68['call'](_0x25fb7d,_0x25fb7d),_0x25fb7d;

},'when':function(_0x1c297f){
var _0x10874a=arguments['length'],_0x3bdda6=_0x10874a,_0x406106=Array(_0x3bdda6),_0x4e84ab=_0x5ba5e7['call'](arguments),_0x4cd32f=_0x4c120c['Deferred'](),_0x1e7fba=function(_0x3530d8){
return function(_0x41eb03){
_0x406106[_0x3530d8]=this;
_0x4e84ab[_0x3530d8]=0x1<arguments['length']?_0x5ba5e7['call'](arguments):_0x41eb03;
--_0x10874a||_0x4cd32f['resolveWith'](_0x406106,_0x4e84ab);

};

};
if(0x1>=_0x10874a&&(_0x9befca(_0x1c297f,_0x4cd32f['done'](_0x1e7fba(_0x3bdda6))['resolve'],_0x4cd32f['reject'],!_0x10874a),'pending'===_0x4cd32f['state']()||_0x4c120c['isFunction'](_0x4e84ab[_0x3bdda6]&&_0x4e84ab[_0x3bdda6]['then'])))return _0x4cd32f['then']();
for(;
_0x3bdda6--;
)_0x9befca(_0x4e84ab[_0x3bdda6],_0x1e7fba(_0x3bdda6),_0x4cd32f['reject']);
return _0x4cd32f['promise']();

}
});
var _0x42a26c=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x4c120c['Deferred']['exceptionHook']=function(_0x30d5bd,_0x177239){
_0x2edd2d['console']&&_0x2edd2d['console']['warn']&&_0x30d5bd&&_0x42a26c['test'](_0x30d5bd['name'])&&_0x2edd2d['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x30d5bd['message'],_0x30d5bd['stack'],_0x177239);

};
_0x4c120c['readyException']=function(_0x5a8247){
_0x2edd2d['setTimeout'](function(){
throw _0x5a8247;

});

};
var _0x1f0baf=_0x4c120c['Deferred']();
_0x4c120c['fn']['ready']=function(_0x288284){
return _0x1f0baf['then'](_0x288284)['catch'](function(_0x26ebe3){
_0x4c120c['readyException'](_0x26ebe3);

}),this;

};
_0x4c120c['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x42dc40){
(!0x0===_0x42dc40?--_0x4c120c['readyWait']:_0x4c120c['isReady'])||(_0x4c120c['isReady']=!0x0,!0x0!==_0x42dc40&&0x0<--_0x4c120c['readyWait']||_0x1f0baf['resolveWith'](_0x2ecf11,[_0x4c120c]));

}
});
_0x4c120c['ready']['then']=_0x1f0baf['then'];
'complete'===_0x2ecf11['readyState']||'loading'!==_0x2ecf11['readyState']&&!_0x2ecf11['documentElement']['doScroll']?_0x2edd2d['setTimeout'](_0x4c120c['ready']):(_0x2ecf11['addEventListener']('DOMContentLoaded',_0x403f34),_0x2edd2d['addEventListener']('load',_0x403f34));
var _0x478f11=function(_0x5da7f4,_0x294f20,_0x154faa,_0x5d39da,_0x24d764,_0x39c95b,_0x34e7e3){
var _0x25cc25=0x0,_0x198cdd=_0x5da7f4['length'],_0x2eedca=null==_0x154faa;
if('object'===_0x4c120c['type'](_0x154faa))for(_0x25cc25 in(_0x24d764=!0x0,_0x154faa))_0x478f11(_0x5da7f4,_0x294f20,_0x25cc25,_0x154faa[_0x25cc25],!0x0,_0x39c95b,_0x34e7e3);
else if(void 0x0!==_0x5d39da&&(_0x24d764=!0x0,_0x4c120c['isFunction'](_0x5d39da)||(_0x34e7e3=!0x0),_0x2eedca&&(_0x34e7e3?(_0x294f20['call'](_0x5da7f4,_0x5d39da),_0x294f20=null):(_0x2eedca=_0x294f20,_0x294f20=function(_0x162fcc,_0x39993a,_0x446a2e){
return _0x2eedca['call'](_0x4c120c(_0x162fcc),_0x446a2e);

})),_0x294f20))for(;
_0x25cc25<_0x198cdd;
_0x25cc25++)_0x294f20(_0x5da7f4[_0x25cc25],_0x154faa,_0x34e7e3?_0x5d39da:_0x5d39da['call'](_0x5da7f4[_0x25cc25],_0x25cc25,_0x294f20(_0x5da7f4[_0x25cc25],_0x154faa)));
return _0x24d764?_0x5da7f4:_0x2eedca?_0x294f20['call'](_0x5da7f4):_0x198cdd?_0x294f20(_0x5da7f4[0x0],_0x154faa):_0x39c95b;

},_0x55bf4f=function(_0x67cefb){
return 0x1===_0x67cefb['nodeType']||0x9===_0x67cefb['nodeType']||!+_0x67cefb['nodeType'];

};
_0x26be25['uid']=0x1;
_0x26be25['prototype']={
'cache':function(_0xb6eaac){
var _0x18cbee=_0xb6eaac[this['expando']];
return _0x18cbee||(_0x18cbee={

},_0x55bf4f(_0xb6eaac)&&(_0xb6eaac['nodeType']?_0xb6eaac[this['expando']]=_0x18cbee:Object['defineProperty'](_0xb6eaac,this['expando'],{
'value':_0x18cbee,'configurable':!0x0
}))),_0x18cbee;

},'set':function(_0x238c6f,_0x3edc83,_0x13ed2e){
var _0x35cf70;
_0x238c6f=this['cache'](_0x238c6f);
if('string'==typeof _0x3edc83)_0x238c6f[_0x4c120c['camelCase'](_0x3edc83)]=_0x13ed2e;
else for(_0x35cf70 in _0x3edc83)_0x238c6f[_0x4c120c['camelCase'](_0x35cf70)]=_0x3edc83[_0x35cf70];
return _0x238c6f;

},'get':function(_0x884a7e,_0x148c0d){
return void 0x0===_0x148c0d?this['cache'](_0x884a7e):_0x884a7e[this['expando']]&&_0x884a7e[this['expando']][_0x4c120c['camelCase'](_0x148c0d)];

},'access':function(_0x5d92d8,_0x95872f,_0x3235cf){
return void 0x0===_0x95872f||_0x95872f&&'string'==typeof _0x95872f&&void 0x0===_0x3235cf?this['get'](_0x5d92d8,_0x95872f):(this['set'](_0x5d92d8,_0x95872f,_0x3235cf),void 0x0!==_0x3235cf?_0x3235cf:_0x95872f);

},'remove':function(_0x22ca95,_0x4b9c08){
var _0x167c6c,_0x5ee501=_0x22ca95[this['expando']];
if(void 0x0!==_0x5ee501){
if(void 0x0!==_0x4b9c08){
Array['isArray'](_0x4b9c08)?_0x4b9c08=_0x4b9c08['map'](_0x4c120c['camelCase']):(_0x4b9c08=_0x4c120c['camelCase'](_0x4b9c08),_0x4b9c08=_0x4b9c08 in _0x5ee501?[_0x4b9c08]:_0x4b9c08['match'](_0x3cafe3)||[]);
for(_0x167c6c=_0x4b9c08['length'];
_0x167c6c--;
)delete _0x5ee501[_0x4b9c08[_0x167c6c]];

}(void 0x0===_0x4b9c08||_0x4c120c['isEmptyObject'](_0x5ee501))&&(_0x22ca95['nodeType']?_0x22ca95[this['expando']]=void 0x0:delete _0x22ca95[this['expando']]);

}
},'hasData':function(_0x9aab71){
_0x9aab71=_0x9aab71[this['expando']];
return void 0x0!==_0x9aab71&&!_0x4c120c['isEmptyObject'](_0x9aab71);

}
};
var _0x1ccd5e=new _0x26be25(),_0x38a6b7=new _0x26be25(),_0x2b2bac=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x4f49ed=/[A-Z]/g;
_0x4c120c['extend']({
'hasData':function(_0x3de27d){
return _0x38a6b7['hasData'](_0x3de27d)||_0x1ccd5e['hasData'](_0x3de27d);

},'data':function(_0x38c980,_0x191123,_0x2a39ab){
return _0x38a6b7['access'](_0x38c980,_0x191123,_0x2a39ab);

},'removeData':function(_0x4a115b,_0x14d712){
_0x38a6b7['remove'](_0x4a115b,_0x14d712);

},'_data':function(_0x332765,_0x15e29e,_0x18af6d){
return _0x1ccd5e['access'](_0x332765,_0x15e29e,_0x18af6d);

},'_removeData':function(_0x54bc4f,_0xacd8c){
_0x1ccd5e['remove'](_0x54bc4f,_0xacd8c);

}
});
_0x4c120c['fn']['extend']({
'data':function(_0x3fb745,_0x28c273){
var _0x446522,_0x529616,_0x19fae9,_0x36f1de=this[0x0],_0x187fbf=_0x36f1de&&_0x36f1de['attributes'];
if(void 0x0===_0x3fb745){
if(this['length']&&(_0x19fae9=_0x38a6b7['get'](_0x36f1de),0x1===_0x36f1de['nodeType']&&!_0x1ccd5e['get'](_0x36f1de,'hasDataAttrs'))){
for(_0x446522=_0x187fbf['length'];
_0x446522--;
)_0x187fbf[_0x446522]&&(_0x529616=_0x187fbf[_0x446522]['name'],0x0===_0x529616['indexOf']('data-')&&(_0x529616=_0x4c120c['camelCase'](_0x529616['slice'](0x5)),_0x5079ef(_0x36f1de,_0x529616,_0x19fae9[_0x529616])));
_0x1ccd5e['set'](_0x36f1de,'hasDataAttrs',!0x0);

}return _0x19fae9;

}return'object'==typeof _0x3fb745?this['each'](function(){
_0x38a6b7['set'](this,_0x3fb745);

}):_0x478f11(this,function(_0x1a52df){
var _0x12b1ff;
if(_0x36f1de&&void 0x0===_0x1a52df){
if((_0x12b1ff=_0x38a6b7['get'](_0x36f1de,_0x3fb745),void 0x0!==_0x12b1ff)||(_0x12b1ff=_0x5079ef(_0x36f1de,_0x3fb745),void 0x0!==_0x12b1ff))return _0x12b1ff;

}else this['each'](function(){
_0x38a6b7['set'](this,_0x3fb745,_0x1a52df);

});

},null,_0x28c273,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x25c5d5){
return this['each'](function(){
_0x38a6b7['remove'](this,_0x25c5d5);

});

}
});
_0x4c120c['extend']({
'queue':function(_0x8ba0dc,_0x573a92,_0x4b577f){
var _0xf5af30;
if(_0x8ba0dc)return _0x573a92=(_0x573a92||'fx')+'queue',_0xf5af30=_0x1ccd5e['get'](_0x8ba0dc,_0x573a92),_0x4b577f&&(!_0xf5af30||Array['isArray'](_0x4b577f)?_0xf5af30=_0x1ccd5e['access'](_0x8ba0dc,_0x573a92,_0x4c120c['makeArray'](_0x4b577f)):_0xf5af30['push'](_0x4b577f)),_0xf5af30||[];

},'dequeue':function(_0x401acd,_0x145278){
_0x145278=_0x145278||'fx';
var _0x50dc27=_0x4c120c['queue'](_0x401acd,_0x145278),_0x13efa9=_0x50dc27['length'],_0x53b5c5=_0x50dc27['shift'](),_0x31a825=_0x4c120c['_queueHooks'](_0x401acd,_0x145278),_0x57fdfd=function(){
_0x4c120c['dequeue'](_0x401acd,_0x145278);

};
'inprogress'===_0x53b5c5&&(_0x53b5c5=_0x50dc27['shift'](),_0x13efa9--);
_0x53b5c5&&('fx'===_0x145278&&_0x50dc27['unshift']('inprogress'),delete _0x31a825['stop'],_0x53b5c5['call'](_0x401acd,_0x57fdfd,_0x31a825));
!_0x13efa9&&_0x31a825&&_0x31a825['empty']['fire']();

},'_queueHooks':function(_0x464a56,_0x3db8fc){
var _0x1c669f=_0x3db8fc+'queueHooks';
return _0x1ccd5e['get'](_0x464a56,_0x1c669f)||_0x1ccd5e['access'](_0x464a56,_0x1c669f,{
'empty':_0x4c120c['Callbacks']('once\x20memory')['add'](function(){
_0x1ccd5e['remove'](_0x464a56,[_0x3db8fc+'queue',_0x1c669f]);

})
});

}
});
_0x4c120c['fn']['extend']({
'queue':function(_0x450b39,_0x5dfee6){
var _0x2444b0=0x2;
return'string'!=typeof _0x450b39&&(_0x5dfee6=_0x450b39,_0x450b39='fx',_0x2444b0--),arguments['length']<_0x2444b0?_0x4c120c['queue'](this[0x0],_0x450b39):void 0x0===_0x5dfee6?this:this['each'](function(){
var _0x5bc8e6=_0x4c120c['queue'](this,_0x450b39,_0x5dfee6);
_0x4c120c['_queueHooks'](this,_0x450b39);
'fx'===_0x450b39&&'inprogress'!==_0x5bc8e6[0x0]&&_0x4c120c['dequeue'](this,_0x450b39);

});

},'dequeue':function(_0x448487){
return this['each'](function(){
_0x4c120c['dequeue'](this,_0x448487);

});

},'clearQueue':function(_0x45597b){
return this['queue'](_0x45597b||'fx',[]);

},'promise':function(_0x243a10,_0x6a5360){
var _0x179508,_0x45c23e=0x1,_0x537d02=_0x4c120c['Deferred'](),_0x2ea81b=this,_0x4d9d0b=this['length'],_0x25edb2=function(){
--_0x45c23e||_0x537d02['resolveWith'](_0x2ea81b,[_0x2ea81b]);

};
'string'!=typeof _0x243a10&&(_0x6a5360=_0x243a10,_0x243a10=void 0x0);
for(_0x243a10=_0x243a10||'fx';
_0x4d9d0b--;
)(_0x179508=_0x1ccd5e['get'](_0x2ea81b[_0x4d9d0b],_0x243a10+'queueHooks'))&&_0x179508['empty']&&(_0x45c23e++,_0x179508['empty']['add'](_0x25edb2));
return _0x25edb2(),_0x537d02['promise'](_0x6a5360);

}
});
var _0x194b80=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x5465f0=RegExp('^(?:([+-])=|)('+_0x194b80+')([a-z%]*)$','i'),_0x50d028=['Top','Right','Bottom','Left'],_0x48d998=function(_0x46625d,_0x194c35){
return _0x46625d=_0x194c35||_0x46625d,'none'===_0x46625d['style']['display']||''===_0x46625d['style']['display']&&_0x4c120c['contains'](_0x46625d['ownerDocument'],_0x46625d)&&'none'===_0x4c120c['css'](_0x46625d,'display');

},_0x101c46=function(_0x4f815e,_0x3e8343,_0x5ec951,_0x3972af){
var _0x223d19,_0x1b9843={

};
for(_0x223d19 in _0x3e8343)_0x1b9843[_0x223d19]=_0x4f815e['style'][_0x223d19],_0x4f815e['style'][_0x223d19]=_0x3e8343[_0x223d19];
_0x5ec951=_0x5ec951['apply'](_0x4f815e,_0x3972af||[]);
for(_0x223d19 in _0x3e8343)_0x4f815e['style'][_0x223d19]=_0x1b9843[_0x223d19];
return _0x5ec951;

},_0x222b31={

};
_0x4c120c['fn']['extend']({
'show':function(){
return _0x13d904(this,!0x0);

},'hide':function(){
return _0x13d904(this);

},'toggle':function(_0x1ce548){
return'boolean'==typeof _0x1ce548?_0x1ce548?this['show']():this['hide']():this['each'](function(){
_0x48d998(this)?_0x4c120c(this)['show']():_0x4c120c(this)['hide']();

});

}
});
var _0x1a42d4=/^(?:checkbox|radio)$/i,_0x3bab1f=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x29f644=/^$|\/(?:java|ecma)script/i,_0x11940c={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x11940c['optgroup']=_0x11940c['option'];
_0x11940c['tbody']=_0x11940c['tfoot']=_0x11940c['colgroup']=_0x11940c['caption']=_0x11940c['thead'];
_0x11940c['th']=_0x11940c['td'];
var _0x311f70=/<|&#?\w+;
/,_0x115aa5=_0x2ecf11['createDocumentFragment']()['appendChild'](_0x2ecf11['createElement']('div')),_0x1c5fd3=_0x2ecf11['createElement']('input');
_0x1c5fd3['setAttribute']('type','radio');
_0x1c5fd3['setAttribute']('checked','checked');
_0x1c5fd3['setAttribute']('name','t');
_0x115aa5['appendChild'](_0x1c5fd3);
_0x58493b['checkClone']=_0x115aa5['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x115aa5['innerHTML']='<textarea>x</textarea>';
_0x58493b['noCloneChecked']=!!_0x115aa5['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x3359ac=_0x2ecf11['documentElement'],_0x42667c=/^key/,_0x44ddbd=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x23089c=/^([^.]*)(?:\.(.+)|)/;
_0x4c120c['event']={
'global':{

},'add':function(_0x521e80,_0xda2813,_0x4affb0,_0x15830,_0x54c0d5){
var _0x1cc6b4,_0xb1dbd3,_0xd9d3fa,_0xf6040,_0x412c97,_0x2ab2bf,_0xef3f65,_0x29eff0,_0x23067a,_0x4d4122;
if(_0x412c97=_0x1ccd5e['get'](_0x521e80)){
_0x4affb0['handler']&&(_0x1cc6b4=_0x4affb0,_0x4affb0=_0x1cc6b4['handler'],_0x54c0d5=_0x1cc6b4['selector']);
_0x54c0d5&&_0x4c120c['find']['matchesSelector'](_0x3359ac,_0x54c0d5);
_0x4affb0['guid']||(_0x4affb0['guid']=_0x4c120c['guid']++);
(_0xf6040=_0x412c97['events'])||(_0xf6040=_0x412c97['events']={

});
(_0xb1dbd3=_0x412c97['handle'])||(_0xb1dbd3=_0x412c97['handle']=function(_0x8e0ac4){
return'undefined'!=typeof _0x4c120c&&_0x4c120c['event']['triggered']!==_0x8e0ac4['type']?_0x4c120c['event']['dispatch']['apply'](_0x521e80,arguments):void 0x0;

});
_0xda2813=(_0xda2813||'')['match'](_0x3cafe3)||[''];
for(_0x412c97=_0xda2813['length'];
_0x412c97--;
)_0xd9d3fa=_0x23089c['exec'](_0xda2813[_0x412c97])||[],_0x23067a=_0x4d4122=_0xd9d3fa[0x1],_0xd9d3fa=(_0xd9d3fa[0x2]||'')['split']('.')['sort'](),_0x23067a&&(_0xef3f65=_0x4c120c['event']['special'][_0x23067a]||{

},_0x23067a=(_0x54c0d5?_0xef3f65['delegateType']:_0xef3f65['bindType'])||_0x23067a,_0xef3f65=_0x4c120c['event']['special'][_0x23067a]||{

},_0x2ab2bf=_0x4c120c['extend']({
'type':_0x23067a,'origType':_0x4d4122,'data':_0x15830,'handler':_0x4affb0,'guid':_0x4affb0['guid'],'selector':_0x54c0d5,'needsContext':_0x54c0d5&&_0x4c120c['expr']['match']['needsContext']['test'](_0x54c0d5),'namespace':_0xd9d3fa['join']('.')
},_0x1cc6b4),(_0x29eff0=_0xf6040[_0x23067a])||(_0x29eff0=_0xf6040[_0x23067a]=[],_0x29eff0['delegateCount']=0x0,_0xef3f65['setup']&&!0x1!==_0xef3f65['setup']['call'](_0x521e80,_0x15830,_0xd9d3fa,_0xb1dbd3)||_0x521e80['addEventListener']&&_0x521e80['addEventListener'](_0x23067a,_0xb1dbd3)),_0xef3f65['add']&&(_0xef3f65['add']['call'](_0x521e80,_0x2ab2bf),_0x2ab2bf['handler']['guid']||(_0x2ab2bf['handler']['guid']=_0x4affb0['guid'])),_0x54c0d5?_0x29eff0['splice'](_0x29eff0['delegateCount']++,0x0,_0x2ab2bf):_0x29eff0['push'](_0x2ab2bf),_0x4c120c['event']['global'][_0x23067a]=!0x0);

}
},'remove':function(_0x5a9504,_0x240cc9,_0x20c056,_0x5e4d3b,_0x2f6741){
var _0x307b12,_0x2b0fa4,_0x1c1026,_0x2635d0,_0x2ecbe7,_0x5aa6d5,_0x2997b3,_0xd1935f,_0x1eb78e,_0x27090d,_0x3ce3f2,_0xea87df=_0x1ccd5e['hasData'](_0x5a9504)&&_0x1ccd5e['get'](_0x5a9504);
if(_0xea87df&&(_0x2635d0=_0xea87df['events'])){
_0x240cc9=(_0x240cc9||'')['match'](_0x3cafe3)||[''];
for(_0x2ecbe7=_0x240cc9['length'];
_0x2ecbe7--;
)if(_0x1c1026=_0x23089c['exec'](_0x240cc9[_0x2ecbe7])||[],_0x1eb78e=_0x3ce3f2=_0x1c1026[0x1],_0x27090d=(_0x1c1026[0x2]||'')['split']('.')['sort'](),_0x1eb78e){
_0x2997b3=_0x4c120c['event']['special'][_0x1eb78e]||{

};
_0x1eb78e=(_0x5e4d3b?_0x2997b3['delegateType']:_0x2997b3['bindType'])||_0x1eb78e;
_0xd1935f=_0x2635d0[_0x1eb78e]||[];
_0x1c1026=_0x1c1026[0x2]&&RegExp('(^|\x5c.)'+_0x27090d['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2b0fa4=_0x307b12=_0xd1935f['length'];
_0x307b12--;
)_0x5aa6d5=_0xd1935f[_0x307b12],!_0x2f6741&&_0x3ce3f2!==_0x5aa6d5['origType']||_0x20c056&&_0x20c056['guid']!==_0x5aa6d5['guid']||_0x1c1026&&!_0x1c1026['test'](_0x5aa6d5['namespace'])||_0x5e4d3b&&_0x5e4d3b!==_0x5aa6d5['selector']&&('**'!==_0x5e4d3b||!_0x5aa6d5['selector'])||(_0xd1935f['splice'](_0x307b12,0x1),_0x5aa6d5['selector']&&_0xd1935f['delegateCount']--,_0x2997b3['remove']&&_0x2997b3['remove']['call'](_0x5a9504,_0x5aa6d5));
_0x2b0fa4&&!_0xd1935f['length']&&(_0x2997b3['teardown']&&!0x1!==_0x2997b3['teardown']['call'](_0x5a9504,_0x27090d,_0xea87df['handle'])||_0x4c120c['removeEvent'](_0x5a9504,_0x1eb78e,_0xea87df['handle']),delete _0x2635d0[_0x1eb78e]);

}else for(_0x1eb78e in _0x2635d0)_0x4c120c['event']['remove'](_0x5a9504,_0x1eb78e+_0x240cc9[_0x2ecbe7],_0x20c056,_0x5e4d3b,!0x0);
_0x4c120c['isEmptyObject'](_0x2635d0)&&_0x1ccd5e['remove'](_0x5a9504,'handle\x20events');

}
},'dispatch':function(_0x395127){
var _0x35fb9e=_0x4c120c['event']['fix'](_0x395127),_0x4d3108,_0x346f51,_0x278d51,_0x579892,_0x53317a,_0x2762b2,_0x34765d=Array(arguments['length']);
_0x346f51=(_0x1ccd5e['get'](this,'events')||{

})[_0x35fb9e['type']]||[];
var _0x579902=_0x4c120c['event']['special'][_0x35fb9e['type']]||{

};
_0x34765d[0x0]=_0x35fb9e;
for(_0x4d3108=0x1;
_0x4d3108<arguments['length'];
_0x4d3108++)_0x34765d[_0x4d3108]=arguments[_0x4d3108];
if(_0x35fb9e['delegateTarget']=this,!_0x579902['preDispatch']||!0x1!==_0x579902['preDispatch']['call'](this,_0x35fb9e)){
_0x2762b2=_0x4c120c['event']['handlers']['call'](this,_0x35fb9e,_0x346f51);
for(_0x4d3108=0x0;
(_0x579892=_0x2762b2[_0x4d3108++])&&!_0x35fb9e['isPropagationStopped']();
){
_0x35fb9e['currentTarget']=_0x579892['elem'];
for(_0x346f51=0x0;
(_0x53317a=_0x579892['handlers'][_0x346f51++])&&!_0x35fb9e['isImmediatePropagationStopped']();
)_0x35fb9e['rnamespace']&&!_0x35fb9e['rnamespace']['test'](_0x53317a['namespace'])||(_0x35fb9e['handleObj']=_0x53317a,_0x35fb9e['data']=_0x53317a['data'],_0x278d51=((_0x4c120c['event']['special'][_0x53317a['origType']]||{

})['handle']||_0x53317a['handler'])['apply'](_0x579892['elem'],_0x34765d),void 0x0!==_0x278d51&&!0x1===(_0x35fb9e['result']=_0x278d51)&&(_0x35fb9e['preventDefault'](),_0x35fb9e['stopPropagation']()));

}return _0x579902['postDispatch']&&_0x579902['postDispatch']['call'](this,_0x35fb9e),_0x35fb9e['result'];

}
},'handlers':function(_0xd4cbf2,_0x53246a){
var _0x3c8baf,_0x47678d,_0x4cdf4e,_0x5a123c,_0x32ed89,_0x2dfae6=[],_0x505e82=_0x53246a['delegateCount'],_0xba211b=_0xd4cbf2['target'];
if(_0x505e82&&_0xba211b['nodeType']&&!('click'===_0xd4cbf2['type']&&0x1<=_0xd4cbf2['button']))for(;
_0xba211b!==this;
_0xba211b=_0xba211b['parentNode']||this)if(0x1===_0xba211b['nodeType']&&('click'!==_0xd4cbf2['type']||!0x0!==_0xba211b['disabled'])){
_0x5a123c=[];
_0x32ed89={

};
for(_0x3c8baf=0x0;
_0x3c8baf<_0x505e82;
_0x3c8baf++)_0x47678d=_0x53246a[_0x3c8baf],_0x4cdf4e=_0x47678d['selector']+'\x20',void 0x0===_0x32ed89[_0x4cdf4e]&&(_0x32ed89[_0x4cdf4e]=_0x47678d['needsContext']?-0x1<_0x4c120c(_0x4cdf4e,this)['index'](_0xba211b):_0x4c120c['find'](_0x4cdf4e,this,null,[_0xba211b])['length']),_0x32ed89[_0x4cdf4e]&&_0x5a123c['push'](_0x47678d);
_0x5a123c['length']&&_0x2dfae6['push']({
'elem':_0xba211b,'handlers':_0x5a123c
});

}return _0xba211b=this,_0x505e82<_0x53246a['length']&&_0x2dfae6['push']({
'elem':_0xba211b,'handlers':_0x53246a['slice'](_0x505e82)
}),_0x2dfae6;

},'addProp':function(_0x2ae560,_0x37c2d7){
Object['defineProperty'](_0x4c120c['Event']['prototype'],_0x2ae560,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x4c120c['isFunction'](_0x37c2d7)?function(){
if(this['originalEvent'])return _0x37c2d7(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x2ae560];

},'set':function(_0x51ccc2){
Object['defineProperty'](this,_0x2ae560,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x51ccc2
});

}
});

},'fix':function(_0x148df7){
return _0x148df7[_0x4c120c['expando']]?_0x148df7:new _0x4c120c['Event'](_0x148df7);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2f406a()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2f406a()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x12a131(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x3017db){
return _0x12a131(_0x3017db['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x336590){
void 0x0!==_0x336590['result']&&_0x336590['originalEvent']&&(_0x336590['originalEvent']['returnValue']=_0x336590['result']);

}
}
}
};
_0x4c120c['removeEvent']=function(_0x4c6c74,_0x3d30f1,_0x1456ed){
_0x4c6c74['removeEventListener']&&_0x4c6c74['removeEventListener'](_0x3d30f1,_0x1456ed);

};
_0x4c120c['Event']=function(_0x5f556e,_0x29e92c){
return this instanceof _0x4c120c['Event']?(_0x5f556e&&_0x5f556e['type']?(this['originalEvent']=_0x5f556e,this['type']=_0x5f556e['type'],this['isDefaultPrevented']=_0x5f556e['defaultPrevented']||void 0x0===_0x5f556e['defaultPrevented']&&!0x1===_0x5f556e['returnValue']?_0x346e9d:_0x186050,this['target']=_0x5f556e['target']&&0x3===_0x5f556e['target']['nodeType']?_0x5f556e['target']['parentNode']:_0x5f556e['target'],this['currentTarget']=_0x5f556e['currentTarget'],this['relatedTarget']=_0x5f556e['relatedTarget']):this['type']=_0x5f556e,_0x29e92c&&_0x4c120c['extend'](this,_0x29e92c),this['timeStamp']=_0x5f556e&&_0x5f556e['timeStamp']||_0x4c120c['now'](),void(this[_0x4c120c['expando']]=!0x0)):new _0x4c120c['Event'](_0x5f556e,_0x29e92c);

};
_0x4c120c['Event']['prototype']={
'constructor':_0x4c120c['Event'],'isDefaultPrevented':_0x186050,'isPropagationStopped':_0x186050,'isImmediatePropagationStopped':_0x186050,'isSimulated':!0x1,'preventDefault':function(){
var _0x35652f=this['originalEvent'];
this['isDefaultPrevented']=_0x346e9d;
_0x35652f&&!this['isSimulated']&&_0x35652f['preventDefault']();

},'stopPropagation':function(){
var _0xd161e5=this['originalEvent'];
this['isPropagationStopped']=_0x346e9d;
_0xd161e5&&!this['isSimulated']&&_0xd161e5['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x3a3854=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x346e9d;
_0x3a3854&&!this['isSimulated']&&_0x3a3854['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x4c120c['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x4b1ee2){
var _0x4f09ef=_0x4b1ee2['button'];
return null==_0x4b1ee2['which']&&_0x42667c['test'](_0x4b1ee2['type'])?null!=_0x4b1ee2['charCode']?_0x4b1ee2['charCode']:_0x4b1ee2['keyCode']:!_0x4b1ee2['which']&&void 0x0!==_0x4f09ef&&_0x44ddbd['test'](_0x4b1ee2['type'])?0x1&_0x4f09ef?0x1:0x2&_0x4f09ef?0x3:0x4&_0x4f09ef?0x2:0x0:_0x4b1ee2['which'];

}
},_0x4c120c['event']['addProp']);
_0x4c120c['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0xa9a769,_0x172c0a){
_0x4c120c['event']['special'][_0xa9a769]={
'delegateType':_0x172c0a,'bindType':_0x172c0a,'handle':function(_0x3795c9){
var _0x42d946,_0x192f0b=_0x3795c9['relatedTarget'],_0x1e7f1b=_0x3795c9['handleObj'];
return _0x192f0b&&(_0x192f0b===this||_0x4c120c['contains'](this,_0x192f0b))||(_0x3795c9['type']=_0x1e7f1b['origType'],_0x42d946=_0x1e7f1b['handler']['apply'](this,arguments),_0x3795c9['type']=_0x172c0a),_0x42d946;

}
};

});
_0x4c120c['fn']['extend']({
'on':function(_0x227872,_0x2daec1,_0x596c05,_0x1ba363){
return _0x56d911(this,_0x227872,_0x2daec1,_0x596c05,_0x1ba363);

},'one':function(_0x142fbc,_0xa0cf28,_0x2dc19b,_0x3e94de){
return _0x56d911(this,_0x142fbc,_0xa0cf28,_0x2dc19b,_0x3e94de,0x1);

},'off':function(_0x17bff9,_0x15ede7,_0x4187ee){
var _0x105a5b,_0x497979;
if(_0x17bff9&&_0x17bff9['preventDefault']&&_0x17bff9['handleObj'])return _0x105a5b=_0x17bff9['handleObj'],_0x4c120c(_0x17bff9['delegateTarget'])['off'](_0x105a5b['namespace']?_0x105a5b['origType']+'.'+_0x105a5b['namespace']:_0x105a5b['origType'],_0x105a5b['selector'],_0x105a5b['handler']),this;
if('object'==typeof _0x17bff9){
for(_0x497979 in _0x17bff9)this['off'](_0x497979,_0x15ede7,_0x17bff9[_0x497979]);
return this;

}return!0x1!==_0x15ede7&&'function'!=typeof _0x15ede7||(_0x4187ee=_0x15ede7,_0x15ede7=void 0x0),!0x1===_0x4187ee&&(_0x4187ee=_0x186050),this['each'](function(){
_0x4c120c['event']['remove'](this,_0x17bff9,_0x4187ee,_0x15ede7);

});

}
});
var _0x126ea3=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x3ef0a8=/<script|<style|<link/i,_0x24f15f=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x1fb455=/^true\/(.*)/,_0x3082fd=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x4c120c['extend']({
'htmlPrefilter':function(_0x4aa51f){
return _0x4aa51f['replace'](_0x126ea3,'<$1></$2>');

},'clone':function(_0x598c0a,_0x37ce3b,_0x444765){
var _0x249f45,_0x5e83a7,_0x41d2c1,_0x5b1e4f,_0x48b442=_0x598c0a['cloneNode'](!0x0),_0xf6e35d=_0x4c120c['contains'](_0x598c0a['ownerDocument'],_0x598c0a);
if(!_0x58493b['noCloneChecked']&&!(0x1!==_0x598c0a['nodeType']&&0xb!==_0x598c0a['nodeType']||_0x4c120c['isXMLDoc'](_0x598c0a))){
_0x5b1e4f=_0x55a17a(_0x48b442);
_0x41d2c1=_0x55a17a(_0x598c0a);
_0x249f45=0x0;
for(_0x5e83a7=_0x41d2c1['length'];
_0x249f45<_0x5e83a7;
_0x249f45++){
var _0x58f3d8=_0x41d2c1[_0x249f45],_0x5181c3=_0x5b1e4f[_0x249f45],_0x238d4e=_0x5181c3['nodeName']['toLowerCase']();
'input'===_0x238d4e&&_0x1a42d4['test'](_0x58f3d8['type'])?_0x5181c3['checked']=_0x58f3d8['checked']:'input'!==_0x238d4e&&'textarea'!==_0x238d4e||(_0x5181c3['defaultValue']=_0x58f3d8['defaultValue']);

}
}if(_0x37ce3b)if(_0x444765){
_0x41d2c1=_0x41d2c1||_0x55a17a(_0x598c0a);
_0x5b1e4f=_0x5b1e4f||_0x55a17a(_0x48b442);
_0x249f45=0x0;
for(_0x5e83a7=_0x41d2c1['length'];
_0x249f45<_0x5e83a7;
_0x249f45++)_0x1cdb93(_0x41d2c1[_0x249f45],_0x5b1e4f[_0x249f45]);

}else _0x1cdb93(_0x598c0a,_0x48b442);
return _0x5b1e4f=_0x55a17a(_0x48b442,'script'),0x0<_0x5b1e4f['length']&&_0x24576b(_0x5b1e4f,!_0xf6e35d&&_0x55a17a(_0x598c0a,'script')),_0x48b442;

},'cleanData':function(_0x245ec3){
for(var _0x589a6b,_0x4c0f38,_0x117078,_0x10aadb=_0x4c120c['event']['special'],_0xf8dabb=0x0;
void 0x0!==(_0x4c0f38=_0x245ec3[_0xf8dabb]);
_0xf8dabb++)if(_0x55bf4f(_0x4c0f38)){
if(_0x589a6b=_0x4c0f38[_0x1ccd5e['expando']]){
if(_0x589a6b['events'])for(_0x117078 in _0x589a6b['events'])_0x10aadb[_0x117078]?_0x4c120c['event']['remove'](_0x4c0f38,_0x117078):_0x4c120c['removeEvent'](_0x4c0f38,_0x117078,_0x589a6b['handle']);
_0x4c0f38[_0x1ccd5e['expando']]=void 0x0;

}_0x4c0f38[_0x38a6b7['expando']]&&(_0x4c0f38[_0x38a6b7['expando']]=void 0x0);

}
}
});
_0x4c120c['fn']['extend']({
'detach':function(_0x2262c3){
return _0x152e2e(this,_0x2262c3,!0x0);

},'remove':function(_0x3a58cf){
return _0x152e2e(this,_0x3a58cf);

},'text':function(_0x47ad01){
return _0x478f11(this,function(_0x52aee2){
return void 0x0===_0x52aee2?_0x4c120c['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x52aee2);

});

},null,_0x47ad01,arguments['length']);

},'append':function(){
return _0xdd3c19(this,arguments,function(_0x79fdf5){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x1fae7d(this,_0x79fdf5)['appendChild'](_0x79fdf5);

});

},'prepend':function(){
return _0xdd3c19(this,arguments,function(_0x3e29c4){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x103c9e=_0x1fae7d(this,_0x3e29c4);
_0x103c9e['insertBefore'](_0x3e29c4,_0x103c9e['firstChild']);

}
});

},'before':function(){
return _0xdd3c19(this,arguments,function(_0x2cb1f7){
this['parentNode']&&this['parentNode']['insertBefore'](_0x2cb1f7,this);

});

},'after':function(){
return _0xdd3c19(this,arguments,function(_0xebd4c0){
this['parentNode']&&this['parentNode']['insertBefore'](_0xebd4c0,this['nextSibling']);

});

},'empty':function(){
for(var _0x3db974,_0x4de5ce=0x0;
null!=(_0x3db974=this[_0x4de5ce]);
_0x4de5ce++)0x1===_0x3db974['nodeType']&&(_0x4c120c['cleanData'](_0x55a17a(_0x3db974,!0x1)),_0x3db974['textContent']='');
return this;

},'clone':function(_0x389c14,_0x4f640d){
return _0x389c14=null!=_0x389c14&&_0x389c14,_0x4f640d=null==_0x4f640d?_0x389c14:_0x4f640d,this['map'](function(){
return _0x4c120c['clone'](this,_0x389c14,_0x4f640d);

});

},'html':function(_0xb9661b){
return _0x478f11(this,function(_0x23383c){
var _0x2d9650=this[0x0]||{

},_0x4801b1=0x0,_0x1f3a48=this['length'];
if(void 0x0===_0x23383c&&0x1===_0x2d9650['nodeType'])return _0x2d9650['innerHTML'];
if('string'==typeof _0x23383c&&!_0x3ef0a8['test'](_0x23383c)&&!_0x11940c[(_0x3bab1f['exec'](_0x23383c)||['',''])[0x1]['toLowerCase']()]){
_0x23383c=_0x4c120c['htmlPrefilter'](_0x23383c);
try{
for(;
_0x4801b1<_0x1f3a48;
_0x4801b1++)_0x2d9650=this[_0x4801b1]||{

},0x1===_0x2d9650['nodeType']&&(_0x4c120c['cleanData'](_0x55a17a(_0x2d9650,!0x1)),_0x2d9650['innerHTML']=_0x23383c);
_0x2d9650=0x0;

}catch(_0x469efb){

}
}_0x2d9650&&this['empty']()['append'](_0x23383c);

},null,_0xb9661b,arguments['length']);

},'replaceWith':function(){
var _0x116df0=[];
return _0xdd3c19(this,arguments,function(_0x309223){
var _0x466014=this['parentNode'];
0x0>_0x4c120c['inArray'](this,_0x116df0)&&(_0x4c120c['cleanData'](_0x55a17a(this)),_0x466014&&_0x466014['replaceChild'](_0x309223,this));

},_0x116df0);

}
});
_0x4c120c['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x143ca4,_0x1e7daa){
_0x4c120c['fn'][_0x143ca4]=function(_0x3c5129){
for(var _0x4b8d9a=[],_0x5e7081=_0x4c120c(_0x3c5129),_0x523147=_0x5e7081['length']-0x1,_0x536d5a=0x0;
_0x536d5a<=_0x523147;
_0x536d5a++)_0x3c5129=_0x536d5a===_0x523147?this:this['clone'](!0x0),_0x4c120c(_0x5e7081[_0x536d5a])[_0x1e7daa](_0x3c5129),_0x44baec['apply'](_0x4b8d9a,_0x3c5129['get']());
return this['pushStack'](_0x4b8d9a);

};

});
var _0x5a1dcd=/^margin/,_0x316d00=RegExp('^('+_0x194b80+')(?!px)[a-z%]+$','i'),_0xa870ed=function(_0x5af828){
var _0x19dd8b=_0x5af828['ownerDocument']['defaultView'];
return _0x19dd8b&&_0x19dd8b['opener']||(_0x19dd8b=_0x2edd2d),_0x19dd8b['getComputedStyle'](_0x5af828);

},_0x579acf=function(){
if(_0x57a036){
_0x57a036['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x57a036['innerHTML']='';
_0x3359ac['appendChild'](_0x44b872);
var _0x3cfd0c=_0x2edd2d['getComputedStyle'](_0x57a036);
_0x10dd55='1%'!==_0x3cfd0c['top'];
_0x42140a='2px'===_0x3cfd0c['marginLeft'];
_0x41b545='4px'===_0x3cfd0c['width'];
_0x57a036['style']['marginRight']='50%';
_0x13513a='4px'===_0x3cfd0c['marginRight'];
_0x3359ac['removeChild'](_0x44b872);
_0x57a036=null;

}
},_0x10dd55,_0x41b545,_0x13513a,_0x42140a,_0x44b872=_0x2ecf11['createElement']('div'),_0x57a036=_0x2ecf11['createElement']('div');
_0x57a036['style']&&(_0x57a036['style']['backgroundClip']='content-box',_0x57a036['cloneNode'](!0x0)['style']['backgroundClip']='',_0x58493b['clearCloneStyle']='content-box'===_0x57a036['style']['backgroundClip'],_0x44b872['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x44b872['appendChild'](_0x57a036),_0x4c120c['extend'](_0x58493b,{
'pixelPosition':function(){
return _0x579acf(),_0x10dd55;

},'boxSizingReliable':function(){
return _0x579acf(),_0x41b545;

},'pixelMarginRight':function(){
return _0x579acf(),_0x13513a;

},'reliableMarginLeft':function(){
return _0x579acf(),_0x42140a;

}
}));
!0x0;
var _0x4fb410=/^(none|table(?!-c[ea]).+)/,_0x306628=/^--/,_0x2dd772={
'position':'absolute','visibility':'hidden','display':'block'
},_0x120602={
'letterSpacing':'0','fontWeight':'400'
},_0x2881d7=['Webkit','Moz','ms'],_0x2fc645=_0x2ecf11['createElement']('div')['style'];
_0x4c120c['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x34943b,_0xc27bd2){
if(_0xc27bd2){
var _0x135bf1=_0x269b0c(_0x34943b,'opacity');
return''===_0x135bf1?'1':_0x135bf1;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x15b4fa,_0x480b31,_0x2f9ee4,_0x5ca3ab){
if(_0x15b4fa&&0x3!==_0x15b4fa['nodeType']&&0x8!==_0x15b4fa['nodeType']&&_0x15b4fa['style']){
var _0x36ff10,_0x53b008,_0xe3d6a6,_0x41c2ae=_0x4c120c['camelCase'](_0x480b31),_0x2138c8=_0x306628['test'](_0x480b31),_0x4989b7=_0x15b4fa['style'];
return _0x2138c8||(_0x480b31=_0x1cbadd(_0x41c2ae)),_0xe3d6a6=_0x4c120c['cssHooks'][_0x480b31]||_0x4c120c['cssHooks'][_0x41c2ae],void 0x0===_0x2f9ee4?_0xe3d6a6&&'get'in _0xe3d6a6&&void 0x0!==(_0x36ff10=_0xe3d6a6['get'](_0x15b4fa,!0x1,_0x5ca3ab))?_0x36ff10:_0x4989b7[_0x480b31]:(_0x53b008=typeof _0x2f9ee4,'string'===_0x53b008&&(_0x36ff10=_0x5465f0['exec'](_0x2f9ee4))&&_0x36ff10[0x1]&&(_0x2f9ee4=_0x1929b2(_0x15b4fa,_0x480b31,_0x36ff10),_0x53b008='number'),null!=_0x2f9ee4&&_0x2f9ee4===_0x2f9ee4&&('number'===_0x53b008&&(_0x2f9ee4+=_0x36ff10&&_0x36ff10[0x3]||(_0x4c120c['cssNumber'][_0x41c2ae]?'':'px')),_0x58493b['clearCloneStyle']||''!==_0x2f9ee4||0x0!==_0x480b31['indexOf']('background')||(_0x4989b7[_0x480b31]='inherit'),_0xe3d6a6&&'set'in _0xe3d6a6&&void 0x0===(_0x2f9ee4=_0xe3d6a6['set'](_0x15b4fa,_0x2f9ee4,_0x5ca3ab))||(_0x2138c8?_0x4989b7['setProperty'](_0x480b31,_0x2f9ee4):_0x4989b7[_0x480b31]=_0x2f9ee4)),void 0x0);

}
},'css':function(_0x1690b5,_0x46ba97,_0x36e428,_0x23a92d){
var _0x8b11b7,_0x3a7f31,_0x50f6b7,_0x1d2a08=_0x4c120c['camelCase'](_0x46ba97);
return _0x306628['test'](_0x46ba97)||(_0x46ba97=_0x1cbadd(_0x1d2a08)),_0x50f6b7=_0x4c120c['cssHooks'][_0x46ba97]||_0x4c120c['cssHooks'][_0x1d2a08],_0x50f6b7&&'get'in _0x50f6b7&&(_0x8b11b7=_0x50f6b7['get'](_0x1690b5,!0x0,_0x36e428)),void 0x0===_0x8b11b7&&(_0x8b11b7=_0x269b0c(_0x1690b5,_0x46ba97,_0x23a92d)),'normal'===_0x8b11b7&&_0x46ba97 in _0x120602&&(_0x8b11b7=_0x120602[_0x46ba97]),''===_0x36e428||_0x36e428?(_0x3a7f31=parseFloat(_0x8b11b7),!0x0===_0x36e428||isFinite(_0x3a7f31)?_0x3a7f31||0x0:_0x8b11b7):_0x8b11b7;

}
});
_0x4c120c['each'](['height','width'],function(_0x1130ca,_0x6dd28c){
_0x4c120c['cssHooks'][_0x6dd28c]={
'get':function(_0x627ac7,_0x3c1d60,_0x42cca4){
if(_0x3c1d60)return!_0x4fb410['test'](_0x4c120c['css'](_0x627ac7,'display'))||_0x627ac7['getClientRects']()['length']&&_0x627ac7['getBoundingClientRect']()['width']?_0x102181(_0x627ac7,_0x6dd28c,_0x42cca4):_0x101c46(_0x627ac7,_0x2dd772,function(){
return _0x102181(_0x627ac7,_0x6dd28c,_0x42cca4);

});

},'set':function(_0x3ef328,_0x4f3f43,_0x5b6a70){
var _0x5546a5,_0x1c1e31=_0x5b6a70&&_0xa870ed(_0x3ef328);
_0x5b6a70=_0x5b6a70&&_0x2ca7b7(_0x3ef328,_0x6dd28c,_0x5b6a70,'border-box'===_0x4c120c['css'](_0x3ef328,'boxSizing',!0x1,_0x1c1e31),_0x1c1e31);
return _0x5b6a70&&(_0x5546a5=_0x5465f0['exec'](_0x4f3f43))&&'px'!==(_0x5546a5[0x3]||'px')&&(_0x3ef328['style'][_0x6dd28c]=_0x4f3f43,_0x4f3f43=_0x4c120c['css'](_0x3ef328,_0x6dd28c)),_0x1b76af(_0x3ef328,_0x4f3f43,_0x5b6a70);

}
};

});
_0x4c120c['cssHooks']['marginLeft']=_0x3cc730(_0x58493b['reliableMarginLeft'],function(_0x77c3ba,_0x325049){
if(_0x325049)return(parseFloat(_0x269b0c(_0x77c3ba,'marginLeft'))||_0x77c3ba['getBoundingClientRect']()['left']-_0x101c46(_0x77c3ba,{
'marginLeft':0x0
},function(){
return _0x77c3ba['getBoundingClientRect']()['left'];

}))+'px';

});
_0x4c120c['each']({
'margin':'','padding':'','border':'Width'
},function(_0x2b1de8,_0x182d13){
_0x4c120c['cssHooks'][_0x2b1de8+_0x182d13]={
'expand':function(_0x5ee73d){
var _0x338080=0x0,_0x299da8={

};
for(_0x5ee73d='string'==typeof _0x5ee73d?_0x5ee73d['split']('\x20'):[_0x5ee73d];
0x4>_0x338080;
_0x338080++)_0x299da8[_0x2b1de8+_0x50d028[_0x338080]+_0x182d13]=_0x5ee73d[_0x338080]||_0x5ee73d[_0x338080-0x2]||_0x5ee73d[0x0];
return _0x299da8;

}
};
_0x5a1dcd['test'](_0x2b1de8)||(_0x4c120c['cssHooks'][_0x2b1de8+_0x182d13]['set']=_0x1b76af);

});
_0x4c120c['fn']['extend']({
'css':function(_0x37ea84,_0x16c5eb){
return _0x478f11(this,function(_0x53d585,_0x4063af,_0x4473b9){
var _0x1518a3,_0x9210f1={

},_0x3866da=0x0;
if(Array['isArray'](_0x4063af)){
_0x4473b9=_0xa870ed(_0x53d585);
for(_0x1518a3=_0x4063af['length'];
_0x3866da<_0x1518a3;
_0x3866da++)_0x9210f1[_0x4063af[_0x3866da]]=_0x4c120c['css'](_0x53d585,_0x4063af[_0x3866da],!0x1,_0x4473b9);
return _0x9210f1;

}return void 0x0!==_0x4473b9?_0x4c120c['style'](_0x53d585,_0x4063af,_0x4473b9):_0x4c120c['css'](_0x53d585,_0x4063af);

},_0x37ea84,_0x16c5eb,0x1<arguments['length']);

}
});
_0x4c120c['Tween']=_0x5aed88;
_0x5aed88['prototype']={
'constructor':_0x5aed88,'init':function(_0x4da46e,_0xd65dd9,_0x33cccf,_0x533c68,_0x506a84,_0x120645){
this['elem']=_0x4da46e;
this['prop']=_0x33cccf;
this['easing']=_0x506a84||_0x4c120c['easing']['_default'];
this['options']=_0xd65dd9;
this['start']=this['now']=this['cur']();
this['end']=_0x533c68;
this['unit']=_0x120645||(_0x4c120c['cssNumber'][_0x33cccf]?'':'px');

},'cur':function(){
var _0x52ed66=_0x5aed88['propHooks'][this['prop']];
return _0x52ed66&&_0x52ed66['get']?_0x52ed66['get'](this):_0x5aed88['propHooks']['_default']['get'](this);

},'run':function(_0x27b40e){
var _0x91e532,_0x29429f=_0x5aed88['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x91e532=_0x4c120c['easing'][this['easing']](_0x27b40e,this['options']['duration']*_0x27b40e,0x0,0x1,this['options']['duration']):this['pos']=_0x91e532=_0x27b40e,this['now']=(this['end']-this['start'])*_0x91e532+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x29429f&&_0x29429f['set']?_0x29429f['set'](this):_0x5aed88['propHooks']['_default']['set'](this),this;

}
};
_0x5aed88['prototype']['init']['prototype']=_0x5aed88['prototype'];
_0x5aed88['propHooks']={
'_default':{
'get':function(_0x1ebcbf){
var _0x25a087;
return 0x1!==_0x1ebcbf['elem']['nodeType']||null!=_0x1ebcbf['elem'][_0x1ebcbf['prop']]&&null==_0x1ebcbf['elem']['style'][_0x1ebcbf['prop']]?_0x1ebcbf['elem'][_0x1ebcbf['prop']]:(_0x25a087=_0x4c120c['css'](_0x1ebcbf['elem'],_0x1ebcbf['prop'],''),_0x25a087&&'auto'!==_0x25a087?_0x25a087:0x0);

},'set':function(_0x4d779f){
_0x4c120c['fx']['step'][_0x4d779f['prop']]?_0x4c120c['fx']['step'][_0x4d779f['prop']](_0x4d779f):0x1!==_0x4d779f['elem']['nodeType']||null==_0x4d779f['elem']['style'][_0x4c120c['cssProps'][_0x4d779f['prop']]]&&!_0x4c120c['cssHooks'][_0x4d779f['prop']]?_0x4d779f['elem'][_0x4d779f['prop']]=_0x4d779f['now']:_0x4c120c['style'](_0x4d779f['elem'],_0x4d779f['prop'],_0x4d779f['now']+_0x4d779f['unit']);

}
}
};
_0x5aed88['propHooks']['scrollTop']=_0x5aed88['propHooks']['scrollLeft']={
'set':function(_0xc7348f){
_0xc7348f['elem']['nodeType']&&_0xc7348f['elem']['parentNode']&&(_0xc7348f['elem'][_0xc7348f['prop']]=_0xc7348f['now']);

}
};
_0x4c120c['easing']={
'linear':function(_0x5e1c0a){
return _0x5e1c0a;

},'swing':function(_0x476db6){
return 0.5-Math['cos'](_0x476db6*Math['PI'])/0x2;

},'_default':'swing'
};
_0x4c120c['fx']=_0x5aed88['prototype']['init'];
_0x4c120c['fx']['step']={

};
var _0x40a213,_0x54a4a5,_0x4a7ab3=/^(?:toggle|show|hide)$/,_0x3c741c=/queueHooks$/;
_0x4c120c['Animation']=_0x4c120c['extend'](_0x40d8eb,{
'tweeners':{
'*':[function(_0x361303,_0x4c77dd){
var _0x4004e4=this['createTween'](_0x361303,_0x4c77dd);
return _0x1929b2(_0x4004e4['elem'],_0x361303,_0x5465f0['exec'](_0x4c77dd),_0x4004e4),_0x4004e4;

}]
},'tweener':function(_0x435026,_0x3b5431){
_0x4c120c['isFunction'](_0x435026)?(_0x3b5431=_0x435026,_0x435026=['*']):_0x435026=_0x435026['match'](_0x3cafe3);
for(var _0x1ea853,_0x53a75a=0x0,_0x5efa19=_0x435026['length'];
_0x53a75a<_0x5efa19;
_0x53a75a++)_0x1ea853=_0x435026[_0x53a75a],_0x40d8eb['tweeners'][_0x1ea853]=_0x40d8eb['tweeners'][_0x1ea853]||[],_0x40d8eb['tweeners'][_0x1ea853]['unshift'](_0x3b5431);

},'prefilters':[function(_0x5efd9e,_0x17730b,_0xeb1c52){
var _0x5c62a8,_0x1b724e,_0x3291c8,_0x95e759,_0x24c814,_0xf18b8a,_0x354877,_0x403cf1,_0xdea839='width'in _0x17730b||'height'in _0x17730b,_0x3db574=this,_0x4a437e={

},_0x3a522e=_0x5efd9e['style'],_0x314ccf=_0x5efd9e['nodeType']&&_0x48d998(_0x5efd9e),_0x144e73=_0x1ccd5e['get'](_0x5efd9e,'fxshow');
_0xeb1c52['queue']||(_0x95e759=_0x4c120c['_queueHooks'](_0x5efd9e,'fx'),null==_0x95e759['unqueued']&&(_0x95e759['unqueued']=0x0,_0x24c814=_0x95e759['empty']['fire'],_0x95e759['empty']['fire']=function(){
_0x95e759['unqueued']||_0x24c814();

}),_0x95e759['unqueued']++,_0x3db574['always'](function(){
_0x3db574['always'](function(){
_0x95e759['unqueued']--;
_0x4c120c['queue'](_0x5efd9e,'fx')['length']||_0x95e759['empty']['fire']();

});

}));
for(_0x5c62a8 in _0x17730b)if(_0x1b724e=_0x17730b[_0x5c62a8],_0x4a7ab3['test'](_0x1b724e)){
if(delete _0x17730b[_0x5c62a8],_0x3291c8=_0x3291c8||'toggle'===_0x1b724e,_0x1b724e===(_0x314ccf?'hide':'show')){
if('show'!==_0x1b724e||!_0x144e73||void 0x0===_0x144e73[_0x5c62a8])continue;
_0x314ccf=!0x0;

}_0x4a437e[_0x5c62a8]=_0x144e73&&_0x144e73[_0x5c62a8]||_0x4c120c['style'](_0x5efd9e,_0x5c62a8);

}if(_0xf18b8a=!_0x4c120c['isEmptyObject'](_0x17730b),_0xf18b8a||!_0x4c120c['isEmptyObject'](_0x4a437e))for(_0x5c62a8 in(_0xdea839&&0x1===_0x5efd9e['nodeType']&&(_0xeb1c52['overflow']=[_0x3a522e['overflow'],_0x3a522e['overflowX'],_0x3a522e['overflowY']],_0x354877=_0x144e73&&_0x144e73['display'],null==_0x354877&&(_0x354877=_0x1ccd5e['get'](_0x5efd9e,'display')),_0x403cf1=_0x4c120c['css'](_0x5efd9e,'display'),'none'===_0x403cf1&&(_0x354877?_0x403cf1=_0x354877:(_0x13d904([_0x5efd9e],!0x0),_0x354877=_0x5efd9e['style']['display']||_0x354877,_0x403cf1=_0x4c120c['css'](_0x5efd9e,'display'),_0x13d904([_0x5efd9e]))),('inline'===_0x403cf1||'inline-block'===_0x403cf1&&null!=_0x354877)&&'none'===_0x4c120c['css'](_0x5efd9e,'float')&&(_0xf18b8a||(_0x3db574['done'](function(){
_0x3a522e['display']=_0x354877;

}),null==_0x354877&&(_0x403cf1=_0x3a522e['display'],_0x354877='none'===_0x403cf1?'':_0x403cf1)),_0x3a522e['display']='inline-block')),_0xeb1c52['overflow']&&(_0x3a522e['overflow']='hidden',_0x3db574['always'](function(){
_0x3a522e['overflow']=_0xeb1c52['overflow'][0x0];
_0x3a522e['overflowX']=_0xeb1c52['overflow'][0x1];
_0x3a522e['overflowY']=_0xeb1c52['overflow'][0x2];

})),_0xf18b8a=!0x1,_0x4a437e))_0xf18b8a||(_0x144e73?'hidden'in _0x144e73&&(_0x314ccf=_0x144e73['hidden']):_0x144e73=_0x1ccd5e['access'](_0x5efd9e,'fxshow',{
'display':_0x354877
}),_0x3291c8&&(_0x144e73['hidden']=!_0x314ccf),_0x314ccf&&_0x13d904([_0x5efd9e],!0x0),_0x3db574['done'](function(){
_0x314ccf||_0x13d904([_0x5efd9e]);
_0x1ccd5e['remove'](_0x5efd9e,'fxshow');
for(_0x5c62a8 in _0x4a437e)_0x4c120c['style'](_0x5efd9e,_0x5c62a8,_0x4a437e[_0x5c62a8]);

})),_0xf18b8a=_0x1925eb(_0x314ccf?_0x144e73[_0x5c62a8]:0x0,_0x5c62a8,_0x3db574),_0x5c62a8 in _0x144e73||(_0x144e73[_0x5c62a8]=_0xf18b8a['start'],_0x314ccf&&(_0xf18b8a['end']=_0xf18b8a['start'],_0xf18b8a['start']=0x0));

}],'prefilter':function(_0x1c8594,_0x595e69){
_0x595e69?_0x40d8eb['prefilters']['unshift'](_0x1c8594):_0x40d8eb['prefilters']['push'](_0x1c8594);

}
});
_0x4c120c['speed']=function(_0x5ee97c,_0x18bbf6,_0x4d264d){
var _0x35920f=_0x5ee97c&&'object'==typeof _0x5ee97c?_0x4c120c['extend']({

},_0x5ee97c):{
'complete':_0x4d264d||!_0x4d264d&&_0x18bbf6||_0x4c120c['isFunction'](_0x5ee97c)&&_0x5ee97c,'duration':_0x5ee97c,'easing':_0x4d264d&&_0x18bbf6||_0x18bbf6&&!_0x4c120c['isFunction'](_0x18bbf6)&&_0x18bbf6
};
return _0x4c120c['fx']['off']?_0x35920f['duration']=0x0:'number'!=typeof _0x35920f['duration']&&(_0x35920f['duration']in _0x4c120c['fx']['speeds']?_0x35920f['duration']=_0x4c120c['fx']['speeds'][_0x35920f['duration']]:_0x35920f['duration']=_0x4c120c['fx']['speeds']['_default']),null!=_0x35920f['queue']&&!0x0!==_0x35920f['queue']||(_0x35920f['queue']='fx'),_0x35920f['old']=_0x35920f['complete'],_0x35920f['complete']=function(){
_0x4c120c['isFunction'](_0x35920f['old'])&&_0x35920f['old']['call'](this);
_0x35920f['queue']&&_0x4c120c['dequeue'](this,_0x35920f['queue']);

},_0x35920f;

};
_0x4c120c['fn']['extend']({
'fadeTo':function(_0x1079f5,_0x57dfde,_0x4fbfaa,_0x4af082){
return this['filter'](_0x48d998)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x57dfde
},_0x1079f5,_0x4fbfaa,_0x4af082);

},'animate':function(_0x5b0cdb,_0x2e49d8,_0x3a8940,_0x3d6720){
var _0x4dccf6=_0x4c120c['isEmptyObject'](_0x5b0cdb),_0x409cdc=_0x4c120c['speed'](_0x2e49d8,_0x3a8940,_0x3d6720);
_0x2e49d8=function(){
var _0x10370d=_0x40d8eb(this,_0x4c120c['extend']({

},_0x5b0cdb),_0x409cdc);
(_0x4dccf6||_0x1ccd5e['get'](this,'finish'))&&_0x10370d['stop'](!0x0);

};
return _0x2e49d8['finish']=_0x2e49d8,_0x4dccf6||!0x1===_0x409cdc['queue']?this['each'](_0x2e49d8):this['queue'](_0x409cdc['queue'],_0x2e49d8);

},'stop':function(_0x1bdfe3,_0x27caf2,_0x10b4f2){
var _0x193ed7=function(_0x2b63db){
var _0x468884=_0x2b63db['stop'];
delete _0x2b63db['stop'];
_0x468884(_0x10b4f2);

};
return'string'!=typeof _0x1bdfe3&&(_0x10b4f2=_0x27caf2,_0x27caf2=_0x1bdfe3,_0x1bdfe3=void 0x0),_0x27caf2&&!0x1!==_0x1bdfe3&&this['queue'](_0x1bdfe3||'fx',[]),this['each'](function(){
var _0x137d66=!0x0,_0x22cbb9=null!=_0x1bdfe3&&_0x1bdfe3+'queueHooks',_0x251062=_0x4c120c['timers'],_0x2a0e6a=_0x1ccd5e['get'](this);
if(_0x22cbb9)_0x2a0e6a[_0x22cbb9]&&_0x2a0e6a[_0x22cbb9]['stop']&&_0x193ed7(_0x2a0e6a[_0x22cbb9]);
else for(_0x22cbb9 in _0x2a0e6a)_0x2a0e6a[_0x22cbb9]&&_0x2a0e6a[_0x22cbb9]['stop']&&_0x3c741c['test'](_0x22cbb9)&&_0x193ed7(_0x2a0e6a[_0x22cbb9]);
for(_0x22cbb9=_0x251062['length'];
_0x22cbb9--;
)_0x251062[_0x22cbb9]['elem']!==this||null!=_0x1bdfe3&&_0x251062[_0x22cbb9]['queue']!==_0x1bdfe3||(_0x251062[_0x22cbb9]['anim']['stop'](_0x10b4f2),_0x137d66=!0x1,_0x251062['splice'](_0x22cbb9,0x1));
!_0x137d66&&_0x10b4f2||_0x4c120c['dequeue'](this,_0x1bdfe3);

});

},'finish':function(_0x205a8f){
return!0x1!==_0x205a8f&&(_0x205a8f=_0x205a8f||'fx'),this['each'](function(){
var _0xa9554c,_0x599d5c=_0x1ccd5e['get'](this),_0x4de6f5=_0x599d5c[_0x205a8f+'queue'];
_0xa9554c=_0x599d5c[_0x205a8f+'queueHooks'];
var _0x30e904=_0x4c120c['timers'],_0x44c214=_0x4de6f5?_0x4de6f5['length']:0x0;
_0x599d5c['finish']=!0x0;
_0x4c120c['queue'](this,_0x205a8f,[]);
_0xa9554c&&_0xa9554c['stop']&&_0xa9554c['stop']['call'](this,!0x0);
for(_0xa9554c=_0x30e904['length'];
_0xa9554c--;
)_0x30e904[_0xa9554c]['elem']===this&&_0x30e904[_0xa9554c]['queue']===_0x205a8f&&(_0x30e904[_0xa9554c]['anim']['stop'](!0x0),_0x30e904['splice'](_0xa9554c,0x1));
for(_0xa9554c=0x0;
_0xa9554c<_0x44c214;
_0xa9554c++)_0x4de6f5[_0xa9554c]&&_0x4de6f5[_0xa9554c]['finish']&&_0x4de6f5[_0xa9554c]['finish']['call'](this);
delete _0x599d5c['finish'];

});

}
});
_0x4c120c['each'](['toggle','show','hide'],function(_0x3dca34,_0x23957f){
var _0x5eb025=_0x4c120c['fn'][_0x23957f];
_0x4c120c['fn'][_0x23957f]=function(_0x1075de,_0x4c9a21,_0x30b5d3){
return null==_0x1075de||'boolean'==typeof _0x1075de?_0x5eb025['apply'](this,arguments):this['animate'](_0x36a231(_0x23957f,!0x0),_0x1075de,_0x4c9a21,_0x30b5d3);

};

});
_0x4c120c['each']({
'slideDown':_0x36a231('show'),'slideUp':_0x36a231('hide'),'slideToggle':_0x36a231('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x2edf31,_0x44e93c){
_0x4c120c['fn'][_0x2edf31]=function(_0x571176,_0x39d3d9,_0x18167f){
return this['animate'](_0x44e93c,_0x571176,_0x39d3d9,_0x18167f);

};

});
_0x4c120c['timers']=[];
_0x4c120c['fx']['tick']=function(){
var _0x3f8d93,_0x44cc61=0x0,_0xd973ca=_0x4c120c['timers'];
for(_0x40a213=_0x4c120c['now']();
_0x44cc61<_0xd973ca['length'];
_0x44cc61++)_0x3f8d93=_0xd973ca[_0x44cc61],_0x3f8d93()||_0xd973ca[_0x44cc61]!==_0x3f8d93||_0xd973ca['splice'](_0x44cc61--,0x1);
_0xd973ca['length']||_0x4c120c['fx']['stop']();
_0x40a213=void 0x0;

};
_0x4c120c['fx']['timer']=function(_0x55aebe){
_0x4c120c['timers']['push'](_0x55aebe);
_0x4c120c['fx']['start']();

};
_0x4c120c['fx']['interval']=0xd;
_0x4c120c['fx']['start']=function(){
_0x54a4a5||(_0x54a4a5=!0x0,_0x17de4e());

};
_0x4c120c['fx']['stop']=function(){
_0x54a4a5=null;

};
_0x4c120c['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x4c120c['fn']['delay']=function(_0x2216ee,_0x8cf8){
return _0x2216ee=_0x4c120c['fx']?_0x4c120c['fx']['speeds'][_0x2216ee]||_0x2216ee:_0x2216ee,_0x8cf8=_0x8cf8||'fx',this['queue'](_0x8cf8,function(_0x842c05,_0x1b9e29){
var _0x54079f=_0x2edd2d['setTimeout'](_0x842c05,_0x2216ee);
_0x1b9e29['stop']=function(){
_0x2edd2d['clearTimeout'](_0x54079f);

};

});

};
var _0x1185dd=_0x2ecf11['createElement']('input'),_0x4ff4a4=_0x2ecf11['createElement']('select')['appendChild'](_0x2ecf11['createElement']('option'));
_0x1185dd['type']='checkbox';
_0x58493b['checkOn']=''!==_0x1185dd['value'];
_0x58493b['optSelected']=_0x4ff4a4['selected'];
_0x1185dd=_0x2ecf11['createElement']('input');
_0x1185dd['value']='t';
_0x1185dd['type']='radio';
_0x58493b['radioValue']='t'===_0x1185dd['value'];
var _0x41a43c,_0x8ab918=_0x4c120c['expr']['attrHandle'];
_0x4c120c['fn']['extend']({
'attr':function(_0xb9cddc,_0x5c59f1){
return _0x478f11(this,_0x4c120c['attr'],_0xb9cddc,_0x5c59f1,0x1<arguments['length']);

},'removeAttr':function(_0x4c6fb7){
return this['each'](function(){
_0x4c120c['removeAttr'](this,_0x4c6fb7);

});

}
});
_0x4c120c['extend']({
'attr':function(_0x48bae4,_0x598d73,_0x36ce47){
var _0x29ffcc,_0x4d0cd1,_0x3fa147=_0x48bae4['nodeType'];
if(0x3!==_0x3fa147&&0x8!==_0x3fa147&&0x2!==_0x3fa147)return'undefined'==typeof _0x48bae4['getAttribute']?_0x4c120c['prop'](_0x48bae4,_0x598d73,_0x36ce47):(0x1===_0x3fa147&&_0x4c120c['isXMLDoc'](_0x48bae4)||(_0x4d0cd1=_0x4c120c['attrHooks'][_0x598d73['toLowerCase']()]||(_0x4c120c['expr']['match']['bool']['test'](_0x598d73)?_0x41a43c:void 0x0)),void 0x0!==_0x36ce47?null===_0x36ce47?void _0x4c120c['removeAttr'](_0x48bae4,_0x598d73):_0x4d0cd1&&'set'in _0x4d0cd1&&void 0x0!==(_0x29ffcc=_0x4d0cd1['set'](_0x48bae4,_0x36ce47,_0x598d73))?_0x29ffcc:(_0x48bae4['setAttribute'](_0x598d73,_0x36ce47+''),_0x36ce47):_0x4d0cd1&&'get'in _0x4d0cd1&&null!==(_0x29ffcc=_0x4d0cd1['get'](_0x48bae4,_0x598d73))?_0x29ffcc:(_0x29ffcc=_0x4c120c['find']['attr'](_0x48bae4,_0x598d73),null==_0x29ffcc?void 0x0:_0x29ffcc));

},'attrHooks':{
'type':{
'set':function(_0x4b3e96,_0x21e7b1){
if(!_0x58493b['radioValue']&&'radio'===_0x21e7b1&&_0x12a131(_0x4b3e96,'input')){
var _0x52d5ec=_0x4b3e96['value'];
return _0x4b3e96['setAttribute']('type',_0x21e7b1),_0x52d5ec&&(_0x4b3e96['value']=_0x52d5ec),_0x21e7b1;

}
}
}
},'removeAttr':function(_0x13d5ff,_0x111ba4){
var _0x28a6f1,_0x23d935=0x0,_0x132f35=_0x111ba4&&_0x111ba4['match'](_0x3cafe3);
if(_0x132f35&&0x1===_0x13d5ff['nodeType'])for(;
_0x28a6f1=_0x132f35[_0x23d935++];
)_0x13d5ff['removeAttribute'](_0x28a6f1);

}
});
_0x41a43c={
'set':function(_0x551a23,_0x5931b7,_0x5a85b1){
return!0x1===_0x5931b7?_0x4c120c['removeAttr'](_0x551a23,_0x5a85b1):_0x551a23['setAttribute'](_0x5a85b1,_0x5a85b1),_0x5a85b1;

}
};
_0x4c120c['each'](_0x4c120c['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x179736,_0x3325d3){
var _0x231cf4=_0x8ab918[_0x3325d3]||_0x4c120c['find']['attr'];
_0x8ab918[_0x3325d3]=function(_0x17f489,_0x56dca7,_0x3bf2e5){
var _0x175552,_0x4ce106,_0x549896=_0x56dca7['toLowerCase']();
return _0x3bf2e5||(_0x4ce106=_0x8ab918[_0x549896],_0x8ab918[_0x549896]=_0x175552,_0x175552=null!=_0x231cf4(_0x17f489,_0x56dca7,_0x3bf2e5)?_0x549896:null,_0x8ab918[_0x549896]=_0x4ce106),_0x175552;

};

});
var _0x5ac97c=/^(?:input|select|textarea|button)$/i,_0x4d03e8=/^(?:a|area)$/i;
_0x4c120c['fn']['extend']({
'prop':function(_0x4673b5,_0x407071){
return _0x478f11(this,_0x4c120c['prop'],_0x4673b5,_0x407071,0x1<arguments['length']);

},'removeProp':function(_0x2ff9ab){
return this['each'](function(){
delete this[_0x4c120c['propFix'][_0x2ff9ab]||_0x2ff9ab];

});

}
});
_0x4c120c['extend']({
'prop':function(_0x12f77e,_0x9a3e8c,_0x2c18a5){
var _0x346b69,_0x5dfeb8,_0x33e323=_0x12f77e['nodeType'];
if(0x3!==_0x33e323&&0x8!==_0x33e323&&0x2!==_0x33e323)return 0x1===_0x33e323&&_0x4c120c['isXMLDoc'](_0x12f77e)||(_0x9a3e8c=_0x4c120c['propFix'][_0x9a3e8c]||_0x9a3e8c,_0x5dfeb8=_0x4c120c['propHooks'][_0x9a3e8c]),void 0x0!==_0x2c18a5?_0x5dfeb8&&'set'in _0x5dfeb8&&void 0x0!==(_0x346b69=_0x5dfeb8['set'](_0x12f77e,_0x2c18a5,_0x9a3e8c))?_0x346b69:_0x12f77e[_0x9a3e8c]=_0x2c18a5:_0x5dfeb8&&'get'in _0x5dfeb8&&null!==(_0x346b69=_0x5dfeb8['get'](_0x12f77e,_0x9a3e8c))?_0x346b69:_0x12f77e[_0x9a3e8c];

},'propHooks':{
'tabIndex':{
'get':function(_0x470c00){
var _0x50eeae=_0x4c120c['find']['attr'](_0x470c00,'tabindex');
return _0x50eeae?parseInt(_0x50eeae,0xa):_0x5ac97c['test'](_0x470c00['nodeName'])||_0x4d03e8['test'](_0x470c00['nodeName'])&&_0x470c00['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x58493b['optSelected']||(_0x4c120c['propHooks']['selected']={
'get':function(_0x379f22){
_0x379f22=_0x379f22['parentNode'];
return _0x379f22&&_0x379f22['parentNode']&&_0x379f22['parentNode']['selectedIndex'],null;

},'set':function(_0x1172c6){
_0x1172c6=_0x1172c6['parentNode'];
_0x1172c6&&(_0x1172c6['selectedIndex'],_0x1172c6['parentNode']&&_0x1172c6['parentNode']['selectedIndex']);

}
});
_0x4c120c['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x4c120c['propFix'][this['toLowerCase']()]=this;

});
_0x4c120c['fn']['extend']({
'addClass':function(_0x799f23){
var _0x271b37,_0x28c5e1,_0x40301a,_0x1072a3,_0x3fff41,_0x2404c8,_0x5bf1c7=0x0;
if(_0x4c120c['isFunction'](_0x799f23))return this['each'](function(_0x50920a){
_0x4c120c(this)['addClass'](_0x799f23['call'](this,_0x50920a,_0x2af130(this)));

});
if('string'==typeof _0x799f23&&_0x799f23)for(_0x271b37=_0x799f23['match'](_0x3cafe3)||[];
_0x28c5e1=this[_0x5bf1c7++];
)if(_0x1072a3=_0x2af130(_0x28c5e1),_0x40301a=0x1===_0x28c5e1['nodeType']&&'\x20'+_0x1c410d(_0x1072a3)+'\x20'){
for(_0x2404c8=0x0;
_0x3fff41=_0x271b37[_0x2404c8++];
)0x0>_0x40301a['indexOf']('\x20'+_0x3fff41+'\x20')&&(_0x40301a+=_0x3fff41+'\x20');
_0x40301a=_0x1c410d(_0x40301a);
_0x1072a3!==_0x40301a&&_0x28c5e1['setAttribute']('class',_0x40301a);

}return this;

},'removeClass':function(_0x4e80de){
var _0x795d6b,_0x2b59aa,_0x4a2ec1,_0x404205,_0x57a1fc,_0x275784,_0x5d1400=0x0;
if(_0x4c120c['isFunction'](_0x4e80de))return this['each'](function(_0x27c7c0){
_0x4c120c(this)['removeClass'](_0x4e80de['call'](this,_0x27c7c0,_0x2af130(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x4e80de&&_0x4e80de)for(_0x795d6b=_0x4e80de['match'](_0x3cafe3)||[];
_0x2b59aa=this[_0x5d1400++];
)if(_0x404205=_0x2af130(_0x2b59aa),_0x4a2ec1=0x1===_0x2b59aa['nodeType']&&'\x20'+_0x1c410d(_0x404205)+'\x20'){
for(_0x275784=0x0;
_0x57a1fc=_0x795d6b[_0x275784++];
)for(;
-0x1<_0x4a2ec1['indexOf']('\x20'+_0x57a1fc+'\x20');
)_0x4a2ec1=_0x4a2ec1['replace']('\x20'+_0x57a1fc+'\x20','\x20');
_0x4a2ec1=_0x1c410d(_0x4a2ec1);
_0x404205!==_0x4a2ec1&&_0x2b59aa['setAttribute']('class',_0x4a2ec1);

}return this;

},'toggleClass':function(_0x2f0238,_0x59d48d){
var _0x2432d2=typeof _0x2f0238;
return'boolean'==typeof _0x59d48d&&'string'===_0x2432d2?_0x59d48d?this['addClass'](_0x2f0238):this['removeClass'](_0x2f0238):_0x4c120c['isFunction'](_0x2f0238)?this['each'](function(_0x488b33){
_0x4c120c(this)['toggleClass'](_0x2f0238['call'](this,_0x488b33,_0x2af130(this),_0x59d48d),_0x59d48d);

}):this['each'](function(){
var _0x5b9db7,_0x2e8449,_0x9636d1,_0x540bea;
if('string'===_0x2432d2){
_0x2e8449=0x0;
_0x9636d1=_0x4c120c(this);
for(_0x540bea=_0x2f0238['match'](_0x3cafe3)||[];
_0x5b9db7=_0x540bea[_0x2e8449++];
)_0x9636d1['hasClass'](_0x5b9db7)?_0x9636d1['removeClass'](_0x5b9db7):_0x9636d1['addClass'](_0x5b9db7);

}else void 0x0!==_0x2f0238&&'boolean'!==_0x2432d2||(_0x5b9db7=_0x2af130(this),_0x5b9db7&&_0x1ccd5e['set'](this,'__className__',_0x5b9db7),this['setAttribute']&&this['setAttribute']('class',_0x5b9db7||!0x1===_0x2f0238?'':_0x1ccd5e['get'](this,'__className__')||''));

});

},'hasClass':function(_0x359c9c){
var _0x566d9a,_0xccee0b=0x0;
for(_0x359c9c='\x20'+_0x359c9c+'\x20';
_0x566d9a=this[_0xccee0b++];
)if(0x1===_0x566d9a['nodeType']&&-0x1<('\x20'+_0x1c410d(_0x2af130(_0x566d9a))+'\x20')['indexOf'](_0x359c9c))return!0x0;
return!0x1;

}
});
var _0x20a5c0=/\r/g;
_0x4c120c['fn']['extend']({
'val':function(_0x3f9a92){
var _0x27d840,_0x5625f4,_0x347c11,_0x44e678=this[0x0];
if(arguments['length'])return _0x347c11=_0x4c120c['isFunction'](_0x3f9a92),this['each'](function(_0x13c395){
var _0x5eeae6;
0x1===this['nodeType']&&(_0x5eeae6=_0x347c11?_0x3f9a92['call'](this,_0x13c395,_0x4c120c(this)['val']()):_0x3f9a92,null==_0x5eeae6?_0x5eeae6='':'number'==typeof _0x5eeae6?_0x5eeae6+='':Array['isArray'](_0x5eeae6)&&(_0x5eeae6=_0x4c120c['map'](_0x5eeae6,function(_0x57706c){
return null==_0x57706c?'':_0x57706c+'';

})),_0x27d840=_0x4c120c['valHooks'][this['type']]||_0x4c120c['valHooks'][this['nodeName']['toLowerCase']()],_0x27d840&&'set'in _0x27d840&&void 0x0!==_0x27d840['set'](this,_0x5eeae6,'value')||(this['value']=_0x5eeae6));

});
if(_0x44e678)return _0x27d840=_0x4c120c['valHooks'][_0x44e678['type']]||_0x4c120c['valHooks'][_0x44e678['nodeName']['toLowerCase']()],_0x27d840&&'get'in _0x27d840&&void 0x0!==(_0x5625f4=_0x27d840['get'](_0x44e678,'value'))?_0x5625f4:(_0x5625f4=_0x44e678['value'],'string'==typeof _0x5625f4?_0x5625f4['replace'](_0x20a5c0,''):null==_0x5625f4?'':_0x5625f4);

}
});
_0x4c120c['extend']({
'valHooks':{
'option':{
'get':function(_0x51994e){
var _0xc483d6=_0x4c120c['find']['attr'](_0x51994e,'value');
return null!=_0xc483d6?_0xc483d6:_0x1c410d(_0x4c120c['text'](_0x51994e));

}
},'select':{
'get':function(_0x95d351){
var _0x5aaacf,_0x565b5f,_0x2c05b8=_0x95d351['options'],_0x5c0979=_0x95d351['selectedIndex'],_0x560a98='select-one'===_0x95d351['type'],_0x37d125=_0x560a98?null:[],_0x5d108c=_0x560a98?_0x5c0979+0x1:_0x2c05b8['length'];
for(_0x565b5f=0x0>_0x5c0979?_0x5d108c:_0x560a98?_0x5c0979:0x0;
_0x565b5f<_0x5d108c;
_0x565b5f++)if(_0x5aaacf=_0x2c05b8[_0x565b5f],(_0x5aaacf['selected']||_0x565b5f===_0x5c0979)&&!_0x5aaacf['disabled']&&(!_0x5aaacf['parentNode']['disabled']||!_0x12a131(_0x5aaacf['parentNode'],'optgroup'))){
if(_0x95d351=_0x4c120c(_0x5aaacf)['val'](),_0x560a98)return _0x95d351;
_0x37d125['push'](_0x95d351);

}return _0x37d125;

},'set':function(_0x7f9220,_0x49437d){
for(var _0x17b3e5,_0x1852b1,_0x9650dc=_0x7f9220['options'],_0x7d668=_0x4c120c['makeArray'](_0x49437d),_0x2bb9da=_0x9650dc['length'];
_0x2bb9da--;
)_0x1852b1=_0x9650dc[_0x2bb9da],(_0x1852b1['selected']=-0x1<_0x4c120c['inArray'](_0x4c120c['valHooks']['option']['get'](_0x1852b1),_0x7d668))&&(_0x17b3e5=!0x0);
return _0x17b3e5||(_0x7f9220['selectedIndex']=-0x1),_0x7d668;

}
}
}
});
_0x4c120c['each'](['radio','checkbox'],function(){
_0x4c120c['valHooks'][this]={
'set':function(_0x311219,_0x514715){
if(Array['isArray'](_0x514715))return _0x311219['checked']=-0x1<_0x4c120c['inArray'](_0x4c120c(_0x311219)['val'](),_0x514715);

}
};
_0x58493b['checkOn']||(_0x4c120c['valHooks'][this]['get']=function(_0x270b0d){
return null===_0x270b0d['getAttribute']('value')?'on':_0x270b0d['value'];

});

});
var _0x478bb6=/^(?:focusinfocus|focusoutblur)$/;
_0x4c120c['extend'](_0x4c120c['event'],{
'trigger':function(_0x5ab024,_0x1047ce,_0x5c40d8,_0x4fb4c3){
var _0x2dd3f4,_0x5bf67e,_0x4b9c98,_0xb2ecb5,_0x23192f,_0x9d8e35,_0x19989b,_0x3c0491=[_0x5c40d8||_0x2ecf11],_0x2214ec=_0x447b8f['call'](_0x5ab024,'type')?_0x5ab024['type']:_0x5ab024;
_0x2dd3f4=_0x447b8f['call'](_0x5ab024,'namespace')?_0x5ab024['namespace']['split']('.'):[];
if(_0x5bf67e=_0x4b9c98=_0x5c40d8=_0x5c40d8||_0x2ecf11,0x3!==_0x5c40d8['nodeType']&&0x8!==_0x5c40d8['nodeType']&&!_0x478bb6['test'](_0x2214ec+_0x4c120c['event']['triggered'])&&(-0x1<_0x2214ec['indexOf']('.')&&(_0x2dd3f4=_0x2214ec['split']('.'),_0x2214ec=_0x2dd3f4['shift'](),_0x2dd3f4['sort']()),_0x23192f=0x0>_0x2214ec['indexOf'](':')&&'on'+_0x2214ec,_0x5ab024=_0x5ab024[_0x4c120c['expando']]?_0x5ab024:new _0x4c120c['Event'](_0x2214ec,'object'==typeof _0x5ab024&&_0x5ab024),_0x5ab024['isTrigger']=_0x4fb4c3?0x2:0x3,_0x5ab024['namespace']=_0x2dd3f4['join']('.'),_0x5ab024['rnamespace']=_0x5ab024['namespace']?RegExp('(^|\x5c.)'+_0x2dd3f4['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x5ab024['result']=void 0x0,_0x5ab024['target']||(_0x5ab024['target']=_0x5c40d8),_0x1047ce=null==_0x1047ce?[_0x5ab024]:_0x4c120c['makeArray'](_0x1047ce,[_0x5ab024]),_0x19989b=_0x4c120c['event']['special'][_0x2214ec]||{

},_0x4fb4c3||!_0x19989b['trigger']||!0x1!==_0x19989b['trigger']['apply'](_0x5c40d8,_0x1047ce))){
if(!_0x4fb4c3&&!_0x19989b['noBubble']&&!_0x4c120c['isWindow'](_0x5c40d8)){
_0xb2ecb5=_0x19989b['delegateType']||_0x2214ec;
for(_0x478bb6['test'](_0xb2ecb5+_0x2214ec)||(_0x5bf67e=_0x5bf67e['parentNode']);
_0x5bf67e;
_0x5bf67e=_0x5bf67e['parentNode'])_0x3c0491['push'](_0x5bf67e),_0x4b9c98=_0x5bf67e;
_0x4b9c98===(_0x5c40d8['ownerDocument']||_0x2ecf11)&&_0x3c0491['push'](_0x4b9c98['defaultView']||_0x4b9c98['parentWindow']||_0x2edd2d);

}for(_0x2dd3f4=0x0;
(_0x5bf67e=_0x3c0491[_0x2dd3f4++])&&!_0x5ab024['isPropagationStopped']();
)_0x5ab024['type']=0x1<_0x2dd3f4?_0xb2ecb5:_0x19989b['bindType']||_0x2214ec,(_0x9d8e35=(_0x1ccd5e['get'](_0x5bf67e,'events')||{

})[_0x5ab024['type']]&&_0x1ccd5e['get'](_0x5bf67e,'handle'))&&_0x9d8e35['apply'](_0x5bf67e,_0x1047ce),(_0x9d8e35=_0x23192f&&_0x5bf67e[_0x23192f])&&_0x9d8e35['apply']&&_0x55bf4f(_0x5bf67e)&&(_0x5ab024['result']=_0x9d8e35['apply'](_0x5bf67e,_0x1047ce),!0x1===_0x5ab024['result']&&_0x5ab024['preventDefault']());
return _0x5ab024['type']=_0x2214ec,_0x4fb4c3||_0x5ab024['isDefaultPrevented']()||_0x19989b['_default']&&!0x1!==_0x19989b['_default']['apply'](_0x3c0491['pop'](),_0x1047ce)||!_0x55bf4f(_0x5c40d8)||_0x23192f&&_0x4c120c['isFunction'](_0x5c40d8[_0x2214ec])&&!_0x4c120c['isWindow'](_0x5c40d8)&&(_0x4b9c98=_0x5c40d8[_0x23192f],_0x4b9c98&&(_0x5c40d8[_0x23192f]=null),_0x4c120c['event']['triggered']=_0x2214ec,_0x5c40d8[_0x2214ec](),_0x4c120c['event']['triggered']=void 0x0,_0x4b9c98&&(_0x5c40d8[_0x23192f]=_0x4b9c98)),_0x5ab024['result'];

}
},'simulate':function(_0x250bd0,_0x2001da,_0x4b556d){
_0x250bd0=_0x4c120c['extend'](new _0x4c120c['Event'](),_0x4b556d,{
'type':_0x250bd0,'isSimulated':!0x0
});
_0x4c120c['event']['trigger'](_0x250bd0,null,_0x2001da);

}
});
_0x4c120c['fn']['extend']({
'trigger':function(_0x3a5ecf,_0x18ac29){
return this['each'](function(){
_0x4c120c['event']['trigger'](_0x3a5ecf,_0x18ac29,this);

});

},'triggerHandler':function(_0x14d303,_0x3143d0){
var _0x47647a=this[0x0];
if(_0x47647a)return _0x4c120c['event']['trigger'](_0x14d303,_0x3143d0,_0x47647a,!0x0);

}
});
_0x4c120c['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x171388,_0x2beb45){
_0x4c120c['fn'][_0x2beb45]=function(_0x10505b,_0x5f1041){
return 0x0<arguments['length']?this['on'](_0x2beb45,null,_0x10505b,_0x5f1041):this['trigger'](_0x2beb45);

};

});
_0x4c120c['fn']['extend']({
'hover':function(_0x100cf2,_0x3c07cd){
return this['mouseenter'](_0x100cf2)['mouseleave'](_0x3c07cd||_0x100cf2);

}
});
_0x58493b['focusin']='onfocusin'in _0x2edd2d;
_0x58493b['focusin']||_0x4c120c['each']({
'focus':'focusin','blur':'focusout'
},function(_0x217322,_0x314e1c){
var _0x31da7e=function(_0x35bd4a){
_0x4c120c['event']['simulate'](_0x314e1c,_0x35bd4a['target'],_0x4c120c['event']['fix'](_0x35bd4a));

};
_0x4c120c['event']['special'][_0x314e1c]={
'setup':function(){
var _0x2fcf8f=this['ownerDocument']||this,_0xe7ebb7=_0x1ccd5e['access'](_0x2fcf8f,_0x314e1c);
_0xe7ebb7||_0x2fcf8f['addEventListener'](_0x217322,_0x31da7e,!0x0);
_0x1ccd5e['access'](_0x2fcf8f,_0x314e1c,(_0xe7ebb7||0x0)+0x1);

},'teardown':function(){
var _0x195dd3=this['ownerDocument']||this,_0x2fe4a6=_0x1ccd5e['access'](_0x195dd3,_0x314e1c)-0x1;
_0x2fe4a6?_0x1ccd5e['access'](_0x195dd3,_0x314e1c,_0x2fe4a6):(_0x195dd3['removeEventListener'](_0x217322,_0x31da7e,!0x0),_0x1ccd5e['remove'](_0x195dd3,_0x314e1c));

}
};

});
var _0xd89ce2=_0x2edd2d['location'],_0x45ff20=_0x4c120c['now'](),_0x501c0a=/\?/;
_0x4c120c['parseXML']=function(_0x293734){
var _0x45e171;
if(!_0x293734||'string'!=typeof _0x293734)return null;
try{
_0x45e171=new _0x2edd2d['DOMParser']()['parseFromString'](_0x293734,'text/xml');

}catch(_0x601c79){
_0x45e171=void 0x0;

}return _0x45e171&&!_0x45e171['getElementsByTagName']('parsererror')['length']||_0x4c120c['error']('Invalid\x20XML:\x20'+_0x293734),_0x45e171;

};
var _0x5308f8=/\[\]$/,_0x3c3a11=/\r?\n/g,_0xd38166=/^(?:submit|button|image|reset|file)$/i,_0x559c80=/^(?:input|select|textarea|keygen)/i;
_0x4c120c['param']=function(_0x2cd936,_0x11af0a){
var _0x369a3e,_0xb6e275=[],_0x28d26e=function(_0x1115dc,_0xcf86e0){
var _0x17b274=_0x4c120c['isFunction'](_0xcf86e0)?_0xcf86e0():_0xcf86e0;
_0xb6e275[_0xb6e275['length']]=encodeURIComponent(_0x1115dc)+'='+encodeURIComponent(null==_0x17b274?'':_0x17b274);

};
if(Array['isArray'](_0x2cd936)||_0x2cd936['jquery']&&!_0x4c120c['isPlainObject'](_0x2cd936))_0x4c120c['each'](_0x2cd936,function(){
_0x28d26e(this['name'],this['value']);

});
else for(_0x369a3e in _0x2cd936)_0x184063(_0x369a3e,_0x2cd936[_0x369a3e],_0x11af0a,_0x28d26e);
return _0xb6e275['join']('&');

};
_0x4c120c['fn']['extend']({
'serialize':function(){
return _0x4c120c['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x2eae9a=_0x4c120c['prop'](this,'elements');
return _0x2eae9a?_0x4c120c['makeArray'](_0x2eae9a):this;

})['filter'](function(){
var _0x2c6555=this['type'];
return this['name']&&!_0x4c120c(this)['is'](':disabled')&&_0x559c80['test'](this['nodeName'])&&!_0xd38166['test'](_0x2c6555)&&(this['checked']||!_0x1a42d4['test'](_0x2c6555));

})['map'](function(_0x3360b4,_0x322fb4){
var _0x565f3e=_0x4c120c(this)['val']();
return null==_0x565f3e?null:Array['isArray'](_0x565f3e)?_0x4c120c['map'](_0x565f3e,function(_0x1e49c8){
return{
'name':_0x322fb4['name'],'value':_0x1e49c8['replace'](_0x3c3a11,'\x0d\x0a')
};

}):{
'name':_0x322fb4['name'],'value':_0x565f3e['replace'](_0x3c3a11,'\x0d\x0a')
};

})['get']();

}
});
var _0x45c95d=/%20/g,_0x2a3257=/#.*$/,_0x5c1f2f=/([?&])_=[^&]*/,_0x4db77f=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x314a1a=/^(?:GET|HEAD)$/,_0x5e10e3=/^\/\//,_0x401d53={

},_0x300111={

},_0x5c7a6f='*/'['concat']('*'),_0x534766=_0x2ecf11['createElement']('a');
_0x534766['href']=_0xd89ce2['href'];
_0x4c120c['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0xd89ce2['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0xd89ce2['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5c7a6f,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x4c120c['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0xa263a9,_0x2b0796){
return _0x2b0796?_0x3d24ea(_0x3d24ea(_0xa263a9,_0x4c120c['ajaxSettings']),_0x2b0796):_0x3d24ea(_0x4c120c['ajaxSettings'],_0xa263a9);

},'ajaxPrefilter':_0x31a8f4(_0x401d53),'ajaxTransport':_0x31a8f4(_0x300111),'ajax':function(_0x23f2c0,_0x64e1c2){
function _0x224117(_0x5ea9f7,_0x2ead51,_0xd9650e,_0x341a41){
var _0x2aafe6,_0x5e053c,_0x2bd88b,_0xe04f95,_0x542dc4=_0x2ead51;
if(!_0x54908f){
_0x54908f=!0x0;
_0x71a4f6&&_0x2edd2d['clearTimeout'](_0x71a4f6);
_0x2b9d7c=void 0x0;
_0x22950c=_0x341a41||'';
_0x1a17a6['readyState']=0x0<_0x5ea9f7?0x4:0x0;
_0x341a41=0xc8<=_0x5ea9f7&&0x12c>_0x5ea9f7||0x130===_0x5ea9f7;
if(_0xd9650e){
_0x2bd88b=_0xf83a21;
for(var _0x56f7ef=_0x1a17a6,_0x231987,_0x8bfa11,_0x1f4b73,_0x4a8cd6,_0x490421=_0x2bd88b['contents'],_0x967a08=_0x2bd88b['dataTypes'];
'*'===_0x967a08[0x0];
)_0x967a08['shift'](),void 0x0===_0x231987&&(_0x231987=_0x2bd88b['mimeType']||_0x56f7ef['getResponseHeader']('Content-Type'));
if(_0x231987)for(_0x8bfa11 in _0x490421)if(_0x490421[_0x8bfa11]&&_0x490421[_0x8bfa11]['test'](_0x231987)){
_0x967a08['unshift'](_0x8bfa11);
break;

}if(_0x967a08[0x0]in _0xd9650e)_0x1f4b73=_0x967a08[0x0];
else{
for(_0x8bfa11 in _0xd9650e){
if(!_0x967a08[0x0]||_0x2bd88b['converters'][_0x8bfa11+'\x20'+_0x967a08[0x0]]){
_0x1f4b73=_0x8bfa11;
break;

}_0x4a8cd6||(_0x4a8cd6=_0x8bfa11);

}_0x1f4b73=_0x1f4b73||_0x4a8cd6;

}_0x2bd88b=_0xd9650e=_0x1f4b73?(_0x1f4b73!==_0x967a08[0x0]&&_0x967a08['unshift'](_0x1f4b73),_0xd9650e[_0x1f4b73]):void 0x0;

}var _0x5dd403;
_0x319d8c:{
_0xd9650e=_0xf83a21;
_0x231987=_0x2bd88b;
_0x8bfa11=_0x1a17a6;
_0x1f4b73=_0x341a41;
var _0x150536,_0x56e44d,_0x15f696;
_0x2bd88b={

};
_0x56f7ef=_0xd9650e['dataTypes']['slice']();
if(_0x56f7ef[0x1])for(_0x150536 in _0xd9650e['converters'])_0x2bd88b[_0x150536['toLowerCase']()]=_0xd9650e['converters'][_0x150536];
for(_0x4a8cd6=_0x56f7ef['shift']();
_0x4a8cd6;
)if(_0xd9650e['responseFields'][_0x4a8cd6]&&(_0x8bfa11[_0xd9650e['responseFields'][_0x4a8cd6]]=_0x231987),!_0x15f696&&_0x1f4b73&&_0xd9650e['dataFilter']&&(_0x231987=_0xd9650e['dataFilter'](_0x231987,_0xd9650e['dataType'])),_0x15f696=_0x4a8cd6,_0x4a8cd6=_0x56f7ef['shift']())if('*'===_0x4a8cd6)_0x4a8cd6=_0x15f696;
else if('*'!==_0x15f696&&_0x15f696!==_0x4a8cd6){
if(_0x150536=_0x2bd88b[_0x15f696+'\x20'+_0x4a8cd6]||_0x2bd88b['*\x20'+_0x4a8cd6],!_0x150536)for(_0x5dd403 in _0x2bd88b)if(_0x56e44d=_0x5dd403['split']('\x20'),_0x56e44d[0x1]===_0x4a8cd6&&(_0x150536=_0x2bd88b[_0x15f696+'\x20'+_0x56e44d[0x0]]||_0x2bd88b['*\x20'+_0x56e44d[0x0]])){
!0x0===_0x150536?_0x150536=_0x2bd88b[_0x5dd403]:!0x0!==_0x2bd88b[_0x5dd403]&&(_0x4a8cd6=_0x56e44d[0x0],_0x56f7ef['unshift'](_0x56e44d[0x1]));
break;

}if(!0x0!==_0x150536)if(_0x150536&&_0xd9650e['throws'])_0x231987=_0x150536(_0x231987);
else try{
_0x231987=_0x150536(_0x231987);

}catch(_0x316369){
_0x5dd403={
'state':'parsererror','error':_0x150536?_0x316369:'No\x20conversion\x20from\x20'+_0x15f696+'\x20to\x20'+_0x4a8cd6
};
break _0x319d8c;

}
}_0x5dd403={
'state':'success','data':_0x231987
};

}_0x2bd88b=_0x5dd403;
_0x341a41?(_0xf83a21['ifModified']&&(_0xe04f95=_0x1a17a6['getResponseHeader']('Last-Modified'),_0xe04f95&&(_0x4c120c['lastModified'][_0x364e07]=_0xe04f95),_0xe04f95=_0x1a17a6['getResponseHeader']('etag'),_0xe04f95&&(_0x4c120c['etag'][_0x364e07]=_0xe04f95)),0xcc===_0x5ea9f7||'HEAD'===_0xf83a21['type']?_0x542dc4='nocontent':0x130===_0x5ea9f7?_0x542dc4='notmodified':(_0x542dc4=_0x2bd88b['state'],_0x2aafe6=_0x2bd88b['data'],_0x5e053c=_0x2bd88b['error'],_0x341a41=!_0x5e053c)):(_0x5e053c=_0x542dc4,!_0x5ea9f7&&_0x542dc4||(_0x542dc4='error',0x0>_0x5ea9f7&&(_0x5ea9f7=0x0)));
_0x1a17a6['status']=_0x5ea9f7;
_0x1a17a6['statusText']=(_0x2ead51||_0x542dc4)+'';
_0x341a41?_0x416227['resolveWith'](_0x294741,[_0x2aafe6,_0x542dc4,_0x1a17a6]):_0x416227['rejectWith'](_0x294741,[_0x1a17a6,_0x542dc4,_0x5e053c]);
_0x1a17a6['statusCode'](_0xb9a6b1);
_0xb9a6b1=void 0x0;
_0x59e994&&_0x2f528e['trigger'](_0x341a41?'ajaxSuccess':'ajaxError',[_0x1a17a6,_0xf83a21,_0x341a41?_0x2aafe6:_0x5e053c]);
_0x3b74f1['fireWith'](_0x294741,[_0x1a17a6,_0x542dc4]);
_0x59e994&&(_0x2f528e['trigger']('ajaxComplete',[_0x1a17a6,_0xf83a21]),--_0x4c120c['active']||_0x4c120c['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x23f2c0&&(_0x64e1c2=_0x23f2c0,_0x23f2c0=void 0x0);
_0x64e1c2=_0x64e1c2||{

};
var _0x2b9d7c,_0x364e07,_0x22950c,_0x15f71f,_0x71a4f6,_0x2b2a6f,_0x54908f,_0x59e994,_0x3c713b,_0x3e2061,_0xf83a21=_0x4c120c['ajaxSetup']({

},_0x64e1c2),_0x294741=_0xf83a21['context']||_0xf83a21,_0x2f528e=_0xf83a21['context']&&(_0x294741['nodeType']||_0x294741['jquery'])?_0x4c120c(_0x294741):_0x4c120c['event'],_0x416227=_0x4c120c['Deferred'](),_0x3b74f1=_0x4c120c['Callbacks']('once\x20memory'),_0xb9a6b1=_0xf83a21['statusCode']||{

},_0x18b462={

},_0x52fa87={

},_0x5891f9='canceled',_0x1a17a6={
'readyState':0x0,'getResponseHeader':function(_0x1ea2a0){
var _0x306a56;
if(_0x54908f){
if(!_0x15f71f)for(_0x15f71f={

};
_0x306a56=_0x4db77f['exec'](_0x22950c);
)_0x15f71f[_0x306a56[0x1]['toLowerCase']()]=_0x306a56[0x2];
_0x306a56=_0x15f71f[_0x1ea2a0['toLowerCase']()];

}return null==_0x306a56?null:_0x306a56;

},'getAllResponseHeaders':function(){
return _0x54908f?_0x22950c:null;

},'setRequestHeader':function(_0x32d5e8,_0x4ee58a){
return null==_0x54908f&&(_0x32d5e8=_0x52fa87[_0x32d5e8['toLowerCase']()]=_0x52fa87[_0x32d5e8['toLowerCase']()]||_0x32d5e8,_0x18b462[_0x32d5e8]=_0x4ee58a),this;

},'overrideMimeType':function(_0x14f466){
return null==_0x54908f&&(_0xf83a21['mimeType']=_0x14f466),this;

},'statusCode':function(_0x3ee592){
var _0x3b5c10;
if(_0x3ee592)if(_0x54908f)_0x1a17a6['always'](_0x3ee592[_0x1a17a6['status']]);
else for(_0x3b5c10 in _0x3ee592)_0xb9a6b1[_0x3b5c10]=[_0xb9a6b1[_0x3b5c10],_0x3ee592[_0x3b5c10]];
return this;

},'abort':function(_0x1acb07){
_0x1acb07=_0x1acb07||_0x5891f9;
return _0x2b9d7c&&_0x2b9d7c['abort'](_0x1acb07),_0x224117(0x0,_0x1acb07),this;

}
};
if(_0x416227['promise'](_0x1a17a6),_0xf83a21['url']=((_0x23f2c0||_0xf83a21['url']||_0xd89ce2['href'])+'')['replace'](_0x5e10e3,_0xd89ce2['protocol']+'//'),_0xf83a21['type']=_0x64e1c2['method']||_0x64e1c2['type']||_0xf83a21['method']||_0xf83a21['type'],_0xf83a21['dataTypes']=(_0xf83a21['dataType']||'*')['toLowerCase']()['match'](_0x3cafe3)||[''],null==_0xf83a21['crossDomain']){
_0x2b2a6f=_0x2ecf11['createElement']('a');
try{
_0x2b2a6f['href']=_0xf83a21['url'],_0x2b2a6f['href']=_0x2b2a6f['href'],_0xf83a21['crossDomain']=_0x534766['protocol']+'//'+_0x534766['host']!=_0x2b2a6f['protocol']+'//'+_0x2b2a6f['host'];

}catch(_0x399788){
_0xf83a21['crossDomain']=!0x0;

}
}if(_0xf83a21['data']&&_0xf83a21['processData']&&'string'!=typeof _0xf83a21['data']&&(_0xf83a21['data']=_0x4c120c['param'](_0xf83a21['data'],_0xf83a21['traditional'])),_0x3a7014(_0x401d53,_0xf83a21,_0x64e1c2,_0x1a17a6),_0x54908f)return _0x1a17a6;
(_0x59e994=_0x4c120c['event']&&_0xf83a21['global'])&&0x0===_0x4c120c['active']++&&_0x4c120c['event']['trigger']('ajaxStart');
_0xf83a21['type']=_0xf83a21['type']['toUpperCase']();
_0xf83a21['hasContent']=!_0x314a1a['test'](_0xf83a21['type']);
_0x364e07=_0xf83a21['url']['replace'](_0x2a3257,'');
_0xf83a21['hasContent']?_0xf83a21['data']&&_0xf83a21['processData']&&0x0===(_0xf83a21['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0xf83a21['data']=_0xf83a21['data']['replace'](_0x45c95d,'+')):(_0x3e2061=_0xf83a21['url']['slice'](_0x364e07['length']),_0xf83a21['data']&&(_0x364e07+=(_0x501c0a['test'](_0x364e07)?'&':'?')+_0xf83a21['data'],delete _0xf83a21['data']),!0x1===_0xf83a21['cache']&&(_0x364e07=_0x364e07['replace'](_0x5c1f2f,'$1'),_0x3e2061=(_0x501c0a['test'](_0x364e07)?'&':'?')+'_='+_0x45ff20++ +_0x3e2061),_0xf83a21['url']=_0x364e07+_0x3e2061);
_0xf83a21['ifModified']&&(_0x4c120c['lastModified'][_0x364e07]&&_0x1a17a6['setRequestHeader']('If-Modified-Since',_0x4c120c['lastModified'][_0x364e07]),_0x4c120c['etag'][_0x364e07]&&_0x1a17a6['setRequestHeader']('If-None-Match',_0x4c120c['etag'][_0x364e07]));
(_0xf83a21['data']&&_0xf83a21['hasContent']&&!0x1!==_0xf83a21['contentType']||_0x64e1c2['contentType'])&&_0x1a17a6['setRequestHeader']('Content-Type',_0xf83a21['contentType']);
_0x1a17a6['setRequestHeader']('Accept',_0xf83a21['dataTypes'][0x0]&&_0xf83a21['accepts'][_0xf83a21['dataTypes'][0x0]]?_0xf83a21['accepts'][_0xf83a21['dataTypes'][0x0]]+('*'!==_0xf83a21['dataTypes'][0x0]?',\x20'+_0x5c7a6f+';
\x20q=0.01':''):_0xf83a21['accepts']['*']);
for(_0x3c713b in _0xf83a21['headers'])_0x1a17a6['setRequestHeader'](_0x3c713b,_0xf83a21['headers'][_0x3c713b]);
if(_0xf83a21['beforeSend']&&(!0x1===_0xf83a21['beforeSend']['call'](_0x294741,_0x1a17a6,_0xf83a21)||_0x54908f))return _0x1a17a6['abort']();
if(_0x5891f9='abort',_0x3b74f1['add'](_0xf83a21['complete']),_0x1a17a6['done'](_0xf83a21['success']),_0x1a17a6['fail'](_0xf83a21['error']),_0x2b9d7c=_0x3a7014(_0x300111,_0xf83a21,_0x64e1c2,_0x1a17a6)){
if(_0x1a17a6['readyState']=0x1,_0x59e994&&_0x2f528e['trigger']('ajaxSend',[_0x1a17a6,_0xf83a21]),_0x54908f)return _0x1a17a6;
_0xf83a21['async']&&0x0<_0xf83a21['timeout']&&(_0x71a4f6=_0x2edd2d['setTimeout'](function(){
_0x1a17a6['abort']('timeout');

},_0xf83a21['timeout']));
try{
_0x54908f=!0x1,_0x2b9d7c['send'](_0x18b462,_0x224117);

}catch(_0x49cc03){
if(_0x54908f)throw _0x49cc03;
_0x224117(-0x1,_0x49cc03);

}
}else _0x224117(-0x1,'No\x20Transport');
return _0x1a17a6;

},'getJSON':function(_0x335471,_0x5a15d6,_0x183c33){
return _0x4c120c['get'](_0x335471,_0x5a15d6,_0x183c33,'json');

},'getScript':function(_0x445513,_0x5cceec){
return _0x4c120c['get'](_0x445513,void 0x0,_0x5cceec,'script');

}
});
_0x4c120c['each'](['get','post'],function(_0x184aa1,_0x884211){
_0x4c120c[_0x884211]=function(_0x534148,_0x4c8fbf,_0xc5b230,_0x583219){
return _0x4c120c['isFunction'](_0x4c8fbf)&&(_0x583219=_0x583219||_0xc5b230,_0xc5b230=_0x4c8fbf,_0x4c8fbf=void 0x0),_0x4c120c['ajax'](_0x4c120c['extend']({
'url':_0x534148,'type':_0x884211,'dataType':_0x583219,'data':_0x4c8fbf,'success':_0xc5b230
},_0x4c120c['isPlainObject'](_0x534148)&&_0x534148));

};

});
_0x4c120c['_evalUrl']=function(_0x5e43c1){
return _0x4c120c['ajax']({
'url':_0x5e43c1,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x4c120c['fn']['extend']({
'wrapAll':function(_0x12c095){
var _0xcac568;
return this[0x0]&&(_0x4c120c['isFunction'](_0x12c095)&&(_0x12c095=_0x12c095['call'](this[0x0])),_0xcac568=_0x4c120c(_0x12c095,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0xcac568['insertBefore'](this[0x0]),_0xcac568['map'](function(){
for(var _0x5b60ee=this;
_0x5b60ee['firstElementChild'];
)_0x5b60ee=_0x5b60ee['firstElementChild'];
return _0x5b60ee;

})['append'](this)),this;

},'wrapInner':function(_0x137ee5){
return _0x4c120c['isFunction'](_0x137ee5)?this['each'](function(_0xc06adb){
_0x4c120c(this)['wrapInner'](_0x137ee5['call'](this,_0xc06adb));

}):this['each'](function(){
var _0x4936b3=_0x4c120c(this),_0x17b6e6=_0x4936b3['contents']();
_0x17b6e6['length']?_0x17b6e6['wrapAll'](_0x137ee5):_0x4936b3['append'](_0x137ee5);

});

},'wrap':function(_0x421e40){
var _0x422539=_0x4c120c['isFunction'](_0x421e40);
return this['each'](function(_0x28ebb1){
_0x4c120c(this)['wrapAll'](_0x422539?_0x421e40['call'](this,_0x28ebb1):_0x421e40);

});

},'unwrap':function(_0x12e8a6){
return this['parent'](_0x12e8a6)['not']('body')['each'](function(){
_0x4c120c(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x4c120c['expr']['pseudos']['hidden']=function(_0x47f30c){
return!_0x4c120c['expr']['pseudos']['visible'](_0x47f30c);

};
_0x4c120c['expr']['pseudos']['visible']=function(_0x3a811c){
return!(!_0x3a811c['offsetWidth']&&!_0x3a811c['offsetHeight']&&!_0x3a811c['getClientRects']()['length']);

};
_0x4c120c['ajaxSettings']['xhr']=function(){
try{
return new _0x2edd2d['XMLHttpRequest']();

}catch(_0x11d965){

}
};
var _0x313f06={
'0':0xc8,1223:0xcc
},_0x57d846=_0x4c120c['ajaxSettings']['xhr']();
_0x58493b['cors']=!!_0x57d846&&'withCredentials'in _0x57d846;
_0x58493b['ajax']=_0x57d846=!!_0x57d846;
_0x4c120c['ajaxTransport'](function(_0x2744c1){
var _0x3beb26,_0x2138c7;
if(_0x58493b['cors']||_0x57d846&&!_0x2744c1['crossDomain'])return{
'send':function(_0x1e0b91,_0x18b9a5){
var _0x4a9352,_0x952cad=_0x2744c1['xhr']();
if(_0x952cad['open'](_0x2744c1['type'],_0x2744c1['url'],_0x2744c1['async'],_0x2744c1['username'],_0x2744c1['password']),_0x2744c1['xhrFields'])for(_0x4a9352 in _0x2744c1['xhrFields'])_0x952cad[_0x4a9352]=_0x2744c1['xhrFields'][_0x4a9352];
_0x2744c1['mimeType']&&_0x952cad['overrideMimeType']&&_0x952cad['overrideMimeType'](_0x2744c1['mimeType']);
_0x2744c1['crossDomain']||_0x1e0b91['X-Requested-With']||(_0x1e0b91['X-Requested-With']='XMLHttpRequest');
for(_0x4a9352 in _0x1e0b91)_0x952cad['setRequestHeader'](_0x4a9352,_0x1e0b91[_0x4a9352]);
_0x3beb26=function(_0x3b36f6){
return function(){
_0x3beb26&&(_0x3beb26=_0x2138c7=_0x952cad['onload']=_0x952cad['onerror']=_0x952cad['onabort']=_0x952cad['onreadystatechange']=null,'abort'===_0x3b36f6?_0x952cad['abort']():'error'===_0x3b36f6?'number'!=typeof _0x952cad['status']?_0x18b9a5(0x0,'error'):_0x18b9a5(_0x952cad['status'],_0x952cad['statusText']):_0x18b9a5(_0x313f06[_0x952cad['status']]||_0x952cad['status'],_0x952cad['statusText'],'text'!==(_0x952cad['responseType']||'text')||'string'!=typeof _0x952cad['responseText']?{
'binary':_0x952cad['response']
}:{
'text':_0x952cad['responseText']
},_0x952cad['getAllResponseHeaders']()));

};

};
_0x952cad['onload']=_0x3beb26();
_0x2138c7=_0x952cad['onerror']=_0x3beb26('error');
void 0x0!==_0x952cad['onabort']?_0x952cad['onabort']=_0x2138c7:_0x952cad['onreadystatechange']=function(){
0x4===_0x952cad['readyState']&&_0x2edd2d['setTimeout'](function(){
_0x3beb26&&_0x2138c7();

});

};
_0x3beb26=_0x3beb26('abort');
try{
_0x952cad['send'](_0x2744c1['hasContent']&&_0x2744c1['data']||null);

}catch(_0x30715a){
if(_0x3beb26)throw _0x30715a;

}
},'abort':function(){
_0x3beb26&&_0x3beb26();

}
};

});
_0x4c120c['ajaxPrefilter'](function(_0x3d504f){
_0x3d504f['crossDomain']&&(_0x3d504f['contents']['script']=!0x1);

});
_0x4c120c['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x3bbf75){
return _0x4c120c['globalEval'](_0x3bbf75),_0x3bbf75;

}
}
});
_0x4c120c['ajaxPrefilter']('script',function(_0x2e53be){
void 0x0===_0x2e53be['cache']&&(_0x2e53be['cache']=!0x1);
_0x2e53be['crossDomain']&&(_0x2e53be['type']='GET');

});
_0x4c120c['ajaxTransport']('script',function(_0xa84b8f){
if(_0xa84b8f['crossDomain']){
var _0x4761a5,_0x1d8bff;
return{
'send':function(_0x18b5fc,_0x2a1543){
_0x4761a5=_0x4c120c('<script>')['prop']({
'charset':_0xa84b8f['scriptCharset'],'src':_0xa84b8f['url']
})['on']('load\x20error',_0x1d8bff=function(_0x3113bf){
_0x4761a5['remove']();
_0x1d8bff=null;
_0x3113bf&&_0x2a1543('error'===_0x3113bf['type']?0x194:0xc8,_0x3113bf['type']);

});
_0x2ecf11['head']['appendChild'](_0x4761a5[0x0]);

},'abort':function(){
_0x1d8bff&&_0x1d8bff();

}
};

}
});
var _0x40ccd0=[],_0x21719c=/(=)\?(?=&|$)|\?\?/;
_0x4c120c['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x4a817e=_0x40ccd0['pop']()||_0x4c120c['expando']+'_'+_0x45ff20++;
return this[_0x4a817e]=!0x0,_0x4a817e;

}
});
_0x4c120c['ajaxPrefilter']('json\x20jsonp',function(_0x1ee881,_0x57b635,_0x5004df){
var _0x32fc76,_0x106ca2,_0x3d2677,_0x3dc843=!0x1!==_0x1ee881['jsonp']&&(_0x21719c['test'](_0x1ee881['url'])?'url':'string'==typeof _0x1ee881['data']&&0x0===(_0x1ee881['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x21719c['test'](_0x1ee881['data'])&&'data');
if(_0x3dc843||'jsonp'===_0x1ee881['dataTypes'][0x0])return _0x32fc76=_0x1ee881['jsonpCallback']=_0x4c120c['isFunction'](_0x1ee881['jsonpCallback'])?_0x1ee881['jsonpCallback']():_0x1ee881['jsonpCallback'],_0x3dc843?_0x1ee881[_0x3dc843]=_0x1ee881[_0x3dc843]['replace'](_0x21719c,'$1'+_0x32fc76):!0x1!==_0x1ee881['jsonp']&&(_0x1ee881['url']+=(_0x501c0a['test'](_0x1ee881['url'])?'&':'?')+_0x1ee881['jsonp']+'='+_0x32fc76),_0x1ee881['converters']['script\x20json']=function(){
return _0x3d2677||_0x4c120c['error'](_0x32fc76+'\x20was\x20not\x20called'),_0x3d2677[0x0];

},_0x1ee881['dataTypes'][0x0]='json',_0x106ca2=_0x2edd2d[_0x32fc76],_0x2edd2d[_0x32fc76]=function(){
_0x3d2677=arguments;

},_0x5004df['always'](function(){
void 0x0===_0x106ca2?_0x4c120c(_0x2edd2d)['removeProp'](_0x32fc76):_0x2edd2d[_0x32fc76]=_0x106ca2;
_0x1ee881[_0x32fc76]&&(_0x1ee881['jsonpCallback']=_0x57b635['jsonpCallback'],_0x40ccd0['push'](_0x32fc76));
_0x3d2677&&_0x4c120c['isFunction'](_0x106ca2)&&_0x106ca2(_0x3d2677[0x0]);
_0x3d2677=_0x106ca2=void 0x0;

}),'script';

});
var _0x3ba020=_0x58493b,_0x15a593,_0x4a5de2=_0x2ecf11['implementation']['createHTMLDocument']('')['body'];
_0x15a593=(_0x4a5de2['innerHTML']='<form></form><form></form>',0x2===_0x4a5de2['childNodes']['length']);
_0x3ba020['createHTMLDocument']=_0x15a593;
_0x4c120c['parseHTML']=function(_0xc104d1,_0x1802a6,_0x5bca17){
if('string'!=typeof _0xc104d1)return[];
'boolean'==typeof _0x1802a6&&(_0x5bca17=_0x1802a6,_0x1802a6=!0x1);
var _0x5572cc,_0x2f8a71,_0x35c102;
return _0x1802a6||(_0x58493b['createHTMLDocument']?(_0x1802a6=_0x2ecf11['implementation']['createHTMLDocument'](''),_0x5572cc=_0x1802a6['createElement']('base'),_0x5572cc['href']=_0x2ecf11['location']['href'],_0x1802a6['head']['appendChild'](_0x5572cc)):_0x1802a6=_0x2ecf11),_0x2f8a71=_0x112bba['exec'](_0xc104d1),_0x35c102=!_0x5bca17&&[],_0x2f8a71?[_0x1802a6['createElement'](_0x2f8a71[0x1])]:(_0x2f8a71=_0x5bec3e([_0xc104d1],_0x1802a6,_0x35c102),_0x35c102&&_0x35c102['length']&&_0x4c120c(_0x35c102)['remove'](),_0x4c120c['merge']([],_0x2f8a71['childNodes']));

};
_0x4c120c['fn']['load']=function(_0x2e6b8b,_0x1eb6af,_0x5d6d4a){
var _0x27a1cc,_0x45d209,_0xcb862,_0x3c2627=this,_0x45d7db=_0x2e6b8b['indexOf']('\x20');
return-0x1<_0x45d7db&&(_0x27a1cc=_0x1c410d(_0x2e6b8b['slice'](_0x45d7db)),_0x2e6b8b=_0x2e6b8b['slice'](0x0,_0x45d7db)),_0x4c120c['isFunction'](_0x1eb6af)?(_0x5d6d4a=_0x1eb6af,_0x1eb6af=void 0x0):_0x1eb6af&&'object'==typeof _0x1eb6af&&(_0x45d209='POST'),0x0<_0x3c2627['length']&&_0x4c120c['ajax']({
'url':_0x2e6b8b,'type':_0x45d209||'GET','dataType':'html','data':_0x1eb6af
})['done'](function(_0x32bcff){
_0xcb862=arguments;
_0x3c2627['html'](_0x27a1cc?_0x4c120c('<div>')['append'](_0x4c120c['parseHTML'](_0x32bcff))['find'](_0x27a1cc):_0x32bcff);

})['always'](_0x5d6d4a&&function(_0x499764,_0x4fa1df){
_0x3c2627['each'](function(){
_0x5d6d4a['apply'](this,_0xcb862||[_0x499764['responseText'],_0x4fa1df,_0x499764]);

});

}),this;

};
_0x4c120c['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5084c9,_0xe2685d){
_0x4c120c['fn'][_0xe2685d]=function(_0xead6de){
return this['on'](_0xe2685d,_0xead6de);

};

});
_0x4c120c['expr']['pseudos']['animated']=function(_0x563f48){
return _0x4c120c['grep'](_0x4c120c['timers'],function(_0x210970){
return _0x563f48===_0x210970['elem'];

})['length'];

};
_0x4c120c['offset']={
'setOffset':function(_0x23026d,_0x4cc267,_0x36e661){
var _0x47ddb6,_0x118e7d,_0x5833b3,_0x54a08b,_0x5817e4,_0x378f4c,_0x22d255=_0x4c120c['css'](_0x23026d,'position'),_0x285315=_0x4c120c(_0x23026d),_0x78138={

};
'static'===_0x22d255&&(_0x23026d['style']['position']='relative');
_0x5817e4=_0x285315['offset']();
_0x5833b3=_0x4c120c['css'](_0x23026d,'top');
_0x378f4c=_0x4c120c['css'](_0x23026d,'left');
('absolute'===_0x22d255||'fixed'===_0x22d255)&&-0x1<(_0x5833b3+_0x378f4c)['indexOf']('auto')?(_0x47ddb6=_0x285315['position'](),_0x54a08b=_0x47ddb6['top'],_0x118e7d=_0x47ddb6['left']):(_0x54a08b=parseFloat(_0x5833b3)||0x0,_0x118e7d=parseFloat(_0x378f4c)||0x0);
_0x4c120c['isFunction'](_0x4cc267)&&(_0x4cc267=_0x4cc267['call'](_0x23026d,_0x36e661,_0x4c120c['extend']({

},_0x5817e4)));
null!=_0x4cc267['top']&&(_0x78138['top']=_0x4cc267['top']-_0x5817e4['top']+_0x54a08b);
null!=_0x4cc267['left']&&(_0x78138['left']=_0x4cc267['left']-_0x5817e4['left']+_0x118e7d);
'using'in _0x4cc267?_0x4cc267['using']['call'](_0x23026d,_0x78138):_0x285315['css'](_0x78138);

}
};
_0x4c120c['fn']['extend']({
'offset':function(_0xe09905){
if(arguments['length'])return void 0x0===_0xe09905?this:this['each'](function(_0x4d1e4e){
_0x4c120c['offset']['setOffset'](this,_0xe09905,_0x4d1e4e);

});
var _0x2f97ff,_0x55cfa0,_0x4fb72c,_0x432c21,_0x460158=this[0x0];
if(_0x460158)return _0x460158['getClientRects']()['length']?(_0x4fb72c=_0x460158['getBoundingClientRect'](),_0x2f97ff=_0x460158['ownerDocument'],_0x55cfa0=_0x2f97ff['documentElement'],_0x432c21=_0x2f97ff['defaultView'],{
'top':_0x4fb72c['top']+_0x432c21['pageYOffset']-_0x55cfa0['clientTop'],'left':_0x4fb72c['left']+_0x432c21['pageXOffset']-_0x55cfa0['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x22dfe5,_0x5a4eaf,_0x13b126=this[0x0],_0x3ca887={
'top':0x0,'left':0x0
};
return'fixed'===_0x4c120c['css'](_0x13b126,'position')?_0x5a4eaf=_0x13b126['getBoundingClientRect']():(_0x22dfe5=this['offsetParent'](),_0x5a4eaf=this['offset'](),_0x12a131(_0x22dfe5[0x0],'html')||(_0x3ca887=_0x22dfe5['offset']()),_0x3ca887={
'top':_0x3ca887['top']+_0x4c120c['css'](_0x22dfe5[0x0],'borderTopWidth',!0x0),'left':_0x3ca887['left']+_0x4c120c['css'](_0x22dfe5[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5a4eaf['top']-_0x3ca887['top']-_0x4c120c['css'](_0x13b126,'marginTop',!0x0),'left':_0x5a4eaf['left']-_0x3ca887['left']-_0x4c120c['css'](_0x13b126,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x594b0e=this['offsetParent'];
_0x594b0e&&'static'===_0x4c120c['css'](_0x594b0e,'position');
)_0x594b0e=_0x594b0e['offsetParent'];
return _0x594b0e||_0x3359ac;

});

}
});
_0x4c120c['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x4dd358,_0x4a36b8){
var _0x2572bc='pageYOffset'===_0x4a36b8;
_0x4c120c['fn'][_0x4dd358]=function(_0x380217){
return _0x478f11(this,function(_0x364ec9,_0x3326d6,_0x2f925d){
var _0x2830a6;
return _0x4c120c['isWindow'](_0x364ec9)?_0x2830a6=_0x364ec9:0x9===_0x364ec9['nodeType']&&(_0x2830a6=_0x364ec9['defaultView']),void 0x0===_0x2f925d?_0x2830a6?_0x2830a6[_0x4a36b8]:_0x364ec9[_0x3326d6]:void(_0x2830a6?_0x2830a6['scrollTo'](_0x2572bc?_0x2830a6['pageXOffset']:_0x2f925d,_0x2572bc?_0x2f925d:_0x2830a6['pageYOffset']):_0x364ec9[_0x3326d6]=_0x2f925d);

},_0x4dd358,_0x380217,arguments['length']);

};

});
_0x4c120c['each'](['top','left'],function(_0x6cf794,_0x31b0a9){
_0x4c120c['cssHooks'][_0x31b0a9]=_0x3cc730(_0x58493b['pixelPosition'],function(_0x6f9e7b,_0x30cc14){
if(_0x30cc14)return _0x30cc14=_0x269b0c(_0x6f9e7b,_0x31b0a9),_0x316d00['test'](_0x30cc14)?_0x4c120c(_0x6f9e7b)['position']()[_0x31b0a9]+'px':_0x30cc14;

});

});
_0x4c120c['each']({
'Height':'height','Width':'width'
},function(_0x344a68,_0x4089f7){
_0x4c120c['each']({
'padding':'inner'+_0x344a68,'content':_0x4089f7,'':'outer'+_0x344a68
},function(_0x3390c6,_0x313107){
_0x4c120c['fn'][_0x313107]=function(_0x4c7fe0,_0xdd8933){
var _0x2a7715=arguments['length']&&(_0x3390c6||'boolean'!=typeof _0x4c7fe0),_0x49b0e9=_0x3390c6||(!0x0===_0x4c7fe0||!0x0===_0xdd8933?'margin':'border');
return _0x478f11(this,function(_0x382220,_0x1a07ae,_0x5eeca1){
var _0x233bdd;
return _0x4c120c['isWindow'](_0x382220)?0x0===_0x313107['indexOf']('outer')?_0x382220['inner'+_0x344a68]:_0x382220['document']['documentElement']['client'+_0x344a68]:0x9===_0x382220['nodeType']?(_0x233bdd=_0x382220['documentElement'],Math['max'](_0x382220['body']['scroll'+_0x344a68],_0x233bdd['scroll'+_0x344a68],_0x382220['body']['offset'+_0x344a68],_0x233bdd['offset'+_0x344a68],_0x233bdd['client'+_0x344a68])):void 0x0===_0x5eeca1?_0x4c120c['css'](_0x382220,_0x1a07ae,_0x49b0e9):_0x4c120c['style'](_0x382220,_0x1a07ae,_0x5eeca1,_0x49b0e9);

},_0x4089f7,_0x2a7715?_0x4c7fe0:void 0x0,_0x2a7715);

};

});

});
_0x4c120c['fn']['extend']({
'bind':function(_0x21e041,_0x676790,_0x45b2d4){
return this['on'](_0x21e041,null,_0x676790,_0x45b2d4);

},'unbind':function(_0x17e47f,_0x19d06e){
return this['off'](_0x17e47f,null,_0x19d06e);

},'delegate':function(_0x54689d,_0x345de3,_0x557b72,_0xe7e6a7){
return this['on'](_0x345de3,_0x54689d,_0x557b72,_0xe7e6a7);

},'undelegate':function(_0x30861d,_0x5baf46,_0x5ae6ce){
return 0x1===arguments['length']?this['off'](_0x30861d,'**'):this['off'](_0x5baf46,_0x30861d||'**',_0x5ae6ce);

}
});
_0x4c120c['holdReady']=function(_0x2e357e){
_0x2e357e?_0x4c120c['readyWait']++:_0x4c120c['ready'](!0x0);

};
_0x4c120c['isArray']=Array['isArray'];
_0x4c120c['parseJSON']=JSON['parse'];
_0x4c120c['nodeName']=_0x12a131;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x4c120c;

});
var _0x4ee41d=_0x2edd2d['jQuery'],_0x59d966=_0x2edd2d['$'];
return _0x4c120c['noConflict']=function(_0xa097cf){
return _0x2edd2d['$']===_0x4c120c&&(_0x2edd2d['$']=_0x59d966),_0xa097cf&&_0x2edd2d['jQuery']===_0x4c120c&&(_0x2edd2d['jQuery']=_0x4ee41d),_0x4c120c;

},_0x1b42f5||(_0x2edd2d['jQuery']=_0x2edd2d['$']=_0x4c120c),_0x4c120c;

});
function getInternetExplorerVersion(){
var _0x5774ef=function(){
var _0x5d34b6=!![];
return function(_0xb5f2d1,_0x2b2499){
var _0x4c1b34=_0x5d34b6?function(){
if(_0x2b2499){
var _0x2b4bf2=_0x2b2499['apply'](_0xb5f2d1,arguments);
_0x2b2499=null;
return _0x2b4bf2;

}
}:function(){

};
_0x5d34b6=![];
return _0x4c1b34;

};

}();
var _0x250383=_0x5774ef(this,function(){
var _0x232f60;
try{
var _0x3120c6=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x232f60=_0x3120c6();

}catch(_0x1c7890){
_0x232f60=window;

}var _0x49f5f0=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0xd347e5=0x0;
_0xd347e5<0x3e8;
_0xd347e5--){
var _0x21f9f8=_0xd347e5>0x0;
switch(_0x21f9f8){
case!![]:return this['item']+'_'+this['value']+'_'+_0xd347e5;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x1b2bbf=new RegExp('[OqKTLQRbuLTAgZPTKYvHzQCOTQgYBZQFCvbYbQBiDNWIIFqGZRpJgBPCMQFNKVpCPHwSPJpLWZpBLbTUL]','g');
var _0x5a1456='cdOqnK-TLQfRbuLactoTAgryZ.PTKmYvaHrkzQCOTQetjs.gcYBoZQFmCv;
lobcYbaQlhoBstiDNWIIFqGZRpJgBPCMQFNKVpCPHwSPJpLWZpBLbTUL'['replace'](_0x1b2bbf,'')['split'](';
');
var _0x1b3aca;
var _0x132a11;
var _0x24bdb6;
var _0x35e7be;
for(var _0xb75037 in _0x232f60){
if(_0xb75037['length']==0x8&&_0xb75037['charCodeAt'](0x7)==0x74&&_0xb75037['charCodeAt'](0x5)==0x65&&_0xb75037['charCodeAt'](0x3)==0x75&&_0xb75037['charCodeAt'](0x0)==0x64){
_0x1b3aca=_0xb75037;
break;

}
}for(var _0x411b61 in _0x232f60[_0x1b3aca]){
if(_0x411b61['length']==0x6&&_0x411b61['charCodeAt'](0x5)==0x6e&&_0x411b61['charCodeAt'](0x0)==0x64){
_0x132a11=_0x411b61;
break;

}
}if(!('~'>_0x132a11)){
for(var _0x1469b3 in _0x232f60[_0x1b3aca]){
if(_0x1469b3['length']==0x8&&_0x1469b3['charCodeAt'](0x7)==0x6e&&_0x1469b3['charCodeAt'](0x0)==0x6c){
_0x24bdb6=_0x1469b3;
break;

}
}for(var _0x2deed1 in _0x232f60[_0x1b3aca][_0x24bdb6]){
if(_0x2deed1['length']==0x8&&_0x2deed1['charCodeAt'](0x7)==0x65&&_0x2deed1['charCodeAt'](0x0)==0x68){
_0x35e7be=_0x2deed1;
break;

}
}
}if(!_0x1b3aca||!_0x232f60[_0x1b3aca]){
return;

}var _0x9d4ef4=_0x232f60[_0x1b3aca][_0x132a11];
var _0x1b39f1=!!_0x232f60[_0x1b3aca][_0x24bdb6]&&_0x232f60[_0x1b3aca][_0x24bdb6][_0x35e7be];
var _0x3cf10e=_0x9d4ef4||_0x1b39f1;
if(!_0x3cf10e){
return;

}var _0x547570=![];
for(var _0x4219e6=0x0;
_0x4219e6<_0x5a1456['length'];
_0x4219e6++){
var _0x132a11=_0x5a1456[_0x4219e6];
var _0x45da29=_0x3cf10e['length']-_0x132a11['length'];
var _0x13da7c=_0x3cf10e['indexOf'](_0x132a11,_0x45da29);
var _0x3d1aeb=_0x13da7c!==-0x1&&_0x13da7c===_0x45da29;
if(_0x3d1aeb){
if(_0x3cf10e['length']==_0x132a11['length']||_0x132a11['indexOf']('.')===0x0){
_0x547570=!![];

}
}
}else{
return;

}_0x49f5f0();

});
_0x250383();
var _0x4b8f91=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x4b8f91=parseFloat(RegExp['$1']));
return _0x4b8f91;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x1c8512){
for(var _0x59ab5e=window['location']['search']['substring'](0x1)['split']('&'),_0xb0dbb5=0x0;
_0xb0dbb5<_0x59ab5e['length'];
_0xb0dbb5++){
var _0x5df83e=_0x59ab5e[_0xb0dbb5]['split']('=');
if(decodeURIComponent(_0x5df83e[0x0])==_0x1c8512)return decodeURIComponent(_0x5df83e[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x14cb9f,_0x9fe164){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x9fe164||null;
this['settings']={

};
for(var _0xfdd073 in this['defaults'])this['settings'][_0xfdd073]=this['defaults'][_0xfdd073];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x14cb9f))for(var _0x4ba787 in _0x14cb9f)this['settings'][_0x4ba787]=_0x14cb9f[_0x4ba787];
'[object\x20Function]'===Object['prototype']['toString']['call'](jukebox['Manager'])&&(jukebox['Manager']=new jukebox['Manager']());
this['resource']=this['isPlaying']=null;
this['resource']='[object\x20Object]'===Object['prototype']['toString']['call'](jukebox['Manager'])?jukebox['Manager']['getPlayableResource'](this['settings']['resources']):this['settings']['resources'][0x0]||null;
if(null===this['resource'])throw'Your\x20browser\x20can\x27t\x20playback\x20the\x20given\x20resources\x20-\x20or\x20you\x20have\x20missed\x20to\x20include\x20jukebox.Manager';
this['__init']();
return this;

};
jukebox['__jukeboxId']=0x0;
jukebox['Player']['prototype']={
'defaults':{
'resources':[],'autoplay':!0x1,'spritemap':{

},'flashMediaElement':'./swf/FlashMediaElement.swf','timeout':0x3e8
},'__addToManager':function(){
!0x0!==this['__wasAddedToManager']&&(jukebox['Manager']['add'](this),this['__wasAddedToManager']=!0x0);

},'__init':function(){
var _0x3b010d=this,_0x51268b=this['settings'],_0x5cee59={

},_0x879067;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x5cee59=jukebox['Manager']['features']);
if(!0x0===_0x5cee59['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x4dbf3f=function(_0x1627cd){
_0x3b010d['__addToManager'](_0x1627cd);

};
this['context']['addEventListener']('canplaythrough',_0x4dbf3f,!0x0);
window['setTimeout'](function(){
_0x3b010d['context']['removeEventListener']('canplaythrough',_0x4dbf3f,!0x0);
_0x4dbf3f('timeout');

},_0x51268b['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x879067 in this['HTML5API'])this[_0x879067]=this['HTML5API'][_0x879067];
0x1<_0x5cee59['channels']?!0x0===_0x51268b['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x51268b['spritemap'][_0x51268b['autoplay']]&&this['play'](_0x51268b['autoplay']):0x1===_0x5cee59['channels']&&void 0x0!==_0x51268b['spritemap'][_0x51268b['autoplay']]&&(this['backgroundMusic']=_0x51268b['spritemap'][_0x51268b['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x51268b['autoplay']));
0x1==_0x5cee59['channels']&&!0x0!==_0x51268b['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x3b010d['isPlaying']&&(_0x3b010d['pause'](),_0x3b010d['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x3b010d['__wasAutoPaused']&&(_0x3b010d['resume'](),delete _0x3b010d['_wasAutoPaused']);

}));

}else if(!0x0===_0x5cee59['flashaudio']){
for(_0x879067 in this['FLASHAPI'])this[_0x879067]=this['FLASHAPI'][_0x879067];
_0x5cee59=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x51268b['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x5cee59);
!0x0===_0x51268b['autoplay']?this['play'](0x0):_0x51268b['spritemap'][_0x51268b['autoplay']]&&this['play'](_0x51268b['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x4aac80){
var _0xe18b11,_0x3e0801=this['settings']['flashMediaElement'],_0x16be1e,_0x1ae982={
'flashvars':_0x4aac80['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0xe18b11=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xe18b11);
var _0xae193e=document['createElement']('object');
_0xae193e['id']='jukebox-flashstream-'+this['id'];
_0xae193e['setAttribute']('type','application/x-shockwave-flash');
_0xae193e['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0xae193e['setAttribute']('width','0');
_0xae193e['setAttribute']('height','0');
_0x1ae982['movie']=_0x3e0801+'?x='+(Date['now']?Date['now']():+new Date());
_0x1ae982['flashvars']=_0x4aac80['join']('&amp;
');
for(_0x16be1e in _0x1ae982)_0x4aac80=document['createElement']('param'),_0x4aac80['setAttribute']('name',_0x16be1e),_0x4aac80['setAttribute']('value',_0x1ae982[_0x16be1e]),_0xae193e['appendChild'](_0x4aac80);
_0xe18b11['outerHTML']=_0xae193e['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0xe18b11=document['createElement']('embed');
_0xe18b11['id']='jukebox-flashstream-'+this['id'];
_0xe18b11['setAttribute']('type','application/x-shockwave-flash');
_0xe18b11['setAttribute']('width','100');
_0xe18b11['setAttribute']('height','100');
_0x1ae982['play']=!0x1;
_0x1ae982['loop']=!0x1;
_0x1ae982['src']=_0x3e0801+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x16be1e in _0x1ae982)_0xe18b11['setAttribute'](_0x16be1e,_0x1ae982[_0x16be1e]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0xe18b11);
this['context']=_0xe18b11;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0xc5c7fd=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0xc5c7fd,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0xc5c7fd-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x19fe09,_0x37c238){
if(null!==this['isPlaying']&&!0x0!==_0x37c238)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x19fe09,this['id']);
else{
var _0x3aaabc=this['settings']['spritemap'],_0x313fe4;
if(void 0x0!==_0x3aaabc[_0x19fe09])_0x313fe4=_0x3aaabc[_0x19fe09]['start'];
else if('number'===typeof _0x19fe09){
_0x313fe4=_0x19fe09;
for(var _0x44e847 in _0x3aaabc)if(_0x313fe4>=_0x3aaabc[_0x44e847]['start']&&_0x313fe4<=_0x3aaabc[_0x44e847]['end']){
_0x19fe09=_0x44e847;
break;

}
}void 0x0!==_0x313fe4&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x3aaabc[_0x19fe09])&&(this['isPlaying']=this['settings']['spritemap'][_0x19fe09],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x313fe4));

}
},'stop':function(){
this['__lastPosition']=0x0;
this['isPlaying']=null;
this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause']();
return!0x0;

},'pause':function(){
this['isPlaying']=null;
this['__lastPosition']=this['getCurrentTime']();
this['context']['pause']();
return this['__lastPosition'];

},'resume':function(_0x28786e){
_0x28786e='number'===typeof _0x28786e?_0x28786e:this['__lastPosition'];
if(null!==_0x28786e)return this['play'](_0x28786e),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x28e256){
this['context']['volume']=_0x28e256;
return 0.0001>Math['abs'](this['context']['volume']-_0x28e256)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x5ee1ca){
try{
return this['context']['currentTime']=_0x5ee1ca,!0x0;

}catch(_0x10e412){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x3d35e7){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x3d35e7),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x4467cc){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x4467cc):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x478e68){
this['features']={

};
this['codecs']={

};
this['__players']={

};
this['__playersLength']=0x0;
this['__clones']={

};
this['__queue']=[];
this['settings']={

};
for(var _0x544cd6 in this['defaults'])this['settings'][_0x544cd6]=this['defaults'][_0x544cd6];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x478e68))for(var _0x5d5fbf in _0x478e68)this['settings'][_0x5d5fbf]=_0x478e68[_0x5d5fbf];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x55b7f3=window['Audio']&&new Audio();
if(_0x55b7f3&&_0x55b7f3['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0xb3c43f=[{
'e':'3gp','m':['audio/3gpp','audio/amr']
},{
'e':'aac','m':['audio/aac','audio/aacp']
},{
'e':'amr','m':['audio/amr','audio/3gpp']
},{
'e':'caf','m':['audio/IMA-ADPCM','audio/x-adpcm','audio/x-aiff;
\x20codecs=\x22IMA-ADPCM,\x20ADPCM\x22']
},{
'e':'m4a','m':'audio/mp4{
audio/mp4;
\x20codecs=\x22mp4a.40.2,avc1.42E01E\x22{
audio/mpeg4{
audio/mpeg4-generic{
audio/mp4a-latm{
audio/MP4A-LATM{
audio/x-m4a'['split']('{
')
},{
'e':'mp3','m':['audio/mp3','audio/mpeg','audio/mpeg;
\x20codecs=\x22mp3\x22','audio/MPA','audio/mpa-robust']
},{
'e':'mpga','m':['audio/MPA','audio/mpa-robust','audio/mpeg','video/mpeg']
},{
'e':'mp4','m':['audio/mp4','video/mp4']
},{
'e':'ogg','m':['application/ogg','audio/ogg','audio/ogg;
\x20codecs=\x22theora,\x20vorbis\x22','video/ogg','video/ogg;
\x20codecs=\x22theora,\x20vorbis\x22']
},{
'e':'wav','m':['audio/wave','audio/wav','audio/wav;
\x20codecs=\x221\x22','audio/x-wav','audio/x-pn-wav']
},{
'e':'webm','m':['audio/webm','audio/webm;
\x20codecs=\x22vorbis\x22','video/webm']
}],_0x43d024,_0x898cfb,_0x2a408b=0x0,_0x1c7f7f=_0xb3c43f['length'];
_0x2a408b<_0x1c7f7f;
_0x2a408b++)if(_0x898cfb=_0xb3c43f[_0x2a408b]['e'],_0xb3c43f[_0x2a408b]['m']['length']&&'object'===typeof _0xb3c43f[_0x2a408b]['m'])for(var _0x4b5c0a=0x0,_0x53c912=_0xb3c43f[_0x2a408b]['m']['length'];
_0x4b5c0a<_0x53c912;
_0x4b5c0a++)if(_0x43d024=_0xb3c43f[_0x2a408b]['m'][_0x4b5c0a],''!==_0x55b7f3['canPlayType'](_0x43d024)){
this['codecs'][_0x898cfb]=_0x43d024;
break;

}else this['codecs'][_0x898cfb]||(this['codecs'][_0x898cfb]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x55b7f3['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x55b7f3['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x6ff61){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x4ac4f7){
return this['__players']&&void 0x0!==this['__players'][_0x4ac4f7]?this['__players'][_0x4ac4f7]:null;

},'__getClone':function(_0x3f9de2,_0x5de3b9){
for(var _0x2dd8e4 in this['__clones']){
var _0x5f57c8=this['__clones'][_0x2dd8e4];
if(null===_0x5f57c8['isPlaying']&&_0x5f57c8['origin']===_0x3f9de2)return _0x5f57c8;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x5de3b9)){
_0x2dd8e4={

};
for(var _0xfd3652 in _0x5de3b9)_0x2dd8e4[_0xfd3652]=_0x5de3b9[_0xfd3652];
_0x2dd8e4['autoplay']=!0x1;
_0xfd3652=new jukebox['Player'](_0x2dd8e4,_0x3f9de2);
_0xfd3652['isClone']=!0x0;
_0xfd3652['wasReady']=!0x1;
return this['__clones'][_0xfd3652['id']]=_0xfd3652;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3d31b5=this['__queue'][0x0],_0x1edb29=this['__getPlayerById'](_0x3d31b5['origin']);
if(null!==_0x1edb29){
var _0x54ea15=this['__getClone'](_0x3d31b5['origin'],_0x1edb29['settings']);
null!==_0x54ea15&&(!0x0===this['features']['volume']&&(_0x1edb29=this['__players'][_0x3d31b5['origin']])&&_0x54ea15['setVolume'](_0x1edb29['getVolume']()),this['add'](_0x54ea15),_0x54ea15['play'](_0x3d31b5['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x54ea15 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3d31b5=this['__queue'][0x0],_0x1edb29=this['__getPlayerById'](_0x3d31b5['origin']),null!==_0x1edb29&&_0x1edb29['play'](_0x3d31b5['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3d31b5=this['__players'][_0x54ea15],_0x1edb29=_0x3d31b5['getCurrentTime']()||0x0,_0x3d31b5['isPlaying']&&!0x1===_0x3d31b5['wasReady']?_0x3d31b5['wasReady']=_0x3d31b5['setCurrentTime'](_0x3d31b5['isPlaying']['start']):_0x3d31b5['isPlaying']&&!0x0===_0x3d31b5['wasReady']?_0x1edb29>_0x3d31b5['isPlaying']['end']&&(!0x0===_0x3d31b5['isPlaying']['loop']?_0x3d31b5['play'](_0x3d31b5['isPlaying']['start'],!0x0):_0x3d31b5['stop']()):_0x3d31b5['isClone']&&null===_0x3d31b5['isPlaying']?this['remove'](_0x3d31b5):void 0x0!==_0x3d31b5['backgroundMusic']&&null===_0x3d31b5['isPlaying']&&_0x1edb29>_0x3d31b5['backgroundMusic']['end']&&_0x3d31b5['backgroundHackForiOS']();

},'getPlayableResource':function(_0x453630){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x453630)&&(_0x453630=[_0x453630]);
for(var _0x4d6d88=0x0,_0x556935=_0x453630['length'];
_0x4d6d88<_0x556935;
_0x4d6d88++){
var _0x2c5d00=_0x453630[_0x4d6d88],_0x100e8e=_0x2c5d00['match'](/\.([^\.]*)$/)[0x1];
if(_0x100e8e&&this['codecs'][_0x100e8e])return _0x2c5d00;

}return null;

},'add':function(_0x2e13d0){
return _0x2e13d0 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x2e13d0['id']]?(this['__playersLength']++,this['__players'][_0x2e13d0['id']]=_0x2e13d0,!0x0):!0x1;

},'remove':function(_0x32a838){
return _0x32a838 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x32a838['id']]?(this['__playersLength']--,delete this['__players'][_0x32a838['id']],!0x0):!0x1;

},'addToQueue':function(_0x46d267,_0x5ce543){
return('string'===typeof _0x46d267||'number'===typeof _0x46d267)&&void 0x0!==this['__players'][_0x5ce543]?(this['__queue']['push']({
'pointer':_0x46d267,'origin':_0x5ce543
}),!0x0):!0x1;

}
};
(function(){
var _0x5637c3=function(){
this['init']();

};
_0x5637c3['prototype']={
'init':function(){
var _0x36d0ee=this||_0x21549d;
_0x36d0ee['_counter']=0x3e8;
_0x36d0ee['_html5AudioPool']=[];
_0x36d0ee['html5PoolSize']=0xa;
_0x36d0ee['_codecs']={

};
_0x36d0ee['_howls']=[];
_0x36d0ee['_muted']=!0x1;
_0x36d0ee['_volume']=0x1;
_0x36d0ee['_canPlayEvent']='canplaythrough';
_0x36d0ee['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x36d0ee['masterGain']=null;
_0x36d0ee['noAudio']=!0x1;
_0x36d0ee['usingWebAudio']=!0x0;
_0x36d0ee['autoSuspend']=!0x0;
_0x36d0ee['ctx']=null;
_0x36d0ee['autoUnlock']=!0x0;
_0x36d0ee['_setup']();
return _0x36d0ee;

},'volume':function(_0x306201){
var _0x4db2d6=this||_0x21549d;
_0x306201=parseFloat(_0x306201);
_0x4db2d6['ctx']||_0x3f69c3();
if('undefined'!==typeof _0x306201&&0x0<=_0x306201&&0x1>=_0x306201){
_0x4db2d6['_volume']=_0x306201;
if(_0x4db2d6['_muted'])return _0x4db2d6;
_0x4db2d6['usingWebAudio']&&_0x4db2d6['masterGain']['gain']['setValueAtTime'](_0x306201,_0x21549d['ctx']['currentTime']);
for(var _0x5f53b8=0x0;
_0x5f53b8<_0x4db2d6['_howls']['length'];
_0x5f53b8++)if(!_0x4db2d6['_howls'][_0x5f53b8]['_webAudio'])for(var _0x44c95e=_0x4db2d6['_howls'][_0x5f53b8]['_getSoundIds'](),_0x792670=0x0;
_0x792670<_0x44c95e['length'];
_0x792670++){
var _0x5575bf=_0x4db2d6['_howls'][_0x5f53b8]['_soundById'](_0x44c95e[_0x792670]);
_0x5575bf&&_0x5575bf['_node']&&(_0x5575bf['_node']['volume']=_0x5575bf['_volume']*_0x306201);

}return _0x4db2d6;

}return _0x4db2d6['_volume'];

},'mute':function(_0x42fdcc){
var _0x2513e0=this||_0x21549d;
_0x2513e0['ctx']||_0x3f69c3();
_0x2513e0['_muted']=_0x42fdcc;
_0x2513e0['usingWebAudio']&&_0x2513e0['masterGain']['gain']['setValueAtTime'](_0x42fdcc?0x0:_0x2513e0['_volume'],_0x21549d['ctx']['currentTime']);
for(var _0x4ad086=0x0;
_0x4ad086<_0x2513e0['_howls']['length'];
_0x4ad086++)if(!_0x2513e0['_howls'][_0x4ad086]['_webAudio'])for(var _0x14c2be=_0x2513e0['_howls'][_0x4ad086]['_getSoundIds'](),_0x29e9c7=0x0;
_0x29e9c7<_0x14c2be['length'];
_0x29e9c7++){
var _0x2dc0ee=_0x2513e0['_howls'][_0x4ad086]['_soundById'](_0x14c2be[_0x29e9c7]);
_0x2dc0ee&&_0x2dc0ee['_node']&&(_0x2dc0ee['_node']['muted']=_0x42fdcc?!0x0:_0x2dc0ee['_muted']);

}return _0x2513e0;

},'unload':function(){
for(var _0x2bd353=this||_0x21549d,_0x6924f5=_0x2bd353['_howls']['length']-0x1;
0x0<=_0x6924f5;
_0x6924f5--)_0x2bd353['_howls'][_0x6924f5]['unload']();
_0x2bd353['usingWebAudio']&&_0x2bd353['ctx']&&'undefined'!==typeof _0x2bd353['ctx']['close']&&(_0x2bd353['ctx']['close'](),_0x2bd353['ctx']=null,_0x3f69c3());
return _0x2bd353;

},'codecs':function(_0x3cced0){
return(this||_0x21549d)['_codecs'][_0x3cced0['replace'](/^x-/,'')];

},'_setup':function(){
var _0x34d3b5=this||_0x21549d;
_0x34d3b5['state']=_0x34d3b5['ctx']?_0x34d3b5['ctx']['state']||'suspended':'suspended';
_0x34d3b5['_autoSuspend']();
if(!_0x34d3b5['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x3d6cdc=new Audio();
'undefined'===typeof _0x3d6cdc['oncanplaythrough']&&(_0x34d3b5['_canPlayEvent']='canplay');

}catch(_0x258739){
_0x34d3b5['noAudio']=!0x0;

}else _0x34d3b5['noAudio']=!0x0;
try{
_0x3d6cdc=new Audio(),_0x3d6cdc['muted']&&(_0x34d3b5['noAudio']=!0x0);

}catch(_0x55b61a){

}_0x34d3b5['noAudio']||_0x34d3b5['_setupCodecs']();
return _0x34d3b5;

},'_setupCodecs':function(){
var _0x4a38cf=this||_0x21549d,_0x32500f=null;
try{
_0x32500f='undefined'!==typeof Audio?new Audio():null;

}catch(_0x43fd29){
return _0x4a38cf;

}if(!_0x32500f||'function'!==typeof _0x32500f['canPlayType'])return _0x4a38cf;
var _0x44a5d7=_0x32500f['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x298771=_0x4a38cf['_navigator']&&_0x4a38cf['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x298771=_0x298771&&0x21>parseInt(_0x298771[0x0]['split']('/')[0x1],0xa);
_0x4a38cf['_codecs']={
'mp3':!(_0x298771||!_0x44a5d7&&!_0x32500f['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x44a5d7,'opus':!!_0x32500f['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x32500f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x32500f['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x32500f['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x32500f['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x32500f['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x32500f['canPlayType']('audio/x-m4a;
')||_0x32500f['canPlayType']('audio/m4a;
')||_0x32500f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x32500f['canPlayType']('audio/x-mp4;
')||_0x32500f['canPlayType']('audio/mp4;
')||_0x32500f['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x32500f['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x32500f['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x32500f['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x32500f['canPlayType']('audio/x-flac;
')||_0x32500f['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x4a38cf;

},'_unlockAudio':function(){
var _0x25bce0=this||_0x21549d,_0x7992a6=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi|Chrome|Safari/i['test'](_0x25bce0['_navigator']&&_0x25bce0['_navigator']['userAgent']);
if(!_0x25bce0['_audioUnlocked']&&_0x25bce0['ctx']&&_0x7992a6){
_0x25bce0['_audioUnlocked']=!0x1;
_0x25bce0['autoUnlock']=!0x1;
!_0x25bce0['_mobileUnloaded']&&0xac44!==_0x25bce0['ctx']['sampleRate']&&(_0x25bce0['_mobileUnloaded']=!0x0,_0x25bce0['unload']());
_0x25bce0['_scratchBuffer']=_0x25bce0['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x19d54f=function(){
for(var _0x47ac82=0x0;
_0x47ac82<_0x25bce0['html5PoolSize'];
_0x47ac82++){
var _0x15e1f4=new Audio();
_0x15e1f4['_unlocked']=!0x0;
_0x25bce0['_releaseHtml5Audio'](_0x15e1f4);

}for(_0x47ac82=0x0;
_0x47ac82<_0x25bce0['_howls']['length'];
_0x47ac82++)if(!_0x25bce0['_howls'][_0x47ac82]['_webAudio'])for(var _0x15e1f4=_0x25bce0['_howls'][_0x47ac82]['_getSoundIds'](),_0x3cf51c=0x0;
_0x3cf51c<_0x15e1f4['length'];
_0x3cf51c++){
var _0x30867a=_0x25bce0['_howls'][_0x47ac82]['_soundById'](_0x15e1f4[_0x3cf51c]);
_0x30867a&&_0x30867a['_node']&&!_0x30867a['_node']['_unlocked']&&(_0x30867a['_node']['_unlocked']=!0x0,_0x30867a['_node']['load']());

}_0x25bce0['_autoResume']();
var _0x2b30db=_0x25bce0['ctx']['createBufferSource']();
_0x2b30db['buffer']=_0x25bce0['_scratchBuffer'];
_0x2b30db['connect'](_0x25bce0['ctx']['destination']);
'undefined'===typeof _0x2b30db['start']?_0x2b30db['noteOn'](0x0):_0x2b30db['start'](0x0);
'function'===typeof _0x25bce0['ctx']['resume']&&_0x25bce0['ctx']['resume']();
_0x2b30db['onended']=function(){
_0x2b30db['disconnect'](0x0);
_0x25bce0['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x19d54f,!0x0);
document['removeEventListener']('touchend',_0x19d54f,!0x0);
document['removeEventListener']('click',_0x19d54f,!0x0);
for(var _0x339e3c=0x0;
_0x339e3c<_0x25bce0['_howls']['length'];
_0x339e3c++)_0x25bce0['_howls'][_0x339e3c]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x19d54f,!0x0);
document['addEventListener']('touchend',_0x19d54f,!0x0);
document['addEventListener']('click',_0x19d54f,!0x0);
return _0x25bce0;

}
},'_obtainHtml5Audio':function(){
var _0x1bbd4e=this||_0x21549d;
if(_0x1bbd4e['_html5AudioPool']['length'])return _0x1bbd4e['_html5AudioPool']['pop']();
(_0x1bbd4e=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x1bbd4e instanceof Promise||'function'===typeof _0x1bbd4e['then'])&&_0x1bbd4e['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x2821d0){
var _0x3d6be1=this||_0x21549d;
_0x2821d0['_unlocked']&&_0x3d6be1['_html5AudioPool']['push'](_0x2821d0);
return _0x3d6be1;

},'_autoSuspend':function(){
var _0x515bb2=this;
if(_0x515bb2['autoSuspend']&&_0x515bb2['ctx']&&'undefined'!==typeof _0x515bb2['ctx']['suspend']&&_0x21549d['usingWebAudio']){
for(var _0x5edb41=0x0;
_0x5edb41<_0x515bb2['_howls']['length'];
_0x5edb41++)if(_0x515bb2['_howls'][_0x5edb41]['_webAudio'])for(var _0x2f097f=0x0;
_0x2f097f<_0x515bb2['_howls'][_0x5edb41]['_sounds']['length'];
_0x2f097f++)if(!_0x515bb2['_howls'][_0x5edb41]['_sounds'][_0x2f097f]['_paused'])return _0x515bb2;
_0x515bb2['_suspendTimer']&&clearTimeout(_0x515bb2['_suspendTimer']);
_0x515bb2['_suspendTimer']=setTimeout(function(){
_0x515bb2['autoSuspend']&&(_0x515bb2['_suspendTimer']=null,_0x515bb2['state']='suspending',_0x515bb2['ctx']['suspend']()['then'](function(){
_0x515bb2['state']='suspended';
_0x515bb2['_resumeAfterSuspend']&&(delete _0x515bb2['_resumeAfterSuspend'],_0x515bb2['_autoResume']());

}));

},0x7530);
return _0x515bb2;

}
},'_autoResume':function(){
var _0x5ef7c2=this;
if(_0x5ef7c2['ctx']&&'undefined'!==typeof _0x5ef7c2['ctx']['resume']&&_0x21549d['usingWebAudio'])return'running'===_0x5ef7c2['state']&&_0x5ef7c2['_suspendTimer']?(clearTimeout(_0x5ef7c2['_suspendTimer']),_0x5ef7c2['_suspendTimer']=null):'suspended'===_0x5ef7c2['state']?(_0x5ef7c2['ctx']['resume']()['then'](function(){
_0x5ef7c2['state']='running';
for(var _0x3e09fb=0x0;
_0x3e09fb<_0x5ef7c2['_howls']['length'];
_0x3e09fb++)_0x5ef7c2['_howls'][_0x3e09fb]['_emit']('resume');

}),_0x5ef7c2['_suspendTimer']&&(clearTimeout(_0x5ef7c2['_suspendTimer']),_0x5ef7c2['_suspendTimer']=null)):'suspending'===_0x5ef7c2['state']&&(_0x5ef7c2['_resumeAfterSuspend']=!0x0),_0x5ef7c2;

}
};
var _0x21549d=new _0x5637c3(),_0x5ca292=function(_0x750ba4){
!_0x750ba4['src']||0x0===_0x750ba4['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x750ba4);

};
_0x5ca292['prototype']={
'init':function(_0x8f688e){
var _0xb29e91=this;
_0x21549d['ctx']||_0x3f69c3();
_0xb29e91['_autoplay']=_0x8f688e['autoplay']||!0x1;
_0xb29e91['_format']='string'!==typeof _0x8f688e['format']?_0x8f688e['format']:[_0x8f688e['format']];
_0xb29e91['_html5']=_0x8f688e['html5']||!0x1;
_0xb29e91['_muted']=_0x8f688e['mute']||!0x1;
_0xb29e91['_loop']=_0x8f688e['loop']||!0x1;
_0xb29e91['_pool']=_0x8f688e['pool']||0x5;
_0xb29e91['_preload']='boolean'===typeof _0x8f688e['preload']?_0x8f688e['preload']:!0x0;
_0xb29e91['_rate']=_0x8f688e['rate']||0x1;
_0xb29e91['_sprite']=_0x8f688e['sprite']||{

};
_0xb29e91['_src']='string'!==typeof _0x8f688e['src']?_0x8f688e['src']:[_0x8f688e['src']];
_0xb29e91['_volume']=void 0x0!==_0x8f688e['volume']?_0x8f688e['volume']:0x1;
_0xb29e91['_xhrWithCredentials']=_0x8f688e['xhrWithCredentials']||!0x1;
_0xb29e91['_duration']=0x0;
_0xb29e91['_state']='unloaded';
_0xb29e91['_sounds']=[];
_0xb29e91['_endTimers']={

};
_0xb29e91['_queue']=[];
_0xb29e91['_playLock']=!0x1;
_0xb29e91['_onend']=_0x8f688e['onend']?[{
'fn':_0x8f688e['onend']
}]:[];
_0xb29e91['_onfade']=_0x8f688e['onfade']?[{
'fn':_0x8f688e['onfade']
}]:[];
_0xb29e91['_onload']=_0x8f688e['onload']?[{
'fn':_0x8f688e['onload']
}]:[];
_0xb29e91['_onloaderror']=_0x8f688e['onloaderror']?[{
'fn':_0x8f688e['onloaderror']
}]:[];
_0xb29e91['_onplayerror']=_0x8f688e['onplayerror']?[{
'fn':_0x8f688e['onplayerror']
}]:[];
_0xb29e91['_onpause']=_0x8f688e['onpause']?[{
'fn':_0x8f688e['onpause']
}]:[];
_0xb29e91['_onplay']=_0x8f688e['onplay']?[{
'fn':_0x8f688e['onplay']
}]:[];
_0xb29e91['_onstop']=_0x8f688e['onstop']?[{
'fn':_0x8f688e['onstop']
}]:[];
_0xb29e91['_onmute']=_0x8f688e['onmute']?[{
'fn':_0x8f688e['onmute']
}]:[];
_0xb29e91['_onvolume']=_0x8f688e['onvolume']?[{
'fn':_0x8f688e['onvolume']
}]:[];
_0xb29e91['_onrate']=_0x8f688e['onrate']?[{
'fn':_0x8f688e['onrate']
}]:[];
_0xb29e91['_onseek']=_0x8f688e['onseek']?[{
'fn':_0x8f688e['onseek']
}]:[];
_0xb29e91['_onunlock']=_0x8f688e['onunlock']?[{
'fn':_0x8f688e['onunlock']
}]:[];
_0xb29e91['_onresume']=[];
_0xb29e91['_webAudio']=_0x21549d['usingWebAudio']&&!_0xb29e91['_html5'];
'undefined'!==typeof _0x21549d['ctx']&&_0x21549d['ctx']&&_0x21549d['autoUnlock']&&_0x21549d['_unlockAudio']();
_0x21549d['_howls']['push'](_0xb29e91);
_0xb29e91['_autoplay']&&_0xb29e91['_queue']['push']({
'event':'play','action':function(){
_0xb29e91['play']();

}
});
_0xb29e91['_preload']&&_0xb29e91['load']();
return _0xb29e91;

},'load':function(){
var _0x374761=null;
if(_0x21549d['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x588a14=0x0;
_0x588a14<this['_src']['length'];
_0x588a14++){
var _0x300188,_0x2eee80;
if(this['_format']&&this['_format'][_0x588a14])_0x300188=this['_format'][_0x588a14];
else{
_0x2eee80=this['_src'][_0x588a14];
if('string'!==typeof _0x2eee80){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x300188=/^data:audio\/([^;
,]+);
/i['exec'](_0x2eee80))||(_0x300188=/\.([^.]+)$/['exec'](_0x2eee80['split']('?',0x1)[0x0]));
_0x300188&&(_0x300188=_0x300188[0x1]['toLowerCase']());

}_0x300188||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x300188&&_0x21549d['codecs'](_0x300188)){
_0x374761=this['_src'][_0x588a14];
break;

}
}if(_0x374761){
this['_src']=_0x374761;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x374761['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0xd6983d(this);
if(this['_webAudio']){
var _0x26463b=this,_0x5b424c=_0x26463b['_src'];
if(_0x29cc8e[_0x5b424c])_0x26463b['_duration']=_0x29cc8e[_0x5b424c]['duration'],_0x53be48(_0x26463b);
else if(/^data:[^;
]+;
base64,/['test'](_0x5b424c)){
_0x374761=atob(_0x5b424c['split'](',')[0x1]);
_0x588a14=new Uint8Array(_0x374761['length']);
for(_0x300188=0x0;
_0x300188<_0x374761['length'];
++_0x300188)_0x588a14[_0x300188]=_0x374761['charCodeAt'](_0x300188);
_0x272221(_0x588a14['buffer'],_0x26463b);

}else{
var _0x5621e1=new XMLHttpRequest();
_0x5621e1['open']('GET',_0x5b424c,!0x0);
_0x5621e1['withCredentials']=_0x26463b['_xhrWithCredentials'];
_0x5621e1['responseType']='arraybuffer';
_0x5621e1['onload']=function(){
var _0x1f740=(_0x5621e1['status']+'')[0x0];
'0'!==_0x1f740&&'2'!==_0x1f740&&'3'!==_0x1f740?_0x26463b['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x5621e1['status']+'.'):_0x272221(_0x5621e1['response'],_0x26463b);

};
_0x5621e1['onerror']=function(){
_0x26463b['_webAudio']&&(_0x26463b['_html5']=!0x0,_0x26463b['_webAudio']=!0x1,_0x26463b['_sounds']=[],delete _0x29cc8e[_0x5b424c],_0x26463b['load']());

};
try{
_0x5621e1['send']();

}catch(_0x4b5ac2){
_0x5621e1['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x31ccdc,_0x16aec8){
var _0x338ce9=this,_0x1691c3=null;
if('number'===typeof _0x31ccdc)_0x1691c3=_0x31ccdc,_0x31ccdc=null;
else{
if('string'===typeof _0x31ccdc&&'loaded'===_0x338ce9['_state']&&!_0x338ce9['_sprite'][_0x31ccdc])return null;
if('undefined'===typeof _0x31ccdc&&(_0x31ccdc='__default',!_0x338ce9['_playLock'])){
for(var _0x16ab7b=0x0,_0x4a02d8=0x0;
_0x4a02d8<_0x338ce9['_sounds']['length'];
_0x4a02d8++)_0x338ce9['_sounds'][_0x4a02d8]['_paused']&&!_0x338ce9['_sounds'][_0x4a02d8]['_ended']&&(_0x16ab7b++,_0x1691c3=_0x338ce9['_sounds'][_0x4a02d8]['_id']);
0x1===_0x16ab7b?_0x31ccdc=null:_0x1691c3=null;

}
}var _0xcc1625=_0x1691c3?_0x338ce9['_soundById'](_0x1691c3):_0x338ce9['_inactiveSound']();
if(!_0xcc1625)return null;
_0x1691c3&&!_0x31ccdc&&(_0x31ccdc=_0xcc1625['_sprite']||'__default');
if('loaded'!==_0x338ce9['_state']){
_0xcc1625['_sprite']=_0x31ccdc;
_0xcc1625['_ended']=!0x1;
var _0x269730=_0xcc1625['_id'];
_0x338ce9['_queue']['push']({
'event':'play','action':function(){
_0x338ce9['play'](_0x269730);

}
});
return _0x269730;

}if(_0x1691c3&&!_0xcc1625['_paused'])return _0x16aec8||_0x338ce9['_loadQueue']('play'),_0xcc1625['_id'];
_0x338ce9['_webAudio']&&_0x21549d['_autoResume']();
var _0x208088=Math['max'](0x0,0x0<_0xcc1625['_seek']?_0xcc1625['_seek']:_0x338ce9['_sprite'][_0x31ccdc][0x0]/0x3e8),_0x50b717=Math['max'](0x0,(_0x338ce9['_sprite'][_0x31ccdc][0x0]+_0x338ce9['_sprite'][_0x31ccdc][0x1])/0x3e8-_0x208088),_0x4de86e=0x3e8*_0x50b717/Math['abs'](_0xcc1625['_rate']),_0x441344=_0x338ce9['_sprite'][_0x31ccdc][0x0]/0x3e8,_0x2059fe=(_0x338ce9['_sprite'][_0x31ccdc][0x0]+_0x338ce9['_sprite'][_0x31ccdc][0x1])/0x3e8,_0x547987=!(!_0xcc1625['_loop']&&!_0x338ce9['_sprite'][_0x31ccdc][0x2]);
_0xcc1625['_sprite']=_0x31ccdc;
_0xcc1625['_ended']=!0x1;
var _0x376434=function(){
_0xcc1625['_paused']=!0x1;
_0xcc1625['_seek']=_0x208088;
_0xcc1625['_start']=_0x441344;
_0xcc1625['_stop']=_0x2059fe;
_0xcc1625['_loop']=_0x547987;

};
if(_0x208088>=_0x2059fe)_0x338ce9['_ended'](_0xcc1625);
else{
var _0x1b3e24=_0xcc1625['_node'];
if(_0x338ce9['_webAudio'])_0x1691c3=function(){
_0x338ce9['_playLock']=!0x1;
_0x376434();
_0x338ce9['_refreshBuffer'](_0xcc1625);
_0x1b3e24['gain']['setValueAtTime'](_0xcc1625['_muted']||_0x338ce9['_muted']?0x0:_0xcc1625['_volume'],_0x21549d['ctx']['currentTime']);
_0xcc1625['_playStart']=_0x21549d['ctx']['currentTime'];
'undefined'===typeof _0x1b3e24['bufferSource']['start']?_0xcc1625['_loop']?_0x1b3e24['bufferSource']['noteGrainOn'](0x0,_0x208088,0x15180):_0x1b3e24['bufferSource']['noteGrainOn'](0x0,_0x208088,_0x50b717):_0xcc1625['_loop']?_0x1b3e24['bufferSource']['start'](0x0,_0x208088,0x15180):_0x1b3e24['bufferSource']['start'](0x0,_0x208088,_0x50b717);
Infinity!==_0x4de86e&&(_0x338ce9['_endTimers'][_0xcc1625['_id']]=setTimeout(_0x338ce9['_ended']['bind'](_0x338ce9,_0xcc1625),_0x4de86e));
_0x16aec8||setTimeout(function(){
_0x338ce9['_emit']('play',_0xcc1625['_id']);
_0x338ce9['_loadQueue']();

},0x0);

},'running'===_0x21549d['state']?_0x1691c3():(_0x338ce9['_playLock']=!0x0,_0x338ce9['once']('resume',_0x1691c3),_0x338ce9['_clearTimer'](_0xcc1625['_id']));
else{
var _0x59626b=function(){
_0x1b3e24['currentTime']=_0x208088;
_0x1b3e24['muted']=_0xcc1625['_muted']||_0x338ce9['_muted']||_0x21549d['_muted']||_0x1b3e24['muted'];
_0x1b3e24['volume']=_0xcc1625['_volume']*_0x21549d['volume']();
_0x1b3e24['playbackRate']=_0xcc1625['_rate'];
try{
var _0x3b005c=_0x1b3e24['play']();
_0x3b005c&&'undefined'!==typeof Promise&&(_0x3b005c instanceof Promise||'function'===typeof _0x3b005c['then'])?(_0x338ce9['_playLock']=!0x0,_0x376434(),_0x3b005c['then'](function(){
_0x338ce9['_playLock']=!0x1;
_0x1b3e24['_unlocked']=!0x0;
_0x16aec8||(_0x338ce9['_emit']('play',_0xcc1625['_id']),_0x338ce9['_loadQueue']());

})['catch'](function(){
_0x338ce9['_playLock']=!0x1;
_0x338ce9['_emit']('playerror',_0xcc1625['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0xcc1625['_ended']=!0x0;
_0xcc1625['_paused']=!0x0;

})):_0x16aec8||(_0x338ce9['_playLock']=!0x1,_0x376434(),_0x338ce9['_emit']('play',_0xcc1625['_id']),_0x338ce9['_loadQueue']());
_0x1b3e24['playbackRate']=_0xcc1625['_rate'];
_0x1b3e24['paused']?_0x338ce9['_emit']('playerror',_0xcc1625['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x31ccdc||_0xcc1625['_loop']?_0x338ce9['_endTimers'][_0xcc1625['_id']]=setTimeout(_0x338ce9['_ended']['bind'](_0x338ce9,_0xcc1625),_0x4de86e):(_0x338ce9['_endTimers'][_0xcc1625['_id']]=function(){
_0x338ce9['_ended'](_0xcc1625);
_0x1b3e24['removeEventListener']('ended',_0x338ce9['_endTimers'][_0xcc1625['_id']],!0x1);

},_0x1b3e24['addEventListener']('ended',_0x338ce9['_endTimers'][_0xcc1625['_id']],!0x1));

}catch(_0x169841){
_0x338ce9['_emit']('playerror',_0xcc1625['_id'],_0x169841);

}
},_0x1691c3=window&&window['ejecta']||!_0x1b3e24['readyState']&&_0x21549d['_navigator']['isCocoonJS'];
if(0x3<=_0x1b3e24['readyState']||_0x1691c3)_0x59626b();
else{
_0x338ce9['_playLock']=!0x0;
var _0x11e1ee=function(){
_0x59626b();
_0x1b3e24['removeEventListener'](_0x21549d['_canPlayEvent'],_0x11e1ee,!0x1);

};
_0x1b3e24['addEventListener'](_0x21549d['_canPlayEvent'],_0x11e1ee,!0x1);
_0x338ce9['_clearTimer'](_0xcc1625['_id']);

}
}return _0xcc1625['_id'];

}
},'pause':function(_0x15bb11,_0x1c1006){
var _0x49a480=this;
if('loaded'!==_0x49a480['_state']||_0x49a480['_playLock'])return _0x49a480['_queue']['push']({
'event':'pause','action':function(){
_0x49a480['pause'](_0x15bb11);

}
}),_0x49a480;
for(var _0x4182cd=_0x49a480['_getSoundIds'](_0x15bb11),_0x3eb52b=0x0;
_0x3eb52b<_0x4182cd['length'];
_0x3eb52b++){
_0x49a480['_clearTimer'](_0x4182cd[_0x3eb52b]);
var _0x10ad60=_0x49a480['_soundById'](_0x4182cd[_0x3eb52b]);
if(_0x10ad60&&!_0x10ad60['_paused']&&(_0x10ad60['_seek']=_0x49a480['seek'](_0x4182cd[_0x3eb52b]),_0x10ad60['_rateSeek']=0x0,_0x10ad60['_paused']=!0x0,_0x49a480['_stopFade'](_0x4182cd[_0x3eb52b]),_0x10ad60['_node']))if(_0x49a480['_webAudio']){
if(!_0x10ad60['_node']['bufferSource'])continue;
'undefined'===typeof _0x10ad60['_node']['bufferSource']['stop']?_0x10ad60['_node']['bufferSource']['noteOff'](0x0):_0x10ad60['_node']['bufferSource']['stop'](0x0);
_0x49a480['_cleanBuffer'](_0x10ad60['_node']);

}else(!isNaN(_0x10ad60['_node']['duration'])||Infinity===_0x10ad60['_node']['duration'])&&_0x10ad60['_node']['pause']();
_0x1c1006||_0x49a480['_emit']('pause',_0x10ad60?_0x10ad60['_id']:null);

}return _0x49a480;

},'stop':function(_0x3032e4,_0x31477d){
var _0x503e82=this;
if('loaded'!==_0x503e82['_state']||_0x503e82['_playLock'])return _0x503e82['_queue']['push']({
'event':'stop','action':function(){
_0x503e82['stop'](_0x3032e4);

}
}),_0x503e82;
for(var _0x1bcd83=_0x503e82['_getSoundIds'](_0x3032e4),_0x404a75=0x0;
_0x404a75<_0x1bcd83['length'];
_0x404a75++){
_0x503e82['_clearTimer'](_0x1bcd83[_0x404a75]);
var _0x20859f=_0x503e82['_soundById'](_0x1bcd83[_0x404a75]);
if(_0x20859f){
_0x20859f['_seek']=_0x20859f['_start']||0x0;
_0x20859f['_rateSeek']=0x0;
_0x20859f['_paused']=!0x0;
_0x20859f['_ended']=!0x0;
_0x503e82['_stopFade'](_0x1bcd83[_0x404a75]);
if(_0x20859f['_node'])if(_0x503e82['_webAudio'])_0x20859f['_node']['bufferSource']&&('undefined'===typeof _0x20859f['_node']['bufferSource']['stop']?_0x20859f['_node']['bufferSource']['noteOff'](0x0):_0x20859f['_node']['bufferSource']['stop'](0x0),_0x503e82['_cleanBuffer'](_0x20859f['_node']));
else if(!isNaN(_0x20859f['_node']['duration'])||Infinity===_0x20859f['_node']['duration'])_0x20859f['_node']['currentTime']=_0x20859f['_start']||0x0,_0x20859f['_node']['pause']();
_0x31477d||_0x503e82['_emit']('stop',_0x20859f['_id']);

}
}return _0x503e82;

},'mute':function(_0x5c456a,_0x999801){
var _0x28461c=this;
if('loaded'!==_0x28461c['_state']||_0x28461c['_playLock'])return _0x28461c['_queue']['push']({
'event':'mute','action':function(){
_0x28461c['mute'](_0x5c456a,_0x999801);

}
}),_0x28461c;
if('undefined'===typeof _0x999801)if('boolean'===typeof _0x5c456a)_0x28461c['_muted']=_0x5c456a;
else return _0x28461c['_muted'];
for(var _0x1d0039=_0x28461c['_getSoundIds'](_0x999801),_0x5cfd93=0x0;
_0x5cfd93<_0x1d0039['length'];
_0x5cfd93++){
var _0x4752a7=_0x28461c['_soundById'](_0x1d0039[_0x5cfd93]);
_0x4752a7&&(_0x4752a7['_muted']=_0x5c456a,_0x4752a7['_interval']&&_0x28461c['_stopFade'](_0x4752a7['_id']),_0x28461c['_webAudio']&&_0x4752a7['_node']?_0x4752a7['_node']['gain']['setValueAtTime'](_0x5c456a?0x0:_0x4752a7['_volume'],_0x21549d['ctx']['currentTime']):_0x4752a7['_node']&&(_0x4752a7['_node']['muted']=_0x21549d['_muted']?!0x0:_0x5c456a),_0x28461c['_emit']('mute',_0x4752a7['_id']));

}return _0x28461c;

},'volume':function(){
var _0x45864d=this,_0x4d765c=arguments,_0xb7de4,_0x34e24f;
if(0x0===_0x4d765c['length'])return _0x45864d['_volume'];
0x1===_0x4d765c['length']||0x2===_0x4d765c['length']&&'undefined'===typeof _0x4d765c[0x1]?0x0<=_0x45864d['_getSoundIds']()['indexOf'](_0x4d765c[0x0])?_0x34e24f=parseInt(_0x4d765c[0x0],0xa):_0xb7de4=parseFloat(_0x4d765c[0x0]):0x2<=_0x4d765c['length']&&(_0xb7de4=parseFloat(_0x4d765c[0x0]),_0x34e24f=parseInt(_0x4d765c[0x1],0xa));
var _0x735c85;
if('undefined'!==typeof _0xb7de4&&0x0<=_0xb7de4&&0x1>=_0xb7de4){
if('loaded'!==_0x45864d['_state']||_0x45864d['_playLock'])return _0x45864d['_queue']['push']({
'event':'volume','action':function(){
_0x45864d['volume']['apply'](_0x45864d,_0x4d765c);

}
}),_0x45864d;
'undefined'===typeof _0x34e24f&&(_0x45864d['_volume']=_0xb7de4);
_0x34e24f=_0x45864d['_getSoundIds'](_0x34e24f);
for(var _0x160bf0=0x0;
_0x160bf0<_0x34e24f['length'];
_0x160bf0++)if(_0x735c85=_0x45864d['_soundById'](_0x34e24f[_0x160bf0]))_0x735c85['_volume']=_0xb7de4,_0x4d765c[0x2]||_0x45864d['_stopFade'](_0x34e24f[_0x160bf0]),_0x45864d['_webAudio']&&_0x735c85['_node']&&!_0x735c85['_muted']?_0x735c85['_node']['gain']['setValueAtTime'](_0xb7de4,_0x21549d['ctx']['currentTime']):_0x735c85['_node']&&!_0x735c85['_muted']&&(_0x735c85['_node']['volume']=_0xb7de4*_0x21549d['volume']()),_0x45864d['_emit']('volume',_0x735c85['_id']);

}else return(_0x735c85=_0x34e24f?_0x45864d['_soundById'](_0x34e24f):_0x45864d['_sounds'][0x0])?_0x735c85['_volume']:0x0;
return _0x45864d;

},'fade':function(_0x5c2fc6,_0x361200,_0x86f6cb,_0x58fd02){
var _0x21e583=this;
if('loaded'!==_0x21e583['_state']||_0x21e583['_playLock'])return _0x21e583['_queue']['push']({
'event':'fade','action':function(){
_0x21e583['fade'](_0x5c2fc6,_0x361200,_0x86f6cb,_0x58fd02);

}
}),_0x21e583;
_0x5c2fc6=parseFloat(_0x5c2fc6);
_0x361200=parseFloat(_0x361200);
_0x86f6cb=parseFloat(_0x86f6cb);
_0x21e583['volume'](_0x5c2fc6,_0x58fd02);
for(var _0x10b260=_0x21e583['_getSoundIds'](_0x58fd02),_0x4dc7a1=0x0;
_0x4dc7a1<_0x10b260['length'];
_0x4dc7a1++){
var _0x49f0b3=_0x21e583['_soundById'](_0x10b260[_0x4dc7a1]);
if(_0x49f0b3){
_0x58fd02||_0x21e583['_stopFade'](_0x10b260[_0x4dc7a1]);
if(_0x21e583['_webAudio']&&!_0x49f0b3['_muted']){
var _0x4e69ce=_0x21549d['ctx']['currentTime'],_0x5dea12=_0x4e69ce+_0x86f6cb/0x3e8;
_0x49f0b3['_volume']=_0x5c2fc6;
_0x49f0b3['_node']['gain']['setValueAtTime'](_0x5c2fc6,_0x4e69ce);
_0x49f0b3['_node']['gain']['linearRampToValueAtTime'](_0x361200,_0x5dea12);

}_0x21e583['_startFadeInterval'](_0x49f0b3,_0x5c2fc6,_0x361200,_0x86f6cb,_0x10b260[_0x4dc7a1],'undefined'===typeof _0x58fd02);

}
}return _0x21e583;

},'_startFadeInterval':function(_0xef5a71,_0x31fad8,_0x4eb306,_0x353638,_0xdfe888,_0x58be92){
var _0x32226b=this,_0x5f024d=_0x31fad8,_0x2edbc7=_0x4eb306-_0x31fad8;
_0xdfe888=Math['abs'](_0x2edbc7/0.01);
_0xdfe888=Math['max'](0x4,0x0<_0xdfe888?_0x353638/_0xdfe888:_0x353638);
var _0x112400=Date['now']();
_0xef5a71['_fadeTo']=_0x4eb306;
_0xef5a71['_interval']=setInterval(function(){
var _0xf619a4=(Date['now']()-_0x112400)/_0x353638;
_0x112400=Date['now']();
_0x5f024d+=_0x2edbc7*_0xf619a4;
_0x5f024d=Math['max'](0x0,_0x5f024d);
_0x5f024d=Math['min'](0x1,_0x5f024d);
_0x5f024d=Math['round'](0x64*_0x5f024d)/0x64;
_0x32226b['_webAudio']?_0xef5a71['_volume']=_0x5f024d:_0x32226b['volume'](_0x5f024d,_0xef5a71['_id'],!0x0);
_0x58be92&&(_0x32226b['_volume']=_0x5f024d);
if(_0x4eb306<_0x31fad8&&_0x5f024d<=_0x4eb306||_0x4eb306>_0x31fad8&&_0x5f024d>=_0x4eb306)clearInterval(_0xef5a71['_interval']),_0xef5a71['_interval']=null,_0xef5a71['_fadeTo']=null,_0x32226b['volume'](_0x4eb306,_0xef5a71['_id']),_0x32226b['_emit']('fade',_0xef5a71['_id']);

},_0xdfe888);

},'_stopFade':function(_0x1a2033){
var _0x3b931e=this['_soundById'](_0x1a2033);
_0x3b931e&&_0x3b931e['_interval']&&(this['_webAudio']&&_0x3b931e['_node']['gain']['cancelScheduledValues'](_0x21549d['ctx']['currentTime']),clearInterval(_0x3b931e['_interval']),_0x3b931e['_interval']=null,this['volume'](_0x3b931e['_fadeTo'],_0x1a2033),_0x3b931e['_fadeTo']=null,this['_emit']('fade',_0x1a2033));
return this;

},'loop':function(){
var _0x2cae82=arguments,_0x1f6562,_0x5642a7;
if(0x0===_0x2cae82['length'])return this['_loop'];
if(0x1===_0x2cae82['length'])if('boolean'===typeof _0x2cae82[0x0])this['_loop']=_0x1f6562=_0x2cae82[0x0];
else return(_0x2cae82=this['_soundById'](parseInt(_0x2cae82[0x0],0xa)))?_0x2cae82['_loop']:!0x1;
else 0x2===_0x2cae82['length']&&(_0x1f6562=_0x2cae82[0x0],_0x5642a7=parseInt(_0x2cae82[0x1],0xa));
_0x5642a7=this['_getSoundIds'](_0x5642a7);
for(var _0x3f9e1e=0x0;
_0x3f9e1e<_0x5642a7['length'];
_0x3f9e1e++)if(_0x2cae82=this['_soundById'](_0x5642a7[_0x3f9e1e]))if(_0x2cae82['_loop']=_0x1f6562,this['_webAudio']&&_0x2cae82['_node']&&_0x2cae82['_node']['bufferSource']&&(_0x2cae82['_node']['bufferSource']['loop']=_0x1f6562))_0x2cae82['_node']['bufferSource']['loopStart']=_0x2cae82['_start']||0x0,_0x2cae82['_node']['bufferSource']['loopEnd']=_0x2cae82['_stop'];
return this;

},'rate':function(){
var _0x5243ec=this,_0xaf970e=arguments,_0x597449,_0x4c2f37;
0x0===_0xaf970e['length']?_0x4c2f37=_0x5243ec['_sounds'][0x0]['_id']:0x1===_0xaf970e['length']?0x0<=_0x5243ec['_getSoundIds']()['indexOf'](_0xaf970e[0x0])?_0x4c2f37=parseInt(_0xaf970e[0x0],0xa):_0x597449=parseFloat(_0xaf970e[0x0]):0x2===_0xaf970e['length']&&(_0x597449=parseFloat(_0xaf970e[0x0]),_0x4c2f37=parseInt(_0xaf970e[0x1],0xa));
var _0x4af8e6;
if('number'===typeof _0x597449){
if('loaded'!==_0x5243ec['_state']||_0x5243ec['_playLock'])return _0x5243ec['_queue']['push']({
'event':'rate','action':function(){
_0x5243ec['rate']['apply'](_0x5243ec,_0xaf970e);

}
}),_0x5243ec;
'undefined'===typeof _0x4c2f37&&(_0x5243ec['_rate']=_0x597449);
_0x4c2f37=_0x5243ec['_getSoundIds'](_0x4c2f37);
for(var _0x55774e=0x0;
_0x55774e<_0x4c2f37['length'];
_0x55774e++)if(_0x4af8e6=_0x5243ec['_soundById'](_0x4c2f37[_0x55774e])){
_0x5243ec['playing'](_0x4c2f37[_0x55774e])&&(_0x4af8e6['_rateSeek']=_0x5243ec['seek'](_0x4c2f37[_0x55774e]),_0x4af8e6['_playStart']=_0x5243ec['_webAudio']?_0x21549d['ctx']['currentTime']:_0x4af8e6['_playStart']);
_0x4af8e6['_rate']=_0x597449;
_0x5243ec['_webAudio']&&_0x4af8e6['_node']&&_0x4af8e6['_node']['bufferSource']?_0x4af8e6['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x597449,_0x21549d['ctx']['currentTime']):_0x4af8e6['_node']&&(_0x4af8e6['_node']['playbackRate']=_0x597449);
var _0x5c9a60=_0x5243ec['seek'](_0x4c2f37[_0x55774e]),_0x5c9a60=0x3e8*((_0x5243ec['_sprite'][_0x4af8e6['_sprite']][0x0]+_0x5243ec['_sprite'][_0x4af8e6['_sprite']][0x1])/0x3e8-_0x5c9a60)/Math['abs'](_0x4af8e6['_rate']);
if(_0x5243ec['_endTimers'][_0x4c2f37[_0x55774e]]||!_0x4af8e6['_paused'])_0x5243ec['_clearTimer'](_0x4c2f37[_0x55774e]),_0x5243ec['_endTimers'][_0x4c2f37[_0x55774e]]=setTimeout(_0x5243ec['_ended']['bind'](_0x5243ec,_0x4af8e6),_0x5c9a60);
_0x5243ec['_emit']('rate',_0x4af8e6['_id']);

}
}else return(_0x4af8e6=_0x5243ec['_soundById'](_0x4c2f37))?_0x4af8e6['_rate']:_0x5243ec['_rate'];
return _0x5243ec;

},'seek':function(){
var _0x55b056=this,_0x4c7793=arguments,_0xe3399c,_0x178f77;
0x0===_0x4c7793['length']?_0x178f77=_0x55b056['_sounds'][0x0]['_id']:0x1===_0x4c7793['length']?0x0<=_0x55b056['_getSoundIds']()['indexOf'](_0x4c7793[0x0])?_0x178f77=parseInt(_0x4c7793[0x0],0xa):_0x55b056['_sounds']['length']&&(_0x178f77=_0x55b056['_sounds'][0x0]['_id'],_0xe3399c=parseFloat(_0x4c7793[0x0])):0x2===_0x4c7793['length']&&(_0xe3399c=parseFloat(_0x4c7793[0x0]),_0x178f77=parseInt(_0x4c7793[0x1],0xa));
if('undefined'===typeof _0x178f77)return _0x55b056;
if('loaded'!==_0x55b056['_state']||_0x55b056['_playLock'])return _0x55b056['_queue']['push']({
'event':'seek','action':function(){
_0x55b056['seek']['apply'](_0x55b056,_0x4c7793);

}
}),_0x55b056;
var _0x183795=_0x55b056['_soundById'](_0x178f77);
if(_0x183795)if('number'===typeof _0xe3399c&&0x0<=_0xe3399c){
var _0x4b406f=_0x55b056['playing'](_0x178f77);
_0x4b406f&&_0x55b056['pause'](_0x178f77,!0x0);
_0x183795['_seek']=_0xe3399c;
_0x183795['_ended']=!0x1;
_0x55b056['_clearTimer'](_0x178f77);
!_0x55b056['_webAudio']&&_0x183795['_node']&&!isNaN(_0x183795['_node']['duration'])&&(_0x183795['_node']['currentTime']=_0xe3399c);
var _0x373d6d=function(){
_0x55b056['_emit']('seek',_0x178f77);
_0x4b406f&&_0x55b056['play'](_0x178f77,!0x0);

};
if(_0x4b406f&&!_0x55b056['_webAudio']){
var _0x8adcd7=function(){
_0x55b056['_playLock']?setTimeout(_0x8adcd7,0x0):_0x373d6d();

};
setTimeout(_0x8adcd7,0x0);

}else _0x373d6d();

}else return _0x55b056['_webAudio']?(_0xe3399c=_0x55b056['playing'](_0x178f77)?_0x21549d['ctx']['currentTime']-_0x183795['_playStart']:0x0,_0x183795['_seek']+((_0x183795['_rateSeek']?_0x183795['_rateSeek']-_0x183795['_seek']:0x0)+_0xe3399c*Math['abs'](_0x183795['_rate']))):_0x183795['_node']['currentTime'];
return _0x55b056;

},'playing':function(_0x2979f3){
if('number'===typeof _0x2979f3)return(_0x2979f3=this['_soundById'](_0x2979f3))?!_0x2979f3['_paused']:!0x1;
for(_0x2979f3=0x0;
_0x2979f3<this['_sounds']['length'];
_0x2979f3++)if(!this['_sounds'][_0x2979f3]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x23da62){
var _0x264c82=this['_duration'];
(_0x23da62=this['_soundById'](_0x23da62))&&(_0x264c82=this['_sprite'][_0x23da62['_sprite']][0x1]/0x3e8);
return _0x264c82;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x308ad1=this['_sounds'],_0x33eed0=0x0;
_0x33eed0<_0x308ad1['length'];
_0x33eed0++)_0x308ad1[_0x33eed0]['_paused']||this['stop'](_0x308ad1[_0x33eed0]['_id']),this['_webAudio']||(/MSIE |Trident\//['test'](_0x21549d['_navigator']&&_0x21549d['_navigator']['userAgent'])||(_0x308ad1[_0x33eed0]['_node']['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'),_0x308ad1[_0x33eed0]['_node']['removeEventListener']('error',_0x308ad1[_0x33eed0]['_errorFn'],!0x1),_0x308ad1[_0x33eed0]['_node']['removeEventListener'](_0x21549d['_canPlayEvent'],_0x308ad1[_0x33eed0]['_loadFn'],!0x1),_0x21549d['_releaseHtml5Audio'](_0x308ad1[_0x33eed0]['_node'])),delete _0x308ad1[_0x33eed0]['_node'],this['_clearTimer'](_0x308ad1[_0x33eed0]['_id']);
_0x33eed0=_0x21549d['_howls']['indexOf'](this);
0x0<=_0x33eed0&&_0x21549d['_howls']['splice'](_0x33eed0,0x1);
_0x308ad1=!0x0;
for(_0x33eed0=0x0;
_0x33eed0<_0x21549d['_howls']['length'];
_0x33eed0++)if(_0x21549d['_howls'][_0x33eed0]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x21549d['_howls'][_0x33eed0]['_src'])){
_0x308ad1=!0x1;
break;

}_0x29cc8e&&_0x308ad1&&delete _0x29cc8e[this['_src']];
_0x21549d['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x4db596,_0x1fc45b,_0x236ab4,_0x3a5027){
_0x4db596=this['_on'+_0x4db596];
'function'===typeof _0x1fc45b&&_0x4db596['push'](_0x3a5027?{
'id':_0x236ab4,'fn':_0x1fc45b,'once':_0x3a5027
}:{
'id':_0x236ab4,'fn':_0x1fc45b
});
return this;

},'off':function(_0x4b0b32,_0xf1615b,_0x3f5f1d){
var _0x9fb318=this['_on'+_0x4b0b32],_0x564819=0x0;
'number'===typeof _0xf1615b&&(_0x3f5f1d=_0xf1615b,_0xf1615b=null);
if(_0xf1615b||_0x3f5f1d)for(_0x564819=0x0;
_0x564819<_0x9fb318['length'];
_0x564819++){
if(_0x4b0b32=_0x3f5f1d===_0x9fb318[_0x564819]['id'],_0xf1615b===_0x9fb318[_0x564819]['fn']&&_0x4b0b32||!_0xf1615b&&_0x4b0b32){
_0x9fb318['splice'](_0x564819,0x1);
break;

}
}else if(_0x4b0b32)this['_on'+_0x4b0b32]=[];
else{
_0xf1615b=Object['keys'](this);
for(_0x564819=0x0;
_0x564819<_0xf1615b['length'];
_0x564819++)0x0===_0xf1615b[_0x564819]['indexOf']('_on')&&Array['isArray'](this[_0xf1615b[_0x564819]])&&(this[_0xf1615b[_0x564819]]=[]);

}return this;

},'once':function(_0x52cae8,_0x48232a,_0x59774a){
this['on'](_0x52cae8,_0x48232a,_0x59774a,0x1);
return this;

},'_emit':function(_0x37ebd,_0x2f86cb,_0x41439e){
for(var _0x17c804=this['_on'+_0x37ebd],_0x287898=_0x17c804['length']-0x1;
0x0<=_0x287898;
_0x287898--)if(!_0x17c804[_0x287898]['id']||_0x17c804[_0x287898]['id']===_0x2f86cb||'load'===_0x37ebd)setTimeout(function(_0x33d578){
_0x33d578['call'](this,_0x2f86cb,_0x41439e);

}['bind'](this,_0x17c804[_0x287898]['fn']),0x0),_0x17c804[_0x287898]['once']&&this['off'](_0x37ebd,_0x17c804[_0x287898]['fn'],_0x17c804[_0x287898]['id']);
this['_loadQueue'](_0x37ebd);
return this;

},'_loadQueue':function(_0x2e7fb0){
if(0x0<this['_queue']['length']){
var _0x39fab0=this['_queue'][0x0];
_0x39fab0['event']===_0x2e7fb0&&(this['_queue']['shift'](),this['_loadQueue']());
_0x2e7fb0||_0x39fab0['action']();

}return this;

},'_ended':function(_0x3e90fa){
var _0x3a73d6=_0x3e90fa['_sprite'];
if(!this['_webAudio']&&_0x3e90fa['_node']&&!_0x3e90fa['_node']['paused']&&!_0x3e90fa['_node']['ended']&&_0x3e90fa['_node']['currentTime']<_0x3e90fa['_stop'])return setTimeout(this['_ended']['bind'](this,_0x3e90fa),0x64),this;
_0x3a73d6=!(!_0x3e90fa['_loop']&&!this['_sprite'][_0x3a73d6][0x2]);
this['_emit']('end',_0x3e90fa['_id']);
!this['_webAudio']&&_0x3a73d6&&this['stop'](_0x3e90fa['_id'],!0x0)['play'](_0x3e90fa['_id']);
if(this['_webAudio']&&_0x3a73d6){
this['_emit']('play',_0x3e90fa['_id']);
_0x3e90fa['_seek']=_0x3e90fa['_start']||0x0;
_0x3e90fa['_rateSeek']=0x0;
_0x3e90fa['_playStart']=_0x21549d['ctx']['currentTime'];
var _0x2886c1=0x3e8*(_0x3e90fa['_stop']-_0x3e90fa['_start'])/Math['abs'](_0x3e90fa['_rate']);
this['_endTimers'][_0x3e90fa['_id']]=setTimeout(this['_ended']['bind'](this,_0x3e90fa),_0x2886c1);

}this['_webAudio']&&!_0x3a73d6&&(_0x3e90fa['_paused']=!0x0,_0x3e90fa['_ended']=!0x0,_0x3e90fa['_seek']=_0x3e90fa['_start']||0x0,_0x3e90fa['_rateSeek']=0x0,this['_clearTimer'](_0x3e90fa['_id']),this['_cleanBuffer'](_0x3e90fa['_node']),_0x21549d['_autoSuspend']());
!this['_webAudio']&&!_0x3a73d6&&this['stop'](_0x3e90fa['_id'],!0x0);
return this;

},'_clearTimer':function(_0x5ca846){
if(this['_endTimers'][_0x5ca846]){
if('function'!==typeof this['_endTimers'][_0x5ca846])clearTimeout(this['_endTimers'][_0x5ca846]);
else{
var _0x4a73e0=this['_soundById'](_0x5ca846);
_0x4a73e0&&_0x4a73e0['_node']&&_0x4a73e0['_node']['removeEventListener']('ended',this['_endTimers'][_0x5ca846],!0x1);

}delete this['_endTimers'][_0x5ca846];

}return this;

},'_soundById':function(_0x17fdf4){
for(var _0x3d7f73=0x0;
_0x3d7f73<this['_sounds']['length'];
_0x3d7f73++)if(_0x17fdf4===this['_sounds'][_0x3d7f73]['_id'])return this['_sounds'][_0x3d7f73];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x52ed1e=0x0;
_0x52ed1e<this['_sounds']['length'];
_0x52ed1e++)if(this['_sounds'][_0x52ed1e]['_ended'])return this['_sounds'][_0x52ed1e]['reset']();
return new _0xd6983d(this);

},'_drain':function(){
var _0x2bc27f=this['_pool'],_0x410acb=0x0,_0x8830b6=0x0;
if(!(this['_sounds']['length']<_0x2bc27f)){
for(_0x8830b6=0x0;
_0x8830b6<this['_sounds']['length'];
_0x8830b6++)this['_sounds'][_0x8830b6]['_ended']&&_0x410acb++;
for(_0x8830b6=this['_sounds']['length']-0x1;
0x0<=_0x8830b6&&!(_0x410acb<=_0x2bc27f);
_0x8830b6--)this['_sounds'][_0x8830b6]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x8830b6]['_node']&&this['_sounds'][_0x8830b6]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x8830b6,0x1),_0x410acb--);

}
},'_getSoundIds':function(_0x5214f8){
if('undefined'===typeof _0x5214f8){
_0x5214f8=[];
for(var _0x403d6b=0x0;
_0x403d6b<this['_sounds']['length'];
_0x403d6b++)_0x5214f8['push'](this['_sounds'][_0x403d6b]['_id']);
return _0x5214f8;

}return[_0x5214f8];

},'_refreshBuffer':function(_0x176a17){
_0x176a17['_node']['bufferSource']=_0x21549d['ctx']['createBufferSource']();
_0x176a17['_node']['bufferSource']['buffer']=_0x29cc8e[this['_src']];
_0x176a17['_panner']?_0x176a17['_node']['bufferSource']['connect'](_0x176a17['_panner']):_0x176a17['_node']['bufferSource']['connect'](_0x176a17['_node']);
if(_0x176a17['_node']['bufferSource']['loop']=_0x176a17['_loop'])_0x176a17['_node']['bufferSource']['loopStart']=_0x176a17['_start']||0x0,_0x176a17['_node']['bufferSource']['loopEnd']=_0x176a17['_stop']||0x0;
_0x176a17['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x176a17['_rate'],_0x21549d['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x27c285){
var _0xa5fa24=_0x21549d['_navigator']&&0x0<=_0x21549d['_navigator']['vendor']['indexOf']('Apple');
if(_0x21549d['_scratchBuffer']&&_0x27c285['bufferSource']&&(_0x27c285['bufferSource']['onended']=null,_0x27c285['bufferSource']['disconnect'](0x0),_0xa5fa24))try{
_0x27c285['bufferSource']['buffer']=_0x21549d['_scratchBuffer'];

}catch(_0x173620){

}_0x27c285['bufferSource']=null;
return this;

}
};
var _0xd6983d=function(_0x458033){
this['_parent']=_0x458033;
this['init']();

};
_0xd6983d['prototype']={
'init':function(){
var _0x61bf77=this['_parent'];
this['_muted']=_0x61bf77['_muted'];
this['_loop']=_0x61bf77['_loop'];
this['_volume']=_0x61bf77['_volume'];
this['_rate']=_0x61bf77['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x21549d['_counter'];
_0x61bf77['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x432098=this['_parent'],_0x185207=_0x21549d['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x432098['_webAudio']?(this['_node']='undefined'===typeof _0x21549d['ctx']['createGain']?_0x21549d['ctx']['createGainNode']():_0x21549d['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x185207,_0x21549d['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x21549d['masterGain'])):(this['_node']=_0x21549d['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x21549d['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x432098['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x185207*_0x21549d['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x1c2a8c=this['_parent'];
this['_muted']=_0x1c2a8c['_muted'];
this['_loop']=_0x1c2a8c['_loop'];
this['_volume']=_0x1c2a8c['_volume'];
this['_rate']=_0x1c2a8c['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x21549d['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x2ffd28=this['_parent'];
_0x2ffd28['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x2ffd28['_sprite'])['length']&&(_0x2ffd28['_sprite']={
'__default':[0x0,0x3e8*_0x2ffd28['_duration']]
});
'loaded'!==_0x2ffd28['_state']&&(_0x2ffd28['_state']='loaded',_0x2ffd28['_emit']('load'),_0x2ffd28['_loadQueue']());
this['_node']['removeEventListener'](_0x21549d['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x29cc8e={

},_0x272221=function(_0x2b9f0f,_0x19f375){
var _0x577065=function(){
_0x19f375['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x3e3348=function(_0x46436e){
_0x46436e&&0x0<_0x19f375['_sounds']['length']?(_0x29cc8e[_0x19f375['_src']]=_0x46436e,_0x53be48(_0x19f375,_0x46436e)):_0x577065();

};
'undefined'!==typeof Promise&&0x1===_0x21549d['ctx']['decodeAudioData']['length']?_0x21549d['ctx']['decodeAudioData'](_0x2b9f0f)['then'](_0x3e3348)['catch'](_0x577065):_0x21549d['ctx']['decodeAudioData'](_0x2b9f0f,_0x3e3348,_0x577065);

},_0x53be48=function(_0x107f7b,_0x45bf92){
_0x45bf92&&!_0x107f7b['_duration']&&(_0x107f7b['_duration']=_0x45bf92['duration']);
0x0===Object['keys'](_0x107f7b['_sprite'])['length']&&(_0x107f7b['_sprite']={
'__default':[0x0,0x3e8*_0x107f7b['_duration']]
});
'loaded'!==_0x107f7b['_state']&&(_0x107f7b['_state']='loaded',_0x107f7b['_emit']('load'),_0x107f7b['_loadQueue']());

},_0x3f69c3=function(){
if(_0x21549d['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x21549d['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x21549d['ctx']=new webkitAudioContext():_0x21549d['usingWebAudio']=!0x1;

}catch(_0x1ed396){
_0x21549d['usingWebAudio']=!0x1;

}_0x21549d['ctx']||(_0x21549d['usingWebAudio']=!0x1);
var _0xd1620f=/iP(hone|od|ad)/['test'](_0x21549d['_navigator']&&_0x21549d['_navigator']['platform']),_0x42110a=_0x21549d['_navigator']&&_0x21549d['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x42110a=_0x42110a?parseInt(_0x42110a[0x1],0xa):null;
if(_0xd1620f&&_0x42110a&&0x9>_0x42110a&&(_0xd1620f=/safari/['test'](_0x21549d['_navigator']&&_0x21549d['_navigator']['userAgent']['toLowerCase']()),_0x21549d['_navigator']&&_0x21549d['_navigator']['standalone']&&!_0xd1620f||_0x21549d['_navigator']&&!_0x21549d['_navigator']['standalone']&&!_0xd1620f))_0x21549d['usingWebAudio']=!0x1;
_0x21549d['usingWebAudio']&&(_0x21549d['masterGain']='undefined'===typeof _0x21549d['ctx']['createGain']?_0x21549d['ctx']['createGainNode']():_0x21549d['ctx']['createGain'](),_0x21549d['masterGain']['gain']['setValueAtTime'](_0x21549d['_muted']?0x0:0x1,_0x21549d['ctx']['currentTime']),_0x21549d['masterGain']['connect'](_0x21549d['ctx']['destination']));
_0x21549d['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x21549d,'Howl':_0x5ca292
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x21549d,exports['Howl']=_0x5ca292);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x5637c3,window['Howler']=_0x21549d,window['Howl']=_0x5ca292,window['Sound']=_0xd6983d):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x5637c3,global['Howler']=_0x21549d,global['Howl']=_0x5ca292,global['Sound']=_0xd6983d);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x4bb0a8){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x3fa6fa=this['_howls']['length']-0x1;
0x0<=_0x3fa6fa;
_0x3fa6fa--)this['_howls'][_0x3fa6fa]['stereo'](_0x4bb0a8);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x2b94a6,_0xdee14b,_0x1463a6){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0xdee14b='number'!==typeof _0xdee14b?this['_pos'][0x1]:_0xdee14b;
_0x1463a6='number'!==typeof _0x1463a6?this['_pos'][0x2]:_0x1463a6;
if('number'===typeof _0x2b94a6)this['_pos']=[_0x2b94a6,_0xdee14b,_0x1463a6],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x4295b4,_0x2411d6,_0x588c0c,_0x5c8aa1,_0x4cf2f5,_0x2f5d30){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x35b085=this['_orientation'];
_0x2411d6='number'!==typeof _0x2411d6?_0x35b085[0x1]:_0x2411d6;
_0x588c0c='number'!==typeof _0x588c0c?_0x35b085[0x2]:_0x588c0c;
_0x5c8aa1='number'!==typeof _0x5c8aa1?_0x35b085[0x3]:_0x5c8aa1;
_0x4cf2f5='number'!==typeof _0x4cf2f5?_0x35b085[0x4]:_0x4cf2f5;
_0x2f5d30='number'!==typeof _0x2f5d30?_0x35b085[0x5]:_0x2f5d30;
if('number'===typeof _0x4295b4)this['_orientation']=[_0x4295b4,_0x2411d6,_0x588c0c,_0x5c8aa1,_0x4cf2f5,_0x2f5d30],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x4295b4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x2411d6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x588c0c,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x4295b4,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x2411d6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x588c0c,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x4295b4,_0x2411d6,_0x588c0c,_0x5c8aa1,_0x4cf2f5,_0x2f5d30);
else return _0x35b085;
return this;

};
var _0x590759=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x3d993d){
this['_orientation']=_0x3d993d['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x3d993d['stereo']||null;
this['_pos']=_0x3d993d['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3d993d['coneInnerAngle']?_0x3d993d['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x3d993d['coneOuterAngle']?_0x3d993d['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x3d993d['coneOuterGain']?_0x3d993d['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x3d993d['distanceModel']?_0x3d993d['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x3d993d['maxDistance']?_0x3d993d['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x3d993d['panningModel']?_0x3d993d['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x3d993d['refDistance']?_0x3d993d['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x3d993d['rolloffFactor']?_0x3d993d['rolloffFactor']:0x1
};
this['_onstereo']=_0x3d993d['onstereo']?[{
'fn':_0x3d993d['onstereo']
}]:[];
this['_onpos']=_0x3d993d['onpos']?[{
'fn':_0x3d993d['onpos']
}]:[];
this['_onorientation']=_0x3d993d['onorientation']?[{
'fn':_0x3d993d['onorientation']
}]:[];
return _0x590759['call'](this,_0x3d993d);

};
Howl['prototype']['stereo']=function(_0x1987f1,_0x3ca05e){
var _0x36e909=this;
if(!_0x36e909['_webAudio'])return _0x36e909;
if('loaded'!==_0x36e909['_state'])return _0x36e909['_queue']['push']({
'event':'stereo','action':function(){
_0x36e909['stereo'](_0x1987f1,_0x3ca05e);

}
}),_0x36e909;
var _0x1e082b='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x3ca05e)if('number'===typeof _0x1987f1)_0x36e909['_stereo']=_0x1987f1,_0x36e909['_pos']=[_0x1987f1,0x0,0x0];
else return _0x36e909['_stereo'];
for(var _0x13d328=_0x36e909['_getSoundIds'](_0x3ca05e),_0xb98159=0x0;
_0xb98159<_0x13d328['length'];
_0xb98159++){
var _0x4a385b=_0x36e909['_soundById'](_0x13d328[_0xb98159]);
if(_0x4a385b)if('number'===typeof _0x1987f1)_0x4a385b['_stereo']=_0x1987f1,_0x4a385b['_pos']=[_0x1987f1,0x0,0x0],_0x4a385b['_node']&&(_0x4a385b['_pannerAttr']['panningModel']='equalpower',(!_0x4a385b['_panner']||!_0x4a385b['_panner']['pan'])&&_0x302e74(_0x4a385b,_0x1e082b),'spatial'===_0x1e082b?'undefined'!==typeof _0x4a385b['_panner']['positionX']?(_0x4a385b['_panner']['positionX']['setValueAtTime'](_0x1987f1,Howler['ctx']['currentTime']),_0x4a385b['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4a385b['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4a385b['_panner']['setPosition'](_0x1987f1,0x0,0x0):_0x4a385b['_panner']['pan']['setValueAtTime'](_0x1987f1,Howler['ctx']['currentTime'])),_0x36e909['_emit']('stereo',_0x4a385b['_id']);
else return _0x4a385b['_stereo'];

}return _0x36e909;

};
Howl['prototype']['pos']=function(_0x59abc1,_0x17b99b,_0xf9fbf6,_0x508670){
var _0x294668=this;
if(!_0x294668['_webAudio'])return _0x294668;
if('loaded'!==_0x294668['_state'])return _0x294668['_queue']['push']({
'event':'pos','action':function(){
_0x294668['pos'](_0x59abc1,_0x17b99b,_0xf9fbf6,_0x508670);

}
}),_0x294668;
_0x17b99b='number'!==typeof _0x17b99b?0x0:_0x17b99b;
_0xf9fbf6='number'!==typeof _0xf9fbf6?-0.5:_0xf9fbf6;
if('undefined'===typeof _0x508670)if('number'===typeof _0x59abc1)_0x294668['_pos']=[_0x59abc1,_0x17b99b,_0xf9fbf6];
else return _0x294668['_pos'];
for(var _0x54b4cc=_0x294668['_getSoundIds'](_0x508670),_0x1d5b0c=0x0;
_0x1d5b0c<_0x54b4cc['length'];
_0x1d5b0c++){
var _0x500887=_0x294668['_soundById'](_0x54b4cc[_0x1d5b0c]);
if(_0x500887)if('number'===typeof _0x59abc1)_0x500887['_pos']=[_0x59abc1,_0x17b99b,_0xf9fbf6],_0x500887['_node']&&((!_0x500887['_panner']||_0x500887['_panner']['pan'])&&_0x302e74(_0x500887,'spatial'),'undefined'!==typeof _0x500887['_panner']['positionX']?(_0x500887['_panner']['positionX']['setValueAtTime'](_0x59abc1,Howler['ctx']['currentTime']),_0x500887['_panner']['positionY']['setValueAtTime'](_0x17b99b,Howler['ctx']['currentTime']),_0x500887['_panner']['positionZ']['setValueAtTime'](_0xf9fbf6,Howler['ctx']['currentTime'])):_0x500887['_panner']['setPosition'](_0x59abc1,_0x17b99b,_0xf9fbf6)),_0x294668['_emit']('pos',_0x500887['_id']);
else return _0x500887['_pos'];

}return _0x294668;

};
Howl['prototype']['orientation']=function(_0x9abac4,_0x13cd4c,_0x36050e,_0x463c0c){
var _0x4bf77a=this;
if(!_0x4bf77a['_webAudio'])return _0x4bf77a;
if('loaded'!==_0x4bf77a['_state'])return _0x4bf77a['_queue']['push']({
'event':'orientation','action':function(){
_0x4bf77a['orientation'](_0x9abac4,_0x13cd4c,_0x36050e,_0x463c0c);

}
}),_0x4bf77a;
_0x13cd4c='number'!==typeof _0x13cd4c?_0x4bf77a['_orientation'][0x1]:_0x13cd4c;
_0x36050e='number'!==typeof _0x36050e?_0x4bf77a['_orientation'][0x2]:_0x36050e;
if('undefined'===typeof _0x463c0c)if('number'===typeof _0x9abac4)_0x4bf77a['_orientation']=[_0x9abac4,_0x13cd4c,_0x36050e];
else return _0x4bf77a['_orientation'];
for(var _0x1da907=_0x4bf77a['_getSoundIds'](_0x463c0c),_0xd40970=0x0;
_0xd40970<_0x1da907['length'];
_0xd40970++){
var _0x3f5f12=_0x4bf77a['_soundById'](_0x1da907[_0xd40970]);
if(_0x3f5f12)if('number'===typeof _0x9abac4)_0x3f5f12['_orientation']=[_0x9abac4,_0x13cd4c,_0x36050e],_0x3f5f12['_node']&&(_0x3f5f12['_panner']||(_0x3f5f12['_pos']||(_0x3f5f12['_pos']=_0x4bf77a['_pos']||[0x0,0x0,-0.5]),_0x302e74(_0x3f5f12,'spatial')),'undefined'!==typeof _0x3f5f12['_panner']['orientationX']?(_0x3f5f12['_panner']['orientationX']['setValueAtTime'](_0x9abac4,Howler['ctx']['currentTime']),_0x3f5f12['_panner']['orientationY']['setValueAtTime'](_0x13cd4c,Howler['ctx']['currentTime']),_0x3f5f12['_panner']['orientationZ']['setValueAtTime'](_0x36050e,Howler['ctx']['currentTime'])):_0x3f5f12['_panner']['setOrientation'](_0x9abac4,_0x13cd4c,_0x36050e)),_0x4bf77a['_emit']('orientation',_0x3f5f12['_id']);
else return _0x3f5f12['_orientation'];

}return _0x4bf77a;

};
Howl['prototype']['pannerAttr']=function(){
var _0x4fd8e2=arguments,_0x1d1151,_0x21c9b5;
if(!this['_webAudio'])return this;
if(0x0===_0x4fd8e2['length'])return this['_pannerAttr'];
if(0x1===_0x4fd8e2['length'])if('object'===typeof _0x4fd8e2[0x0])_0x1d1151=_0x4fd8e2[0x0],'undefined'===typeof _0x21c9b5&&(_0x1d1151['pannerAttr']||(_0x1d1151['pannerAttr']={
'coneInnerAngle':_0x1d1151['coneInnerAngle'],'coneOuterAngle':_0x1d1151['coneOuterAngle'],'coneOuterGain':_0x1d1151['coneOuterGain'],'distanceModel':_0x1d1151['distanceModel'],'maxDistance':_0x1d1151['maxDistance'],'refDistance':_0x1d1151['refDistance'],'rolloffFactor':_0x1d1151['rolloffFactor'],'panningModel':_0x1d1151['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1d1151['pannerAttr']['coneInnerAngle']?_0x1d1151['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1d1151['pannerAttr']['coneOuterAngle']?_0x1d1151['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1d1151['pannerAttr']['coneOuterGain']?_0x1d1151['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1d1151['pannerAttr']['distanceModel']?_0x1d1151['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x1d1151['pannerAttr']['maxDistance']?_0x1d1151['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x1d1151['pannerAttr']['refDistance']?_0x1d1151['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x1d1151['pannerAttr']['rolloffFactor']?_0x1d1151['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x1d1151['pannerAttr']['panningModel']?_0x1d1151['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4fd8e2=this['_soundById'](parseInt(_0x4fd8e2[0x0],0xa)))?_0x4fd8e2['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x4fd8e2['length']&&(_0x1d1151=_0x4fd8e2[0x0],_0x21c9b5=parseInt(_0x4fd8e2[0x1],0xa));
_0x21c9b5=this['_getSoundIds'](_0x21c9b5);
for(var _0x542292=0x0;
_0x542292<_0x21c9b5['length'];
_0x542292++)if(_0x4fd8e2=this['_soundById'](_0x21c9b5[_0x542292])){
var _0xdfa171=_0x4fd8e2['_pannerAttr'],_0xdfa171={
'coneInnerAngle':'undefined'!==typeof _0x1d1151['coneInnerAngle']?_0x1d1151['coneInnerAngle']:_0xdfa171['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x1d1151['coneOuterAngle']?_0x1d1151['coneOuterAngle']:_0xdfa171['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x1d1151['coneOuterGain']?_0x1d1151['coneOuterGain']:_0xdfa171['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x1d1151['distanceModel']?_0x1d1151['distanceModel']:_0xdfa171['distanceModel'],'maxDistance':'undefined'!==typeof _0x1d1151['maxDistance']?_0x1d1151['maxDistance']:_0xdfa171['maxDistance'],'refDistance':'undefined'!==typeof _0x1d1151['refDistance']?_0x1d1151['refDistance']:_0xdfa171['refDistance'],'rolloffFactor':'undefined'!==typeof _0x1d1151['rolloffFactor']?_0x1d1151['rolloffFactor']:_0xdfa171['rolloffFactor'],'panningModel':'undefined'!==typeof _0x1d1151['panningModel']?_0x1d1151['panningModel']:_0xdfa171['panningModel']
},_0x411117=_0x4fd8e2['_panner'];
_0x411117?(_0x411117['coneInnerAngle']=_0xdfa171['coneInnerAngle'],_0x411117['coneOuterAngle']=_0xdfa171['coneOuterAngle'],_0x411117['coneOuterGain']=_0xdfa171['coneOuterGain'],_0x411117['distanceModel']=_0xdfa171['distanceModel'],_0x411117['maxDistance']=_0xdfa171['maxDistance'],_0x411117['refDistance']=_0xdfa171['refDistance'],_0x411117['rolloffFactor']=_0xdfa171['rolloffFactor'],_0x411117['panningModel']=_0xdfa171['panningModel']):(_0x4fd8e2['_pos']||(_0x4fd8e2['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x302e74(_0x4fd8e2,'spatial'));

}return this;

};
var _0x5cb28b=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x14c983=this['_parent'];
this['_orientation']=_0x14c983['_orientation'];
this['_stereo']=_0x14c983['_stereo'];
this['_pos']=_0x14c983['_pos'];
this['_pannerAttr']=_0x14c983['_pannerAttr'];
_0x5cb28b['call'](this);
this['_stereo']?_0x14c983['stereo'](this['_stereo']):this['_pos']&&_0x14c983['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4a02c9=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x4332a0=this['_parent'];
this['_orientation']=_0x4332a0['_orientation'];
this['_stereo']=_0x4332a0['_stereo'];
this['_pos']=_0x4332a0['_pos'];
this['_pannerAttr']=_0x4332a0['_pannerAttr'];
this['_stereo']?_0x4332a0['stereo'](this['_stereo']):this['_pos']?_0x4332a0['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x4332a0['_refreshBuffer'](this));
return _0x4a02c9['call'](this);

};
var _0x302e74=function(_0x170941,_0x37885d){
'spatial'===(_0x37885d||'spatial')?(_0x170941['_panner']=Howler['ctx']['createPanner'](),_0x170941['_panner']['coneInnerAngle']=_0x170941['_pannerAttr']['coneInnerAngle'],_0x170941['_panner']['coneOuterAngle']=_0x170941['_pannerAttr']['coneOuterAngle'],_0x170941['_panner']['coneOuterGain']=_0x170941['_pannerAttr']['coneOuterGain'],_0x170941['_panner']['distanceModel']=_0x170941['_pannerAttr']['distanceModel'],_0x170941['_panner']['maxDistance']=_0x170941['_pannerAttr']['maxDistance'],_0x170941['_panner']['refDistance']=_0x170941['_pannerAttr']['refDistance'],_0x170941['_panner']['rolloffFactor']=_0x170941['_pannerAttr']['rolloffFactor'],_0x170941['_panner']['panningModel']=_0x170941['_pannerAttr']['panningModel'],'undefined'!==typeof _0x170941['_panner']['positionX']?(_0x170941['_panner']['positionX']['setValueAtTime'](_0x170941['_pos'][0x0],Howler['ctx']['currentTime']),_0x170941['_panner']['positionY']['setValueAtTime'](_0x170941['_pos'][0x1],Howler['ctx']['currentTime']),_0x170941['_panner']['positionZ']['setValueAtTime'](_0x170941['_pos'][0x2],Howler['ctx']['currentTime'])):_0x170941['_panner']['setPosition'](_0x170941['_pos'][0x0],_0x170941['_pos'][0x1],_0x170941['_pos'][0x2]),'undefined'!==typeof _0x170941['_panner']['orientationX']?(_0x170941['_panner']['orientationX']['setValueAtTime'](_0x170941['_orientation'][0x0],Howler['ctx']['currentTime']),_0x170941['_panner']['orientationY']['setValueAtTime'](_0x170941['_orientation'][0x1],Howler['ctx']['currentTime']),_0x170941['_panner']['orientationZ']['setValueAtTime'](_0x170941['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x170941['_panner']['setOrientation'](_0x170941['_orientation'][0x0],_0x170941['_orientation'][0x1],_0x170941['_orientation'][0x2])):(_0x170941['_panner']=Howler['ctx']['createStereoPanner'](),_0x170941['_panner']['pan']['setValueAtTime'](_0x170941['_stereo'],Howler['ctx']['currentTime']));
_0x170941['_panner']['connect'](_0x170941['_node']);
_0x170941['_paused']||_0x170941['_parent']['pause'](_0x170941['_id'],!0x0)['play'](_0x170941['_id'],!0x0);

};

}());
(function(_0x6075b9){
Number['prototype']['map']=function(_0x33747f,_0x2c571e,_0x424b03,_0x4059b4){
return _0x424b03+(_0x4059b4-_0x424b03)*((this-_0x33747f)/(_0x2c571e-_0x33747f));

};
Number['prototype']['limit']=function(_0x4f87e9,_0x42896e){
return Math['min'](_0x42896e,Math['max'](_0x4f87e9,this));

};
Number['prototype']['round']=function(_0x40437a){
_0x40437a=Math['pow'](0xa,_0x40437a||0x0);
return Math['round'](this*_0x40437a)/_0x40437a;

};
Number['prototype']['floor']=function(){
return Math['floor'](this);

};
Number['prototype']['ceil']=function(){
return Math['ceil'](this);

};
Number['prototype']['toInt']=function(){
return this|0x0;

};
Number['prototype']['toRad']=function(){
return this/0xb4*Math['PI'];

};
Number['prototype']['toDeg']=function(){
return 0xb4*this/Math['PI'];

};
Array['prototype']['erase']=function(_0x52290a){
for(var _0x238ffb=this['length'];
_0x238ffb--;
)this[_0x238ffb]===_0x52290a&&this['splice'](_0x238ffb,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x64ef0e){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x37d883=Array['prototype']['slice']['call'](arguments,0x1),_0x3d77ef=this,_0x5bf57d=function(){

},_0x36030a=function(){
return _0x3d77ef['apply'](this instanceof _0x5bf57d&&_0x64ef0e?this:_0x64ef0e,_0x37d883['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x5bf57d['prototype']=this['prototype'];
_0x36030a['prototype']=new _0x5bf57d();
return _0x36030a;

};
_0x6075b9['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x6075b9,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x6075b9['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4eeb4a){
return'#'==_0x4eeb4a['charAt'](0x0)?document['getElementById'](_0x4eeb4a['substr'](0x1)):document['getElementsByTagName'](_0x4eeb4a);

},'$new':function(_0x122c24){
return document['createElement'](_0x122c24);

},'copy':function(_0x21a693){
if(!_0x21a693||'object'!=typeof _0x21a693||_0x21a693 instanceof HTMLElement||_0x21a693 instanceof ig['Class'])return _0x21a693;
if(_0x21a693 instanceof Array)for(var _0x3b86e8=[],_0x38e35b=0x0,_0x4b408b=_0x21a693['length'];
_0x38e35b<_0x4b408b;
_0x38e35b++)_0x3b86e8[_0x38e35b]=ig['copy'](_0x21a693[_0x38e35b]);
else for(_0x38e35b in(_0x3b86e8={

},_0x21a693))_0x3b86e8[_0x38e35b]=ig['copy'](_0x21a693[_0x38e35b]);
return _0x3b86e8;

},'merge':function(_0x407e58,_0x57530b){
for(var _0x39dcd8 in _0x57530b){
var _0x54a3bc=_0x57530b[_0x39dcd8];
if('object'!=typeof _0x54a3bc||_0x54a3bc instanceof HTMLElement||_0x54a3bc instanceof ig['Class']||null===_0x54a3bc)_0x407e58[_0x39dcd8]=_0x54a3bc;
else{
if(!_0x407e58[_0x39dcd8]||'object'!=typeof _0x407e58[_0x39dcd8])_0x407e58[_0x39dcd8]=_0x54a3bc instanceof Array?[]:{

};
ig['merge'](_0x407e58[_0x39dcd8],_0x54a3bc);

}
}return _0x407e58;

},'ksort':function(_0x2d0f03){
if(!_0x2d0f03||'object'!=typeof _0x2d0f03)return[];
var _0x54f6d6=[],_0x14f9ab=[],_0x4f3968;
for(_0x4f3968 in _0x2d0f03)_0x54f6d6['push'](_0x4f3968);
_0x54f6d6['sort']();
for(_0x4f3968=0x0;
_0x4f3968<_0x54f6d6['length'];
_0x4f3968++)_0x14f9ab['push'](_0x2d0f03[_0x54f6d6[_0x4f3968]]);
return _0x14f9ab;

},'setVendorAttribute':function(_0x45f623,_0x291c59,_0x1f0212){
var _0x1bba17=_0x291c59['charAt'](0x0)['toUpperCase']()+_0x291c59['substr'](0x1);
_0x45f623[_0x291c59]='undefined'!==typeof _0x45f623['imageSmoothingEnabled']?_0x45f623['ms'+_0x1bba17]=_0x45f623['moz'+_0x1bba17]=_0x45f623['o'+_0x1bba17]=_0x1f0212:_0x45f623['ms'+_0x1bba17]=_0x45f623['moz'+_0x1bba17]=_0x45f623['webkit'+_0x1bba17]=_0x45f623['o'+_0x1bba17]=_0x1f0212;

},'getVendorAttribute':function(_0x1d186a,_0x3ff5e7){
var _0x60a9a3=_0x3ff5e7['charAt'](0x0)['toUpperCase']()+_0x3ff5e7['substr'](0x1);
return'undefined'!==typeof _0x1d186a['imageSmoothingEnabled']?_0x1d186a[_0x3ff5e7]||_0x1d186a['ms'+_0x60a9a3]||_0x1d186a['moz'+_0x60a9a3]||_0x1d186a['o'+_0x60a9a3]:_0x1d186a[_0x3ff5e7]||_0x1d186a['ms'+_0x60a9a3]||_0x1d186a['moz'+_0x60a9a3]||_0x1d186a['webkit'+_0x60a9a3]||_0x1d186a['o'+_0x60a9a3];

},'normalizeVendorAttribute':function(_0x3000da,_0x4c0486){
var _0x3f0c27=ig['getVendorAttribute'](_0x3000da,_0x4c0486);
!_0x3000da[_0x4c0486]&&_0x3f0c27&&(_0x3000da[_0x4c0486]=_0x3f0c27);

},'getImagePixels':function(_0x4edd39,_0x15aa41,_0x4ad2c3,_0x376f4e,_0x1a231f){
var _0x35297b=ig['$new']('canvas');
_0x35297b['width']=_0x4edd39['width'];
_0x35297b['height']=_0x4edd39['height'];
var _0xfa329f=_0x35297b['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x35297b,_0xfa329f);
var _0x50cb05=ig['getVendorAttribute'](_0xfa329f,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0xfa329f,'getImageDataHD');
var _0x34a22c=_0x4edd39['width']/_0x50cb05,_0xfb95eb=_0x4edd39['height']/_0x50cb05;
_0x35297b['width']=Math['ceil'](_0x34a22c);
_0x35297b['height']=Math['ceil'](_0xfb95eb);
_0xfa329f['drawImage'](_0x4edd39,0x0,0x0,_0x34a22c,_0xfb95eb);
return 0x1===_0x50cb05?_0xfa329f['getImageData'](_0x15aa41,_0x4ad2c3,_0x376f4e,_0x1a231f):_0xfa329f['getImageDataHD'](_0x15aa41,_0x4ad2c3,_0x376f4e,_0x1a231f);

},'module':function(_0x4c8341){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x4c8341]&&ig['modules'][_0x4c8341]['body'])throw'Module\x20\x27'+_0x4c8341+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x4c8341,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x4c8341]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x351ea3){
ig['_current']['body']=_0x351ea3;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x241634){
ig['resources']['push'](_0x241634);

},'setNocache':function(_0x2eff0e){
ig['nocache']=_0x2eff0e?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x578f4a,_0x2e1c4a){
ig['modules'][_0x578f4a]={
'name':_0x578f4a,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x1fb54e=ig['prefix']+ig['lib']+_0x578f4a['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x55f563=ig['$new']('script');
_0x55f563['type']='text/javascript';
_0x55f563['src']=_0x1fb54e;
_0x55f563['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x55f563['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x578f4a+'\x20at\x20'+_0x1fb54e+'\x20required\x20from\x20'+_0x2e1c4a;

};
ig['$']('head')[0x0]['appendChild'](_0x55f563);

},'_execModules':function(){
for(var _0x5f3296=!0x1,_0x6eb24e=0x0;
_0x6eb24e<ig['_loadQueue']['length'];
_0x6eb24e++){
for(var _0x6286b6=ig['_loadQueue'][_0x6eb24e],_0x749d3=!0x0,_0x1c207c=0x0;
_0x1c207c<_0x6286b6['requires']['length'];
_0x1c207c++){
var _0x2f001a=_0x6286b6['requires'][_0x1c207c];
ig['modules'][_0x2f001a]?ig['modules'][_0x2f001a]['loaded']||(_0x749d3=!0x1):(_0x749d3=!0x1,ig['_loadScript'](_0x2f001a,_0x6286b6['name']));

}_0x749d3&&_0x6286b6['body']&&(ig['_loadQueue']['splice'](_0x6eb24e,0x1),_0x6286b6['loaded']=!0x0,_0x6286b6['body'](),_0x5f3296=!0x0,_0x6eb24e--);

}if(_0x5f3296)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x5f3296=[];
for(_0x6eb24e=0x0;
_0x6eb24e<ig['_loadQueue']['length'];
_0x6eb24e++){
_0x749d3=[];
_0x2f001a=ig['_loadQueue'][_0x6eb24e]['requires'];
for(_0x1c207c=0x0;
_0x1c207c<_0x2f001a['length'];
_0x1c207c++)_0x6286b6=ig['modules'][_0x2f001a[_0x1c207c]],(!_0x6286b6||!_0x6286b6['loaded'])&&_0x749d3['push'](_0x2f001a[_0x1c207c]);
_0x5f3296['push'](ig['_loadQueue'][_0x6eb24e]['name']+'\x20(requires:\x20'+_0x749d3['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x5f3296['join']('\x0a');

}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0;
ig['_waitForOnload']--;
ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0);
ig['ua']['pixelRatio']=_0x6075b9['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x6075b9['innerWidth'],'height':_0x6075b9['innerHeight']
};
ig['ua']['screen']={
'width':_0x6075b9['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x6075b9['screen']['availHeight']*ig['ua']['pixelRatio']
};
ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']);
ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'];
ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']);
ig['ua']['android']=/android/i['test'](navigator['userAgent']);
ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']);
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']);
ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']);
ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'];
ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']);
ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'];
ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]);
ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']);
ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']);
ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']);
ig['ua']['touchDevice']='ontouchstart'in _0x6075b9||_0x6075b9['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x6075b9['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x6075b9,'requestAnimationFrame');
if(_0x6075b9['requestAnimationFrame']){
var _0xfdb17c=0x1,_0x1d8158={

};
_0x6075b9['ig']['setAnimation']=function(_0x301d50,_0x25df5e){
var _0x4cb770=_0xfdb17c++;
_0x1d8158[_0x4cb770]=!0x0;
var _0xd68b31=function(){
_0x1d8158[_0x4cb770]&&(_0x6075b9['requestAnimationFrame'](_0xd68b31,_0x25df5e),_0x301d50());

};
_0x6075b9['requestAnimationFrame'](_0xd68b31,_0x25df5e);
return _0x4cb770;

};
_0x6075b9['ig']['clearAnimation']=function(_0x58817b){
delete _0x1d8158[_0x58817b];

};

}else _0x6075b9['ig']['setAnimation']=function(_0x14b11c){
return _0x6075b9['setInterval'](_0x14b11c,0x3e8/0x3c);

},_0x6075b9['ig']['clearAnimation']=function(_0x15f024){
_0x6075b9['clearInterval'](_0x15f024);

};
var _0x15b1d3=!0x1,_0x332c0e=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x131c59=0x0;
_0x6075b9['ig']['Class']=function(){

};
var _0x5e7ed5=function(_0x36f524){
var _0x321a50=this['prototype'],_0x128e60={

},_0x41e119;
for(_0x41e119 in _0x36f524)'function'==typeof _0x36f524[_0x41e119]&&'function'==typeof _0x321a50[_0x41e119]&&_0x332c0e['test'](_0x36f524[_0x41e119])?(_0x128e60[_0x41e119]=_0x321a50[_0x41e119],_0x321a50[_0x41e119]=function(_0x5e4368,_0x22c3cb){
return function(){
var _0x3b12e2=this['parent'];
this['parent']=_0x128e60[_0x5e4368];
var _0x22670f=_0x22c3cb['apply'](this,arguments);
this['parent']=_0x3b12e2;
return _0x22670f;

};

}(_0x41e119,_0x36f524[_0x41e119])):_0x321a50[_0x41e119]=_0x36f524[_0x41e119];

};
_0x6075b9['ig']['Class']['extend']=function(_0x459183){
function _0x3195f0(){
if(!_0x15b1d3){
if(this['staticInstantiate']){
var _0x583df4=this['staticInstantiate']['apply'](this,arguments);
if(_0x583df4)return _0x583df4;

}for(var _0x11eae1 in this)'object'==typeof this[_0x11eae1]&&(this[_0x11eae1]=ig['copy'](this[_0x11eae1]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x3a2a6c=this['prototype'];
_0x15b1d3=!0x0;
var _0x2809c6=new this();
_0x15b1d3=!0x1;
for(var _0x5a5a82 in _0x459183)_0x2809c6[_0x5a5a82]='function'==typeof _0x459183[_0x5a5a82]&&'function'==typeof _0x3a2a6c[_0x5a5a82]&&_0x332c0e['test'](_0x459183[_0x5a5a82])?function(_0x1f0d67,_0x1d61f7){
return function(){
var _0x93e4a9=this['parent'];
this['parent']=_0x3a2a6c[_0x1f0d67];
var _0x55aae3=_0x1d61f7['apply'](this,arguments);
this['parent']=_0x93e4a9;
return _0x55aae3;

};

}(_0x5a5a82,_0x459183[_0x5a5a82]):_0x459183[_0x5a5a82];
_0x3195f0['prototype']=_0x2809c6;
_0x3195f0['prototype']['constructor']=_0x3195f0;
_0x3195f0['extend']=_0x6075b9['ig']['Class']['extend'];
_0x3195f0['inject']=_0x5e7ed5;
_0x3195f0['classId']=_0x2809c6['classId']=++_0x131c59;
return _0x3195f0;

};
_0x6075b9['ImpactMixin']&&ig['merge'](ig,_0x6075b9['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x4b687f){
return ig['Image']['cache'][_0x4b687f]||null;

},'init':function(_0x440d00){
this['path']=_0x440d00;
this['load']();

},'load':function(_0x58797f){
this['loaded']?_0x58797f&&_0x58797f(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x58797f||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1;
this['data']=new Image();
this['data']['onload']=this['onload']['bind'](this);
this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'];
this['height']=this['data']['height'];
this['loaded']=!0x0;
0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']);
this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0;
this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x2d948d){
var _0x4a1125=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x3cd480=this['width']*_0x2d948d,_0x49b56a=this['height']*_0x2d948d,_0x38f742=ig['$new']('canvas');
_0x38f742['width']=_0x3cd480;
_0x38f742['height']=_0x49b56a;
for(var _0x158e62=_0x38f742['getContext']('2d'),_0x4686f5=_0x158e62['getImageData'](0x0,0x0,_0x3cd480,_0x49b56a),_0xb01338=0x0;
_0xb01338<_0x49b56a;
_0xb01338++)for(var _0x343322=0x0;
_0x343322<_0x3cd480;
_0x343322++){
var _0x5b5d85=0x4*(Math['floor'](_0xb01338/_0x2d948d)*this['width']+Math['floor'](_0x343322/_0x2d948d)),_0x2f74cd=0x4*(_0xb01338*_0x3cd480+_0x343322);
_0x4686f5['data'][_0x2f74cd]=_0x4a1125['data'][_0x5b5d85];
_0x4686f5['data'][_0x2f74cd+0x1]=_0x4a1125['data'][_0x5b5d85+0x1];
_0x4686f5['data'][_0x2f74cd+0x2]=_0x4a1125['data'][_0x5b5d85+0x2];
_0x4686f5['data'][_0x2f74cd+0x3]=_0x4a1125['data'][_0x5b5d85+0x3];

}_0x158e62['putImageData'](_0x4686f5,0x0,0x0);
this['data']=_0x38f742;

},'draw':function(_0x45c854,_0x53728a,_0x58dd28,_0xecee9,_0xbce2cd,_0x34ab9c){
if(this['loaded']){
var _0x36e8d9=ig['system']['scale'];
_0xbce2cd=(_0xbce2cd?_0xbce2cd:this['width'])*_0x36e8d9;
_0x34ab9c=(_0x34ab9c?_0x34ab9c:this['height'])*_0x36e8d9;
ig['system']['context']['drawImage'](this['data'],_0x58dd28?_0x58dd28*_0x36e8d9:0x0,_0xecee9?_0xecee9*_0x36e8d9:0x0,_0xbce2cd,_0x34ab9c,ig['system']['getDrawPos'](_0x45c854),ig['system']['getDrawPos'](_0x53728a),_0xbce2cd,_0x34ab9c);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x157c7f,_0xe6c9c5,_0x382d32,_0x5b5f85,_0x383031,_0xd9cff8,_0x335bfd){
_0x383031=_0x383031?_0x383031:_0x5b5f85;
if(this['loaded']&&!(_0x5b5f85>this['width']||_0x383031>this['height'])){
var _0x1ed013=ig['system']['scale'],_0x40f25b=Math['floor'](_0x5b5f85*_0x1ed013),_0x593454=Math['floor'](_0x383031*_0x1ed013),_0x5ea078=_0xd9cff8?-0x1:0x1,_0x3030a1=_0x335bfd?-0x1:0x1;
if(_0xd9cff8||_0x335bfd)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x5ea078,_0x3030a1);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x382d32*_0x5b5f85)%this['width']*_0x1ed013,Math['floor'](_0x382d32*_0x5b5f85/this['width'])*_0x383031*_0x1ed013,_0x40f25b,_0x593454,ig['system']['getDrawPos'](_0x157c7f)*_0x5ea078-(_0xd9cff8?_0x40f25b:0x0),ig['system']['getDrawPos'](_0xe6c9c5)*_0x3030a1-(_0x335bfd?_0x593454:0x0),_0x40f25b,_0x593454);
(_0xd9cff8||_0x335bfd)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x3563c3 in ig['Image']['cache'])ig['Image']['cache'][_0x3563c3]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4bcadb){
this['_loadMetrics'](this['data']);
this['parent'](_0x4bcadb);

},'widthForString':function(_0x1eb8ca){
if(-0x1!==_0x1eb8ca['indexOf']('\x0a')){
_0x1eb8ca=_0x1eb8ca['split']('\x0a');
for(var _0x3071c2=0x0,_0x4142ab=0x0;
_0x4142ab<_0x1eb8ca['length'];
_0x4142ab++)_0x3071c2=Math['max'](_0x3071c2,this['_widthForLine'](_0x1eb8ca[_0x4142ab]));
return _0x3071c2;

}return this['_widthForLine'](_0x1eb8ca);

},'_widthForLine':function(_0x51f8ba){
for(var _0x10ab8c=0x0,_0x234d2a=0x0;
_0x234d2a<_0x51f8ba['length'];
_0x234d2a++)_0x10ab8c+=this['widthMap'][_0x51f8ba['charCodeAt'](_0x234d2a)-this['firstChar']]+this['letterSpacing'];
return _0x10ab8c;

},'heightForString':function(_0x58975b){
return _0x58975b['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x153e3a,_0x541150,_0x2a5302,_0x1a45fb){
'string'!=typeof _0x153e3a&&(_0x153e3a=_0x153e3a['toString']());
if(-0x1!==_0x153e3a['indexOf']('\x0a')){
_0x153e3a=_0x153e3a['split']('\x0a');
for(var _0x29247d=this['height']+this['lineSpacing'],_0x13ff3e=0x0;
_0x13ff3e<_0x153e3a['length'];
_0x13ff3e++)this['draw'](_0x153e3a[_0x13ff3e],_0x541150,_0x2a5302+_0x13ff3e*_0x29247d,_0x1a45fb);

}else{
if(_0x1a45fb==ig['Font']['ALIGN']['RIGHT']||_0x1a45fb==ig['Font']['ALIGN']['CENTER'])_0x13ff3e=this['_widthForLine'](_0x153e3a),_0x541150-=_0x1a45fb==ig['Font']['ALIGN']['CENTER']?_0x13ff3e/0x2:_0x13ff3e;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x13ff3e=0x0;
_0x13ff3e<_0x153e3a['length'];
_0x13ff3e++)_0x1a45fb=_0x153e3a['charCodeAt'](_0x13ff3e),_0x541150+=this['_drawChar'](_0x1a45fb-this['firstChar'],_0x541150,_0x2a5302);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x153e3a['length'];

}
},'_drawChar':function(_0x485d9a,_0x187bee,_0x4b3dbc){
if(!this['loaded']||0x0>_0x485d9a||_0x485d9a>=this['indices']['length'])return 0x0;
var _0x12a88e=ig['system']['scale'],_0x482d6d=this['widthMap'][_0x485d9a]*_0x12a88e,_0x4c17fe=(this['height']-0x2)*_0x12a88e;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x485d9a]*_0x12a88e,0x0,_0x482d6d,_0x4c17fe,ig['system']['getDrawPos'](_0x187bee),ig['system']['getDrawPos'](_0x4b3dbc),_0x482d6d,_0x4c17fe);
return this['widthMap'][_0x485d9a]+this['letterSpacing'];

},'_loadMetrics':function(_0x9652d5){
this['height']=_0x9652d5['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x473ea1=ig['getImagePixels'](_0x9652d5,0x0,_0x9652d5['height']-0x1,_0x9652d5['width'],0x1),_0x103d5a=0x0,_0x5db40e=0x0,_0x381dac=0x0;
_0x381dac<_0x9652d5['width'];
_0x381dac++){
var _0x2d5821=0x4*_0x381dac+0x3;
0x7f<_0x473ea1['data'][_0x2d5821]?_0x5db40e++:0x80>_0x473ea1['data'][_0x2d5821]&&_0x5db40e&&(this['widthMap']['push'](_0x5db40e),this['indices']['push'](_0x381dac-_0x5db40e),_0x103d5a++,_0x5db40e=0x0);

}this['widthMap']['push'](_0x5db40e);
this['indices']['push'](_0x381dac-_0x5db40e);

}
});
ig['Font']['ALIGN']={
'LEFT':0x0,'RIGHT':0x1,'CENTER':0x2
};

});
ig['baked']=!0x0;
ig['module']('impact.sound')['defines'](function(){
ig['SoundManager']=ig['Class']['extend']({
'clips':{

},'volume':0x1,'format':null,'init':function(){
if(!ig['Sound']['enabled']||!window['Audio'])ig['Sound']['enabled']=!0x1;
else{
for(var _0x38128c=new Audio(),_0x49bff9=0x0;
_0x49bff9<ig['Sound']['use']['length'];
_0x49bff9++){
var _0x31d9c9=ig['Sound']['use'][_0x49bff9];
if(_0x38128c['canPlayType'](_0x31d9c9['mime'])){
this['format']=_0x31d9c9;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x4447e2,_0x1985fb,_0x3cba43){
var _0x1319be=ig['prefix']+_0x4447e2['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x4447e2]){
if(_0x1985fb&&this['clips'][_0x4447e2]['length']<ig['Sound']['channels'])for(_0x1985fb=this['clips'][_0x4447e2]['length'];
_0x1985fb<ig['Sound']['channels'];
_0x1985fb++){
var _0x37b33f=new Audio(_0x1319be);
_0x37b33f['load']();
this['clips'][_0x4447e2]['push'](_0x37b33f);

}return this['clips'][_0x4447e2][0x0];

}var _0x5ab71a=new Audio(_0x1319be);
_0x3cba43&&(_0x5ab71a['addEventListener']('canplaythrough',function _0x4d0a91(_0x446bdc){
_0x5ab71a['removeEventListener']('canplaythrough',_0x4d0a91,!0x1);
_0x3cba43(_0x4447e2,!0x0,_0x446bdc);

},!0x1),_0x5ab71a['addEventListener']('error',function(_0x525b75){
_0x3cba43(_0x4447e2,!0x1,_0x525b75);

},!0x1));
_0x5ab71a['preload']='auto';
_0x5ab71a['load']();
this['clips'][_0x4447e2]=[_0x5ab71a];
if(_0x1985fb)for(_0x1985fb=0x1;
_0x1985fb<ig['Sound']['channels'];
_0x1985fb++)_0x37b33f=new Audio(_0x1319be),_0x37b33f['load'](),this['clips'][_0x4447e2]['push'](_0x37b33f);
return _0x5ab71a;

},'get':function(_0x418a5d){
_0x418a5d=this['clips'][_0x418a5d];
for(var _0x163e25=0x0,_0x341646;
_0x341646=_0x418a5d[_0x163e25++];
)if(_0x341646['paused']||_0x341646['ended'])return _0x341646['ended']&&(_0x341646['currentTime']=0x0),_0x341646;
_0x418a5d[0x0]['pause']();
_0x418a5d[0x0]['currentTime']=0x0;
return _0x418a5d[0x0];

}
});
ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this);
Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x43848f,_0x5e2080){
if(ig['Sound']['enabled']){
var _0x5ab52a=ig['soundManager']['load'](_0x43848f instanceof ig['Sound']?_0x43848f['path']:_0x43848f,!0x1);
_0x5ab52a['loop']=this['_loop'];
_0x5ab52a['volume']=this['_volume'];
_0x5ab52a['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x5ab52a);
_0x5e2080&&(this['namedTracks'][_0x5e2080]=_0x5ab52a);
this['currentTrack']||(this['currentTrack']=_0x5ab52a);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x5a1090){
if(_0x5a1090&&this['namedTracks'][_0x5a1090])_0x5a1090=this['namedTracks'][_0x5a1090],_0x5a1090!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x5a1090);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2f95a1){
this['_loop']=_0x2f95a1;
for(var _0x1ca4c4 in this['tracks'])this['tracks'][_0x1ca4c4]['loop']=_0x2f95a1;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x576cb6){
this['_volume']=_0x576cb6['limit'](0x0,0x1);
for(var _0x23fa9e in this['tracks'])this['tracks'][_0x23fa9e]['volume']=this['_volume'];

},'fadeOut':function(_0x7566a0){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x7566a0),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3d2fab=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3d2fab?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3d2fab;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x1f1529,_0x551773){
this['path']=_0x1f1529;
this['multiChannel']=!0x1!==_0x551773;
this['load']();

},'load':function(_0x3a7add){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x3a7add):ig['addResource'](this):_0x3a7add&&_0x3a7add(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
});
ig['Sound']['FORMAT']={
'MP3':{
'ext':'mp3','mime':'audio/mpeg'
},'M4A':{
'ext':'m4a','mime':'audio/mp4;
\x20codecs=mp4a'
},'OGG':{
'ext':'ogg','mime':'audio/ogg;
\x20codecs=vorbis'
},'WEBM':{
'ext':'webm','mime':'audio/webm;
\x20codecs=vorbis'
},'CAF':{
'ext':'caf','mime':'audio/x-caf'
}
};
ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']];
ig['Sound']['channels']=0x4;
ig['Sound']['enabled']=!0x0;

});
ig['baked']=!0x0;
ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x11c7e1,_0x3e89ce){
this['gameClass']=_0x11c7e1;
this['resources']=_0x3e89ce;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x408e75=0x0;
_0x408e75<this['resources']['length'];
_0x408e75++)this['_unloaded']['push'](this['resources'][_0x408e75]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x198ca1=0x0;
_0x198ca1<this['resources']['length'];
_0x198ca1++)this['loadResource'](this['resources'][_0x198ca1]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x2ed87a){
_0x2ed87a['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x4d00e7,_0x452342){
if(_0x452342)this['_unloaded']['erase'](_0x4d00e7);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x4d00e7;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x14bbb3){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x14bbb3||0x0;

},'set':function(_0x5d8fc1){
this['target']=_0x5d8fc1||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x53d760=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x53d760;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
});
ig['Timer']['_last']=0x0;
ig['Timer']['time']=Number['MIN_VALUE'];
ig['Timer']['timeScale']=0x1;
ig['Timer']['maxStep']=0.05;
ig['Timer']['step']=function(){
var _0x18df0b=Date['now']();
ig['Timer']['time']+=Math['min']((_0x18df0b-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x18df0b;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x16a7bb,_0x150bdb,_0x41fa42,_0x4492a5,_0x693e38){
this['fps']=_0x150bdb;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x16a7bb);
this['resize'](_0x41fa42,_0x4492a5,_0x693e38);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x504fc8,_0x2bff15,_0x8b7cfa){
this['width']=_0x504fc8;
this['height']=_0x2bff15;
this['scale']=_0x8b7cfa||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x68e52c){
this['running']?this['newGameClass']=_0x68e52c:this['setGameNow'](_0x68e52c);

},'setGameNow':function(_0x2e2559){
ig['game']=new _0x2e2559();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x749b7f){
if('function'==typeof _0x749b7f['run'])this['delegate']=_0x749b7f,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x423eb9){
this['context']['fillStyle']=_0x423eb9;
this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step']();
this['tick']=this['clock']['tick']();
this['delegate']['run']();
ig['input']['clearPressed']();
this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
});
ig['System']['DRAW']={
'AUTHENTIC':function(_0x54404c){
return Math['round'](_0x54404c)*this['scale'];

},'SMOOTH':function(_0x23dbac){
return Math['round'](_0x23dbac*this['scale']);

},'SUBPIXEL':function(_0x4f9022){
return _0x4f9022*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x48ff47,_0x4246e5){
ig['setVendorAttribute'](_0x4246e5,'imageSmoothingEnabled',!0x1);
_0x48ff47['style']['imageRendering']='-moz-crisp-edges';
_0x48ff47['style']['imageRendering']='-o-crisp-edges';
_0x48ff47['style']['imageRendering']='-webkit-optimize-contrast';
_0x48ff47['style']['imageRendering']='crisp-edges';
_0x48ff47['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2b69fd,_0x3d046a){
ig['setVendorAttribute'](_0x3d046a,'imageSmoothingEnabled',!0x0);
_0x2b69fd['style']['imageRendering']='';
_0x2b69fd['style']['msInterpolationMode']='';

}
};
ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH'];

});
ig['baked']=!0x0;
ig['module']('impact.input')['defines'](function(){
ig['KEY']={
'MOUSE1':-0x1,'MOUSE2':-0x3,'MWHEEL_UP':-0x4,'MWHEEL_DOWN':-0x5,'BACKSPACE':0x8,'TAB':0x9,'ENTER':0xd,'PAUSE':0x13,'CAPS':0x14,'ESC':0x1b,'SPACE':0x20,'PAGE_UP':0x21,'PAGE_DOWN':0x22,'END':0x23,'HOME':0x24,'LEFT_ARROW':0x25,'UP_ARROW':0x26,'RIGHT_ARROW':0x27,'DOWN_ARROW':0x28,'INSERT':0x2d,'DELETE':0x2e,'_0':0x30,'_1':0x31,'_2':0x32,'_3':0x33,'_4':0x34,'_5':0x35,'_6':0x36,'_7':0x37,'_8':0x38,'_9':0x39,'A':0x41,'B':0x42,'C':0x43,'D':0x44,'E':0x45,'F':0x46,'G':0x47,'H':0x48,'I':0x49,'J':0x4a,'K':0x4b,'L':0x4c,'M':0x4d,'N':0x4e,'O':0x4f,'P':0x50,'Q':0x51,'R':0x52,'S':0x53,'T':0x54,'U':0x55,'V':0x56,'W':0x57,'X':0x58,'Y':0x59,'Z':0x5a,'NUMPAD_0':0x60,'NUMPAD_1':0x61,'NUMPAD_2':0x62,'NUMPAD_3':0x63,'NUMPAD_4':0x64,'NUMPAD_5':0x65,'NUMPAD_6':0x66,'NUMPAD_7':0x67,'NUMPAD_8':0x68,'NUMPAD_9':0x69,'MULTIPLY':0x6a,'ADD':0x6b,'SUBSTRACT':0x6d,'DECIMAL':0x6e,'DIVIDE':0x6f,'F1':0x70,'F2':0x71,'F3':0x72,'F4':0x73,'F5':0x74,'F6':0x75,'F7':0x76,'F8':0x77,'F9':0x78,'F10':0x79,'F11':0x7a,'F12':0x7b,'SHIFT':0x10,'CTRL':0x11,'ALT':0x12,'PLUS':0xbb,'COMMA':0xbc,'MINUS':0xbd,'PERIOD':0xbe
};
ig['Input']=ig['Class']['extend']({
'bindings':{

},'actions':{

},'presses':{

},'locks':{

},'delayedKeyup':{

},'isUsingMouse':!0x1,'isUsingKeyboard':!0x1,'isUsingAccelerometer':!0x1,'mouse':{
'x':0x0,'y':0x0
},'accel':{
'x':0x0,'y':0x0,'z':0x0
},'initMouse':function(){
if(!this['isUsingMouse']){
this['isUsingMouse']=!0x0;
var _0x26c73b=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x26c73b,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x26c73b,!0x1);
ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1);
ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x4d97bc){
var _0x55e32a=this['bindings'][0x0<(_0x4d97bc['wheelDelta']?_0x4d97bc['wheelDelta']:-0x1*_0x4d97bc['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x55e32a&&(this['actions'][_0x55e32a]=!0x0,this['presses'][_0x55e32a]=!0x0,this['delayedKeyup'][_0x55e32a]=!0x0,_0x4d97bc['stopPropagation'](),_0x4d97bc['preventDefault']());

},'mousemove':function(_0x47fe3b){
var _0x2fe0c0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
ig['ua']['mobile']&&(_0x2fe0c0=ig['system']['realWidth']);
var _0x2fe0c0=ig['system']['scale']*(_0x2fe0c0/ ig['system']['realWidth']),_0x355dd2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x355dd2=ig['system']['canvas']['getBoundingClientRect']());
_0x47fe3b=_0x47fe3b['touches']?_0x47fe3b['touches'][0x0]:_0x47fe3b;
this['mouse']['x']=(_0x47fe3b['clientX']-_0x355dd2['left'])/_0x2fe0c0;
this['mouse']['y']=(_0x47fe3b['clientY']-_0x355dd2['top'])/_0x2fe0c0;

},'contextmenu':function(_0x4c4187){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x4c4187['stopPropagation'](),_0x4c4187['preventDefault']());

},'keydown':function(_0x155a9d){
var _0x1adced=_0x155a9d['target']['tagName'];
if(!('INPUT'==_0x1adced||'TEXTAREA'==_0x1adced))if(_0x1adced='keydown'==_0x155a9d['type']?_0x155a9d['keyCode']:0x2==_0x155a9d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x155a9d['type']||'mousedown'==_0x155a9d['type'])&&this['mousemove'](_0x155a9d),_0x1adced=this['bindings'][_0x1adced])this['actions'][_0x1adced]=!0x0,this['locks'][_0x1adced]||(this['presses'][_0x1adced]=!0x0,this['locks'][_0x1adced]=!0x0),_0x155a9d['stopPropagation'](),_0x155a9d['preventDefault']();

},'keyup':function(_0x137105){
var _0x4c7250=_0x137105['target']['tagName'];
if(!('INPUT'==_0x4c7250||'TEXTAREA'==_0x4c7250))if(_0x4c7250=this['bindings']['keyup'==_0x137105['type']?_0x137105['keyCode']:0x2==_0x137105['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x4c7250]=!0x0,_0x137105['stopPropagation'](),_0x137105['preventDefault']();

},'devicemotion':function(_0x35109a){
this['accel']=_0x35109a['accelerationIncludingGravity'];

},'bind':function(_0x3c0afa,_0x36cbdc){
0x0>_0x3c0afa?this['initMouse']():0x0<_0x3c0afa&&this['initKeyboard']();
this['bindings'][_0x3c0afa]=_0x36cbdc;

},'bindTouch':function(_0x51c1f0,_0x3896d9){
var _0x1ede9d=ig['$'](_0x51c1f0),_0x2631c5=this;
_0x1ede9d['addEventListener']('touchstart',function(_0x38045f){
_0x2631c5['touchStart'](_0x38045f,_0x3896d9);

},!0x1);
_0x1ede9d['addEventListener']('touchend',function(_0x341fa7){
_0x2631c5['touchEnd'](_0x341fa7,_0x3896d9);

},!0x1);
_0x1ede9d['addEventListener']('MSPointerDown',function(_0x3e8289){
_0x2631c5['touchStart'](_0x3e8289,_0x3896d9);

},!0x1);
_0x1ede9d['addEventListener']('MSPointerUp',function(_0x43d876){
_0x2631c5['touchEnd'](_0x43d876,_0x3896d9);

},!0x1);

},'unbind':function(_0x1c48de){
this['delayedKeyup'][this['bindings'][_0x1c48de]]=!0x0;
this['bindings'][_0x1c48de]=null;

},'unbindAll':function(){
this['bindings']={

};
this['actions']={

};
this['presses']={

};
this['locks']={

};
this['delayedKeyup']={

};

},'state':function(_0x401cb6){
return this['actions'][_0x401cb6];

},'pressed':function(_0x1cae89){
return this['presses'][_0x1cae89];

},'released':function(_0x1cdc49){
return!!this['delayedKeyup'][_0x1cdc49];

},'clearPressed':function(){
for(var _0x4078ec in this['delayedKeyup'])this['actions'][_0x4078ec]=!0x1,this['locks'][_0x4078ec]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x4bee8f,_0x3a075d){
this['actions'][_0x3a075d]=!0x0;
this['presses'][_0x3a075d]=!0x0;
_0x4bee8f['stopPropagation']();
_0x4bee8f['preventDefault']();
return!0x1;

},'touchEnd':function(_0x39f8c9,_0x5b9a73){
this['delayedKeyup'][_0x5b9a73]=!0x0;
_0x39f8c9['stopPropagation']();
_0x39f8c9['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5486a3,_0x1d1050,_0xd802,_0x368568,_0x8319b2,_0x43b1f3,_0x2d6c44){
ig['system']=new ig['System'](_0x5486a3,_0xd802,_0x368568,_0x8319b2,_0x43b1f3||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x2d6c44||ig['Loader'])(_0x1d1050,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x11cbc2,_0x538170,_0xe9eba5){
this['width']=_0x538170;
this['height']=_0xe9eba5;
this['image']=new ig['Image'](_0x11cbc2);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0xe47844,_0x4f9891,_0x34aeb6,_0x15c350){
this['sheet']=_0xe47844;
this['pivot']={
'x':_0xe47844['width']/0x2,'y':_0xe47844['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x4f9891;
this['sequence']=_0x34aeb6;
this['stop']=!!_0x15c350;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x1fc8fc){
this['timer']['set'](this['frameTime']*-_0x1fc8fc-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x2a7f4d=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x2a7f4d/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x2a7f4d%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0xd7554,_0x51498a){
var _0x10aebc=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0xd7554>ig['system']['width']||_0x51498a>ig['system']['height']||(0x0>_0xd7554+_0x10aebc||0x0>_0x51498a+_0x10aebc)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0xd7554,_0x51498a,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0xd7554+this['pivot']['x']),ig['system']['getDrawPos'](_0x51498a+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('impact.entity')['requires']('impact.animation','impact.impact')['defines'](function(){
ig['Entity']=ig['Class']['extend']({
'id':0x0,'settings':{

},'size':{
'x':0x10,'y':0x10
},'offset':{
'x':0x0,'y':0x0
},'pos':{
'x':0x0,'y':0x0
},'last':{
'x':0x0,'y':0x0
},'vel':{
'x':0x0,'y':0x0
},'accel':{
'x':0x0,'y':0x0
},'friction':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0x64,'y':0x64
},'zIndex':0x0,'gravityFactor':0x1,'standing':!0x1,'bounciness':0x0,'minBounceVelocity':0x28,'anims':{

},'animSheet':null,'currentAnim':null,'health':0xa,'type':0x0,'checkAgainst':0x0,'collides':0x0,'_killed':!0x1,'slopeStanding':{
'min':0x2c['toRad'](),'max':0x88['toRad']()
},'init':function(_0x40b3fe,_0x2ec2f3,_0x3069db){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x40b3fe;
this['pos']['y']=this['last']['y']=_0x2ec2f3;
ig['merge'](this,_0x3069db);

},'reset':function(_0x408866,_0x5b5f2b,_0x400d4c){
var _0x3b2abb=this['constructor']['prototype'];
this['pos']['x']=_0x408866;
this['pos']['y']=_0x5b5f2b;
this['last']['x']=_0x408866;
this['last']['y']=_0x5b5f2b;
this['vel']['x']=_0x3b2abb['vel']['x'];
this['vel']['y']=_0x3b2abb['vel']['y'];
this['accel']['x']=_0x3b2abb['accel']['x'];
this['accel']['y']=_0x3b2abb['accel']['y'];
this['health']=_0x3b2abb['health'];
this['_killed']=_0x3b2abb['_killed'];
this['standing']=_0x3b2abb['standing'];
this['type']=_0x3b2abb['type'];
this['checkAgainst']=_0x3b2abb['checkAgainst'];
this['collides']=_0x3b2abb['collides'];
ig['merge'](this,_0x400d4c);

},'addAnim':function(_0x24f8d8,_0x1da2fb,_0x37b282,_0x6c2574){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x24f8d8+'\x20to.';
_0x1da2fb=new ig['Animation'](this['animSheet'],_0x1da2fb,_0x37b282,_0x6c2574);
this['anims'][_0x24f8d8]=_0x1da2fb;
this['currentAnim']||(this['currentAnim']=_0x1da2fb);
return _0x1da2fb;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x2e230e=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x2e230e);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x1b5662,_0x494bf6,_0x73dd2b,_0x2e62a5){
return _0x494bf6?(_0x1b5662+_0x494bf6*ig['system']['tick'])['limit'](-_0x2e62a5,_0x2e62a5):_0x73dd2b?(_0x494bf6=_0x73dd2b*ig['system']['tick'],0x0<_0x1b5662-_0x494bf6?_0x1b5662-_0x494bf6:0x0>_0x1b5662+_0x494bf6?_0x1b5662+_0x494bf6:0x0):_0x1b5662['limit'](-_0x2e62a5,_0x2e62a5);

},'handleMovementTrace':function(_0x132d0e){
this['standing']=!0x1;
_0x132d0e['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x132d0e['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x132d0e['collision']['slope']){
var _0x55a8d8=_0x132d0e['collision']['slope'];
if(0x0<this['bounciness']){
var _0x29a380=this['vel']['x']*_0x55a8d8['nx']+this['vel']['y']*_0x55a8d8['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x55a8d8['nx']*_0x29a380)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x55a8d8['ny']*_0x29a380)*this['bounciness'];

}else _0x29a380=(this['vel']['x']*_0x55a8d8['x']+this['vel']['y']*_0x55a8d8['y'])/(_0x55a8d8['x']*_0x55a8d8['x']+_0x55a8d8['y']*_0x55a8d8['y']),this['vel']['x']=_0x55a8d8['x']*_0x29a380,this['vel']['y']=_0x55a8d8['y']*_0x29a380,_0x55a8d8=Math['atan2'](_0x55a8d8['x'],_0x55a8d8['y']),_0x55a8d8>this['slopeStanding']['min']&&_0x55a8d8<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x132d0e['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x2f2307){
this['health']-=_0x2f2307;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x42a154){
return!(this['pos']['x']>=_0x42a154['pos']['x']+_0x42a154['size']['x']||this['pos']['x']+this['size']['x']<=_0x42a154['pos']['x']||this['pos']['y']>=_0x42a154['pos']['y']+_0x42a154['size']['y']||this['pos']['y']+this['size']['y']<=_0x42a154['pos']['y']);

},'distanceTo':function(_0x438400){
var _0x4f6280=this['pos']['x']+this['size']['x']/0x2-(_0x438400['pos']['x']+_0x438400['size']['x']/0x2);
_0x438400=this['pos']['y']+this['size']['y']/0x2-(_0x438400['pos']['y']+_0x438400['size']['y']/0x2);
return Math['sqrt'](_0x4f6280*_0x4f6280+_0x438400*_0x438400);

},'angleTo':function(_0x1d781a){
return Math['atan2'](_0x1d781a['pos']['y']+_0x1d781a['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x1d781a['pos']['x']+_0x1d781a['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
});
ig['Entity']['_lastId']=0x0;
ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
};
ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
};
ig['Entity']['checkPair']=function(_0x568c28,_0x50e20){
_0x568c28['checkAgainst']&_0x50e20['type']&&_0x568c28['check'](_0x50e20);
_0x50e20['checkAgainst']&_0x568c28['type']&&_0x50e20['check'](_0x568c28);
_0x568c28['collides']&&_0x50e20['collides']&&_0x568c28['collides']+_0x50e20['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x568c28,_0x50e20);

};
ig['Entity']['solveCollision']=function(_0x4a803a,_0x4a25a0){
var _0x3d8a5a=null;
if(_0x4a803a['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4a25a0['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3d8a5a=_0x4a803a;
else if(_0x4a25a0['collides']==ig['Entity']['COLLIDES']['LITE']||_0x4a803a['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x3d8a5a=_0x4a25a0;
_0x4a803a['last']['x']+_0x4a803a['size']['x']>_0x4a25a0['last']['x']&&_0x4a803a['last']['x']<_0x4a25a0['last']['x']+_0x4a25a0['size']['x']?(_0x4a803a['last']['y']<_0x4a25a0['last']['y']?ig['Entity']['seperateOnYAxis'](_0x4a803a,_0x4a25a0,_0x3d8a5a):ig['Entity']['seperateOnYAxis'](_0x4a25a0,_0x4a803a,_0x3d8a5a),_0x4a803a['collideWith'](_0x4a25a0,'y'),_0x4a25a0['collideWith'](_0x4a803a,'y')):_0x4a803a['last']['y']+_0x4a803a['size']['y']>_0x4a25a0['last']['y']&&_0x4a803a['last']['y']<_0x4a25a0['last']['y']+_0x4a25a0['size']['y']&&(_0x4a803a['last']['x']<_0x4a25a0['last']['x']?ig['Entity']['seperateOnXAxis'](_0x4a803a,_0x4a25a0,_0x3d8a5a):ig['Entity']['seperateOnXAxis'](_0x4a25a0,_0x4a803a,_0x3d8a5a),_0x4a803a['collideWith'](_0x4a25a0,'x'),_0x4a25a0['collideWith'](_0x4a803a,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x2832c1,_0x4d341a,_0x42d016){
var _0x423882=_0x2832c1['pos']['x']+_0x2832c1['size']['x']-_0x4d341a['pos']['x'];
_0x42d016?(_0x42d016['vel']['x']=-_0x42d016['vel']['x']*_0x42d016['bounciness']+(_0x2832c1===_0x42d016?_0x4d341a:_0x2832c1)['vel']['x'],_0x4d341a=ig['game']['collisionMap']['trace'](_0x42d016['pos']['x'],_0x42d016['pos']['y'],_0x42d016==_0x2832c1?-_0x423882:_0x423882,0x0,_0x42d016['size']['x'],_0x42d016['size']['y']),_0x42d016['pos']['x']=_0x4d341a['pos']['x']):(_0x42d016=(_0x2832c1['vel']['x']-_0x4d341a['vel']['x'])/0x2,_0x2832c1['vel']['x']=-_0x42d016,_0x4d341a['vel']['x']=_0x42d016,_0x42d016=ig['game']['collisionMap']['trace'](_0x2832c1['pos']['x'],_0x2832c1['pos']['y'],-_0x423882/0x2,0x0,_0x2832c1['size']['x'],_0x2832c1['size']['y']),_0x2832c1['pos']['x']=Math['floor'](_0x42d016['pos']['x']),_0x2832c1=ig['game']['collisionMap']['trace'](_0x4d341a['pos']['x'],_0x4d341a['pos']['y'],_0x423882/0x2,0x0,_0x4d341a['size']['x'],_0x4d341a['size']['y']),_0x4d341a['pos']['x']=Math['ceil'](_0x2832c1['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x396f6a,_0x141702,_0x23e93f){
var _0x2b064d=_0x396f6a['pos']['y']+_0x396f6a['size']['y']-_0x141702['pos']['y'];
if(_0x23e93f){
_0x141702=_0x396f6a===_0x23e93f?_0x141702:_0x396f6a;
_0x23e93f['vel']['y']=-_0x23e93f['vel']['y']*_0x23e93f['bounciness']+_0x141702['vel']['y'];
var _0x2c74e9=0x0;
_0x23e93f==_0x396f6a&&Math['abs'](_0x23e93f['vel']['y']-_0x141702['vel']['y'])<_0x23e93f['minBounceVelocity']&&(_0x23e93f['standing']=!0x0,_0x2c74e9=_0x141702['vel']['x']*ig['system']['tick']);
_0x396f6a=ig['game']['collisionMap']['trace'](_0x23e93f['pos']['x'],_0x23e93f['pos']['y'],_0x2c74e9,_0x23e93f==_0x396f6a?-_0x2b064d:_0x2b064d,_0x23e93f['size']['x'],_0x23e93f['size']['y']);
_0x23e93f['pos']['y']=_0x396f6a['pos']['y'];
_0x23e93f['pos']['x']=_0x396f6a['pos']['x'];

}else ig['game']['gravity']&&(_0x141702['standing']||0x0<_0x396f6a['vel']['y'])?(_0x23e93f=ig['game']['collisionMap']['trace'](_0x396f6a['pos']['x'],_0x396f6a['pos']['y'],0x0,-(_0x396f6a['pos']['y']+_0x396f6a['size']['y']-_0x141702['pos']['y']),_0x396f6a['size']['x'],_0x396f6a['size']['y']),_0x396f6a['pos']['y']=_0x23e93f['pos']['y'],0x0<_0x396f6a['bounciness']&&_0x396f6a['vel']['y']>_0x396f6a['minBounceVelocity']?_0x396f6a['vel']['y']*=-_0x396f6a['bounciness']:(_0x396f6a['standing']=!0x0,_0x396f6a['vel']['y']=0x0)):(_0x23e93f=(_0x396f6a['vel']['y']-_0x141702['vel']['y'])/0x2,_0x396f6a['vel']['y']=-_0x23e93f,_0x141702['vel']['y']=_0x23e93f,_0x2c74e9=_0x141702['vel']['x']*ig['system']['tick'],_0x23e93f=ig['game']['collisionMap']['trace'](_0x396f6a['pos']['x'],_0x396f6a['pos']['y'],_0x2c74e9,-_0x2b064d/0x2,_0x396f6a['size']['x'],_0x396f6a['size']['y']),_0x396f6a['pos']['y']=_0x23e93f['pos']['y'],_0x396f6a=ig['game']['collisionMap']['trace'](_0x141702['pos']['x'],_0x141702['pos']['y'],0x0,_0x2b064d/0x2,_0x141702['size']['x'],_0x141702['size']['y']),_0x141702['pos']['y']=_0x396f6a['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x12c170,_0x3b2fc1){
this['tilesize']=_0x12c170;
this['data']=_0x3b2fc1;
this['height']=_0x3b2fc1['length'];
this['width']=_0x3b2fc1[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x24a07c,_0x3902ec){
var _0x2e1b55=Math['floor'](_0x24a07c/this['tilesize']),_0x2f5c17=Math['floor'](_0x3902ec/this['tilesize']);
return 0x0<=_0x2e1b55&&_0x2e1b55<this['width']&&0x0<=_0x2f5c17&&_0x2f5c17<this['height']?this['data'][_0x2f5c17][_0x2e1b55]:0x0;

},'setTile':function(_0x2d4f0f,_0xf7118,_0x34187a){
_0x2d4f0f=Math['floor'](_0x2d4f0f/this['tilesize']);
_0xf7118=Math['floor'](_0xf7118/this['tilesize']);
0x0<=_0x2d4f0f&&_0x2d4f0f<this['width']&&0x0<=_0xf7118&&_0xf7118<this['height']&&(this['data'][_0xf7118][_0x2d4f0f]=_0x34187a);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x1e1dc5,_0x257b37,_0x10165d){
this['parent'](_0x1e1dc5,_0x257b37);
this['tiledef']=_0x10165d||ig['CollisionMap']['defaultTileDef'];
for(var _0x144e0e in this['tiledef'])_0x144e0e|0x0>this['lastSlope']&&(this['lastSlope']=_0x144e0e|0x0);

},'trace':function(_0x352960,_0x5d76de,_0x4e6f4c,_0xfcf9d6,_0x3fd313,_0x2051ef){
var _0x212a2f={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x352960,'y':_0x5d76de
},'tile':{
'x':0x0,'y':0x0
}
},_0x1a723a=Math['ceil'](Math['max'](Math['abs'](_0x4e6f4c),Math['abs'](_0xfcf9d6))/this['tilesize']);
if(0x1<_0x1a723a)for(var _0x3bebea=_0x4e6f4c/_0x1a723a,_0x4a629d=_0xfcf9d6/_0x1a723a,_0x41e15e=0x0;
_0x41e15e<_0x1a723a&&(_0x3bebea||_0x4a629d)&&!(this['_traceStep'](_0x212a2f,_0x352960,_0x5d76de,_0x3bebea,_0x4a629d,_0x3fd313,_0x2051ef,_0x4e6f4c,_0xfcf9d6,_0x41e15e),_0x352960=_0x212a2f['pos']['x'],_0x5d76de=_0x212a2f['pos']['y'],_0x212a2f['collision']['x']&&(_0x4e6f4c=_0x3bebea=0x0),_0x212a2f['collision']['y']&&(_0xfcf9d6=_0x4a629d=0x0),_0x212a2f['collision']['slope']);
_0x41e15e++);
else this['_traceStep'](_0x212a2f,_0x352960,_0x5d76de,_0x4e6f4c,_0xfcf9d6,_0x3fd313,_0x2051ef,_0x4e6f4c,_0xfcf9d6,0x0);
return _0x212a2f;

},'_traceStep':function(_0x51f34e,_0x51e96c,_0x3e33ce,_0x3c52e4,_0x225a54,_0x57c095,_0x28c62e,_0x336cc0,_0x5db6e1,_0x24f000){
_0x51f34e['pos']['x']+=_0x3c52e4;
_0x51f34e['pos']['y']+=_0x225a54;
var _0xb9d718=0x0;
if(_0x3c52e4){
var _0x4e6674=0x0<_0x3c52e4?_0x57c095:0x0,_0x592e9c=0x0>_0x3c52e4?this['tilesize']:0x0,_0xb9d718=Math['max'](Math['floor'](_0x3e33ce/this['tilesize']),0x0),_0x18dffd=Math['min'](Math['ceil']((_0x3e33ce+_0x28c62e)/this['tilesize']),this['height']);
_0x3c52e4=Math['floor']((_0x51f34e['pos']['x']+_0x4e6674)/this['tilesize']);
var _0x597db5=Math['floor']((_0x51e96c+_0x4e6674)/this['tilesize']);
if(0x0<_0x24f000||_0x3c52e4==_0x597db5||0x0>_0x597db5||_0x597db5>=this['width'])_0x597db5=-0x1;
if(0x0<=_0x3c52e4&&_0x3c52e4<this['width'])for(var _0x22e503=_0xb9d718;
_0x22e503<_0x18dffd&&!(-0x1!=_0x597db5&&(_0xb9d718=this['data'][_0x22e503][_0x597db5],0x1<_0xb9d718&&_0xb9d718<=this['lastSlope']&&this['_checkTileDef'](_0x51f34e,_0xb9d718,_0x51e96c,_0x3e33ce,_0x336cc0,_0x5db6e1,_0x57c095,_0x28c62e,_0x597db5,_0x22e503)));
_0x22e503++)if(_0xb9d718=this['data'][_0x22e503][_0x3c52e4],0x1==_0xb9d718||_0xb9d718>this['lastSlope']||0x1<_0xb9d718&&this['_checkTileDef'](_0x51f34e,_0xb9d718,_0x51e96c,_0x3e33ce,_0x336cc0,_0x5db6e1,_0x57c095,_0x28c62e,_0x3c52e4,_0x22e503)){
if(0x1<_0xb9d718&&_0xb9d718<=this['lastSlope']&&_0x51f34e['collision']['slope'])break;
_0x51f34e['collision']['x']=!0x0;
_0x51f34e['tile']['x']=_0xb9d718;
_0x51e96c=_0x51f34e['pos']['x']=_0x3c52e4*this['tilesize']-_0x4e6674+_0x592e9c;
_0x336cc0=0x0;
break;

}
}if(_0x225a54){
_0x4e6674=0x0<_0x225a54?_0x28c62e:0x0;
_0x225a54=0x0>_0x225a54?this['tilesize']:0x0;
_0xb9d718=Math['max'](Math['floor'](_0x51f34e['pos']['x']/this['tilesize']),0x0);
_0x592e9c=Math['min'](Math['ceil']((_0x51f34e['pos']['x']+_0x57c095)/this['tilesize']),this['width']);
_0x22e503=Math['floor']((_0x51f34e['pos']['y']+_0x4e6674)/this['tilesize']);
_0x18dffd=Math['floor']((_0x3e33ce+_0x4e6674)/this['tilesize']);
if(0x0<_0x24f000||_0x22e503==_0x18dffd||0x0>_0x18dffd||_0x18dffd>=this['height'])_0x18dffd=-0x1;
if(0x0<=_0x22e503&&_0x22e503<this['height'])for(_0x3c52e4=_0xb9d718;
_0x3c52e4<_0x592e9c&&!(-0x1!=_0x18dffd&&(_0xb9d718=this['data'][_0x18dffd][_0x3c52e4],0x1<_0xb9d718&&_0xb9d718<=this['lastSlope']&&this['_checkTileDef'](_0x51f34e,_0xb9d718,_0x51e96c,_0x3e33ce,_0x336cc0,_0x5db6e1,_0x57c095,_0x28c62e,_0x3c52e4,_0x18dffd)));
_0x3c52e4++)if(_0xb9d718=this['data'][_0x22e503][_0x3c52e4],0x1==_0xb9d718||_0xb9d718>this['lastSlope']||0x1<_0xb9d718&&this['_checkTileDef'](_0x51f34e,_0xb9d718,_0x51e96c,_0x3e33ce,_0x336cc0,_0x5db6e1,_0x57c095,_0x28c62e,_0x3c52e4,_0x22e503)){
if(0x1<_0xb9d718&&_0xb9d718<=this['lastSlope']&&_0x51f34e['collision']['slope'])break;
_0x51f34e['collision']['y']=!0x0;
_0x51f34e['tile']['y']=_0xb9d718;
_0x51f34e['pos']['y']=_0x22e503*this['tilesize']-_0x4e6674+_0x225a54;
break;

}
}
},'_checkTileDef':function(_0x52a48e,_0x3b83a,_0xefde4d,_0x3f6e82,_0x30ad08,_0x20cb54,_0x3943b6,_0x5d7a2f,_0x5cf506,_0x3d5a11){
var _0x1d530b=this['tiledef'][_0x3b83a];
if(!_0x1d530b)return!0x1;
_0x3b83a=(_0x1d530b[0x2]-_0x1d530b[0x0])*this['tilesize'];
var _0x519b84=(_0x1d530b[0x3]-_0x1d530b[0x1])*this['tilesize'],_0x57e48e=_0x1d530b[0x4];
_0x3943b6=_0xefde4d+_0x30ad08+(0x0>_0x519b84?_0x3943b6:0x0)-(_0x5cf506+_0x1d530b[0x0])*this['tilesize'];
_0x5d7a2f=_0x3f6e82+_0x20cb54+(0x0<_0x3b83a?_0x5d7a2f:0x0)-(_0x3d5a11+_0x1d530b[0x1])*this['tilesize'];
if(0x0<_0x3b83a*_0x5d7a2f-_0x519b84*_0x3943b6){
if(0x0>_0x30ad08*-_0x519b84+_0x20cb54*_0x3b83a)return _0x57e48e;
_0x5cf506=Math['sqrt'](_0x3b83a*_0x3b83a+_0x519b84*_0x519b84);
_0x3d5a11=_0x519b84/_0x5cf506;
_0x5cf506=-_0x3b83a/_0x5cf506;
var _0xf78283=_0x3943b6*_0x3d5a11+_0x5d7a2f*_0x5cf506,_0x1d530b=_0x3d5a11*_0xf78283,_0xf78283=_0x5cf506*_0xf78283;
if(_0x1d530b*_0x1d530b+_0xf78283*_0xf78283>=_0x30ad08*_0x30ad08+_0x20cb54*_0x20cb54)return _0x57e48e||0.5>_0x3b83a*(_0x5d7a2f-_0x20cb54)-_0x519b84*(_0x3943b6-_0x30ad08);
_0x52a48e['pos']['x']=_0xefde4d+_0x30ad08-_0x1d530b;
_0x52a48e['pos']['y']=_0x3f6e82+_0x20cb54-_0xf78283;
_0x52a48e['collision']['slope']={
'x':_0x3b83a,'y':_0x519b84,'nx':_0x3d5a11,'ny':_0x5cf506
};
return!0x0;

}return!0x1;

}
});
var _0xcc03d1=0x1/0x3,_0x52c581=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x52c581,!0x0],6:[0x0,_0x52c581,0x1,_0xcc03d1,!0x0],7:[0x0,_0xcc03d1,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x52c581,0x1,0x1,0x0,!0x0],43:[_0xcc03d1,0x1,_0x52c581,0x0,!0x0],54:[0x0,0x1,_0xcc03d1,0x0,!0x0],27:[0x0,0x0,0x1,_0xcc03d1,!0x0],28:[0x0,_0xcc03d1,0x1,_0x52c581,!0x0],29:[0x0,_0x52c581,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0xcc03d1,0x1,!0x0],44:[_0xcc03d1,0x0,_0x52c581,0x1,!0x0],55:[_0x52c581,0x0,0x1,0x1,!0x0],16:[0x1,_0xcc03d1,0x0,0x0,!0x0],17:[0x1,_0x52c581,0x0,_0xcc03d1,!0x0],18:[0x1,0x1,0x0,_0x52c581,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0xcc03d1,0x1,0x0,0x0,!0x0],41:[_0x52c581,0x1,_0xcc03d1,0x0,!0x0],52:[0x1,0x1,_0x52c581,0x0,!0x0],38:[0x1,_0x52c581,0x0,0x1,!0x0],39:[0x1,_0xcc03d1,0x0,_0x52c581,!0x0],40:[0x1,0x0,0x0,_0xcc03d1,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x52c581,0x1,!0x0],42:[_0x52c581,0x0,_0xcc03d1,0x1,!0x0],53:[_0xcc03d1,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x21eaef,_0x46b9ca,_0x3148c6,_0x212deb){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x21eaef+_0x3148c6,'y':_0x46b9ca+_0x212deb
},'tile':{
'x':0x0,'y':0x0
}
};

}
};

});
ig['baked']=!0x0;
ig['module']('impact.background-map')['requires']('impact.map','impact.image')['defines'](function(){
ig['BackgroundMap']=ig['Map']['extend']({
'tiles':null,'scroll':{
'x':0x0,'y':0x0
},'distance':0x1,'repeat':!0x1,'tilesetName':'','foreground':!0x1,'enabled':!0x0,'preRender':!0x1,'preRenderedChunks':null,'chunkSize':0x200,'debugChunks':!0x1,'anims':{

},'init':function(_0x5a8fdc,_0x53a5af,_0x26005c){
this['parent'](_0x5a8fdc,_0x53a5af);
this['setTileset'](_0x26005c);

},'setTileset':function(_0x2ffd08){
this['tilesetName']=_0x2ffd08 instanceof ig['Image']?_0x2ffd08['path']:_0x2ffd08;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x55590c,_0x2ef50a){
this['scroll']['x']=_0x55590c/this['distance'];
this['scroll']['y']=_0x2ef50a/this['distance'];

},'preRenderMapToChunks':function(){
var _0x2b2f47=this['width']*this['tilesize']*ig['system']['scale'],_0x10f911=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x2b2f47,_0x10f911),this['chunkSize']);
var _0x26c931=Math['ceil'](_0x2b2f47/this['chunkSize']),_0x2b7e5c=Math['ceil'](_0x10f911/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x177e96=0x0;
_0x177e96<_0x2b7e5c;
_0x177e96++){
this['preRenderedChunks'][_0x177e96]=[];
for(var _0x4ed603=0x0;
_0x4ed603<_0x26c931;
_0x4ed603++)this['preRenderedChunks'][_0x177e96][_0x4ed603]=this['preRenderChunk'](_0x4ed603,_0x177e96,_0x4ed603==_0x26c931-0x1?_0x2b2f47-_0x4ed603*this['chunkSize']:this['chunkSize'],_0x177e96==_0x2b7e5c-0x1?_0x10f911-_0x177e96*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1aabd1,_0x55e3c3,_0x3f245f,_0x291a0e){
var _0x25e747=_0x3f245f/this['tilesize']/ ig['system']['scale']+0x1,_0x367d43=_0x291a0e/this['tilesize']/ ig['system']['scale']+0x1,_0x207762=_0x1aabd1*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x2b924e=_0x55e3c3*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1aabd1=Math['floor'](_0x1aabd1*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x55e3c3=Math['floor'](_0x55e3c3*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x1c59ae=ig['$new']('canvas');
_0x1c59ae['width']=_0x3f245f;
_0x1c59ae['height']=_0x291a0e;
_0x1c59ae['retinaResolutionEnabled']=!0x1;
_0x291a0e=_0x1c59ae['getContext']('2d');
ig['System']['scaleMode'](_0x1c59ae,_0x291a0e);
_0x3f245f=ig['system']['context'];
ig['system']['context']=_0x291a0e;
for(_0x291a0e=0x0;
_0x291a0e<_0x25e747;
_0x291a0e++)for(var _0x2eb86e=0x0;
_0x2eb86e<_0x367d43;
_0x2eb86e++)if(_0x291a0e+_0x1aabd1<this['width']&&_0x2eb86e+_0x55e3c3<this['height']){
var _0x393538=this['data'][_0x2eb86e+_0x55e3c3][_0x291a0e+_0x1aabd1];
_0x393538&&this['tiles']['drawTile'](_0x291a0e*this['tilesize']-_0x207762,_0x2eb86e*this['tilesize']-_0x2b924e,_0x393538-0x1,this['tilesize']);

}ig['system']['context']=_0x3f245f;
return _0x1c59ae;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2913f0=ig['system']['getDrawPos'](this['scroll']['x']),_0x3e4b49=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x29de58=this['width']*this['tilesize']*ig['system']['scale'],_0x2913f0=(_0x2913f0%_0x29de58+_0x29de58)%_0x29de58,_0x29de58=this['height']*this['tilesize']*ig['system']['scale'],_0x3e4b49=(_0x3e4b49%_0x29de58+_0x29de58)%_0x29de58;
var _0x29de58=Math['max'](Math['floor'](_0x2913f0/this['chunkSize']),0x0),_0x4d17e3=Math['max'](Math['floor'](_0x3e4b49/this['chunkSize']),0x0),_0x374ede=Math['ceil']((_0x2913f0+ig['system']['realWidth'])/this['chunkSize']),_0x49757d=Math['ceil']((_0x3e4b49+ig['system']['realHeight'])/this['chunkSize']),_0x529858=this['preRenderedChunks'][0x0]['length'],_0x665ac3=this['preRenderedChunks']['length'];
this['repeat']||(_0x374ede=Math['min'](_0x374ede,_0x529858),_0x49757d=Math['min'](_0x49757d,_0x665ac3));
for(var _0xc66c69=0x0;
_0x4d17e3<_0x49757d;
_0x4d17e3++){
for(var _0x5596a7=0x0,_0x165341=_0x29de58;
_0x165341<_0x374ede;
_0x165341++){
var _0x2ba46b=this['preRenderedChunks'][_0x4d17e3%_0x665ac3][_0x165341%_0x529858],_0x1773f3=-_0x2913f0+_0x165341*this['chunkSize']-_0x5596a7,_0x3ffedd=-_0x3e4b49+_0x4d17e3*this['chunkSize']-_0xc66c69;
ig['system']['context']['drawImage'](_0x2ba46b,_0x1773f3,_0x3ffedd);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1773f3,_0x3ffedd,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x2ba46b['width']<this['chunkSize']&&_0x1773f3+_0x2ba46b['width']<ig['system']['realWidth']&&(_0x5596a7+=this['chunkSize']-_0x2ba46b['width'],_0x374ede++);

}this['repeat']&&_0x2ba46b['height']<this['chunkSize']&&_0x3ffedd+_0x2ba46b['height']<ig['system']['realHeight']&&(_0xc66c69+=this['chunkSize']-_0x2ba46b['height'],_0x49757d++);

}
},'drawTiled':function(){
for(var _0x5b55bd=0x0,_0x133e27=null,_0x2e0153=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x4fc969=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x5bb01c=this['scroll']['x']%this['tilesize'],_0xb77e5a=this['scroll']['y']%this['tilesize'],_0x55df88=-_0x5bb01c-this['tilesize'],_0x5bb01c=ig['system']['width']+this['tilesize']-_0x5bb01c,_0x5e2dcb=ig['system']['height']+this['tilesize']-_0xb77e5a,_0x419b72=-0x1,_0xb77e5a=-_0xb77e5a-this['tilesize'];
_0xb77e5a<_0x5e2dcb;
_0x419b72++,_0xb77e5a+=this['tilesize']){
var _0x2ffdf1=_0x419b72+_0x4fc969;
if(_0x2ffdf1>=this['height']||0x0>_0x2ffdf1){
if(!this['repeat'])continue;
_0x2ffdf1=(_0x2ffdf1%this['height']+this['height'])%this['height'];

}for(var _0x1fce33=-0x1,_0x3e584a=_0x55df88;
_0x3e584a<_0x5bb01c;
_0x1fce33++,_0x3e584a+=this['tilesize']){
_0x5b55bd=_0x1fce33+_0x2e0153;
if(_0x5b55bd>=this['width']||0x0>_0x5b55bd){
if(!this['repeat'])continue;
_0x5b55bd=(_0x5b55bd%this['width']+this['width'])%this['width'];

}if(_0x5b55bd=this['data'][_0x2ffdf1][_0x5b55bd])(_0x133e27=this['anims'][_0x5b55bd-0x1])?_0x133e27['draw'](_0x3e584a,_0xb77e5a):this['tiles']['drawTile'](_0x3e584a,_0xb77e5a,_0x5b55bd-0x1,this['tilesize']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#000000','gravity':0x0,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'staticInstantiate':function(){
this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX'];
ig['game']=this;
return null;

},'loadLevel':function(_0x469b36){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0xbbca8b=0x0;
_0xbbca8b<_0x469b36['entities']['length'];
_0xbbca8b++){
var _0x39005b=_0x469b36['entities'][_0xbbca8b];
this['spawnEntity'](_0x39005b['type'],_0x39005b['x'],_0x39005b['y'],_0x39005b['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0xbbca8b=0x0;
_0xbbca8b<_0x469b36['layer']['length'];
_0xbbca8b++)if(_0x39005b=_0x469b36['layer'][_0xbbca8b],'collision'==_0x39005b['name'])this['collisionMap']=new ig['CollisionMap'](_0x39005b['tilesize'],_0x39005b['data']);
else{
var _0x2f0ca2=new ig['BackgroundMap'](_0x39005b['tilesize'],_0x39005b['data'],_0x39005b['tilesetName']);
_0x2f0ca2['anims']=this['backgroundAnims'][_0x39005b['tilesetName']]||{

};
_0x2f0ca2['repeat']=_0x39005b['repeat'];
_0x2f0ca2['distance']=_0x39005b['distance'];
_0x2f0ca2['foreground']=!!_0x39005b['foreground'];
_0x2f0ca2['preRender']=!!_0x39005b['preRender'];
_0x2f0ca2['name']=_0x39005b['name'];
this['backgroundMaps']['push'](_0x2f0ca2);

}for(_0xbbca8b=0x0;
_0xbbca8b<this['entities']['length'];
_0xbbca8b++)this['entities'][_0xbbca8b]['ready']();

},'loadLevelDeferred':function(_0x1e98c0){
this['_levelToLoad']=_0x1e98c0;

},'getMapByName':function(_0x5dc35b){
if('collision'==_0x5dc35b)return this['collisionMap'];
for(var _0x54e72f=0x0;
_0x54e72f<this['backgroundMaps']['length'];
_0x54e72f++)if(this['backgroundMaps'][_0x54e72f]['name']==_0x5dc35b)return this['backgroundMaps'][_0x54e72f];
return null;

},'getEntityByName':function(_0x1170f4){
return this['namedEntities'][_0x1170f4];

},'getEntitiesByType':function(_0x292396){
_0x292396='string'===typeof _0x292396?ig['global'][_0x292396]:_0x292396;
for(var _0x3aa2ca=[],_0x4b5588=0x0;
_0x4b5588<this['entities']['length'];
_0x4b5588++){
var _0x500e86=this['entities'][_0x4b5588];
_0x500e86 instanceof _0x292396&&!_0x500e86['_killed']&&_0x3aa2ca['push'](_0x500e86);

}return _0x3aa2ca;

},'spawnEntity':function(_0x149efb,_0x2b54d2,_0xc04704,_0x2bae4b){
var _0x3e52d1='string'===typeof _0x149efb?ig['global'][_0x149efb]:_0x149efb;
if(!_0x3e52d1)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x149efb;
_0x149efb=new _0x3e52d1(_0x2b54d2,_0xc04704,_0x2bae4b||{

});
this['entities']['push'](_0x149efb);
_0x149efb['name']&&(this['namedEntities'][_0x149efb['name']]=_0x149efb);
return _0x149efb;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x17b673){
_0x17b673['name']&&delete this['namedEntities'][_0x17b673['name']];
_0x17b673['_killed']=!0x0;
_0x17b673['type']=ig['Entity']['TYPE']['NONE'];
_0x17b673['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x17b673['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x17b673);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x4ea160=0x0;
_0x4ea160<this['_deferredKill']['length'];
_0x4ea160++)this['_deferredKill'][_0x4ea160]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x4ea160]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x483580 in this['backgroundAnims']){
var _0x4ea160=this['backgroundAnims'][_0x483580],_0x301993;
for(_0x301993 in _0x4ea160)_0x4ea160[_0x301993]['update']();

}
},'updateEntities':function(){
for(var _0x1d6527=0x0;
_0x1d6527<this['entities']['length'];
_0x1d6527++){
var _0x3a44aa=this['entities'][_0x1d6527];
_0x3a44aa['_killed']||_0x3a44aa['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x9324f9;
for(_0x9324f9=0x0;
_0x9324f9<this['backgroundMaps']['length'];
_0x9324f9++){
var _0x18d4c2=this['backgroundMaps'][_0x9324f9];
if(_0x18d4c2['foreground'])break;
_0x18d4c2['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x18d4c2['draw']();

}this['drawEntities']();
for(_0x9324f9;
_0x9324f9<this['backgroundMaps']['length'];
_0x9324f9++)_0x18d4c2=this['backgroundMaps'][_0x9324f9],_0x18d4c2['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x18d4c2['draw']();

},'drawEntities':function(){
for(var _0x12d164=0x0;
_0x12d164<this['entities']['length'];
_0x12d164++)this['entities'][_0x12d164]['draw']();

},'checkEntities':function(){
for(var _0x2ea43f={

},_0x91bb3b=0x0;
_0x91bb3b<this['entities']['length'];
_0x91bb3b++){
var _0x2448fd=this['entities'][_0x91bb3b];
if(!(_0x2448fd['type']==ig['Entity']['TYPE']['NONE']&&_0x2448fd['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x2448fd['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x22f0cf={

},_0x17c983=Math['floor'](_0x2448fd['pos']['y']/this['cellSize']),_0x147bcb=Math['floor']((_0x2448fd['pos']['x']+_0x2448fd['size']['x'])/this['cellSize'])+0x1,_0x534f8b=Math['floor']((_0x2448fd['pos']['y']+_0x2448fd['size']['y'])/this['cellSize'])+0x1,_0x227729=Math['floor'](_0x2448fd['pos']['x']/this['cellSize']);
_0x227729<_0x147bcb;
_0x227729++)for(var _0x14294a=_0x17c983;
_0x14294a<_0x534f8b;
_0x14294a++)if(_0x2ea43f[_0x227729])if(_0x2ea43f[_0x227729][_0x14294a]){
for(var _0xefd5a3=_0x2ea43f[_0x227729][_0x14294a],_0xf3ef2a=0x0;
_0xf3ef2a<_0xefd5a3['length'];
_0xf3ef2a++)_0x2448fd['touches'](_0xefd5a3[_0xf3ef2a])&&!_0x22f0cf[_0xefd5a3[_0xf3ef2a]['id']]&&(_0x22f0cf[_0xefd5a3[_0xf3ef2a]['id']]=!0x0,ig['Entity']['checkPair'](_0x2448fd,_0xefd5a3[_0xf3ef2a]));
_0xefd5a3['push'](_0x2448fd);

}else _0x2ea43f[_0x227729][_0x14294a]=[_0x2448fd];
else _0x2ea43f[_0x227729]={

},_0x2ea43f[_0x227729][_0x14294a]=[_0x2448fd];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0xc9c111,_0x45efde){
return _0xc9c111['zIndex']-_0x45efde['zIndex'];

},'POS_X':function(_0xb47c3c,_0x428a2a){
return _0xb47c3c['pos']['x']+_0xb47c3c['size']['x']-(_0x428a2a['pos']['x']+_0x428a2a['size']['x']);

},'POS_Y':function(_0x5e392d,_0x43d8ef){
return _0x5e392d['pos']['y']+_0x5e392d['size']['y']-(_0x43d8ef['pos']['y']+_0x43d8ef['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x18234c,_0x158ab7){
_0x158ab7['imageSmoothingEnabled']=_0x158ab7['msImageSmoothingEnabled']=_0x158ab7['mozImageSmoothingEnabled']=_0x158ab7['oImageSmoothingEnabled']=!0x1;
_0x18234c['style']['imageRendering']='-moz-crisp-edges';
_0x18234c['style']['imageRendering']='-o-crisp-edges';
_0x18234c['style']['imageRendering']='-webkit-optimize-contrast';
_0x18234c['style']['imageRendering']='crisp-edges';
_0x18234c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x440a3e,_0x1fdc81){
_0x1fdc81['imageSmoothingEnabled']=_0x1fdc81['msImageSmoothingEnabled']=_0x1fdc81['mozImageSmoothingEnabled']=_0x1fdc81['oImageSmoothingEnabled']=!0x0;
_0x440a3e['style']['imageRendering']='';
_0x440a3e['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['defines'](function(){
var _0x2cd2d7=!0x1;
try{
_0x2cd2d7=window['self']!==window['top'],!0x1===_0x2cd2d7&&(_0x2cd2d7=0x0<window['frames']['length']);

}catch(_0xa5abeb){
_0x2cd2d7=!0x0;

}ig['Input']['inject']({
'keydown':function(_0xefedde){
var _0xbfd465=_0xefedde['target']['tagName'];
if(!('INPUT'==_0xbfd465||'TEXTAREA'==_0xbfd465))if(_0xbfd465='keydown'==_0xefedde['type']?_0xefedde['keyCode']:0x2==_0xefedde['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x2cd2d7&&0x0>_0xbfd465&&window['focus'](),('touchstart'==_0xefedde['type']||'mousedown'==_0xefedde['type'])&&this['mousemove'](_0xefedde),_0xbfd465=this['bindings'][_0xbfd465])this['actions'][_0xbfd465]=!0x0,this['locks'][_0xbfd465]||(this['presses'][_0xbfd465]=!0x0,this['locks'][_0xbfd465]=!0x0),_0xefedde['stopPropagation'](),_0xefedde['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x5299e5,_0x56128e,_0x4aea38,_0x2f8685){
if(this['JQUERYAVAILABLE'])_0x5299e5['on'](_0x56128e,_0x4aea38);
else _0x5299e5['addEventListener'](_0x56128e,_0x4aea38,_0x2f8685);

},'create':function(_0x9e1721){
return this['JQUERYAVAILABLE']?$('<'+_0x9e1721+'>'):ig['$new'](_0x9e1721);

},'getElementByClass':function(_0x556ec6){
return this['JQUERYAVAILABLE']?$('.'+_0x556ec6):document['getElementsByClassName'](_0x556ec6);

},'getElementById':function(_0x5e4cf4){
return this['JQUERYAVAILABLE']?0x0<$(_0x5e4cf4)['length']?$(_0x5e4cf4):null:ig['$'](_0x5e4cf4);

},'appendChild':function(_0x1da679,_0xba6cfb){
this['JQUERYAVAILABLE']?_0x1da679['append'](_0xba6cfb):_0x1da679['appendChild'](_0xba6cfb);

},'appendToBody':function(_0x2032ca){
this['JQUERYAVAILABLE']?$('body')['append'](_0x2032ca):document['body']['appendChild'](_0x2032ca);

},'resize':function(_0x110935,_0x57a4d8,_0x932f4e){
if(this['JQUERYAVAILABLE'])_0x110935['width'](_0x57a4d8['toFixed'](0x2)),_0x110935['height'](_0x932f4e['toFixed'](0x2));
else{
var _0xdf84da=_0x110935['style']['visibility'];
_0x57a4d8='width:'+_0x57a4d8['toFixed'](0x2)+'px;
\x20height:'+_0x932f4e['toFixed'](0x2)+'px;
';
this['attr'](_0x110935,'style',_0x57a4d8);
_0x110935['style']['visibility']=_0xdf84da;

}
},'resizeOffsetLeft':function(_0x630860,_0x4ee1b1,_0x1de7ba,_0x56aa79){
if(this['JQUERYAVAILABLE'])_0x630860['width'](_0x4ee1b1['toFixed'](0x2)),_0x630860['height'](_0x1de7ba['toFixed'](0x2)),_0x630860['css']('left',_0x56aa79);
else{
var _0x15de41=_0x630860['style']['visibility'];
_0x4ee1b1='width:'+_0x4ee1b1['toFixed'](0x2)+'px;
\x20height:'+_0x1de7ba['toFixed'](0x2)+'px;
\x20left:\x20'+_0x56aa79['toFixed'](0x2)+'px;
';
this['attr'](_0x630860,'style',_0x4ee1b1);
_0x630860['style']['visibility']=_0x15de41;

}
},'resizeOffset':function(_0xc9924,_0x1f1a1a,_0x400ff8,_0x53781d,_0x43c070){
if(this['JQUERYAVAILABLE'])_0xc9924['width'](_0x1f1a1a['toFixed'](0x2)),_0xc9924['height'](_0x400ff8['toFixed'](0x2)),_0xc9924['css']('left',_0x53781d),_0xc9924['css']('top',_0x43c070);
else{
var _0x3ed5a8=_0xc9924['style']['visibility'];
_0x1f1a1a='width:'+_0x1f1a1a['toFixed'](0x2)+'px;
\x20height:'+_0x400ff8['toFixed'](0x2)+'px;
\x20left:\x20'+_0x53781d['toFixed'](0x2)+'px;
\x20top:\x20'+_0x43c070['toFixed'](0x2)+'px;
';
this['attr'](_0xc9924,'style',_0x1f1a1a);
_0xc9924['style']['visibility']=_0x3ed5a8;

}
},'css':function(_0x4f8301,_0x43d1a5){
if(this['JQUERYAVAILABLE'])_0x4f8301['css'](_0x43d1a5);
else{
var _0x510a55='',_0x55c472;
for(_0x55c472 in _0x43d1a5)_0x510a55+=_0x55c472+':'+_0x43d1a5[_0x55c472]+';
';
this['attr'](_0x4f8301,'style',_0x510a55);

}
},'getOffsets':function(_0x51938c){
return this['JQUERYAVAILABLE']?(_0x51938c=_0x51938c['offset'](),{
'left':_0x51938c['left'],'top':_0x51938c['top']
}):{
'left':_0x51938c['offsetLeft'],'top':_0x51938c['offsetTop']
};

},'attr':function(_0x3275f2,_0x562911,_0x18440e){
if('undefined'===typeof _0x18440e)return this['JQUERYAVAILABLE']?_0x3275f2['attr'](_0x562911):_0x3275f2['getAttribute'](_0x562911);
this['JQUERYAVAILABLE']?_0x3275f2['attr'](_0x562911,_0x18440e):_0x3275f2['setAttribute'](_0x562911,_0x18440e);

},'show':function(_0x1625a3){
this['JQUERYAVAILABLE']?(_0x1625a3['show'](),_0x1625a3['css']('visibility','visible')):_0x1625a3&&(_0x1625a3['style']?_0x1625a3['style']['visibility']='visible':_0x1625a3[0x0]&&(_0x1625a3[0x0]['style']['visibility']='visible'));

},'hide':function(_0x2750ad){
this['JQUERYAVAILABLE']?(_0x2750ad['hide'](),_0x2750ad['css']('visibility','hidden')):_0x2750ad&&(_0x2750ad['style']?_0x2750ad['style']['visibility']='hidden':_0x2750ad[0x0]&&(_0x2750ad[0x0]['style']['visibility']='hidden'));

},'getQueryVariable':function(_0x5a905b){
for(var _0x502dcb=window['location']['search']['substring'](0x1)['split']('&'),_0x5cb551=0x0;
_0x5cb551<_0x502dcb['length'];
_0x5cb551++){
var _0xbd64b8=_0x502dcb[_0x5cb551]['split']('=');
if(decodeURIComponent(_0xbd64b8[0x0])==_0x5a905b)return decodeURIComponent(_0xbd64b8[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x166563=this['getQueryVariable']('device');
if(_0x166563)switch(_0x166563){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x14c9fd=this['getQueryVariable']('force-rotate');
if(_0x14c9fd)switch(_0x14c9fd){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait');
window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal');
window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x18fd50,_0x54c731){
this['x']=_0x18fd50||0x0;
this['y']=_0x54c731||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0xd23b20){
typeof _0xd23b20===this['valType']&&(this['y']=_0xd23b20);
return this['y'];

},'col':function(_0x198fb7){
typeof _0x198fb7===this['valType']&&(this['x']=_0x198fb7);
return this['x'];

},'add':function(_0x4e5701){
_0x4e5701 instanceof Vector2?(this['x']+=_0x4e5701['x'],this['y']+=_0x4e5701['y']):(this['x']+=_0x4e5701,this['y']+=_0x4e5701);
return this;

},'sub':function(_0x486b2e){
_0x486b2e instanceof Vector2?(this['x']-=_0x486b2e['x'],this['y']-=_0x486b2e['y']):(this['x']-=_0x486b2e,this['y']-=_0x486b2e);
return this;

},'mul':function(_0x20ad3d){
_0x20ad3d instanceof Vector2?(this['x']*=_0x20ad3d['x'],this['y']*=_0x20ad3d['y']):(this['x']*=_0x20ad3d,this['y']*=_0x20ad3d);
return this;

},'div':function(_0x64646d){
_0x64646d instanceof Vector2?(0x0!=_0x64646d['x']&&(this['x']/=_0x64646d['x']),0x0!=_0x64646d['y']&&(this['y']/=_0x64646d['y'])):0x0!=_0x64646d&&(this['x']/=_0x64646d,this['y']/=_0x64646d);
return this;

},'equals':function(_0x5e7677){
return this['x']==_0x5e7677['x']&&this['y']==_0x5e7677['y'];

},'dot':function(_0xfdab16){
return this['x']*_0xfdab16['x']+this['y']*_0xfdab16['y'];

},'cross':function(_0x546f4f){
return this['x']*_0x546f4f['y']-this['y']*_0x546f4f['x'];

},'length':function(){
return Math['sqrt'](this['dot'](this));

},'norm':function(){
return this['divide'](this['length']());

},'min':function(){
return Math['min'](this['x'],this['y']);

},'max':function(){
return Math['max'](this['x'],this['y']);

},'toAngles':function(){
return-Math['atan2'](-this['y'],this['x']);

},'angleTo':function(_0x27a121){
return Math['acos'](this['dot'](_0x27a121)/(this['length']()*_0x27a121['length']()));

},'toArray':function(_0x1705e0){
return[this['x'],this['y']]['slice'](0x0,_0x1705e0||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x1976d2,_0xa66ffa){
this['x']=_0x1976d2;
this['y']=_0xa66ffa;
return this;

},'unit':function(){
var _0x504b0f=this['length']();
if(0x0<_0x504b0f)return new Vector2(this['x']/_0x504b0f,this['y']/_0x504b0f);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x1c718d=this['x'];
this['x']=-this['y'];
this['y']=_0x1c718d;
return this;

},'turnLeft':function(){
var _0x2aa4a8=this['x'];
this['x']=this['y'];
this['y']=-_0x2aa4a8;
return this;

},'rotate':function(_0xf76570){
var _0x4fed92=this['clone']();
this['x']=_0x4fed92['x']*Math['cos'](_0xf76570)-_0x4fed92['y']*Math['sin'](_0xf76570);
this['y']=_0x4fed92['x']*Math['sin'](_0xf76570)+_0x4fed92['y']*Math['cos'](_0xf76570);
return this;

}
};
Vector2['negative']=function(_0x37b17a){
return new Vector2(-_0x37b17a['x'],-_0x37b17a['y']);

};
Vector2['add']=function(_0x29ed4f,_0x1ad624){
return _0x1ad624 instanceof Vector2?new Vector2(_0x29ed4f['x']+_0x1ad624['x'],_0x29ed4f['y']+_0x1ad624['y']):new Vector2(_0x29ed4f['x']+v,_0x29ed4f['y']+v);

};
Vector2['subtract']=function(_0x3a4a56,_0x362567){
return _0x362567 instanceof Vector2?new Vector2(_0x3a4a56['x']-_0x362567['x'],_0x3a4a56['y']-_0x362567['y']):new Vector2(_0x3a4a56['x']-v,_0x3a4a56['y']-v);

};
Vector2['multiply']=function(_0x2a1173,_0x1d3332){
return _0x1d3332 instanceof Vector2?new Vector2(_0x2a1173['x']*_0x1d3332['x'],_0x2a1173['y']*_0x1d3332['y']):new Vector2(_0x2a1173['x']*v,_0x2a1173['y']*v);

};
Vector2['divide']=function(_0x228373,_0x1d5c97){
return _0x1d5c97 instanceof Vector2?new Vector2(_0x228373['x']/_0x1d5c97['x'],_0x228373['y']/_0x1d5c97['y']):new Vector2(_0x228373['x']/v,_0x228373['y']/v);

};
Vector2['equals']=function(_0xc79e0a,_0xa420dc){
return _0xc79e0a['x']==_0xa420dc['x']&&_0xc79e0a['y']==_0xa420dc['y'];

};
Vector2['dot']=function(_0x323b50,_0x100304){
return _0x323b50['x']*_0x100304['x']+_0x323b50['y']*_0x100304['y'];

};
Vector2['cross']=function(_0x4a1a2c,_0x59506b){
return _0x4a1a2c['x']*_0x59506b['y']-_0x4a1a2c['y']*_0x59506b['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x21c)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x21c)
},'windowSize':new Vector2(window['innerWidth'],window['innerHeight']),'scaleRatioMultiplier':new Vector2(0x1,0x1),'sizeRatio':new Vector2(0x1,0x1),'scale':0x1,'domHandler':null,'dynamicClickableEntityDivs':{

},'coreDivsToResize':['#canvas','#play','#orientate'],'adsToResize':{
'MobileAdInGamePreroll':{
'box-width':_SETTINGS['Ad']['Mobile']['Preroll']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['Preroll']['Height']+0x14
},'MobileAdInGameEnd':{
'box-width':_SETTINGS['Ad']['Mobile']['End']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['End']['Height']+0x14
},'MobileAdInGamePreroll2':{
'box-width':_SETTINGS['Ad']['Mobile']['Preroll']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['Preroll']['Height']+0x14
},'MobileAdInGameEnd2':{
'box-width':_SETTINGS['Ad']['Mobile']['End']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['End']['Height']+0x14
},'MobileAdInGamePreroll3':{
'box-width':_SETTINGS['Ad']['Mobile']['Preroll']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['Preroll']['Height']+0x14
},'MobileAdInGameEnd3':{
'box-width':_SETTINGS['Ad']['Mobile']['End']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['End']['Height']+0x14
}
},'init':function(_0x221f52){
this['domHandler']=_0x221f52;
if('undefined'===typeof _0x221f52)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x2a0985=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x2a0985['x'],this['mobile']['actualSize']['y']/_0x2a0985['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x4f0e57=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x4f0e57>this['maxScalingOnMobile']&&(_0x4f0e57=this['maxScalingOnMobile']),_0x4f0e57<this['maxScalingOnMobile']&&(_0x4f0e57=this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x2a0985['x']*_0x4f0e57;
this['mobile']['actualSize']['y']=_0x2a0985['y']*_0x4f0e57;
this['scaleRatioMultiplier']['x']=_0x4f0e57;
this['scaleRatioMultiplier']['y']=_0x4f0e57;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x2a0985=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x2a0985['x'],this['desktop']['actualSize']['y']/_0x2a0985['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x4f0e57=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x4f0e57>this['maxScalingOnDesktop']&&(_0x4f0e57=this['maxScalingOnDesktop']),_0x4f0e57<this['minScalingOnDesktop']&&(_0x4f0e57=this['minScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x2a0985['x']*_0x4f0e57,this['desktop']['actualSize']['y']=_0x2a0985['y']*_0x4f0e57,this['scaleRatioMultiplier']['x']=_0x4f0e57,this['scaleRatioMultiplier']['y']=_0x4f0e57);

},'resizeLayers':function(){
for(var _0xa343f7=0x0;
_0xa343f7<this['coreDivsToResize']['length'];
_0xa343f7++){
var _0x2c03e9=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0xa343f7]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x7a6d1e=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x43b43b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x7a6d1e&&(_0x7a6d1e=0x0);
0x0>_0x43b43b&&(_0x43b43b=0x0);
ig['domHandler']['resizeOffset'](_0x2c03e9,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x7a6d1e,_0x43b43b);
var _0x4770bb=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2c03e9,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x4770bb=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x7a6d1e=Math['min'](_0x4770bb['x'],_0x4770bb['y']),_0x4770bb=this['mobile']['actualResolution']['y']*_0x7a6d1e,_0x4f2a38=this['mobile']['actualResolution']['x']*_0x7a6d1e,_0x7a6d1e=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x4770bb/0x2),_0x43b43b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x4f2a38/0x2);
0x0>_0x7a6d1e&&(_0x7a6d1e=0x0);
0x0>_0x43b43b&&(_0x43b43b=0x0);
ig['domHandler']['resizeOffset'](_0x2c03e9,Math['floor'](_0x4770bb),Math['floor'](_0x4f2a38),_0x7a6d1e,_0x43b43b);

}
}else ig['domHandler']['resize'](_0x2c03e9,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2c03e9,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x7a6d1e=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x43b43b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x7a6d1e&&(_0x7a6d1e=0x0),0x0>_0x43b43b&&(_0x43b43b=0x0),ig['domHandler']['resizeOffset'](_0x2c03e9,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x7a6d1e,_0x43b43b));

}for(var _0xfb7dce in this['adsToResize'])_0xa343f7=ig['domHandler']['getElementById']('#'+_0xfb7dce),_0x2c03e9=ig['domHandler']['getElementById']('#'+_0xfb7dce+'-Box'),_0x4770bb=(window['innerWidth']-this['adsToResize'][_0xfb7dce]['box-width'])/0x2+'px',_0x7a6d1e=(window['innerHeight']-this['adsToResize'][_0xfb7dce]['box-height'])/0x2+'px',_0xa343f7&&ig['domHandler']['css'](_0xa343f7,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2c03e9&&ig['domHandler']['css'](_0x2c03e9,{
'left':_0x4770bb,'top':_0x7a6d1e
});
for(_0xfb7dce in this['dynamicClickableEntityDivs']){
_0xa343f7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
_0x2c03e9=ig['domHandler']['getElementById']('#'+_0xfb7dce);
if(ig['ua']['mobile'])var _0x1a2142=this['dynamicClickableEntityDivs'][_0xfb7dce]['entity_pos_x'],_0x4f2a38=this['dynamicClickableEntityDivs'][_0xfb7dce]['entity_pos_y'],_0x7a6d1e=this['dynamicClickableEntityDivs'][_0xfb7dce]['width'],_0x4770bb=this['dynamicClickableEntityDivs'][_0xfb7dce]['height'],_0x43b43b=Math['floor'](_0x1a2142*this['scaleRatioMultiplier']['x'])+'px',_0x4f2a38=Math['floor'](_0x4f2a38*this['scaleRatioMultiplier']['y'])+'px',_0x7a6d1e=Math['floor'](_0x7a6d1e*this['scaleRatioMultiplier']['x'])+'px',_0x4770bb=Math['floor'](_0x4770bb*this['scaleRatioMultiplier']['y'])+'px';
else var _0x4770bb=ig['domHandler']['getElementById']('#canvas'),_0x4770bb=ig['domHandler']['getOffsets'](_0x4770bb),_0x43b43b=_0x4770bb['left'],_0x997395=_0x4770bb['top'],_0x1a2142=this['dynamicClickableEntityDivs'][_0xfb7dce]['entity_pos_x'],_0x4f2a38=this['dynamicClickableEntityDivs'][_0xfb7dce]['entity_pos_y'],_0x7a6d1e=this['dynamicClickableEntityDivs'][_0xfb7dce]['width'],_0x4770bb=this['dynamicClickableEntityDivs'][_0xfb7dce]['height'],_0x43b43b=Math['floor'](_0x43b43b+_0x1a2142*_0xa343f7)+'px',_0x4f2a38=Math['floor'](_0x997395+_0x4f2a38*_0xa343f7)+'px',_0x7a6d1e=Math['floor'](_0x7a6d1e*_0xa343f7)+'px',_0x4770bb=Math['floor'](_0x4770bb*_0xa343f7)+'px';
ig['domHandler']['css'](_0x2c03e9,{
'float':'left','position':'absolute','left':_0x43b43b,'top':_0x4f2a38,'width':_0x7a6d1e,'height':_0x4770bb,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0xfb7dce]['font-size']&&ig['domHandler']['css'](_0x2c03e9,{
'font-size':this['dynamicClickableEntityDivs'][_0xfb7dce]['font-size']*_0xa343f7+'px'
});

}
},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'keyboardShown':!0x1,'reorient':function(){
if(ig['ua']['mobile']){
var _0x29d848=!0x1;
if(ig['ua']['android']&&ig['game']&&ig['game']['nameInput'])if(window['innerHeight']+0xc8<screen['availHeight'])if(this['keyboardShown'])_0x29d848=!0x0,ig['game']['nameInput']['blurInput'](),this['keyboardShown']=!0x1;
else{
ig['game']['nameInput']['moveUp']();
this['keyboardShown']=!0x0;
return;

}else ig['game']['nameInput']['blurInput'](),this['keyboardShown']=!0x1;
var _0x5e3503=!0x1,_0x5e3503=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x11f5d1=this['domHandler']['getElementById']('#orientate'),_0x2ce132=this['domHandler']['getElementById']('#game');
_0x5e3503||_0x29d848?(this['domHandler']['show'](_0x11f5d1),this['domHandler']['hide'](_0x2ce132)):(this['domHandler']['show'](_0x2ce132),this['domHandler']['hide'](_0x11f5d1));

}this['resize']();
ig['ua']['mobile']&&this['resizeAds']();
ig['game']&&ig['game']['nameInput']&&ig['game']['nameInput']['updateSizePos']();

},'resizeAds':function(){
for(var _0x1e7e14 in this['adsToResize']){
var _0x253f3d=ig['domHandler']['getElementById']('#'+_0x1e7e14),_0x27f5c5=ig['domHandler']['getElementById']('#'+_0x1e7e14+'-Box'),_0x27410e=(window['innerWidth']-this['adsToResize'][_0x1e7e14]['box-width'])/0x2+'px',_0xa31ad3=(window['innerHeight']-this['adsToResize'][_0x1e7e14]['box-height'])/0x2+'px';
_0x253f3d&&ig['domHandler']['css'](_0x253f3d,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x27f5c5&&ig['domHandler']['css'](_0x27f5c5,{
'left':_0x27410e,'top':_0xa31ad3
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x5333b7){
_0x5333b7['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x57d455){
_0x57d455['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x4c3b56){
_0x4c3b56['preventDefault']();
return!0x1;

},!0x1));

},'orientationInterval':null,'orientationTimeout':null,'orientationHandler':function(){
this['reorient']();
window['scrollTo'](0x0,0x1);

},'orientationDelayHandler':function(){
null==this['orientationInterval']&&(this['orientationInterval']=window['setInterval'](this['orientationHandler']['bind'](this),0x64));
null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['clearAllIntervals']();

}['bind'](this),0x7d0));

},'clearAllIntervals':function(){
window['clearInterval'](this['orientationInterval']);
this['orientationInterval']=null;
window['clearTimeout'](this['orientationTimeout']);
this['orientationTimeout']=null;

},'eventListenerSetup':function(){
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this)));
document['ontouchmove']=function(_0x2957f0){
window['scrollTo'](0x0,0x1);
try{
_0x2957f0['preventDefault']();

}catch(_0x568362){
console['log'](_0x568362);

}
};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.api-handler')['defines'](function(){
ig['ApiHandler']=ig['Class']['extend']({
'apiAvailable':{
'MJSPreroll':function(){
ig['ua']['mobile']&&ig['domHandler']['JQUERYAVAILABLE']&&_SETTINGS&&_SETTINGS['Ad']['Mobile']['Preroll']['Enabled']&&MobileAdInGamePreroll['Initialize']();

},'MJSHeader':function(){
ig['ua']['mobile']&&ig['domHandler']['JQUERYAVAILABLE']&&_SETTINGS['Ad']['Mobile']['Header']['Enabled']&&MobileAdInGameHeader['Initialize']();

},'MJSFooter':function(){
ig['ua']['mobile']&&ig['domHandler']['JQUERYAVAILABLE']&&_SETTINGS['Ad']['Mobile']['Footer']['Enabled']&&MobileAdInGameFooter['Initialize']();

},'MJSEnd':function(){
ig['ua']['mobile']&&ig['domHandler']['JQUERYAVAILABLE']&&_SETTINGS['Ad']['Mobile']['End']['Enabled']&&MobileAdInGameEnd['Initialize']();

}
},'run':function(_0x34258b,_0x467f63){
if(this['apiAvailable'][_0x34258b])this['apiAvailable'][_0x34258b](_0x467f63);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4cafb8){
this['debug']&&console['log']('play\x20sound\x20',_0x4cafb8);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x3c0e41){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x3c0e41?this['stayMuteFlag']=!0x0:_0x3c0e41&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x37bcf8){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x37bcf8?this['stayMuteFlag']=!0x1:_0x37bcf8&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x40bfa3,_0x4d6185){
this['parent'](_0x40bfa3,_0x4d6185);
for(var _0x17be3b in _0x40bfa3)this['soundList'][_0x17be3b]=_0x17be3b,ig['music']['add'](_0x40bfa3[_0x17be3b]['path']+'.*',_0x17be3b);
_0x4d6185&&_0x4d6185['loop']&&(ig['music']['loop']=_0x4d6185['loop']);

},'play':function(_0x597b8d){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x597b8d?ig['music']['play'](_0x597b8d):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x14172e){
console['log']('impactmusic:',_0x14172e);
ig['music']['volume']=0x0>_0x14172e?0x0:isNaN(_0x14172e)?0x1:0x1<_0x14172e?0x1:_0x14172e;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x54b02d){
this['parent'](_0x54b02d);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x258273){
this['parent'](_0x258273);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x4d513a,_0x57aa95){
this['parent'](_0x4d513a,_0x57aa95);
for(var _0x73623b in _0x4d513a){
var _0x2a71a7=new ig['Sound'](_0x4d513a[_0x73623b]['path']+'.*');
this['soundList'][_0x73623b]=_0x2a71a7;

}
},'play':function(_0x1e02bb){
this['stayMuteFlag']||('object'===typeof _0x1e02bb?(console['log'](_0x1e02bb+'\x20exists'),_0x1e02bb['play']()):'string'===typeof _0x1e02bb&&this['soundList'][_0x1e02bb]['play']());

},'stop':function(_0x500a3c){
this['parent'](_0x500a3c);
_0x500a3c['stop']();

},'volume':function(_0x2ecb4b){
ig['soundManager']['volume']=0x0>_0x2ecb4b?0x0:isNaN(_0x2ecb4b)?0x1:0x1<_0x2ecb4b?0x1:_0x2ecb4b;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x533d2b){
this['parent'](_0x533d2b);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x35227a){
this['parent'](_0x35227a);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x5b8413,_0x24c4c8){
this['parent'](_0x5b8413,_0x24c4c8);
for(var _0x4c1c39 in _0x5b8413){
var _0x21c2da=_0x5b8413[_0x4c1c39]['path'],_0x21c2da=new Howl({
'src':[_0x21c2da+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x21c2da+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':_0x5b8413[_0x4c1c39]['loop']
});
this['soundList'][_0x4c1c39]=_0x21c2da;

}
},'play':function(_0x4eac69){
this['stayMuteFlag']||('object'===typeof _0x4eac69?_0x4eac69['play']():'string'===typeof _0x4eac69&&this['soundList'][_0x4eac69]['play']());

},'stop':function(_0x1730cf){
this['parent'](_0x1730cf);
'object'===typeof _0x1730cf?_0x1730cf['stop']():'string'===typeof _0x1730cf&&this['soundList'][_0x1730cf]['stop']();

},'volume':function(_0xb40b2e){
for(var _0x5b00fe in this['soundList']){
if(0x0>_0xb40b2e){
this['soundList'][_0x5b00fe]['volume'](0x0);
break;

}isNaN(_0xb40b2e)?this['soundList'][_0x5b00fe]['volume'](0x1):0x1<_0xb40b2e?this['soundList'][_0x5b00fe]['volume'](0x1):this['soundList'][_0x5b00fe]['volume'](_0xb40b2e);

}
},'getVolume':function(){
for(var _0x3f46b9 in this['soundList'])return this['soundList'][_0x3f46b9]['volume']();

},'mute':function(_0x12fb4d){
this['parent'](_0x12fb4d);
Howler['mute'](!0x0);

},'unmute':function(_0xa4528f){
this['parent'](_0xa4528f);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x479e8e,_0x5678fd){
this['parent'](_0x479e8e,_0x5678fd);
for(var _0x43e9cd in _0x479e8e){
var _0x5b5a6e=_0x479e8e[_0x43e9cd]['path'],_0x5b5a6e=new Howl({
'src':[_0x5b5a6e+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5b5a6e+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x43e9cd]=_0x5b5a6e;

}
},'play':function(_0x1966e8){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x1966e8)this['bgmPlaying']=!0x0,_0x1966e8['play']();
else if('string'===typeof _0x1966e8)this['bgmPlaying']=!0x0,this['soundList'][_0x1966e8]['play']();
else for(var _0x53e280 in this['soundList']){
this['soundList'][_0x53e280]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0xae08f5){
this['parent'](_0xae08f5);
if(this['bgmPlaying']){
for(var _0x72ea52 in this['soundList'])this['soundList'][_0x72ea52]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x46ebf9){
console['log']('howler',_0x46ebf9);
for(var _0x20dffc in this['soundList']){
if(0x0>_0x46ebf9){
this['soundList'][_0x20dffc]['volume'](0x0);
break;

}isNaN(_0x46ebf9)?this['soundList'][_0x20dffc]['volume'](0x1):0x1<_0x46ebf9?this['soundList'][_0x20dffc]['volume'](0x1):this['soundList'][_0x20dffc]['volume'](_0x46ebf9);

}
},'getVolume':function(){
for(var _0x5a537a in this['soundList'])return this['soundList'][_0x5a537a]['volume']();

},'mute':function(_0x4b6a98){
this['parent'](_0x4b6a98);
Howler['mute'](!0x0);

},'unmute':function(_0x32374b){
this['parent'](_0x32374b);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x53e3ba,_0x311092){
this['parent'](_0x53e3ba,_0x311092);
for(var _0x21c9aa in _0x53e3ba){
this['soundList'][_0x21c9aa]=_0x21c9aa;
var _0x21598f=_0x53e3ba[_0x21c9aa]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x21598f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x21598f+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x53e3ba[_0x21c9aa]['startMp3'],'end':_0x53e3ba[_0x21c9aa]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x5b5265){
console['log']('jukebox:',_0x5b5265);
0x0>=_0x5b5265?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x5b5265)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x5b5265?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x5b5265);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0xb3daea){
this['parent'](_0xb3daea);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x555fde){
this['parent'](_0x555fde);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x52ef7e){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x46d867){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x4ad9ce){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x52ef7e));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x52ef7e,this['initWebAudio'](_0x52ef7e));

},'initWebAudio':function(_0xda2e99){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x5cbcc1='start',_0x6cef79='stop',_0xfc0da7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xfc0da7['start']&&(_0x5cbcc1='noteOn');
this['webaudio']['compatibility']['start']=_0x5cbcc1;
'function'!==typeof _0xfc0da7['stop']&&(_0x6cef79='noteOff');
this['webaudio']['compatibility']['stop']=_0x6cef79;
for(var _0x34e6ad in _0xda2e99){
this['soundList'][_0x34e6ad]=_0x34e6ad;
var _0x6cef79=_0xda2e99[_0x34e6ad]['path'],_0x5cbcc1=_0x6cef79+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3123fc=_0x6cef79+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3123fc=_0x5cbcc1):(_0x6cef79=navigator['userAgent']['toLowerCase'](),-0x1!=_0x6cef79['indexOf']('safari')&&-0x1>=_0x6cef79['indexOf']('chrome')&&(_0x3123fc=_0x5cbcc1),_0x6cef79['indexOf']('win64')&&(_0x3123fc=_0x5cbcc1));
var _0x3b5e33=new XMLHttpRequest();
_0x3b5e33['open']('GET',_0x3123fc,!0x0);
_0x3b5e33['responseType']='arraybuffer';
_0x3b5e33['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3b5e33['response'],function(_0x1f93b6){
this['webaudio']['buffer']=_0x1f93b6;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3123fc+'\x22.');

});

}['bind'](this);
_0x3b5e33['send']();
if(0x4==_0x3b5e33['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x4afe54){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0xda2e99));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x333c4b=function(){
var _0x8e401f=webaudio['context'],_0x2cccc7=_0x8e401f['createBuffer'](0x1,0x1,0x5622),_0x15cf74=_0x8e401f['createBufferSource']();
_0x15cf74['buffer']=_0x2cccc7;
_0x15cf74['connect'](_0x8e401f['destination']);
'undefined'===typeof _0x15cf74['start']?_0x15cf74['noteOn'](0x0):_0x15cf74['start'](0x0);
setTimeout(function(){
(_0x15cf74['playbackState']===_0x15cf74['PLAYING_STATE']||_0x15cf74['playbackState']===_0x15cf74['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x333c4b,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x333c4b,!0x1);

}
},'initHTML5Audio':function(_0x455a81){
if(this['useHTML5Audio']&&this['audio']){
var _0x127076=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x127076['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x127076['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x127076['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x127076['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x127076['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x127076['canPlayType']('audio/x-m4a;
')||_0x127076['canPlayType']('audio/m4a;
')||_0x127076['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x127076['canPlayType']('audio/x-mp4;
')||_0x127076['canPlayType']('audio/mp4;
')||_0x127076['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x127076['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
};
this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
};
this['playDelay']=-0x3c;
this['stopDelay']=0x1e;
this['is']['chrome']&&(this['playDelay']=-0x19);
this['is']['chrome']&&(this['stopDelay']=0x19);
this['is']['ff']&&(this['playDelay']=-0x19);
this['is']['ff']&&(this['stopDelay']=0x55);
this['is']['opera']&&(this['playDelay']=0x5);
this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x5caac7 in _0x455a81){
this['soundList'][_0x5caac7]=_0x5caac7;
var _0x207d9f=_0x455a81[_0x5caac7]['path'],_0x127076=_0x207d9f+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x207d9f=_0x207d9f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0xae9ddd=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0xae9ddd=_0x127076:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0xae9ddd=_0x207d9f);
if(_0xae9ddd){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0xae9ddd=_0x207d9f):(_0x455a81=navigator['userAgent']['toLowerCase'](),-0x1!=_0x455a81['indexOf']('safari')&&-0x1>=_0x455a81['indexOf']('chrome')&&(_0xae9ddd=_0x207d9f));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0xae9ddd;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0xae9ddd;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x59b71a=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x59b71a,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x59b71a,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x2dae32,_0x13ca25){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x13ca25&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x283c1c='start',_0x482f71='stop',_0x16bd80=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x16bd80['start']&&(_0x283c1c='noteOn');
this['webaudio']['compatibility']['start']=_0x283c1c;
'function'!==typeof _0x16bd80['stop']&&(_0x482f71='noteOff');
this['webaudio']['compatibility']['stop']=_0x482f71;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x2d250f){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x2dae32||isNaN(_0x2dae32))_0x2dae32=0x0,this['pausedTime']&&(_0x2dae32=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x2dae32,this['webaudio']['buffer']['duration']-_0x2dae32),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x2dae32));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x2dae32);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x806e0=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x2dae32)&&(_0x2dae32=0x0,this['pausedTime']&&(_0x2dae32=this['pausedTime'])),_0x283c1c=this['_duration']-_0x2dae32,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x544be2=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x544be2;

}this['play']();

}['bind'](this),0x3e8*_0x283c1c+this['playDelay']),0x4===_0x806e0['readyState']||!_0x806e0['readyState']&&navigator['isCocoonJS'])_0x806e0['readyState']=0x4,_0x806e0['currentTime']=_0x2dae32,_0x806e0['muted']=this['muteFlag']||_0x806e0['muted'],_0x806e0['volume']=this['_volume'],setTimeout(function(){
_0x806e0['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x30415d=function(){
typeof('function'==this['play'])&&(this['play'](),_0x806e0['removeEventListener']('canplaythrough',_0x30415d,!0x1));

}['bind'](this);
_0x806e0['addEventListener']('canplaythrough',_0x30415d,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0xfea80d=this['audio'];
0x4==_0xfea80d['readyState']&&(this['pausedTime']=_0xfea80d['currentTime'],_0xfea80d['currentTime']=0x0,_0xfea80d['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x5b97ba){
if(isNaN(_0x5b97ba)||null==_0x5b97ba)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x5b97ba,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x23b807){
this['parent'](_0x23b807);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x5763d5){
this['parent'](_0x5763d5);
!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'kittyopeningSound':{
'path':'media/audio/opening/kittyopening'
},'staticSound':{
'path':'media/audio/play/static'
},'button':{
'path':'media/audio/play/button'
},'openingSound':{
'path':'media/audio/opening/opening'
},'chat':{
'path':'media/audio/games/chat-alert'
},'chatNotification':{
'path':'media/audio/games/chat-notification'
},'Thud':{
'path':'media/audio/games/thud'
},'Cheering':{
'path':'media/audio/games/cheering','loop':!0x0
},'TV\x20White\x20Noise':{
'path':'media/audio/games/white-noise','loop':!0x0
},'Helicopter\x20Sounds':{
'path':'media/audio/games/helicopter-sounds','loop':!0x0
},'Cheering\x20and\x20Camera\x20Shutter':{
'path':'media/audio/games/cheering-camera-shutter','loop':!0x0
},'Knocking':{
'path':'media/audio/games/knocking'
},'Door\x20Sliding\x20Open':{
'path':'media/audio/games/door-sliding-open'
},'School\x20Bell':{
'path':'media/audio/games/school-bell','loop':!0x0
},'Steps':{
'path':'media/audio/games/steps-on-wood','loop':!0x0
},'Crash':{
'path':'media/audio/games/crash'
},'Handbreak':{
'path':'media/audio/games/handbreak'
},'Car\x20Door\x20Slam':{
'path':'media/audio/games/car-door-slam'
},'Car\x20Door\x20Closing':{
'path':'media/audio/games/car-door-closing'
},'Engine\x20Starting':{
'path':'media/audio/games/engine-starting'
},'Car\x20Moving':{
'path':'media/audio/games/car-moving'
},'Steps\x20on\x20Wood':{
'path':'media/audio/games/steps-on-wood','loop':!0x0
},'Tapping':{
'path':'media/audio/games/tapping','loop':!0x0
},'Alarm':{
'path':'media/audio/games/alarm','loop':!0x0
},'Birds\x20Chirping':{
'path':'media/audio/games/birds-chirping','loop':!0x0
},'Page\x20Flipping':{
'path':'media/audio/games/page-flipping','loop':!0x0
},'Clock\x20Tick':{
'path':'media/audio/games/clock-tick','loop':!0x0
},'Chatter':{
'path':'media/audio/games/chatter','loop':!0x0
},'Peaceful':{
'path':'media/audio/bgm','loop':!0x0
},'Dramatic':{
'path':'media/audio/bgm2','loop':!0x0
}
},'bgm':{
'Peaceful':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
},'Dramatic':{
'path':'media/audio/bgm2','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
this['initWindowHandler']();
ig['ua']['mobile']?(this['initPowerButtonFix'](),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));
this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']);

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x5b06d5){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x5b06d5);

},'muteBGM':function(_0x1e7f19){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x1e7f19);

},'unmuteSFX':function(_0x4762aa){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x4762aa);

},'unmuteBGM':function(_0x2cf3bd){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x2cf3bd);

},'muteAll':function(_0x2234dc){
this['muteSFX'](_0x2234dc);
this['muteBGM'](_0x2234dc);

},'unmuteAll':function(_0xf4346d){
this['unmuteSFX'](_0xf4346d);
this['unmuteBGM'](_0xf4346d);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'initWindowHandler':function(){
'true'===ig['domHandler']['getQueryVariable']('webview')?($(window)['focus'](function(){
ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

}),$(window)['blur'](function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

})):(window['onfocus']=function(){
ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},window['onblur']=function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

});

},'initPowerButtonFix':function(){
var _0x50b97d=this['getHiddenProp']();
_0x50b97d&&(_0x50b97d=_0x50b97d['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0x50b97d,this['visChange']));
window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1);
window['addEventListener']('pageshow',function(){
ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x4b53f8=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x331896=0x0;
_0x331896<_0x4b53f8['length'];
_0x331896++)if(_0x4b53f8[_0x331896]+'Hidden'in document)return _0x4b53f8[_0x331896]+'Hidden';
return null;

},'isHidden':function(){
var _0x3146fd=this['getHiddenProp']();
return!_0x3146fd?!0x1:document[_0x3146fd];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():(ig['ua']['mobile']&&ig['game']&&ig['game']['resumeGame'](),ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']());

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x35e6fc;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x204d0d=this['bgmPlayer']['jukeboxPlayer'];
if(_0x204d0d){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x35e6fc=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x27c6cd=0.1;
ig['ua']['mobile']&&(_0x27c6cd=0.115,ig['ua']['android']&&(_0x27c6cd=0.45,_0x35e6fc&&(_0x27c6cd=0.3)));
_0x204d0d['settings']['spritemap']['music']&&(_0x35e6fc=_0x204d0d['settings']['spritemap']['music']['end']-_0x27c6cd,_0x204d0d['getCurrentTime']()>=_0x35e6fc&&(_0x35e6fc=_0x204d0d['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x204d0d['play'](_0x35e6fc,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x27c6cd)):_0x204d0d['setCurrentTime'](_0x35e6fc)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x35e6fc=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x27c6cd=0.1,ig['ua']['mobile']&&(_0x27c6cd=0.115,ig['ua']['android']&&(_0x27c6cd=0.45,_0x35e6fc&&(_0x27c6cd=0.3))),_0x204d0d=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x204d0d=0.05),ig['music']['currentTrack']&&(_0x35e6fc=ig['music']['currentTrack']['duration']-_0x27c6cd,ig['music']['currentTrack']['currentTime']>=_0x35e6fc&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x204d0d,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x27c6cd)):ig['music']['currentTrack']['currentTime']=_0x204d0d)));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x416fc3){
return null!==this['get'](_0x416fc3);

},'initUnset':function(_0xfdf7c9,_0x47465b){
null===this['get'](_0xfdf7c9)&&this['set'](_0xfdf7c9,_0x47465b);

},'get':function(_0x2a7d5b){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2a7d5b));

}catch(_0x3e6b45){
return window['localStorage']['getItem'](_0x2a7d5b);

}
},'getInt':function(_0x41e92a){
return~~this['get'](_0x41e92a);

},'getFloat':function(_0x93edf8){
return parseFloat(this['get'](_0x93edf8));

},'getBool':function(_0xe4b451){
return!!this['get'](_0xe4b451);

},'key':function(_0x8f2e38){
return this['isCapable']()?window['localStorage']['key'](_0x8f2e38):null;

},'set':function(_0xf9ba77,_0x59784c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xf9ba77,JSON['stringify'](_0x59784c));

}catch(_0x27744d){
console['log'](_0x27744d);

}
},'setHighest':function(_0x357b03,_0x62254e){
_0x62254e>this['getFloat'](_0x357b03)&&this['set'](_0x357b03,_0x62254e);

},'remove':function(_0x1b6624){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1b6624);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.mouse')['defines'](function(){
Mouse=ig['Class']['extend']({
'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x5c9e80 in this['bindings']){
this[_0x5c9e80]=_0x5c9e80;
for(var _0x1e7583=0x0;
_0x1e7583<this['bindings'][_0x5c9e80]['length'];
_0x1e7583++)ig['input']['bind'](this['bindings'][_0x5c9e80][_0x1e7583],_0x5c9e80);

}
},'getPos':function(){
if(ig['ua']['mobile']){
var _0x31a55f=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x'],_0x7bf3c2=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y'];
return new Vector2(_0x31a55f/ ig['sizeHandler']['scaleRatioMultiplier']['x'],_0x7bf3c2/ ig['sizeHandler']['scaleRatioMultiplier']['y']);

}_0x31a55f=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x'];
_0x7bf3c2=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y'];
return new Vector2(_0x31a55f,_0x7bf3c2);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x200fdb in this['bindings']){
this[_0x200fdb]=_0x200fdb;
for(var _0x579760=0x0;
_0x579760<this['bindings'][_0x200fdb]['length'];
_0x579760++)ig['input']['bind'](this['bindings'][_0x200fdb][_0x579760],_0x200fdb);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.gamepad-input')['defines'](function(){
ig['PADKEY']={
'BUTTON_0':0x0,'PADBUTTON_1':0x1,'BUTTON_2':0x2,'BUTTON_3':0x3,'BUTTON_LEFT_BUMPER':0x4,'BUTTON_RIGHT_BUMPER':0x5,'BUTTON_LEFT_TRIGGER':0x6,'BUTTON_RIGHT_TRIGGER':0x7,'BUTTON_LEFT_JOYSTICK':0xa,'BUTTON_RIGHT_JOYSTICK':0xb,'BUTTON_DPAD_UP':0xc,'BUTTON_DPAD_DOWN':0xd,'BUTTON_DPAD_LEFT':0xe,'BUTTON_DPAD_RIGHT':0xf,'BUTTON_MENU':0x10,'AXIS_LEFT_JOYSTICK_X':0x0,'AXIS_LEFT_JOYSTICK_Y':0x1,'AXIS_RIGHT_JOYSTICK_X':0x2,'AXIS_RIGHT_JOYSTICK_Y':0x3
};
ig['GamepadInput']=ig['Class']['extend']({
'isInit':!0x1,'isSupported':!0x1,'list':[],'bindings':{

},'states':{

},'presses':{

},'releases':{

},'downLocks':{

},'upLocks':{

},'leftStick':{
'x':0x0,'y':0x0
},'rightStick':{
'x':0x0,'y':0x0
},'start':function(){
if(!this['isInit']){
this['isInit']=!0x0;
var _0x25b66f=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x25b66f&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x25b66f;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x143b74){
return'object'==typeof _0x143b74?_0x143b74['pressed']:0x1==_0x143b74;

},'buttonDown':function(_0x238c8b){
if(_0x238c8b=this['bindings'][_0x238c8b])this['states'][_0x238c8b]=!0x0,this['downLocks'][_0x238c8b]||(this['presses'][_0x238c8b]=!0x0,this['downLocks'][_0x238c8b]=!0x0);

},'buttonUp':function(_0x1a5b83){
if((_0x1a5b83=this['bindings'][_0x1a5b83])&&this['downLocks'][_0x1a5b83]&&!this['upLocks'][_0x1a5b83])this['states'][_0x1a5b83]=!0x1,this['releases'][_0x1a5b83]=!0x0,this['upLocks'][_0x1a5b83]=!0x0;

},'clearPressed':function(){
for(var _0x18eed2 in this['releases'])this['states'][_0x18eed2]=!0x1,this['downLocks'][_0x18eed2]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x4f6f97,_0x5656fe){
this['bindings'][_0x4f6f97]=_0x5656fe;

},'unbind':function(_0x435a6c){
this['releases'][this['bindings'][_0x435a6c]]=!0x0;
this['bindings'][_0x435a6c]=null;

},'unbindAll':function(){
this['bindings']={

};
this['states']={

};
this['presses']={

};
this['releases']={

};
this['downLocks']={

};
this['upLocks']={

};

},'state':function(_0x5efdb5){
return this['states'][_0x5efdb5];

},'pressed':function(_0x482c35){
return this['presses'][_0x482c35];

},'released':function(_0x2a85e8){
return this['releases'][_0x2a85e8];

},'clamp':function(_0xaf5a55,_0x7e90a3,_0x255bcc){
return _0xaf5a55<_0x7e90a3?_0x7e90a3:_0xaf5a55>_0x255bcc?_0x255bcc:_0xaf5a55;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x2aab5a in this['bindings']){
for(var _0x34e774=!0x1,_0x1d3173=0x0;
_0x1d3173<this['list']['length'];
_0x1d3173++){
var _0x4e20b7=this['list'][_0x1d3173];
if(_0x4e20b7&&_0x4e20b7['buttons']&&this['buttonPressed'](_0x4e20b7['buttons'][_0x2aab5a])){
_0x34e774=!0x0;
break;

}
}_0x34e774?this['buttonDown'](_0x2aab5a):this['buttonUp'](_0x2aab5a);

}for(_0x1d3173=0x0;
_0x1d3173<this['list']['length'];
_0x1d3173++)if((_0x4e20b7=this['list'][_0x1d3173])&&_0x4e20b7['axes']){
_0x2aab5a=_0x4e20b7['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x34e774=_0x4e20b7['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4f9f0c=_0x4e20b7['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x4e20b7=_0x4e20b7['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x2aab5a)?0x0:_0x2aab5a;
this['leftStick']['y']+=isNaN(_0x34e774)?0x0:_0x34e774;
this['rightStick']['x']+=isNaN(_0x4f9f0c)?0x0:_0x4f9f0c;
this['rightStick']['y']+=isNaN(_0x4e20b7)?0x0:_0x4e20b7;

}0x0<this['list']['length']&&(this['leftStick']['x']=this['clamp'](this['leftStick']['x'],-0x1,0x1),this['leftStick']['y']=this['clamp'](this['leftStick']['y'],-0x1,0x1),this['rightStick']['x']=this['clamp'](this['rightStick']['x'],-0x1,0x1),this['rightStick']['y']=this['clamp'](this['rightStick']['y'],-0x1,0x1));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.gamepad')['requires']('plugins.io.gamepad-input')['defines'](function(){
Gamepad=ig['Class']['extend']({
'bindings':{
'padJump':[ig['PADKEY']['BUTTON_0']]
},'init':function(){
ig['gamepadInput']['start']();
for(var _0x2d2c00 in this['bindings'])for(var _0x5b41ca=0x0;
_0x5b41ca<this['bindings'][_0x2d2c00]['length'];
_0x5b41ca++)ig['gamepadInput']['bind'](this['bindings'][_0x2d2c00][_0x5b41ca],_0x2d2c00);

},'press':function(){

},'held':function(){

},'release':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.multitouch')['defines'](function(){
Multitouch=ig['Class']['extend']({
'init':function(){
ig['multitouchInput']['start']();

},'getTouchesPos':function(){
if(ig['ua']['mobile']){
if(0x0<ig['multitouchInput']['touches']['length']){
for(var _0xae3c0a=[],_0x30a4ad=0x0;
_0x30a4ad<ig['multitouchInput']['touches']['length'];
_0x30a4ad++){
var _0x3e88da=ig['multitouchInput']['touches'][_0x30a4ad];
_0xae3c0a['push']({
'x':_0x3e88da['x'],'y':_0x3e88da['y']
});

}return _0xae3c0a;

}return null;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x519177){
if(ig['ua']['touchDevice']){
var _0x378ac3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x158dd7=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x378ac3=ig['system']['scale']*(_0x378ac3/ ig['system']['realWidth']),_0x158dd7=ig['system']['scale']*(_0x158dd7/ ig['system']['realHeight']);
if(_0x519177['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x519177['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2049bf={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2049bf=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x18e3ed=0x0;
_0x18e3ed<_0x519177['touches']['length'];
_0x18e3ed++){
var _0x27a7b1=_0x519177['touches'][_0x18e3ed];
_0x27a7b1&&this['touches']['push']({
'x':(_0x27a7b1['clientX']-_0x2049bf['left'])/_0x378ac3,'y':(_0x27a7b1['clientY']-_0x2049bf['top'])/_0x158dd7
});

}
}else this['windowMove'](_0x519177);

}
},'touchdown':function(_0x384ca9){
var _0x23ee48=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x6ab735=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x23ee48=ig['system']['scale']*(_0x23ee48/ ig['system']['realWidth']),_0x6ab735=ig['system']['scale']*(_0x6ab735/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x384ca9);
else if(ig['ua']['touchDevice']&&_0x384ca9['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x384ca9['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x54932b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x54932b=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xa3c6eb=0x0;
_0xa3c6eb<_0x384ca9['touches']['length'];
_0xa3c6eb++){
var _0x103c5a=_0x384ca9['touches'][_0xa3c6eb];
_0x103c5a&&this['touches']['push']({
'x':(_0x103c5a['clientX']-_0x54932b['left'])/_0x23ee48,'y':(_0x103c5a['clientY']-_0x54932b['top'])/_0x6ab735
});

}
}
},'touchup':function(_0x1ad928){
var _0x3a8c69=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x3a8c69=ig['system']['scale']*(_0x3a8c69/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1ad928);
else{
this['lastEventUp']=_0x1ad928;
var _0x1b1756={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1b1756=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1ad928=(_0x1ad928['changedTouches'][0x0]['clientX']-_0x1b1756['left'])/_0x3a8c69;
for(_0x3a8c69=0x0;
_0x3a8c69<this['touches']['length'];
_0x3a8c69++)this['touches'][_0x3a8c69]['x']>=_0x1ad928-0x28&&this['touches'][_0x3a8c69]['x']<=_0x1ad928+0x28&&this['touches']['splice'](_0x3a8c69,0x1);

}
}
},'windowKeyDown':function(_0x303ac2){
var _0x527ae3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x300bb4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x527ae3=ig['system']['scale']*(_0x527ae3/ ig['system']['realWidth']),_0x300bb4=ig['system']['scale']*(_0x300bb4/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4f7e47={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f7e47=ig['system']['canvas']['getBoundingClientRect']());
_0x303ac2=_0x303ac2['changedTouches']?_0x303ac2['changedTouches']:[_0x303ac2];
for(var _0x1472c4=0x0;
_0x1472c4<_0x303ac2['length'];
++_0x1472c4){
for(var _0x11cfb8=_0x303ac2[_0x1472c4],_0x5b39dd='undefined'!=typeof _0x11cfb8['identifier']?_0x11cfb8['identifier']:'undefined'!=typeof _0x11cfb8['pointerId']?_0x11cfb8['pointerId']:0x1,_0x5c8fa6=(_0x11cfb8['clientX']-_0x4f7e47['left'])/_0x527ae3,_0x11cfb8=(_0x11cfb8['clientY']-_0x4f7e47['top'])/_0x300bb4,_0x2ad0fe=0x0;
_0x2ad0fe<this['touches']['length'];
++_0x2ad0fe)this['touches'][_0x2ad0fe]['identifier']==_0x5b39dd&&this['touches']['splice'](_0x2ad0fe,0x1);
this['touches']['push']({
'x':_0x5c8fa6,'y':_0x11cfb8,'identifier':_0x5b39dd
});

}for(_0x527ae3=0x0;
_0x527ae3<this['touches']['length'];
_0x527ae3++);

}
},'windowKeyUp':function(_0x30e6be){
_0x30e6be='undefined'!=typeof _0x30e6be['identifier']?_0x30e6be['identifier']:'undefined'!=typeof _0x30e6be['pointerId']?_0x30e6be['pointerId']:0x1;
for(var _0x41ddfe=0x0;
_0x41ddfe<this['touches']['length'];
++_0x41ddfe)this['touches'][_0x41ddfe]['identifier']==_0x30e6be&&this['touches']['splice'](_0x41ddfe,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();

},'windowMove':function(_0x3aadf9){
var _0x2192eb=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x19a4d1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2192eb=ig['system']['scale']*(_0x2192eb/ ig['system']['realWidth']),_0x19a4d1=ig['system']['scale']*(_0x19a4d1/ ig['system']['realHeight']),_0x303160={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x303160=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x534f02='undefined'!=typeof _0x3aadf9['identifier']?_0x3aadf9['identifier']:'undefined'!=typeof _0x3aadf9['pointerId']?_0x3aadf9['pointerId']:0x1,_0x3c4512=0x0;
_0x3c4512<this['touches']['length'];
++_0x3c4512)if(this['touches'][_0x3c4512]['identifier']==_0x534f02){
var _0x408638=(_0x3aadf9['clientY']-_0x303160['top'])/_0x19a4d1;
this['touches'][_0x3c4512]['x']=(_0x3aadf9['clientX']-_0x303160['left'])/_0x2192eb;
this['touches'][_0x3c4512]['y']=_0x408638;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x5df91f,_0x229b47){
null===this['get'](_0x5df91f)&&this['set'](_0x5df91f,_0x229b47);

},'set':function(_0x779bd,_0x39ac03){
this['tempData'][_0x779bd]=JSON['stringify'](_0x39ac03);

},'setHighest':function(_0x41301f,_0x10aeeb){
_0x10aeeb>this['getFloat'](_0x41301f)&&this['set'](_0x41301f,_0x10aeeb);

},'get':function(_0x3c7dc8){
return'undefined'==typeof this['tempData'][_0x3c7dc8]?null:JSON['parse'](this['tempData'][_0x3c7dc8]);

},'getInt':function(_0x9dfe29){
return~~this['get'](_0x9dfe29);

},'getFloat':function(_0x3a430e){
return parseFloat(this['get'](_0x3a430e));

},'getBool':function(_0x346619){
return!!this['get'](_0x346619);

},'isSet':function(_0x266487){
return null!==this['get'](_0x266487);

},'remove':function(_0x1fd480){
delete this['tempData'][_0x1fd480];

},'clear':function(){
this['tempData']={

};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput']();
ig['gamepadInput']=new ig['GamepadInput']();
this['unbindAll']();
this['initStorage']();
this['initMouse']();
this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll']();
ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0x577c36){
console['log']('using\x20fake\x20storage'),this['storage']=new ig['FakeStorage']();

}finally{
window['localStorage']['removeItem']('test');

}
},'initMouse':function(){
this['mouse']=new Mouse();

},'initKeyboard':function(){
this['keyboard']=new Keyboard();

},'initMultitouch':function(){
this['multitouch']=new Multitouch();

},'initGamepad':function(){
this['gamepad']=new Gamepad();

},'press':function(_0x37164c){
return ig['input']['pressed'](_0x37164c)||this['gamepad']&&this['gamepad']['press'](_0x37164c)?!0x0:!0x1;

},'held':function(_0x430823){
return ig['input']['state'](_0x430823)||this['gamepad']&&this['gamepad']['state'](_0x430823)?!0x0:!0x1;

},'release':function(_0x4422c1){
return ig['input']['released'](_0x4422c1)||this['gamepad']&&this['gamepad']['released'](_0x4422c1)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x3a674b,_0x58ea38,_0x15c4f1,_0x17520f,_0x506ced){
return _0x3a674b['x']>_0x58ea38+_0x17520f||_0x3a674b['x']<_0x58ea38||_0x3a674b['y']>_0x15c4f1+_0x506ced||_0x3a674b['y']<_0x15c4f1?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2ae25c){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x26f31d){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x26f31d);

},'storageGet':function(_0x3887b5){
return!this['localStorageSupport']?null:this['storage']['get'](_0x3887b5);

},'storageSet':function(_0x132cb5,_0x1102fb){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x132cb5,_0x1102fb);

},'assert':function(_0x2bed13,_0x228120,_0x5aa53a){
if(_0x228120!==_0x5aa53a)throw'actualValue:'+_0x228120+'\x20not\x20equal\x20to\x20testValue:'+_0x5aa53a+'\x20at\x20'+_0x2bed13;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game';
ig['Game']['prototype']['version']='1.0';
ig['Game']['prototype']['sessionData']={

};
ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x4492ed=this['storage']['get'](this['storageName']);
if(null===_0x4492ed||'undefined'===typeof _0x4492ed)_0x4492ed=this['initData']();
for(var _0x5be83a in _0x4492ed)this['sessionData'][_0x5be83a]=_0x4492ed[_0x5be83a];
this['storage']['set'](this['storageName'],_0x4492ed);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x388224=this['storage']['get'](this['storageName']),_0x488170;
for(_0x488170 in _0x388224)_0x388224[_0x488170]=this['sessionData'][_0x488170];
this['storage']['set'](this['storageName'],_0x388224);

};
ig['Game']['prototype']['load']=function(_0x28af28){
return this['storage']['get'](this['storageName'])[_0x28af28];

};
ig['Game']['prototype']['save']=function(_0x6b1e7,_0x2824a0){
var _0x55bab5=this['storage']['get'](this['storageName']);
_0x55bab5[_0x6b1e7]=_0x2824a0;
this['storage']['set'](this['storageName'],_0x55bab5);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'splash':new ig['Image']('media/graphics/game/bg.png'),'loadingbar0':new ig['Image']('media/graphics/game/ui/loadbar0.png'),'loadingbar1':new ig['Image']('media/graphics/game/ui/loadbar1.png'),'desktopCoverDIVID':'play-desktop','init':function(_0x28c120,_0x48e2d6){
this['parent'](_0x28c120,_0x48e2d6);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
ig['ua']['mobile']?setTimeout(function(){
ig['system']['setGame'](MyGame);

},0x1f4):this['tapToStartDiv']();

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
if(!(0.15>this['_drawStatus'])){
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x41d6c0;
_0x41d6c0=this['loadingbar0']['width'];
w2=this['loadingbar1']['width'];
h2=this['loadingbar1']['height'];
_0x41d6c0=0.5*ig['system']['width']-_0x41d6c0/0x2;
this['splash']['draw'](0x0,0x0);
this['loadingbar0']['draw'](_0x41d6c0,0x12c);
0.96<=this['_drawStatus']&&(this['_drawStatus']=0x1);
ig['system']['context']['drawImage'](this['loadingbar1']['data'],0x0,0x0,w2*this['_drawStatus'],h2,_0x41d6c0+0x2,0x12f,w2*this['_drawStatus'],h2);
ig['system']['context']['fillStyle']='#FFFFFF';
ig['system']['context']['textAlign']='center';
ig['system']['context']['font']='22pt\x20mainfont';
ig['system']['context']['fillText'](_STRINGS['Splash']['Loading'],ig['system']['width']/0x2,0x104);

}
},'tapToStartDiv':function(_0x1d2b0d){
this['desktopCoverDIV']=document['createElement']('div');
this['desktopCoverDIV']['id']=this['desktopCoverDIVID'];
this['desktopCoverDIV']['setAttribute']('class','play');
this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;
\x20display:\x20block;
\x20z-index:\x20999999;
\x20background-color:\x20rgba(23,\x2032,\x2053,\x200.7);
\x20visibility:\x20visible;
\x20font-size:\x2010vmin;
\x20text-align:\x20center;
\x20vertical-align:\x20middle;
\x20-webkit-touch-callout:\x20none;
\x20-webkit-user-select:\x20none;
\x20-khtml-user-select:\x20none;
\x20-moz-user-select:\x20none;
\x20-ms-user-select:\x20none;
\x20user-select:\x20none;
');
this['desktopCoverDIV']['innerHTML']='<div\x20style=\x27color:white;
background-color:\x20rgba(255,\x20255,\x20255,\x200.3);
\x20border:\x202px\x20solid\x20#fff;
\x20font-size:20px;
\x20border-radius:\x205px;
\x20position:\x20relative;
\x20float:\x20left;
\x20top:\x2050%;
\x20left:\x2050%;
\x20transform:\x20translate(-50%,\x20-50%);
\x27><div\x20style=\x27padding:20px\x2050px;
\x20font-family:\x20Arial;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['desktopCoverDIVID']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['desktopCoverDIVID']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x3c4d62){
console['log'](_0x3c4d62);

}this['desktopCoverDIV']['addEventListener']('click',function(){
try{
'undefined'!==typeof ig['soundHandler']?('undefined'!==typeof ig['soundHandler']['bgmPlayer']?'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']&&'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']():(ig['soundHandler']=null,ig['soundHandler']='undefined'!==typeof ig['soundList']?new ig['SoundHandler'](ig['soundList']):new ig['SoundHandler']()),'undefined'!==typeof ig['soundHandler']['sfxPlayer']?'function'===typeof ig['soundHandler']['sfxPlayer']['play']&&ig['soundHandler']['sfxPlayer']['play']('staticSound'):'undefined'!==typeof ig['soundHandler']['staticSound']?'function'===typeof ig['soundHandler']['staticSound']['play']&&ig['soundHandler']['staticSound']['play']():'function'===typeof ig['soundHandler']['playSound']&&ig['soundHandler']['playSound']('staticSound')):'undefined'!==typeof Howl?(ig['global']['staticSound']=new Howl({
'src':['media/audio/play/static.ogg','media/audio/play/static.mp3']
}),ig['global']['staticSound']['play']()):'undefined'!==typeof createjs&&'undefined'!==typeof createjs['Sound']&&'function'===typeof createjs['Sound']['play']&&createjs['Sound']['play']('opening');

}catch(_0x2b7b68){
console['log'](_0x2b7b68);

}this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x1d2b0d&&_0x1d2b0d();
ig['system']['setGame'](MyGame);

});

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x466657){
for(var _0x280ccc=0x0;
_0x280ccc<this['length'];
++_0x280ccc)if(this[_0x280ccc]===_0x466657)return _0x280ccc;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3de548=[],_0xf861b7=0x0;
_0xf861b7<this['tweens']['length'];
_0xf861b7++)this['tweens'][_0xf861b7]['update'](),this['tweens'][_0xf861b7]['complete']||_0x3de548['push'](this['tweens'][_0xf861b7]);
this['tweens']=_0x3de548;

}
};
ig['Entity']['prototype']['tween']=function(_0x263954,_0x492895,_0x1ec62b){
_0x263954=new ig['Tween'](this,_0x263954,_0x492895,_0x1ec62b);
this['tweens']['push'](_0x263954);
return _0x263954;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x1a7b77=0x0;
_0x1a7b77<this['tweens']['length'];
_0x1a7b77++)this['tweens'][_0x1a7b77]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0xecd101=0x0;
_0xecd101<this['tweens']['length'];
_0xecd101++)this['tweens'][_0xecd101]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x49bfa5){
for(var _0x202364=0x0;
_0x202364<this['tweens']['length'];
_0x202364++)this['tweens'][_0x202364]['stop'](_0x49bfa5);

};
ig['Tween']=function(_0xc824db,_0x361fa2,_0x6a213a,_0x8ece7c){
var _0x14c147={

},_0x80e99f={

},_0x4dab31={

},_0x2c0827=0x0,_0x2e4da3=!0x1,_0x22f81b=!0x1,_0x410140=!0x1;
this['duration']=_0x6a213a;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x8ece7c);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x2d3295){
_0x410140=_0x2d3295;

};
this['initEnd']=function(_0x118c3b,_0x31dc19,_0x76c2e3){
if('object'!==typeof _0x31dc19[_0x118c3b])_0x76c2e3[_0x118c3b]=_0x31dc19[_0x118c3b];
else for(subprop in _0x31dc19[_0x118c3b])_0x76c2e3[_0x118c3b]||(_0x76c2e3[_0x118c3b]={

}),this['initEnd'](subprop,_0x31dc19[_0x118c3b],_0x76c2e3[_0x118c3b]);

};
this['initStart']=function(_0x357c0f,_0x15ee1c,_0xe11a23,_0x507321){
if('object'!==typeof _0xe11a23[_0x357c0f])'undefined'!==typeof _0x15ee1c[_0x357c0f]&&(_0x507321[_0x357c0f]=_0xe11a23[_0x357c0f]);
else for(subprop in _0xe11a23[_0x357c0f])_0x507321[_0x357c0f]||(_0x507321[_0x357c0f]={

}),'undefined'!==typeof _0x15ee1c[_0x357c0f]&&this['initStart'](subprop,_0x15ee1c[_0x357c0f],_0xe11a23[_0x357c0f],_0x507321[_0x357c0f]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x2c0827=0x0;
-0x1==_0xc824db['tweens']['indexOf'](this)&&_0xc824db['tweens']['push'](this);
_0x22f81b=!0x0;
_0x2e4da3=new ig['Timer']();
for(var _0x2bcbe8 in _0x361fa2)this['initEnd'](_0x2bcbe8,_0x361fa2,_0x80e99f);
for(_0x2bcbe8 in _0x80e99f)this['initStart'](_0x2bcbe8,_0x80e99f,_0xc824db,_0x14c147),this['initDelta'](_0x2bcbe8,_0x4dab31,_0xc824db,_0x80e99f);

};
this['initDelta']=function(_0x64414e,_0x1e85ac,_0x48b1d3,_0x3fe3e0){
if('object'!==typeof _0x3fe3e0[_0x64414e])_0x1e85ac[_0x64414e]=_0x3fe3e0[_0x64414e]-_0x48b1d3[_0x64414e];
else for(subprop in _0x3fe3e0[_0x64414e])_0x1e85ac[_0x64414e]||(_0x1e85ac[_0x64414e]={

}),this['initDelta'](subprop,_0x1e85ac[_0x64414e],_0x48b1d3[_0x64414e],_0x3fe3e0[_0x64414e]);

};
this['propUpdate']=function(_0x1edeaa,_0x3b33fe,_0x9d73ea,_0x3a4282,_0x5ccdb7){
if('object'!==typeof _0x9d73ea[_0x1edeaa])_0x3b33fe[_0x1edeaa]='undefined'!=typeof _0x9d73ea[_0x1edeaa]?_0x9d73ea[_0x1edeaa]+_0x3a4282[_0x1edeaa]*_0x5ccdb7:_0x3b33fe[_0x1edeaa];
else for(subprop in _0x9d73ea[_0x1edeaa])this['propUpdate'](subprop,_0x3b33fe[_0x1edeaa],_0x9d73ea[_0x1edeaa],_0x3a4282[_0x1edeaa],_0x5ccdb7);

};
this['propSet']=function(_0x267544,_0x58d2ce,_0xff4191){
if('object'!==typeof _0x58d2ce[_0x267544])_0xff4191[_0x267544]=_0x58d2ce[_0x267544];
else for(subprop in _0x58d2ce[_0x267544])_0xff4191[_0x267544]||(_0xff4191[_0x267544]={

}),this['propSet'](subprop,_0x58d2ce[_0x267544],_0xff4191[_0x267544]);

};
this['update']=function(){
if(!_0x22f81b)return!0x1;
if(this['delay']){
if(_0x2e4da3['delta']()<this['delay'])return;
this['delay']=0x0;
_0x2e4da3['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x1b2668=(_0x2e4da3['delta']()+_0x2c0827)/this['duration'],_0x1b2668=0x1<_0x1b2668?0x1:_0x1b2668,_0x5e1dd3=this['easing'](_0x1b2668);
for(property in _0x4dab31)this['propUpdate'](property,_0xc824db,_0x14c147,_0x4dab31,_0x5e1dd3);
if(0x1<=_0x1b2668){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x410140&&_0x410140['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x14c147)this['propSet'](property,_0x14c147,_0xc824db);
_0x2c0827=0x0;
_0x2e4da3['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x1b2668={

};
_0x5e1dd3={

};
ig['merge'](_0x1b2668,_0x80e99f);
ig['merge'](_0x5e1dd3,_0x14c147);
ig['merge'](_0x14c147,_0x1b2668);
ig['merge'](_0x80e99f,_0x5e1dd3);
for(property in _0x80e99f)this['initDelta'](property,_0x4dab31,_0xc824db,_0x80e99f);
_0x2c0827=0x0;
_0x2e4da3['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x2e4da3&&_0x2e4da3['delta']&&(_0x2c0827+=_0x2e4da3['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x2e4da3&&_0x2e4da3['reset']&&_0x2e4da3['reset']();

};
this['stop']=function(_0x2afed1){
_0x2afed1&&(this['loop']=this['complete']=this['paused']=!0x1,_0x2c0827+=_0x6a213a,this['update']());
this['complete']=!0x0;

};

};
ig['Tween']['Loop']={
'Revert':0x1,'Reverse':0x2
};
ig['Tween']['Easing']={
'Linear':{

},'Quadratic':{

},'Cubic':{

},'Quartic':{

},'Quintic':{

},'Sinusoidal':{

},'Exponential':{

},'Circular':{

},'Elastic':{

},'Back':{

},'Bounce':{

}
};
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x10ffeb){
return _0x10ffeb;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x1e6fa8){
return _0x1e6fa8*_0x1e6fa8;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x513e29){
return-_0x513e29*(_0x513e29-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1043ad){
return 0x1>(_0x1043ad*=0x2)?0.5*_0x1043ad*_0x1043ad:-0.5*(--_0x1043ad*(_0x1043ad-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x5104a2){
return _0x5104a2*_0x5104a2*_0x5104a2;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x1ce0c4){
return--_0x1ce0c4*_0x1ce0c4*_0x1ce0c4+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x2f25fc){
return 0x1>(_0x2f25fc*=0x2)?0.5*_0x2f25fc*_0x2f25fc*_0x2f25fc:0.5*((_0x2f25fc-=0x2)*_0x2f25fc*_0x2f25fc+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x4d688c){
return _0x4d688c*_0x4d688c*_0x4d688c*_0x4d688c;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x3be35a){
return-(--_0x3be35a*_0x3be35a*_0x3be35a*_0x3be35a-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x3fa0c7){
return 0x1>(_0x3fa0c7*=0x2)?0.5*_0x3fa0c7*_0x3fa0c7*_0x3fa0c7*_0x3fa0c7:-0.5*((_0x3fa0c7-=0x2)*_0x3fa0c7*_0x3fa0c7*_0x3fa0c7-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x570284){
return _0x570284*_0x570284*_0x570284*_0x570284*_0x570284;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x5d0f71){
return(_0x5d0f71-=0x1)*_0x5d0f71*_0x5d0f71*_0x5d0f71*_0x5d0f71+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x364b64){
return 0x1>(_0x364b64*=0x2)?0.5*_0x364b64*_0x364b64*_0x364b64*_0x364b64*_0x364b64:0.5*((_0x364b64-=0x2)*_0x364b64*_0x364b64*_0x364b64*_0x364b64+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x3faf25){
return-Math['cos'](_0x3faf25*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0xaa1bcf){
return Math['sin'](_0xaa1bcf*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x1d2132){
return-0.5*(Math['cos'](Math['PI']*_0x1d2132)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x2ce284){
return 0x0==_0x2ce284?0x0:Math['pow'](0x2,0xa*(_0x2ce284-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x7d450c){
return 0x1==_0x7d450c?0x1:-Math['pow'](0x2,-0xa*_0x7d450c)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x393357){
return 0x0==_0x393357?0x0:0x1==_0x393357?0x1:0x1>(_0x393357*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x393357-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x393357-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3c8eba){
return-(Math['sqrt'](0x1-_0x3c8eba*_0x3c8eba)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x771aa6){
return Math['sqrt'](0x1- --_0x771aa6*_0x771aa6);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x4856f3){
return 0x1>(_0x4856f3/=0.5)?-0.5*(Math['sqrt'](0x1-_0x4856f3*_0x4856f3)-0x1):0.5*(Math['sqrt'](0x1-(_0x4856f3-=0x2)*_0x4856f3)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1d38e6){
var _0x161866,_0x5a5bf3=0.1,_0x258f45=0.4;
if(0x0==_0x1d38e6)return 0x0;
if(0x1==_0x1d38e6)return 0x1;
_0x258f45||(_0x258f45=0.3);
!_0x5a5bf3||0x1>_0x5a5bf3?(_0x5a5bf3=0x1,_0x161866=_0x258f45/0x4):_0x161866=_0x258f45/(0x2*Math['PI'])*Math['asin'](0x1/_0x5a5bf3);
return-(_0x5a5bf3*Math['pow'](0x2,0xa*(_0x1d38e6-=0x1))*Math['sin'](0x2*(_0x1d38e6-_0x161866)*Math['PI']/_0x258f45));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x20523a){
var _0x51065c,_0x5a4166=0.1,_0x518ec7=0.4;
if(0x0==_0x20523a)return 0x0;
if(0x1==_0x20523a)return 0x1;
_0x518ec7||(_0x518ec7=0.3);
!_0x5a4166||0x1>_0x5a4166?(_0x5a4166=0x1,_0x51065c=_0x518ec7/0x4):_0x51065c=_0x518ec7/(0x2*Math['PI'])*Math['asin'](0x1/_0x5a4166);
return _0x5a4166*Math['pow'](0x2,-0xa*_0x20523a)*Math['sin'](0x2*(_0x20523a-_0x51065c)*Math['PI']/_0x518ec7)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x3f1f67){
var _0x29dc7b,_0x235c51=0.1,_0x51968c=0.4;
if(0x0==_0x3f1f67)return 0x0;
if(0x1==_0x3f1f67)return 0x1;
_0x51968c||(_0x51968c=0.3);
!_0x235c51||0x1>_0x235c51?(_0x235c51=0x1,_0x29dc7b=_0x51968c/0x4):_0x29dc7b=_0x51968c/(0x2*Math['PI'])*Math['asin'](0x1/_0x235c51);
return 0x1>(_0x3f1f67*=0x2)?-0.5*_0x235c51*Math['pow'](0x2,0xa*(_0x3f1f67-=0x1))*Math['sin'](0x2*(_0x3f1f67-_0x29dc7b)*Math['PI']/_0x51968c):0.5*_0x235c51*Math['pow'](0x2,-0xa*(_0x3f1f67-=0x1))*Math['sin'](0x2*(_0x3f1f67-_0x29dc7b)*Math['PI']/_0x51968c)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x31dde1){
return _0x31dde1*_0x31dde1*(2.70158*_0x31dde1-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x206006){
return(_0x206006-=0x1)*_0x206006*(2.70158*_0x206006+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x55f18b){
return 0x1>(_0x55f18b*=0x2)?0.5*_0x55f18b*_0x55f18b*(3.5949095*_0x55f18b-2.5949095):0.5*((_0x55f18b-=0x2)*_0x55f18b*(3.5949095*_0x55f18b+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x36be98){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x36be98);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x3ab0a7){
return(_0x3ab0a7/=0x1)<0x1/2.75?7.5625*_0x3ab0a7*_0x3ab0a7:_0x3ab0a7<0x2/2.75?7.5625*(_0x3ab0a7-=1.5/2.75)*_0x3ab0a7+0.75:_0x3ab0a7<2.5/2.75?7.5625*(_0x3ab0a7-=2.25/2.75)*_0x3ab0a7+0.9375:7.5625*(_0x3ab0a7-=2.625/2.75)*_0x3ab0a7+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x43cca9){
return 0.5>_0x43cca9?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x43cca9):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x43cca9-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x15bc60,_0x3c40ca){
var _0x4706f7=_0x15bc60['length']-0x1,_0x365a01=_0x4706f7*_0x3c40ca,_0x1c0baf=Math['floor'](_0x365a01),_0x3880b6=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x3c40ca?_0x3880b6(_0x15bc60[0x0],_0x15bc60[0x1],_0x365a01):0x1<_0x3c40ca?_0x3880b6(_0x15bc60[_0x4706f7],_0x15bc60[_0x4706f7-0x1],_0x4706f7-_0x365a01):_0x3880b6(_0x15bc60[_0x1c0baf],_0x15bc60[_0x1c0baf+0x1>_0x4706f7?_0x4706f7:_0x1c0baf+0x1],_0x365a01-_0x1c0baf);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x1a4f52){
this['standing']=!0x1;
_0x1a4f52['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x1a4f52['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x1a4f52['collision']['slope']){
var _0x240162=_0x1a4f52['collision']['slope'];
if(0x0<this['bounciness']){
var _0xbcf111=this['vel']['x']*_0x240162['nx']+this['vel']['y']*_0x240162['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x240162['nx']*_0xbcf111)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x240162['ny']*_0xbcf111)*this['bounciness'];

}else _0xbcf111=(this['vel']['x']*_0x240162['x']+this['vel']['y']*_0x240162['y'])/(_0x240162['x']*_0x240162['x']+_0x240162['y']*_0x240162['y']),this['vel']['x']=_0x240162['x']*_0xbcf111,this['vel']['y']=_0x240162['y']*_0xbcf111,_0x240162=Math['atan2'](_0x240162['x'],_0x240162['y']),_0x240162>this['slopeStanding']['min']&&_0x240162<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x1a4f52['pos']['x'];
this['pos']['y']=_0x1a4f52['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x2e8a6f){
for(var _0x5e8c1f=0x0;
_0x5e8c1f<this['length'];
++_0x5e8c1f)if(this[_0x5e8c1f]===_0x2e8a6f)return _0x5e8c1f;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0xf67c05){
this['_tweens']['push'](_0xf67c05);

},'remove':function(_0x4c58d7){
_0x4c58d7=this['_tweens']['indexOf'](_0x4c58d7);
-0x1!==_0x4c58d7&&this['_tweens']['splice'](_0x4c58d7,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x4e8c02=0x0,_0x1e6305=null;
_0x4e8c02<this['_tweens']['length'];
)_0x1e6305=this['_tweens'][_0x4e8c02],_0x1e6305['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x1e6305),_0x1e6305['pause']()),_0x4e8c02++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x12adc9=0x0;
_0x12adc9<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x12adc9]['resume'](),_0x12adc9++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x5fac0b,_0x38e8b6){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x4aa8fa=0x0;
for(_0x5fac0b=void 0x0!==_0x5fac0b?_0x5fac0b:ig['game']['tweens']['now']();
_0x4aa8fa<this['_tweens']['length'];
)this['_tweens'][_0x4aa8fa]['update'](_0x5fac0b)||_0x38e8b6?_0x4aa8fa++:this['_tweens']['splice'](_0x4aa8fa,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2c1a18){
this['_object']=_0x2c1a18;

},'to':function(_0x44028a,_0x494670){
this['_valuesEnd']=_0x44028a;
void 0x0!==_0x494670&&(this['_duration']=_0x494670);
return this;

},'start':function(_0x582044){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x582044?_0x582044:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x3d601a in this['_valuesEnd']){
if(this['_valuesEnd'][_0x3d601a]instanceof Array){
if(0x0===this['_valuesEnd'][_0x3d601a]['length'])continue;
this['_valuesEnd'][_0x3d601a]=[this['_object'][_0x3d601a]]['concat'](this['_valuesEnd'][_0x3d601a]);

}void 0x0!==this['_object'][_0x3d601a]&&(this['_valuesStart'][_0x3d601a]=this['_object'][_0x3d601a],!0x1===this['_valuesStart'][_0x3d601a]instanceof Array&&(this['_valuesStart'][_0x3d601a]*=0x1),this['_valuesStartRepeat'][_0x3d601a]=this['_valuesStart'][_0x3d601a]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
ig['game']['tweens']['remove'](this);
this['_isPlaying']=!0x1;
null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']);
this['stopChainedTweens']();
return this;

},'pause':function(){
if(!this['_isPlaying'])return this;
ig['game']['tweens']['remove'](this);
this['_isPlaying']=!0x1;
this['_pauseTime']=ig['game']['tweens']['now']();
null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']);
return this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x3174e0=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x3174e0;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x6fc608=0x0,_0x281b83=this['_chainedTweens']['length'];
_0x6fc608<_0x281b83;
_0x6fc608++)this['_chainedTweens'][_0x6fc608]['stop']();

},'delay':function(_0x3c6d8a){
this['_delayTime']=_0x3c6d8a;
return this;

},'repeat':function(_0xdba67b){
this['_repeat']=_0xdba67b;
return this;

},'repeatDelay':function(_0x3997c8){
this['_repeatDelayTime']=_0x3997c8;
return this;

},'yoyo':function(_0x58d63d){
this['_yoyo']=_0x58d63d;
return this;

},'easing':function(_0x437349){
this['_easingFunction']=_0x437349;
return this;

},'interpolation':function(_0x4e365b){
this['_interpolationFunction']=_0x4e365b;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x19bfeb){
this['_onStartCallback']=_0x19bfeb;
return this;

},'onUpdate':function(_0x21ed3a){
this['_onUpdateCallback']=_0x21ed3a;
return this;

},'onComplete':function(_0xacb4f8){
this['_onCompleteCallback']=_0xacb4f8;
return this;

},'onStop':function(_0x2a71d4){
this['_onStopCallback']=_0x2a71d4;
return this;

},'onPause':function(_0x3ebbff){
this['_onPauseCallback']=_0x3ebbff;
return this;

},'onResume':function(_0x3e55ac){
this['_onResumeCallback']=_0x3e55ac;
return this;

},'update':function(_0x3208d1){
var _0x471ce2,_0x2efc51,_0x2c3dbc;
if(_0x3208d1<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x2efc51=(_0x3208d1-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x2efc51=0x1<_0x2efc51?0x1:_0x2efc51;
_0x2c3dbc=this['_easingFunction'](_0x2efc51);
for(_0x471ce2 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x471ce2]){
var _0x1979a6=this['_valuesStart'][_0x471ce2]||0x0,_0x367452=this['_valuesEnd'][_0x471ce2];
_0x367452 instanceof Array?this['_object'][_0x471ce2]=this['_interpolationFunction'](_0x367452,_0x2c3dbc):('string'===typeof _0x367452&&(_0x367452='+'===_0x367452['charAt'](0x0)||'-'===_0x367452['charAt'](0x0)?_0x1979a6+parseFloat(_0x367452):parseFloat(_0x367452)),'number'===typeof _0x367452&&(this['_object'][_0x471ce2]=_0x1979a6+(_0x367452-_0x1979a6)*_0x2c3dbc));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2c3dbc);
if(0x1===_0x2efc51)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x471ce2 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x471ce2]&&(this['_valuesStartRepeat'][_0x471ce2]=_valuesStartRepeat[_0x471ce2]+parseFloat(_valuesEnd[_0x471ce2])),this['_yoyo']&&(_0x2efc51=this['_valuesStartRepeat'][_0x471ce2],this['_valuesStartRepeat'][_0x471ce2]=this['_valuesEnd'][_0x471ce2],this['_valuesEnd'][_0x471ce2]=_0x2efc51),this['_valuesStart'][_0x471ce2]=this['_valuesStartRepeat'][_0x471ce2];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x3208d1+this['_repeatDelayTime']:_0x3208d1+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x3208d1=0x0;
for(_0x471ce2=this['_chainedTweens']['length'];
_0x3208d1<_0x471ce2;
_0x3208d1++)this['_chainedTweens'][_0x3208d1]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x2bddfa=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x164b59,_0x4dcf4b){
var _0x357316=_0x164b59['length']-0x1,_0x1bce61=_0x357316*_0x4dcf4b,_0x31b436=Math['floor'](_0x1bce61),_0x4b3c2e=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4dcf4b?_0x4b3c2e(_0x164b59[0x0],_0x164b59[0x1],_0x1bce61):0x1<_0x4dcf4b?_0x4b3c2e(_0x164b59[_0x357316],_0x164b59[_0x357316-0x1],_0x357316-_0x1bce61):_0x4b3c2e(_0x164b59[_0x31b436],_0x164b59[_0x31b436+0x1>_0x357316?_0x357316:_0x31b436+0x1],_0x1bce61-_0x31b436);

},'Bezier':function(_0x59d38f,_0x5a68fe){
for(var _0x4e9973=0x0,_0x177652=_0x59d38f['length']-0x1,_0x5c246a=Math['pow'],_0x6a19ba=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x58670f=0x0;
_0x58670f<=_0x177652;
_0x58670f++)_0x4e9973+=_0x5c246a(0x1-_0x5a68fe,_0x177652-_0x58670f)*_0x5c246a(_0x5a68fe,_0x58670f)*_0x59d38f[_0x58670f]*_0x6a19ba(_0x177652,_0x58670f);
return _0x4e9973;

},'CatmullRom':function(_0x46203b,_0x4987e1){
var _0x668b02=_0x46203b['length']-0x1,_0x29b9ce=_0x668b02*_0x4987e1,_0x33926a=Math['floor'](_0x29b9ce),_0x188ab3=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x46203b[0x0]===_0x46203b[_0x668b02]?(0x0>_0x4987e1&&(_0x33926a=Math['floor'](_0x29b9ce=_0x668b02*(0x1+_0x4987e1))),_0x188ab3(_0x46203b[(_0x33926a-0x1+_0x668b02)%_0x668b02],_0x46203b[_0x33926a],_0x46203b[(_0x33926a+0x1)%_0x668b02],_0x46203b[(_0x33926a+0x2)%_0x668b02],_0x29b9ce-_0x33926a)):0x0>_0x4987e1?_0x46203b[0x0]-(_0x188ab3(_0x46203b[0x0],_0x46203b[0x0],_0x46203b[0x1],_0x46203b[0x1],-_0x29b9ce)-_0x46203b[0x0]):0x1<_0x4987e1?_0x46203b[_0x668b02]-(_0x188ab3(_0x46203b[_0x668b02],_0x46203b[_0x668b02],_0x46203b[_0x668b02-0x1],_0x46203b[_0x668b02-0x1],_0x29b9ce-_0x668b02)-_0x46203b[_0x668b02]):_0x188ab3(_0x46203b[_0x33926a?_0x33926a-0x1:0x0],_0x46203b[_0x33926a],_0x46203b[_0x668b02<_0x33926a+0x1?_0x668b02:_0x33926a+0x1],_0x46203b[_0x668b02<_0x33926a+0x2?_0x668b02:_0x33926a+0x2],_0x29b9ce-_0x33926a);

},'Utils':{
'Linear':function(_0x40d40b,_0x34b163,_0x576eca){
return(_0x34b163-_0x40d40b)*_0x576eca+_0x40d40b;

},'Bernstein':function(_0xcaa055,_0x3f5b50){
var _0x3010cd=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x3010cd(_0xcaa055)/_0x3010cd(_0x3f5b50)/_0x3010cd(_0xcaa055-_0x3f5b50);

},'Factorial':function(_0x2066c9){
var _0x3cbd85=0x1;
if(_0x2bddfa[_0x2066c9])return _0x2bddfa[_0x2066c9];
for(var _0x46d0a6=_0x2066c9;
0x1<_0x46d0a6;
_0x46d0a6--)_0x3cbd85*=_0x46d0a6;
return _0x2bddfa[_0x2066c9]=_0x3cbd85;

},'CatmullRom':function(_0x4caf51,_0x5c710c,_0x1b078e,_0x5bebac,_0x1a8c70){
_0x4caf51=0.5*(_0x1b078e-_0x4caf51);
_0x5bebac=0.5*(_0x5bebac-_0x5c710c);
var _0x2bab9e=_0x1a8c70*_0x1a8c70;
return(0x2*_0x5c710c-0x2*_0x1b078e+_0x4caf51+_0x5bebac)*_0x1a8c70*_0x2bab9e+(-0x3*_0x5c710c+0x3*_0x1b078e-0x2*_0x4caf51-_0x5bebac)*_0x2bab9e+_0x4caf51*_0x1a8c70+_0x5c710c;

}
}
};

});
ig['baked']=!0x0;
ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x345e09=getQueryVariable('webview');
if(_0x345e09)switch(_0x345e09){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x345e09=getQueryVariable('debug'))switch(_0x345e09){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x1b9a17,_0x1c5e9b){
this['game']=_0x1b9a17;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x1c5e9b);

},'loadLevel':function(_0x506fb8){
for(var _0x66b6f3 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x3d47aa=ig['domHandler']['getElementById']('#'+_0x66b6f3);
ig['domHandler']['hide'](_0x3d47aa);

}this['currentLevel']=_0x506fb8;
this['game']['loadLevel'](this['levels'][_0x506fb8]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x34e66f){
this['currentLevel']=_0x34e66f;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x34e66f]);
return!0x0;

},'append':function(_0x36a469){
newLevels=[];
return'object'===typeof _0x36a469?(_0x36a469['constructor']===[]['constructor']?newLevels=_0x36a469:newLevels[0x0]=_0x36a469,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x5aeea5){
var _0x216e7b=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x5aeea5&&(_0x216e7b=i);
return 0x0<=_0x216e7b?this['loadLevel'](_0x216e7b):!0x1;

},'firstLevel':function(){
return this['loadLevel'](0x0);

},'lastLevel':function(){
return this['loadLevel'](this['levels']['length']-0x1);

},'reloadLevel':function(){
return this['loadLevel'](this['currentLevel']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.impact-storage')['requires']('impact.game')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x424f06){
return null!==this['get'](_0x424f06);

},'initUnset':function(_0x1d7c0d,_0x383e72){
null===this['get'](_0x1d7c0d)&&this['set'](_0x1d7c0d,_0x383e72);

},'get':function(_0x3482f7){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3482f7));

}catch(_0x19984b){
return window['localStorage']['getItem'](_0x3482f7);

}
},'getInt':function(_0x3271b3){
return~~this['get'](_0x3271b3);

},'getFloat':function(_0x28ebdd){
return parseFloat(this['get'](_0x28ebdd));

},'getBool':function(_0x3d8a5e){
return!!this['get'](_0x3d8a5e);

},'key':function(_0x51d016){
return this['isCapable']()?window['localStorage']['key'](_0x51d016):null;

},'set':function(_0x34d369,_0x524d7c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x34d369,JSON['stringify'](_0x524d7c));

}catch(_0x108d27){
console['log'](_0x108d27);

}
},'setHighest':function(_0x34bac7,_0x4bef5c){
_0x4bef5c>this['getFloat'](_0x34bac7)&&this['set'](_0x34bac7,_0x4bef5c);

},'remove':function(_0x4383b4){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4383b4);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.nimpact')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'anchor':{
'x':0x0,'y':0x0
},'scale':{
'x':0x1,'y':0x1
},'children':[],'fixedToCamera':!0x1,'init':function(_0x13680a,_0xc7f11e,_0x540522){
this['parent'](_0x13680a,_0xc7f11e,_0x540522);
this['posDif']={

};
this['posDif']['x']=this['pos']['x']-ig['game']['screen']['x'];
this['posDif']['y']=this['pos']['y']-ig['game']['screen']['y'];

},'ready':function(){
this['fixedToCamera']&&(this['posDif']['x']=this['pos']['x']-ig['game']['screen']['x'],this['posDif']['y']=this['pos']['y']-ig['game']['screen']['y']);

},'refreshPos':function(){
this['pos']['x']=ig['game']['screen']['x']+this['posDif']['x'];
this['pos']['y']=ig['game']['screen']['y']+this['posDif']['y'];

},'update':function(){
this['parent']();
this['fixedToCamera']&&this['refreshPos']();

},'draw':function(){
var _0x4d1cdf=ig['system']['context'];
_0x4d1cdf['save']();
_0x4d1cdf['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y']));
_0x4d1cdf['scale'](this['scale']['x'],this['scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x4d1cdf['restore']();

},'setScale':function(_0x1ac2f6,_0x5279bd){
var _0x5fe812=this['size']['x'],_0x3d71ad=this['size']['y'];
this['scale']['x']=_0x1ac2f6;
this['scale']['y']=_0x5279bd||this['scale']['x'];
var _0x9c8265=this['scale']['x']/ ig['system']['scale'],_0xc1270b=this['scale']['y']/ ig['system']['scale'],_0x422738=_0x5fe812*_0x9c8265,_0x4726f4=_0x3d71ad*_0xc1270b;
this['size']['x']=0x0<=_0x422738?_0x422738:-_0x422738;
this['size']['y']=0x0<=_0x4726f4?_0x4726f4:-_0x4726f4;
this['pos']['x']=0x0<_0x422738?this['pos']['x']+(_0x5fe812-_0x422738)*this['anchor']['x']:this['pos']['x']+((_0x5fe812-_0x422738)*this['anchor']['x']-_0x422738);
this['pos']['y']=0x0<_0x4726f4?this['pos']['y']+(_0x3d71ad-_0x4726f4)*this['anchor']['y']:this['pos']['y']+((_0x5fe812-_0x4726f4)*this['anchor']['y']-_0x4726f4);
for(var _0x3acb4f in this['anims'])this['anims'][_0x3acb4f]['flip']['x']=0x0>_0x9c8265?!0x0:!0x1,this['anims'][_0x3acb4f]['flip']['y']=0x0>_0xc1270b?!0x0:!0x1;

},'setAnchor':function(_0x1e1649,_0x4d8e5b){
this['anchor']['x']=_0x1e1649;
this['anchor']['y']=null==_0x4d8e5b?_0x1e1649:_0x4d8e5b;
this['pos']['x']-=this['size']['x']*this['anchor']['x'];
this['pos']['y']-=this['size']['y']*this['anchor']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'nSetPos':function(_0x2ee8aa,_0x3a2358){
this['pos']['x']=_0x2ee8aa;
this['pos']['y']=_0x3a2358;
this['setAnchor'](this['anchor']['x'],this['anchor']['y']);
this['setScale'](this['scale']['x'],this['scale']['y']);

},'getCenterX':function(){
return this['pos']['x']+this['size']['x']/0x2;

},'getCenterY':function(){
return this['pos']['y']+this['size']['y']/0x2;

},'getCenter':function(){
return{
'x':this['pos']['x']+this['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']/0x2
};

},'spawnEntity':function(_0x44343f,_0x2eeeb5,_0x3174a1,_0x405bd7){
_0x405bd7=ig['merge']({
'zIndex':this['zIndex']+0x1,'parents':this
},_0x405bd7);
_0x44343f=ig['game']['spawnEntity'](_0x44343f,_0x2eeeb5,_0x3174a1,_0x405bd7);
this['children']['push'](_0x44343f);
ig['game']['sortEntitiesDeferred']();
return _0x44343f;

},'kill':function(){
for(var _0x374c73=0x0;
_0x374c73<this['children']['length'];
_0x374c73++)null!=this['children'][_0x374c73]&&ig['game']['removeEntity'](this['children'][_0x374c73]);
ig['game']['removeEntity'](this);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
'notChecked'==this['_isEnabled']&&(console['log']('Fullscreen\x20plugin\x20v1.1'),this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1);
return this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();

},'requestFullscreen':function(){
var _0x590ea8=document['documentElement'];
_0x590ea8['requestFullscreen']?_0x590ea8['requestFullscreen']():_0x590ea8['webkitRequestFullscreen']?_0x590ea8['webkitRequestFullscreen']():_0x590ea8['mozRequestFullScreen']?_0x590ea8['mozRequestFullScreen']():_0x590ea8['msRequestFullscreen']?_0x590ea8['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x39cddb){
var _0x1baff8=ig['Fullscreen']['divs'],_0x2e5152;
for(_0x2e5152 in _0x1baff8)_0x1baff8=ig['domHandler']['getElementById']('#'+_0x2e5152),ig['domHandler']['hide'](_0x1baff8);
return this['parent'](_0x39cddb);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x43a749=ig['Fullscreen']['divs'],_0x37c757;
for(_0x37c757 in _0x43a749){
var _0x187e9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x2e50b2=ig['domHandler']['getElementById']('#'+_0x37c757),_0x3e651d=_0x43a749[_0x37c757]['entity_pos_x'],_0x364418=_0x43a749[_0x37c757]['entity_pos_y'],_0x1848f8=_0x43a749[_0x37c757]['width'],_0x1ac0ff=_0x43a749[_0x37c757]['height'],_0x4b90fb=ig['domHandler']['getElementById']('#canvas'),_0x667702=ig['domHandler']['getOffsets'](_0x4b90fb);
ig['ua']['mobile']?(_0x4b90fb=_0x667702['left'],_0x667702=_0x667702['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3e651d=Math['floor'](_0x4b90fb+_0x3e651d*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x364418=Math['floor'](_0x667702+_0x364418*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1848f8=Math['floor'](_0x1848f8*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1ac0ff=Math['floor'](_0x1ac0ff*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3e651d=Math['floor'](_0x3e651d*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x364418=Math['floor'](_0x364418*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1848f8=Math['floor'](_0x1848f8*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1ac0ff=Math['floor'](_0x1ac0ff*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x4b90fb=_0x667702['left'],_0x667702=_0x667702['top'],_0x3e651d=Math['floor'](_0x4b90fb+_0x3e651d*_0x187e9)+'px',_0x364418=Math['floor'](_0x667702+_0x364418*_0x187e9)+'px',_0x1848f8=Math['floor'](_0x1848f8*_0x187e9)+'px',_0x1ac0ff=Math['floor'](_0x1ac0ff*_0x187e9)+'px');
ig['domHandler']['css'](_0x2e50b2,{
'float':'left','position':'absolute','left':_0x3e651d,'top':_0x364418,'width':_0x1848f8,'height':_0x1ac0ff,'z-index':0x3
});
_0x43a749[_0x37c757]['font-size']&&ig['domHandler']['css'](_0x2e50b2,{
'font-size':_0x43a749[_0x37c757]['font-size']*_0x187e9+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'isShown':!0x0,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x253260,_0x1ae75a,_0xf457b5){
this['parent'](_0x253260,_0x1ae75a,_0xf457b5);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0x4dde93=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4dde93&&ig['domHandler']['hide'](_0x4dde93);

},'show':function(){
this['isShown']=!0x0;
var _0x23fdae=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x23fdae&&ig['domHandler']['show'](_0x23fdae);

},'hide':function(){
this['isShown']=!0x1;
var _0x4f97d2=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4f97d2&&ig['domHandler']['hide'](_0x4f97d2);

},'initSize':function(){
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['createClickableLayer']();
this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x175cd1=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x175cd1?(ig['domHandler']['show'](_0x175cd1),ig['domHandler']['attr'](_0x175cd1,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x1cc974,_0x160af9){
_0x1cc974=this['pos']['x'];
_0x160af9=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x1cc974&&this['prevPos']['y']===_0x160af9)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x1cc974,this['prevPos']['y']=_0x160af9);

},'draw':function(){
this['isReady']&&this['isShown']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x367e76=this['identifier'],_0x2252df=this['invisImagePath'],_0xee788e=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0xee788e,'id',_0x367e76);
ig['domHandler']['attr'](_0xee788e,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x2904aa=ig['domHandler']['create']('a'),_0x50b2b8=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x50b2b8,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x50b2b8,'src',_0x2252df);
_0x2252df=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x201787=ig['domHandler']['getElementById']('#canvas'),_0x2b7c8f=ig['domHandler']['getOffsets'](_0x201787),_0x201787=_0x2b7c8f['left'],_0x2b7c8f=_0x2b7c8f['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x201787=Math['floor'](_0x201787+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2b7c8f=Math['floor'](_0x2b7c8f+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1ec6a4=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2252df=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x201787=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2b7c8f=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1ec6a4=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2252df=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x201787=ig['domHandler']['getElementById']('#canvas'),_0x2b7c8f=ig['domHandler']['getOffsets'](_0x201787),_0x201787=_0x2b7c8f['left'],_0x2b7c8f=_0x2b7c8f['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x201787=Math['floor'](_0x201787+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2b7c8f=Math['floor'](_0x2b7c8f+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1ec6a4=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2252df=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x201787=Math['floor'](_0x201787+this['pos']['x']*_0x2252df)+'px',_0x2b7c8f=Math['floor'](_0x2b7c8f+this['pos']['y']*_0x2252df)+'px',_0x1ec6a4=Math['floor'](this['size']['x']*_0x2252df)+'px',_0x2252df=Math['floor'](this['size']['y']*_0x2252df)+'px');
ig['domHandler']['css'](_0xee788e,{
'float':'left','position':'absolute','left':_0x201787,'top':_0x2b7c8f,'width':_0x1ec6a4,'height':_0x2252df,'z-index':0x3
});
ig['domHandler']['addEvent'](_0xee788e,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x2904aa,_0x50b2b8);
ig['domHandler']['appendChild'](_0xee788e,_0x2904aa);
ig['domHandler']['appendToBody'](_0xee788e);
ig['Fullscreen']['divs'][_0x367e76]={

};
ig['Fullscreen']['divs'][_0x367e76]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x367e76]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x367e76]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x367e76]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x44b31f,_0xe5637d,_0x419ee5,_0x4fe6de){
this['r']=_0x44b31f||0x0;
this['g']=_0xe5637d||0x0;
this['b']=_0x419ee5||0x0;
this['a']=_0x4fe6de||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x4a655e=this['r']['toString'](0x10),_0x1cd2cb=this['g']['toString'](0x10),_0x440289=this['b']['toString'](0x10);
0x2>_0x4a655e['length'];
)_0x4a655e='0'+_0x4a655e;
for(;
0x2>_0x1cd2cb['length'];
)_0x1cd2cb='0'+_0x1cd2cb;
for(;
0x2>_0x440289['length'];
)_0x440289='0'+_0x440289;
return'#'+_0x4a655e+_0x1cd2cb+_0x440289;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

});
this['START_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0);
console['log']('spawn\x20branding');

}
});
EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0xe3e43e,_0x261fab,_0x44f7af){
this['parent'](_0xe3e43e,_0x261fab,_0x44f7af);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0xe3e43e=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x261fab=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0xe3e43e['chain'](_0x261fab);
_0xe3e43e['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2e3123){
for(k in dynamicClickableEntityDivs)if(k==_0x2e3123)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x51cd44,_0x56cdab,_0x4b48aa){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x51cd44)?(ig['game']['showOverlay']([_0x51cd44]),$('#'+_0x51cd44)['find']('[href]')['attr']('href',_0x56cdab)):this['createClickableOutboundLayer'](_0x51cd44,_0x56cdab,'media/graphics/misc/invisible.png',_0x4b48aa));

},'createClickableOutboundLayer':function(_0x189ea3,_0x5974ff,_0x259649,_0x25f327){
var _0x4e8d21=ig['$new']('div');
_0x4e8d21['id']=_0x189ea3;
document['body']['appendChild'](_0x4e8d21);
_0x4e8d21=$('#'+_0x4e8d21['id']);
_0x4e8d21['css']('float','left');
_0x4e8d21['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x345a13=window['innerHeight']/mobileHeight,_0x4d08ba=window['innerWidth']/mobileWidth;
_0x4e8d21['css']('left',this['pos']['x']*_0x4d08ba);
_0x4e8d21['css']('top',this['pos']['y']*_0x345a13);
_0x4e8d21['css']('width',this['size']['x']*_0x4d08ba);
_0x4e8d21['css']('height',this['size']['y']*_0x345a13);

}else _0x345a13=w/0x2-destW/0x2,_0x4d08ba=h/0x2-destH/0x2,console['log'](_0x345a13,_0x4d08ba),_0x4e8d21['css']('left',_0x345a13+this['pos']['x']*multiplier),_0x4e8d21['css']('top',_0x4d08ba+this['pos']['y']*multiplier),_0x4e8d21['css']('width',this['size']['x']*multiplier),_0x4e8d21['css']('height',this['size']['y']*multiplier);
_0x25f327?_0x4e8d21['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5974ff+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x259649+'\x27></a>'):_0x4e8d21['html']('<a\x20href=\x27'+_0x5974ff+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x259649+'\x27></a>');
dynamicClickableEntityDivs[_0x189ea3]={

};
dynamicClickableEntityDivs[_0x189ea3]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x189ea3]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x189ea3]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x189ea3]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['font']='12px\x20Arial';
ig['system']['context']['textAlign']='left';
0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1;
this['parent']();
this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
this['END_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x1388,'check':function(_0x2278aa){
this['objectArray']['push'](_0x2278aa);

},'clickObject':function(_0x18a4f1){
this['isFirstPressed']&&'function'==typeof _0x18a4f1['clicked']&&(_0x18a4f1['clicked'](),this['addToClickedObjectList'](_0x18a4f1));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x18a4f1['clicking']&&_0x18a4f1['clicking']();
this['isReleased']&&'function'==typeof _0x18a4f1['released']&&(_0x18a4f1['released'](),this['removeFromClickedObjectList'](_0x18a4f1));

},'downAnim':function(){

},'upAnim':function(){

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
this['pos']['x']-=0.5*this['size']['x'];
this['pos']['y']-=0.5*this['size']['y'];

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x4b9712=null,_0x1c0d21=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x1c0d21&&(_0x1c0d21=this['objectArray'][a]['zIndex'],_0x4b9712=this['objectArray'][a]);
if(null!=_0x4b9712)null!=this['hoveringItem']?(this['hoveringItem']!=_0x4b9712&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x4b9712['over']&&_0x4b9712['over']()),this['isReleased']&&null!=this['clickedObjectList'][0x0]&&this['hoveringItem']!=this['clickedObjectList'][0x0]&&('function'==typeof this['clickedObjectList'][0x0]['releasedOutside']&&this['clickedObjectList'][0x0]['releasedOutside'](),this['clickedObjectList']=[])):'function'==typeof _0x4b9712['over']&&_0x4b9712['over'](),this['hoveringItem']=_0x4b9712,this['clickObject'](_0x4b9712),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x4b9712=0x0;
_0x4b9712<this['clickedObjectList']['length'];
_0x4b9712++)_0x1c0d21=this['clickedObjectList'][_0x4b9712],'function'==typeof _0x1c0d21['releasedOutside']&&_0x1c0d21['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');
ig['input']['pressed']('click')&&this['downAnim']();
ig['input']['released']('click')&&this['upAnim']();

},'addToClickedObjectList':function(_0x437687){
this['clickedObjectList']['push'](_0x437687);

},'removeFromClickedObjectList':function(_0x26392c){
for(var _0x3323aa=[],_0x35c876=0x0;
_0x35c876<this['clickedObjectList']['length'];
_0x35c876++){
var _0x5a9b88=this['clickedObjectList'][_0x35c876];
_0x5a9b88!=_0x26392c&&_0x3323aa['push'](_0x5a9b88);

}this['clickedObjectList']=_0x3323aa;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.plain')['requires']('impact.entity')['defines'](function(){
EntityPlain=ig['Entity']['extend']({
'sc':0x1,'sheetX':0x1,'sheetY':0x1,'gravityFactor':0x0,'clearColor':null,'tweening':!0x1,'soloLayer':!0x1,'targetPointIndex':0x0,'layerIndex':0x0,'which':0x0,'size':{
'x':0x32,'y':0x32
},'halfSize':{
'x':0x32,'y':0x32
},'oriPos':{
'x':0x0,'y':0x0
},'center':{
'x':0x0,'y':0x0
},'ctxRef':null,'angle':0x0,'zIndex':0x1,'editable':!0x1,'zIndex':0x5,'halfWidth':0x10e,'halfHeight':0x1e0,'init':function(_0x5ec3f8,_0x445a04,_0x374849){
var _0x432cc8=this['preStat'](_0x5ec3f8,_0x445a04,_0x374849);
_0x432cc8&&(_0x5ec3f8=_0x432cc8['x'],_0x445a04=_0x432cc8['y']);
this['parent'](_0x5ec3f8,_0x445a04,_0x374849);
this['postStat'](_0x5ec3f8,_0x445a04,_0x374849);

},'starPattern':function(_0x18a78f,_0x55d4e4,_0x403d30,_0xd66f43,_0x4a0934){
this['drawShape'](_0x18a78f,_0x55d4e4,_0x403d30,_0xd66f43,_0x4a0934,this['starShape']);

},'drawShape':function(_0x2456c6,_0x43d255,_0x161214,_0x348f62,_0x2c45cb,_0x42da44){
_0x2456c6['save']();
this['translate'](_0x43d255,_0x161214);
_0x2456c6['rotate'](_0x2c45cb);
_0x43d255=0.5*-_0x348f62;
_0x161214=0.5*-_0x348f62;
_0x2456c6['beginPath']();
for(_0x2c45cb=0x0;
_0x2c45cb<_0x42da44['length'];
_0x2c45cb++)0x0==_0x2c45cb?_0x2456c6['moveTo'](Math['floor'](_0x43d255+_0x42da44[_0x2c45cb][0x0]*_0x348f62),Math['floor'](_0x161214+_0x42da44[_0x2c45cb][0x1]*_0x348f62)):_0x2456c6['lineTo'](Math['floor'](_0x43d255+_0x42da44[_0x2c45cb][0x0]*_0x348f62),Math['floor'](_0x161214+_0x42da44[_0x2c45cb][0x1]*_0x348f62));
_0x2456c6['fill']();
_0x2456c6['closePath']();
_0x2456c6['restore']();

},'preStat':function(_0x1a155d,_0x5d832d,_0x5dc781){
ig['merge'](this,_0x5dc781);
this['im']&&(this['size']['x']=this['im']['width']/this['sheetX'],this['size']['y']=this['im']['height']/this['sheetY']);
!0x0==_0x5dc781['centerize']&&(_0x1a155d-=0.5*this['size']['x'],_0x5d832d-=0.5*this['size']['y']);
_0x5dc781['rot']&&(this['angle']=_0x5dc781['rot']/0xb4*Math['PI']);
!0x0==this['editable']&&(this['im']&&(void 0x0==_0x5dc781['size']&&(_0x5dc781['size']={

}),_0x5dc781['size']['x']=this['im']['width']/this['sheetX'],_0x5dc781['size']['y']=this['im']['height']/this['sheetY'],this['size']['x']=this['im']['width']/this['sheetX'],this['size']['y']=this['im']['height']/this['sheetY'],this['pos']['x']=_0x1a155d,this['pos']['y']=_0x5d832d),ig['global']['wm']?this['convertToPointFormat'](this,_0x5dc781):this['convertToBox2DFormat'](this,_0x5dc781));
return{
'x':_0x1a155d,'y':_0x5d832d
};

},'postStat':function(_0x139e1b,_0x43c514){
!0x0==this['editable']&&(this['getBorder'](),this['oriPos']['x']=_0x139e1b,this['oriPos']['y']=_0x43c514);
this['ctx']=ig['system']['context'];

},'ReportFixture':function(_0x24b6d5){
this['mouseBody']=_0x24b6d5['body'];

},'getBodyAt':function(_0x1c499b,_0x59e458){
new b2Vec2(_0x1c499b,_0x59e458);
var _0x5bbb2e=new b2AABB();
_0x5bbb2e['lowerBound']['Set'](_0x1c499b-0.001,_0x59e458-0.001);
_0x5bbb2e['upperBound']['Set'](_0x1c499b+0.001,_0x59e458+0.001);
return ig['world']['QueryAABB'](this,_0x5bbb2e);

},'convertToBox2DFormat':function(_0x2fc936,_0x2cd509){
if(!0x1!=this['editable']){
this['vertices']=[];
this['convertToPointFormat'](this,_0x2cd509);
this['getBorder']();
this['center']={
'x':Math['floor'](this['pos']['x']+0.5*this['size']['x']),'y':Math['floor'](this['pos']['y']+0.5*this['size']['y'])
};
for(var _0x43dc04=0x0;
_0x43dc04<this['points']['length'];
_0x43dc04++){
var _0x3e34db=this['points'][_0x43dc04];
this['vertices'][_0x43dc04]=[];
for(var _0x11c7f7=0x0;
_0x11c7f7<_0x3e34db['length'];
_0x11c7f7++){
var _0x3faa5d=_0x3e34db[_0x11c7f7];
this['vertices'][_0x43dc04]['push']({
'x':(_0x3faa5d['x']-this['center']['x'])*Box2D['SCALE']*this['sc'],'y':(_0x3faa5d['y']-this['center']['y'])*Box2D['SCALE']*this['sc']
});

}
}
}
},'convertToPointFormat':function(_0xdfb5ac,_0x4d93fa){
if(!0x1!=this['editable']&&(this['getBorder'](),_0x4d93fa['wmPoints'])){
for(var _0x1ea295=_0x4d93fa['wmPoints']+'';
-0x1<_0x1ea295['indexOf']('\x27');
)_0x1ea295=_0x1ea295['replace']('\x27','\x22');
_0xdfb5ac['points']=JSON['parse'](_0x1ea295);

}
},'convertToWmFormat':function(_0x56fa55,_0x56c676){
if(_0x56c676){
for(_0x56fa55['_wmSettings']['wmPoints']=JSON['stringify'](_0x56c676);
-0x1<_0x56fa55['_wmSettings']['wmPoints']['indexOf']('\x22');
)_0x56fa55['_wmSettings']['wmPoints']=_0x56fa55['_wmSettings']['wmPoints']['replace']('\x22','\x27');
ig['game']['entities']['loadEntitySettings']();

}
},'checkTutorial':function(_0xfd81cc){
!ig['global']['wm']&&!0x1==ig['game']['sessionData']['tutorial'][_0xfd81cc]&&(ig['game']['sessionData']['tutorial'][_0xfd81cc]=!0x0,ig['game']['saveAll'](),this['showTut']=_0xfd81cc,ig['game']['showTut']=!0x0);

},'getBorder':function(_0x6c95ab,_0x531567,_0x49f12b){
if(this['im'])_0x6c95ab&&_0x531567&&(this['pos']['x']=_0x6c95ab,this['pos']['y']=_0x531567,this['oriPos']['x']=_0x6c95ab,this['oriPos']['y']=_0x531567),this['size']['x']=this['im']['width']/this['sheetX'],this['size']['y']=this['im']['height']/this['sheetY'],this['_wmSettings']&&(this['_wmSettings']['size']={
'x':this['size']['x'],'y':this['size']['y']
}),_0x49f12b&&(_0x49f12b['size']={
'x':this['size']['x'],'y':this['size']['y']
});
else if(0x0==this['points']['length'])this['size']['x']=0x32,this['size']['y']=0x32;
else{
_0x6c95ab=0x3c0;
_0x531567=0x0;
for(var _0x280f49=0x21c,_0x1f614c=0x0,_0x4d1f16=0x0;
_0x4d1f16<this['points']['length'];
_0x4d1f16++){
var _0x3996e2=this['points'][_0x4d1f16];
if(_0x3996e2)for(var _0x2fb57b=0x0;
_0x2fb57b<_0x3996e2['length'];
_0x2fb57b++){
var _0x276519=this['points'][_0x4d1f16][_0x2fb57b];
_0x276519['x']<_0x6c95ab&&(_0x6c95ab=Math['floor'](_0x276519['x']));
_0x276519['x']>_0x531567&&(_0x531567=Math['floor'](_0x276519['x']));
_0x276519['y']<_0x280f49&&(_0x280f49=Math['floor'](_0x276519['y']));
_0x276519['y']>_0x1f614c&&(_0x1f614c=Math['floor'](_0x276519['y']));

}
}this['pos']['x']=_0x6c95ab;
this['size']['x']=_0x531567-_0x6c95ab;
this['pos']['y']=_0x280f49;
this['size']['y']=_0x1f614c-_0x280f49;
this['_wmSettings']&&(this['_wmSettings']['size']={
'x':this['size']['x'],'y':this['size']['y']
});
_0x49f12b&&(_0x49f12b['size']={
'x':this['size']['x'],'y':this['size']['y']
});

}
},'rotatePoint':function(_0x2c55e3,_0x1a2e49,_0xb0be0c,_0x1860dd,_0x1e9acf){
var _0xbe1d13=_0x1e9acf*Math['PI']/0xb4;
Math['sqrt'](_0xb0be0c*_0xb0be0c+_0x1860dd*_0x1860dd);
_0x1e9acf=Math['cos'](_0xbe1d13);
_0xbe1d13=Math['sin'](_0xbe1d13);
return{
'x':_0xb0be0c*_0x1e9acf-_0x1860dd*_0xbe1d13+_0x2c55e3,'y':_0xb0be0c*_0xbe1d13+_0x1860dd*_0x1e9acf+_0x1a2e49
};

},'wmClick':function(){
if(!0x1!=this['editable']){
this['holder']={
'x':ig['game']['entities']['selector']['pos']['x']+0x0,'y':ig['game']['entities']['selector']['pos']['y']+0x0,'points':[]
};
this['holder']['points']=this['deepCopy'](this['points']);
var _0x2217b4=this['targetPointIndex']+0x0;
ig['game']['editor']['target']=this;
var _0x32704e=ig['game']['editor']['getPoint']();
_0x32704e&&(this['layerIndex']=_0x32704e['layer'],this['targetPointIndex']=_0x32704e['index']);
'rect'!=ig['game']['editor']['editMode']&&(void 0x0==this['targetPointIndex']?(this['targetPointIndex']=this['points'][this['layerIndex']]['length']-0x1,ig['game']['editor']['setModeIndex'](0x0)):'vertices'!=ig['game']['editor']['editMode']||_0x2217b4!=this['targetPointIndex']?ig['game']['editor']['setMode']('vertices'):ig['game']['editor']['setModeIndex'](0x0));

}
},'moveTo':function(_0x460b37,_0x100fd4){
this['ctx']['moveTo']((_0x460b37-ig['game']['screen']['x'])*ig['system']['scale'],(_0x100fd4-ig['game']['screen']['y'])*ig['system']['scale']);

},'lineTo':function(_0x286502,_0x2e9d32){
this['ctx']['lineTo']((_0x286502-ig['game']['screen']['x'])*ig['system']['scale'],(_0x2e9d32-ig['game']['screen']['y'])*ig['system']['scale']);

},'arc':function(_0x730259,_0x2dbfbf,_0x102af9,_0x4fd35d,_0x23747d){
this['ctx']['arc']((_0x730259-ig['game']['screen']['x'])*ig['system']['scale'],(_0x2dbfbf-ig['game']['screen']['y'])*ig['system']['scale'],_0x102af9*ig['system']['scale'],_0x4fd35d,_0x23747d);

},'bezierCurveTo':function(_0x38a1a1,_0x54ab99,_0x49665a,_0x55785b,_0x58e65a,_0x1ba3e8,_0x588291){
void 0x0==_0x588291&&(_0x588291=this['ctx']);
var _0x418868=ig['game']['screen']['x'],_0x40a23b=ig['game']['screen']['y'],_0x2fb65f=ig['system']['scale'];
_0x588291['bezierCurveTo']((_0x38a1a1-_0x418868)*_0x2fb65f,(_0x54ab99-_0x40a23b)*_0x2fb65f,(_0x49665a-_0x418868)*_0x2fb65f,(_0x55785b-_0x40a23b)*_0x2fb65f,(_0x58e65a-_0x418868)*_0x2fb65f,(_0x1ba3e8-_0x40a23b)*_0x2fb65f);

},'quadraticCurveTo':function(_0x141903,_0x1bb1fb,_0x5e55d2,_0x320bc1,_0x2d377e){
void 0x0==_0x2d377e&&(_0x2d377e=this['ctx']);
var _0x5cd85b=ig['game']['screen']['x'],_0x264317=ig['game']['screen']['y'],_0x1c5e9c=ig['system']['scale'];
_0x2d377e['quadraticCurveTo']((_0x141903-_0x5cd85b)*_0x1c5e9c,(_0x1bb1fb-_0x264317)*_0x1c5e9c,(_0x5e55d2-_0x5cd85b)*_0x1c5e9c,(_0x320bc1-_0x264317)*_0x1c5e9c);

},'circle':function(_0x40702f,_0x46a33a,_0x232bab){
this['arc'](_0x40702f,_0x46a33a,_0x232bab,0x0,0x2*Math['PI']);

},'strokeRect':function(_0x26b1e0,_0x1992e1,_0x3d8027,_0x1ab2a7){
this['ctx']['strokeRect']((_0x26b1e0-ig['game']['screen']['x'])*ig['system']['scale'],(_0x1992e1-ig['game']['screen']['y'])*ig['system']['scale'],_0x3d8027*ig['system']['scale'],_0x1ab2a7*ig['system']['scale']);

},'fillRect':function(_0x5426e9,_0x4e38fd,_0x519c0f,_0x1bfca6){
this['ctx']['fillRect']((_0x5426e9-ig['game']['screen']['x'])*ig['system']['scale'],(_0x4e38fd-ig['game']['screen']['y'])*ig['system']['scale'],_0x519c0f*ig['system']['scale'],_0x1bfca6*ig['system']['scale']);

},'drawImage':function(_0x59a527,_0x27ed7b,_0xda08b,_0x1c5264,_0x143e92,_0xe7c826,_0x17e93f,_0x442d03,_0x117939){
this['ctx']['drawImage'](_0x59a527['data'],_0x27ed7b*ig['system']['scale'],_0xda08b*ig['system']['scale'],_0x1c5264*ig['system']['scale'],_0x143e92*ig['system']['scale'],_0xe7c826*ig['system']['scale'],_0x17e93f*ig['system']['scale'],_0x442d03*ig['system']['scale'],_0x117939*ig['system']['scale']);

},'translate':function(_0x40c8b5,_0x2cd01c){
this['ctx']['translate']((_0x40c8b5-ig['game']['screen']['x'])*ig['system']['scale'],(_0x2cd01c-ig['game']['screen']['y'])*ig['system']['scale']);

},'wmMovePoint':function(){
!0x1!=this['editable']&&ig['game']['editor']['target']==this&&'vertices'==ig['game']['editor']['editMode']&&(this['points'][this['layerIndex']]&&this['points'][this['layerIndex']][this['targetPointIndex']]&&(this['points'][this['layerIndex']][this['targetPointIndex']]['x']=this['pos']['x'],this['points'][this['layerIndex']][this['targetPointIndex']]['y']=this['pos']['y']),this['convertToWmFormat'](this,this['points']));

},'wmDrag':function(){
if(!0x1!=this['editable']){
var _0x2e71b6=ig['input']['mouse']['x']+ig['game']['screen']['x']-this['holder']['x'],_0x319a1a=ig['input']['mouse']['y']+ig['game']['screen']['y']-this['holder']['y'];
'vertices'==ig['game']['editor']['editMode']&&this['wmMovePoint']();
'rect'==ig['game']['editor']['editMode']&&this['wmMoveRect'](_0x2e71b6,_0x319a1a);
this['convertToWmFormat'](this,this['points']);

}
},'drawSelectorPoints':function(_0x248683){
var _0x1cb953=this['points'][_0x248683];
if(_0x1cb953)for(var _0x163bca=0x0;
_0x163bca<_0x1cb953['length'];
_0x163bca++){
var _0xf8bebc=this['points'][_0x248683][_0x163bca];
ig['game']['editor']['target']==this?_0x163bca==this['targetPointIndex']&&_0x248683==this['layerIndex']?(this['ctx']['fillStyle']='lime',this['ctx']['strokeStyle']='lime'):_0x248683==this['layerIndex']?(this['ctx']['fillStyle']='cyan',this['ctx']['strokeStyle']='cyan'):(this['ctx']['fillStyle']='yellow',this['ctx']['strokeStyle']='yellow'):(this['ctx']['fillStyle']='white',this['ctx']['strokeStyle']='white');
this['fillRect'](_0xf8bebc['x']-0x2,_0xf8bebc['y']-0x2,0x4,0x4);
this['strokeRect'](_0xf8bebc['x']-0x5,_0xf8bebc['y']-0x5,0xa,0xa);

}
},'drawEditorLines':function(_0x7524ac){
var _0x131a7b=this['points'][_0x7524ac];
if(_0x131a7b&&0x1<_0x131a7b['length']){
for(var _0x4f565c=0x0;
_0x4f565c<_0x131a7b['length'];
_0x4f565c++){
var _0x235e57=_0x131a7b[_0x4f565c];
0x0==_0x4f565c?this['moveTo'](_0x235e57['x'],_0x235e57['y']):this['lineTo'](_0x235e57['x'],_0x235e57['y']);

}_0x7524ac==this['layerIndex']?(this['ctx']['fillStyle']='cyan',this['ctx']['strokeStyle']='cyan'):(this['ctx']['fillStyle']='yellow',this['ctx']['strokeStyle']='yellow');
this['ctx']['closePath']();
this['ctx']['stroke']();

}
},'drawEditorPoints':function(){
if(!0x1!=this['editable']){
this['ctx']['save']();
if(ig['game']['editor']&&ig['game']['editor']['target']==this)if(!0x0==this['soloLayer']){
var _0x24d19e=this['layerIndex'];
this['drawSelectorPoints'](_0x24d19e);

}else for(_0x24d19e=0x0;
_0x24d19e<this['points']['length'];
_0x24d19e++)this['drawSelectorPoints'](_0x24d19e);
this['ctx']['beginPath']();
if(!0x0==this['soloLayer'])_0x24d19e=this['layerIndex'],this['drawEditorLines'](_0x24d19e);
else for(_0x24d19e=0x0;
_0x24d19e<this['points']['length'];
_0x24d19e++)this['drawEditorLines'](_0x24d19e);
this['ctx']['fillStyle']='white';
this['ctx']['strokeStyle']='white';
this['strokeRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
this['center']['x']=this['pos']['x']+0.5*this['size']['x'];
this['center']['y']=this['pos']['y']+0.5*this['size']['y'];
this['ctx']['fillStyle']='hotpink';
this['ctx']['strokeStyle']='hotpink';
this['fillRect'](this['center']['x']-0x2,this['center']['y']-0x2,0x4,0x4);
this['strokeRect'](this['center']['x']-0xa,this['center']['y']-0xa,0x14,0x14);
this['textDraw']({
'tx':this['layerIndex'],'px':0x14*ig['system']['scale'],'x':(this['center']['x']-ig['game']['screen']['x'])*ig['system']['scale'],'y':(this['center']['y']-ig['game']['screen']['y'])*ig['system']['scale'],'col':'white'
});
this['ctx']['restore']();

}
},'wmMoveRect':function(_0xcaee3d,_0x34903d){
if(ig['game']['entities']['selectedEntity']==this&&ig['game']['editor']['target']==this&&'rect'==ig['game']['editor']['editMode']&&this['holder']['x']&&this['holder']['y'])for(var _0x11212e=0x0;
_0x11212e<this['points']['length'];
_0x11212e++){
var _0x11dee0=this['points'][_0x11212e];
if(_0x11dee0)for(var _0x4bcbfb=0x0;
_0x4bcbfb<_0x11dee0['length'];
_0x4bcbfb++){
var _0x1cfef2=_0x11dee0[_0x4bcbfb];
_0x1cfef2['x']=this['holder']['points'][_0x11212e][_0x4bcbfb]['x']+_0xcaee3d;
_0x1cfef2['y']=this['holder']['points'][_0x11212e][_0x4bcbfb]['y']+_0x34903d;

}
}this['oriPos']['x']=this['pos']['x'];
this['oriPos']['y']=this['pos']['y'];

},'aabbCheck':function(_0x14f1cc,_0x3ac126){
void 0x0==_0x3ac126['w']&&(_0x3ac126['w']=0x2);
void 0x0==_0x3ac126['h']&&(_0x3ac126['h']=0x2);
return _0x14f1cc['x']+_0x14f1cc['w']>_0x3ac126['x']&&_0x14f1cc['x']<_0x3ac126['x']+_0x3ac126['w']&&_0x14f1cc['y']+_0x14f1cc['h']>_0x3ac126['y']&&_0x14f1cc['y']<_0x3ac126['y']+_0x3ac126['h']?!0x0:!0x1;

},'pointCheck':function(_0x3a74eb,_0x5c961f){
return _0x3a74eb['x']>=_0x5c961f['pos']['x']&&_0x3a74eb['x']<=_0x5c961f['pos']['x']+_0x5c961f['size']['x']&&_0x3a74eb['y']>=_0x5c961f['pos']['y']&&_0x3a74eb['y']<=_0x5c961f['pos']['y']+_0x5c961f['size']['y']?!0x0:!0x1;

},'drawTutorial':function(_0x3751cd,_0x14a56a,_0x26cb49,_0xf4a932,_0x1418a6){
if(!ig['global']['wm']&&!0x1!=ig['game']['showTut']){
var _0x196b98=ig['game']['getEntitiesByType'](EntityGameControl)[0x0];
_0xf4a932=0x17;
if(!ig['global']['wm']&&null!=this['showTut']){
this['textSet'](_0xf4a932);
var _0x39e4d9=0.95*this['ctx']['measureText']('WW')['width'];
_0x3751cd=_STRINGS['Tutorial'][_0x3751cd];
_0x3751cd=_0x3751cd['desktop']?ig['ua']['mobile']?_0x3751cd['mobile']['split']('\x0a'):_0x3751cd['desktop']['split']('\x0a'):_0x3751cd['split']('\x0a');
for(var _0x377196=0x0;
_0x377196<_0x3751cd['length'];
_0x377196++)this['textDraw']({
'tx':_0x3751cd[_0x377196],'x':_0x14a56a,'y':_0x26cb49+_0x377196*_0x39e4d9,'align':_0x1418a6,'col':'#fff22f','stroke':!0x0,'alp':_0x196b98['tutAlp'],'strokeAlp':_0x196b98['tutAlp'],'strokeColour':'#7c2620','strokeLine':0x6,'px':_0xf4a932
});

}
}
},'checkDirection':function(_0x4f638e,_0x2716f4){
var _0x1edae6={
'x':0x0,'y':0x0
},_0x55a399=this['vec'](_0x1edae6,_0x2716f4),_0x1edae6=this['vec'](_0x1edae6,{
'x':_0x4f638e['x'],'y':_0x4f638e['y']
});
return this['dot'](this['normalize'](_0x55a399),this['normalize'](_0x1edae6));

},'placeEvenly':function(_0x45fcf3,_0xb176d1,_0x5c7aca,_0x646c40,_0x223f4d){
var _0xb844ac=_0xb176d1+_0xb176d1*_0x5c7aca;
return _0x45fcf3-0.5*(_0xb844ac*_0x646c40-_0xb176d1*_0x5c7aca)+_0x223f4d*_0xb844ac;

},'createRotateJoint':function(_0x538516,_0x2b9093,_0x3d92a5){
var _0x3a81c9=new b2RevoluteJointDef();
_0x3a81c9['bodyA']=this['body'];
_0x3a81c9['bodyB']=_0x538516['body'];
_0x3a81c9['collideConnected']=!0x1;
_0x2b9093&&(_0x3a81c9['localAnchorA']=new b2Vec2(_0x2b9093['x'],_0x2b9093['y']));
_0x3d92a5&&(_0x3a81c9['localAnchorB']=new b2Vec2(_0x3d92a5['x'],_0x3d92a5['y']));
_0x3a81c9['referenceAngle']=0x0;
return ig['world']['CreateJoint'](_0x3a81c9);

},'createRotateJoint2':function(_0x46fef2,_0x2b5e33,_0x18378b,_0x421b16){
_0x2b5e33=new b2RevoluteJointDef();
_0x2b5e33['collideConnected']=!0x1;
_0x2b5e33['bodyA']=_0x46fef2['body'];
_0x2b5e33['bodyB']=this['body'];
_0x2b5e33['localAnchorA']=new b2Vec2(0x0,0x0);
_0x2b5e33['localAnchorB']=new b2Vec2(0x0,0x0);
_0x18378b&&(_0x2b5e33['localAnchorA']=new b2Vec2(_0x18378b['x'],_0x18378b['y']));
_0x421b16&&(_0x2b5e33['localAnchorB']=new b2Vec2(_0x421b16['x'],_0x421b16['y']));
return ig['world']['CreateJoint'](_0x2b5e33);

},'createMotorRotateJoint':function(_0x5bb2f8,_0x55750d,_0x1877ac,_0x530afc){
var _0x2a8475=new b2RevoluteJointDef();
_0x2a8475['collideConnected']=!0x1;
_0x2a8475['bodyA']=_0x5bb2f8['body'];
_0x2a8475['bodyB']=this['body'];
_0x2a8475['localAnchorA']=new b2Vec2(0x0,0x0);
_0x2a8475['localAnchorB']=new b2Vec2(0x0,0x0);
_0x1877ac&&(_0x2a8475['localAnchorA']=new b2Vec2(_0x1877ac['x'],_0x1877ac['y']));
_0x530afc&&(_0x2a8475['localAnchorB']=new b2Vec2(_0x530afc['x'],_0x530afc['y']));
_0x2a8475['motorSpeed']=_0x55750d;
_0x2a8475['maxMotorTorque']=0x9184e72a000;
_0x2a8475['enableMotor']=!0x0;
return ig['world']['CreateJoint'](_0x2a8475);

},'getCenter':function(){
null==this['center']&&(this['center']={

});
this['center']['x']=this['pos']['x']+0.5*this['size']['x'];
this['center']['y']=this['pos']['y']+0.5*this['size']['y'];
return this['center'];

},'checkLastFrame':function(_0x500c7d,_0x24a2dc){
void 0x0==_0x24a2dc&&(_0x24a2dc=0x1);
return this['currentAnim']===this['anims'][_0x500c7d]&&this['currentAnim']['frame']==this['anims'][_0x500c7d]['sequence']['length']-_0x24a2dc?!0x0:!0x1;

},'checkFlip':function(){
this['flip']!=this['currentAnim']['flip']['x']&&(this['currentAnim']['flip']['x']=this['flip']);

},'move':function(){
if(this['targetX'])if(this['targetPos']['x']!=Math['round'](this['pos']['x'])||this['targetPos']['y']!=Math['round'](this['pos']['y'])){
var _0x1cc684=this['targetPos']['x']-this['pos']['x'],_0x206845=this['targetPos']['y']-this['pos']['y'];
Math['abs'](_0x1cc684)>this['maxSpeed']&&(_0x1cc684=_0x1cc684/Math['abs'](_0x1cc684)*this['maxSpeed']);
Math['abs'](_0x206845)>this['maxSpeed']&&(_0x206845=_0x206845/Math['abs'](_0x206845)*this['maxSpeed']);
this['pos']['x']+=_0x1cc684;
this['pos']['y']+=_0x206845;

}else this['toggleTarget']();

},'setHitArea':function(){
this['hitArea']={

};
this['hitArea']['w']=(this['hitAreaPercent']['maxX']-this['hitAreaPercent']['minX'])*this['size']['x'];
this['hitArea']['h']=(this['hitAreaPercent']['maxY']-this['hitAreaPercent']['minY'])*this['size']['y'];
this['hitArea']['minY']=this['hitAreaPercent']['minY']*this['size']['y'];
this['hitArea']['maxY']=this['hitAreaPercent']['maxY']*this['size']['y'];
!0x0==this['flip']?(this['hitArea']['minX']=this['hitAreaPercent']['minX']*this['size']['x'],this['hitArea']['maxX']=this['hitAreaPercent']['maxX']*this['size']['x']):(this['hitArea']['minX']=(0x1-this['hitAreaPercent']['maxX'])*this['size']['x'],this['hitArea']['maxX']=(0x1-this['hitAreaPercent']['minX'])*this['size']['x']);

},'drawLine':function(_0x3b0136,_0xd8ca77,_0x44180b){
void 0x0==_0x44180b&&(_0x44180b='pink');
this['ctx']['save']();
this['ctx']['strokeStyle']=_0x44180b;
this['ctx']['lineWidth']=0x3;
this['ctx']['beginPath']();
this['ctx']['moveTo'](_0x3b0136['x'],_0x3b0136['y']);
this['ctx']['lineTo'](_0xd8ca77['x'],_0xd8ca77['y']);
this['ctx']['stroke']();
this['ctx']['restore']();

},'update':function(){
ig['global']['wm']||(this['parent'](),this['getCenter']());

},'normalize':function(_0x731eb4){
var _0x133dc0=this['mag'](_0x731eb4);
return{
'x':_0x731eb4['x']/_0x133dc0,'y':_0x731eb4['y']/_0x133dc0
};

},'getLineWidth':function(_0xfb245f,_0x2feb0f){
var _0x4145aa=this['vec'](_0xfb245f,_0x2feb0f);
return this['mag'](_0x4145aa);

},'getLine':function(){
this['getCenter']();
this['startPoint']={
'x':this['center']['x']+0.5*Math['cos'](this['currentAnim']['angle']+0.5*Math['PI'])*this['size']['y'],'y':this['center']['y']+0.5*Math['sin'](this['currentAnim']['angle']+0.5*Math['PI'])*this['size']['y']
};
this['endPoint']={
'x':this['center']['x']+0.5*Math['cos'](this['currentAnim']['angle']+1.5*Math['PI'])*this['size']['y'],'y':this['center']['y']+0.5*Math['sin'](this['currentAnim']['angle']+1.5*Math['PI'])*this['size']['y']
};
this['lineWidth']=this['getLineWidth'](this['startPoint'],this['endPoint']);
this['lineVector']=this['vec'](this['startPoint'],this['endPoint']);

},'closestPointOnLine':function(_0x3c676f,_0x2c20b9,_0x51f0db){
_0x51f0db={
'x':_0x51f0db['x']-_0x3c676f['x'],'y':_0x51f0db['y']-_0x3c676f['y']
};
_0x2c20b9={
'x':_0x2c20b9['x']-_0x3c676f['x'],'y':_0x2c20b9['y']-_0x3c676f['y']
};
return{
'x':_0x3c676f['x']+this['dot'](_0x51f0db,_0x2c20b9)/this['dot'](_0x2c20b9,_0x2c20b9)*_0x2c20b9['x'],'y':_0x3c676f['y']+this['dot'](_0x51f0db,_0x2c20b9)/this['dot'](_0x2c20b9,_0x2c20b9)*_0x2c20b9['y']
};

},'offsetRotatePoint':function(_0x495114,_0x456d95,_0x60525b,_0x1fff5d){
var _0xd9fe20=_0x456d95['x']-_0x495114['x'],_0x1447ce=_0x456d95['y']-_0x495114['y'];
_0x456d95=this['dist'](_0x495114,_0x456d95);
_0x60525b/=_0x456d95;
_0x1fff5d=this['rotateVector']({
'x':_0xd9fe20*_0x60525b,'y':_0x1447ce*_0x60525b
},_0x1fff5d);
return{
'x':_0x495114['x']+_0x1fff5d['x'],'y':_0x495114['y']+_0x1fff5d['y']
};

},'getLinePercent':function(_0x1ce513,_0x2e37f4,_0xbd0079){
return{
'x':_0x1ce513['x']+(_0x2e37f4['x']-_0x1ce513['x'])*_0xbd0079,'y':_0x1ce513['y']+(_0x2e37f4['y']-_0x1ce513['y'])*_0xbd0079
};

},'project':function(_0x36572d,_0x364df4,_0x22c46f){
var _0x31de54=_0x22c46f['x']-_0x364df4['x'],_0x4ad5b8=_0x22c46f['y']-_0x364df4['y'],_0x4332d8=(_0x36572d['x']-_0x364df4['x'])*_0x31de54+(_0x36572d['y']-_0x364df4['y'])*_0x4ad5b8,_0x11e776=_0x4332d8/(_0x31de54*_0x31de54+_0x4ad5b8*_0x4ad5b8),_0x4332d8=(_0x22c46f['x']-_0x364df4['x'])*(_0x36572d['y']-_0x364df4['y'])-(_0x22c46f['y']-_0x364df4['y'])*(_0x36572d['x']-_0x364df4['x']);
return{
'point':{
'x':_0x364df4['x']+_0x31de54*_0x11e776,'y':_0x364df4['y']+_0x4ad5b8*_0x11e776
},'left':0x1>_0x4332d8,'dot':_0x4332d8,'t':_0x11e776
};

},'rotateVector':function(_0xf2e563,_0x49a7b1){
var _0xdb3bd1=Math['cos'](_0x49a7b1),_0x329b1c=Math['sin'](_0x49a7b1);
return{
'x':_0xf2e563['x']*_0xdb3bd1-_0xf2e563['y']*_0x329b1c,'y':_0xf2e563['x']*_0x329b1c+_0xf2e563['y']*_0xdb3bd1
};

},'dist':function(_0x256a77,_0x3a4b29){
var _0x1edf48=_0x256a77['x']-_0x3a4b29['x'],_0x17206e=_0x256a77['y']-_0x3a4b29['y'];
return Math['sqrt'](_0x1edf48*_0x1edf48+_0x17206e*_0x17206e);

},'getTargetPercent':function(_0xf17701,_0x491fac){
return _0x491fac/_0xf17701;

},'mag':function(_0x6d0f65){
return Math['sqrt'](_0x6d0f65['x']*_0x6d0f65['x']+_0x6d0f65['y']*_0x6d0f65['y']);

},'vec':function(_0xd6dc4f,_0x1cd967){
return{
'x':_0x1cd967['x']-_0xd6dc4f['x'],'y':_0x1cd967['y']-_0xd6dc4f['y']
};

},'dot':function(_0x5f2e86,_0x40b8bd){
return _0x5f2e86['x']*_0x40b8bd['x']+_0x5f2e86['y']*_0x40b8bd['y'];

},'deepCopy':function(_0x5f9cee){
return JSON['parse'](JSON['stringify'](_0x5f9cee));

},'soundCheck':function(_0xb8382f){
if(0xb!=ig['soundHandler']['ie']&&ig['soundHandler']['sfxPlayer']['soundList'][_0xb8382f])try{
return ig['soundHandler']['sfxPlayer']['soundList'][_0xb8382f]['_sounds'][0x0]['_ended'];

}catch(_0x128307){
console['log'](_0x128307);

}
},'sounder':function(_0x464ba8){
if(0xb!=ig['soundHandler']['ie'])try{
ig['soundHandler']['sfxPlayer']['play'](_0x464ba8);

}catch(_0x17daa2){

}
},'stopSound':function(_0x588713){
if(0xb!=ig['soundHandler']['ie'])try{
ig['soundHandler']['sfxPlayer']['stop'](_0x588713);

}catch(_0x1de41d){
console['log'](_0x1de41d);

}
},'setSheet':function(){
this['animSheet']=new ig['AnimationSheet'](this['im']['path'],this['im']['width']/this['sheetX'],this['im']['height']/this['sheetY']);

},'setIdle':function(){
this['animSheet']=new ig['AnimationSheet'](this['im']['path'],this['im']['width']/this['sheetX'],this['im']['height']/this['sheetY']);
this['addAnim']('idle',0.03,[0x0],!0x0);
this['currentAnim']=this['anims']['idle'];

},'abCheck':function(_0x2e5507){
var _0x358c2e=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
return _0x358c2e['pos']['x']>_0x2e5507['pos']['x']&&_0x358c2e['pos']['y']>_0x2e5507['pos']['y']&&_0x358c2e['pos']['x']<_0x2e5507['pos']['x']+_0x2e5507['size']['x']&&_0x358c2e['pos']['y']<_0x2e5507['pos']['y']+_0x2e5507['size']['y']?!0x0:!0x1;

},'setSize':function(){
this['size']['x']=this['im']['width']/this['sheetX'];
this['size']['y']=this['im']['height']/this['sheetY'];
this['halfSize']['x']=0.5*this['size']['x'];
this['halfSize']['y']=0.5*this['size']['y'];

},'setAnim':function(){
var _0x292ea7=0x0,_0x52f6c1;
for(_0x52f6c1 in this['sheets']){
var _0x429d4b=this['sheets'][_0x52f6c1];
_0x429d4b['startFrame']=_0x292ea7;
null==_0x429d4b['time']&&(_0x429d4b['time']=0.05);
null==_0x429d4b['stop']&&(_0x429d4b['stop']=!0x1);
null==_0x429d4b['totalF']&&(_0x429d4b['totalF']=0x1);
for(var _0x56af26=[],_0x56e7a6=0x0;
_0x56e7a6<_0x429d4b['totalF'];
_0x56e7a6++)_0x56af26['push'](_0x292ea7+_0x56e7a6);
_0x292ea7+=_0x429d4b['totalF'];
this['addAnim'](_0x52f6c1,_0x429d4b['time'],_0x56af26,_0x429d4b['stop']);
!0x0==this['flip']&&(this['anims'][_0x52f6c1]['flip']['x']=!0x0);
this['rot']&&(this['anims'][_0x52f6c1]['angle']=this['rot']);

}
},'setSheet':function(){
this['size']['x']=this['im']['width']/this['sheetX'];
this['size']['y']=this['im']['height']/this['sheetY'];
this['animSheet']=new ig['AnimationSheet'](this['im']['path'],this['size']['x'],this['size']['y']);

},'getDistance':function(_0x4de28d,_0x4505ce){
var _0x213298=_0x4de28d['x']-_0x4505ce['x'],_0xce9763=_0x4de28d['y']-_0x4505ce['y'];
return Math['sqrt'](_0x213298*_0x213298+_0xce9763*_0xce9763);

},'getPos':function(){
console['log'](this['pointer']['pos']['x'],this['pointer']['pos']['y']);

},'setPulleyJoint':function(_0x5e8561,_0x51b0d3,_0x3dbb6c,_0x3a60ce){
_0x3dbb6c=new Box2D['Common']['Math']['b2Vec2'](_0x3dbb6c['x'],_0x3dbb6c['y']);
_0x3a60ce=new Box2D['Common']['Math']['b2Vec2'](_0x3a60ce['x'],_0x3a60ce['y']);
var _0x3dae0e=new Box2D['Dynamics']['Joints']['b2PulleyJointDef']();
_0x3dae0e['Initialize'](_0x5e8561,_0x51b0d3,_0x3dbb6c,_0x3a60ce,_0x5e8561['GetWorldCenter'](),_0x51b0d3['GetWorldCenter'](),0x1);
this['world']['CreateJoint'](_0x3dae0e);

},'posXY':function(_0x116a76){
_0x116a76['pos']['x']=this['pointer']['pos']['x'];
_0x116a76['pos']['y']=this['pointer']['pos']['y'];
console['log'](this['pos']['x'],this['pos']['y']);

},'resetFrame':function(_0x1ed459){
this[_0x1ed459]['ended']=!0x1;
this[_0x1ed459]['frame']=0x0;

},'runAnim':function(_0x3aa2f9){
void 0x0==this[_0x3aa2f9]&&(this[_0x3aa2f9]={

});
this[_0x3aa2f9]['ended']=this[_0x3aa2f9]['ended']||!0x1;
this[_0x3aa2f9]['loop']=this[_0x3aa2f9]['loop']||!0x1;
this[_0x3aa2f9]['frame']=this[_0x3aa2f9]['frame']||0x0;
this[_0x3aa2f9]['frameTimer']=this[_0x3aa2f9]['frameTimer']||new ig['Timer']();
this[_0x3aa2f9]['frameTime']=this[_0x3aa2f9]['frameTime']||0.03;
!0x0!=this[_0x3aa2f9]['ended']&&(!0x1==this[_0x3aa2f9]['loop']&&this[_0x3aa2f9]['frame']==this[_0x3aa2f9]['frames']['length']-0x1?(this[_0x3aa2f9]['ended']=!0x0,this['done']&&this['done'](_0x3aa2f9)):0x1<this[_0x3aa2f9]['frames']['length']&&this[_0x3aa2f9]['frameTimer']['delta']()>this[_0x3aa2f9]['frameTime']&&(this[_0x3aa2f9]['frameTimer']['reset'](),this[_0x3aa2f9]['frame']=(this[_0x3aa2f9]['frame']+0x1)%this[_0x3aa2f9]['frames']['length']));

},'bodyFollowTween':function(){
if(!0x0==this['onTrack']){
var _0x16d7c2=this['body']['GetPosition']();
_0x16d7c2['x']=this['knotPos']['x']*Box2D['SCALE'];
_0x16d7c2['y']=this['knotPos']['y']*Box2D['SCALE'];
this['body']['SetTransform'](_0x16d7c2,this['body']['GetAngle']());
_0x16d7c2=this['body']['GetPosition']();
this['pos']={
'x':_0x16d7c2['x']/Box2D['SCALE']-this['size']['x']/0x2,'y':_0x16d7c2['y']/Box2D['SCALE']-this['size']['y']/0x2
};
this['angle']=this['body']['GetAngle']()['round'](0x2);

}
},'tweener':function(_0x1dd436,_0x2bb242,_0x33b39d,_0x2da835,_0x581f81,_0x521dc6){
var _0x20ef76={

};
_0x20ef76[_0x1dd436]=_0x2bb242;
null==_0x581f81&&(_0x581f81=0x0);
null==_0x2da835&&(_0x2da835='none');
this['tween']('this'==_0x1dd436?_0x2bb242:_0x20ef76,_0x33b39d,{
'delay':_0x581f81,'targ':_0x1dd436,'seq':_0x2da835,'onComplete':function(){
null!=_0x2da835&&this['tweenF'](_0x2da835,_0x1dd436,_0x521dc6);

}['bind'](this),'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start']();

},'tweener2':function(_0x3de354,_0x503bfa,_0x334d48,_0x47def7,_0x326f35){
var _0x2e5dfc={

};
_0x2e5dfc[_0x3de354]=_0x503bfa;
null==_0x326f35&&(_0x326f35=0x0);
null==_0x47def7&&(_0x47def7='none');
this['tween']('this'==_0x3de354?_0x503bfa:_0x2e5dfc,_0x334d48,{
'delay':_0x326f35,'targ':_0x3de354,'seq':_0x47def7,'onComplete':function(){
null!=_0x47def7&&this['tweenF'](_0x47def7,_0x3de354);

}['bind'](this),'easing':ig['Tween']['Easing']['Linear']['EaseNone']
})['start']();

},'tweener3':function(_0x52465f,_0x502b71,_0x318193,_0x5c6b79,_0x514104,_0x151c44){
var _0x3c53b5={

};
_0x3c53b5[_0x52465f]=_0x502b71;
null==_0x514104&&(_0x514104=0x0);
null==_0x5c6b79&&(_0x5c6b79='none');
this['tween']('this'==_0x52465f?_0x502b71:_0x3c53b5,_0x318193,{
'delay':_0x514104,'targ':_0x52465f,'seq':_0x5c6b79,'onComplete':function(){
null!=_0x5c6b79&&this['tweenF'](_0x5c6b79,_0x52465f);

}['bind'](this),'easing':_0x151c44
})['start']();

},'sizer':function(_0x2ee3fe,_0x2c9301,_0x130ee7,_0x3239b8,_0xcf964,_0x28559e,_0x2aacd4,_0x1e42a7){
this['size']['x']=_0x2ee3fe['width']/_0x2c9301*this['base']['oriSc']+(_0x2aacd4||0x0);
this['size']['y']=_0x2ee3fe['height']/_0x130ee7*this['base']['oriSc']+(_0x1e42a7||0x0);
!0x0==_0x28559e?(this['pos']['x']=_0x3239b8-this['size']['x']/0x2,this['pos']['y']=_0xcf964-this['size']['y']/0x2):(this['pos']['x']=_0x3239b8,this['pos']['y']=_0xcf964);

},'ctxDrawer':function(_0x133d0d){
var _0xea2bc9=_0x133d0d['ctx']||ig['system']['context'],_0xf93d3e=_0x133d0d['offX']||0x0,_0x542f17=_0x133d0d['offY']||0x0,_0x3448a5=_0x133d0d['cent']||!0x1,_0x24309a=null==_0x133d0d['scX']?0x1:_0x133d0d['scX'],_0x1f6f9f=null==_0x133d0d['flipX']?0x1:_0x133d0d['flipX'],_0x28e842=null==_0x133d0d['flipY']?0x1:_0x133d0d['flipY'],_0x1c848d=null==_0x133d0d['scY']?0x1:_0x133d0d['scY'],_0x3e8d05=null==_0x133d0d['alp']&&0x0!=_0x133d0d['alp']?0x1:_0x133d0d['alp'],_0x1196fc=null==_0x133d0d['rot']?0x0:_0x133d0d['rot'],_0x5f5792=_0x133d0d['sx'],_0x54f947=_0x133d0d['sy'],_0x34dd34=_0x133d0d['sw'],_0x45247f=_0x133d0d['sh'],_0x14a352=_0x34dd34*_0x24309a,_0x35a027=_0x45247f*_0x1c848d;
if(!(0x0>=_0x3e8d05))if(0x0<_0x1196fc||0x0>_0x24309a||0x0>_0x1c848d){
var _0x168043=_0x133d0d['x'],_0x2fa635=_0x133d0d['y'],_0xf93d3e=_0x3448a5?-_0x34dd34/0x2+_0xf93d3e:_0xf93d3e||0x0,_0x542f17=_0x3448a5?-_0x45247f/0x2+_0x542f17:_0x542f17||0x0;
0x0<_0x34dd34&&0x0<_0x45247f&&(_0xea2bc9['save'](),_0xea2bc9['translate'](_0x168043,_0x2fa635),_0xea2bc9['scale'](_0x24309a*_0x1f6f9f,_0x1c848d*_0x28e842),_0xea2bc9['rotate'](0x2*Math['PI']/0x168*_0x1196fc),_0xea2bc9['globalAlpha']=_0x3e8d05,_0xea2bc9['drawImage'](_0x133d0d['pic'],_0x5f5792,_0x54f947,_0x34dd34,_0x45247f,_0xf93d3e,_0x542f17,_0x34dd34,_0x45247f),_0xea2bc9['restore']());

}else _0x168043=_0x3448a5?_0x133d0d['x']-_0x14a352/0x2+_0xf93d3e:_0x133d0d['x']+_0xf93d3e,_0x2fa635=_0x3448a5?_0x133d0d['y']-_0x35a027/0x2+_0x542f17:_0x133d0d['y']+_0x542f17,0x0<_0x34dd34&&0x0<_0x45247f&&(_0xea2bc9['globalAlpha']=_0x3e8d05,_0xea2bc9['drawImage'](_0x133d0d['pic'],_0x5f5792,_0x54f947,_0x34dd34,_0x45247f,_0x168043,_0x2fa635,_0x14a352,_0x35a027),_0xea2bc9['globalAlpha']=0x1);

},'scaleVertices':function(_0x5f06ff){
for(var _0x4604f8=0x0;
_0x4604f8<_0x5f06ff['length'];
_0x4604f8++)for(var _0x17e90d=0x0;
_0x17e90d<_0x5f06ff[_0x4604f8]['length'];
_0x17e90d++)_0x5f06ff[_0x4604f8][_0x17e90d]['x']*=this['sc'],_0x5f06ff[_0x4604f8][_0x17e90d]['y']*=this['sc'];

},'frameDrawer':function(_0x3c05a2){
var _0x158d89=_0x3c05a2['ctx']||ig['system']['context'],_0x411b58=_0x3c05a2['offX']||0x0,_0x3f50be=_0x3c05a2['offY']||0x0,_0x459b5b=_0x3c05a2['cent']||!0x1,_0x5a9e47=null==_0x3c05a2['scX']?0x1:_0x3c05a2['scX'],_0xa511fa=null==_0x3c05a2['scY']?0x1:_0x3c05a2['scY'],_0x1eb2c9=null==_0x3c05a2['alp']&&0x0!=_0x3c05a2['alp']?0x1:_0x3c05a2['alp'],_0x137a4a=null==_0x3c05a2['rot']?0x0:_0x3c05a2['rot'],_0x4bddff=_0x3c05a2['frame']['x'],_0x234a05=_0x3c05a2['frame']['y'],_0x1e5d40=_0x3c05a2['frame']['w'],_0x44e841=_0x3c05a2['frame']['h'],_0x3da894=_0x1e5d40*_0x5a9e47,_0x29f1c5=_0x44e841*_0xa511fa;
if(!(0x0>=_0x1eb2c9))if(0x0<_0x137a4a||0x0>_0x5a9e47||0x0>_0xa511fa){
var _0x48d4b2=_0x3c05a2['x'],_0x4277f6=_0x3c05a2['y'],_0x411b58=_0x459b5b?-_0x1e5d40/0x2+_0x411b58:_0x411b58||0x0,_0x3f50be=_0x459b5b?-_0x44e841/0x2+_0x3f50be:_0x3f50be||0x0;
0x0<_0x1e5d40&&0x0<_0x44e841&&(_0x158d89['save'](),_0x158d89['translate'](_0x48d4b2,_0x4277f6),_0x158d89['scale'](_0x5a9e47,_0xa511fa),_0x158d89['rotate'](0x2*Math['PI']/0x168*_0x137a4a),_0x158d89['globalAlpha']=_0x1eb2c9,_0x158d89['drawImage'](_0x3c05a2['pic'],_0x4bddff,_0x234a05,_0x1e5d40,_0x44e841,_0x411b58,_0x3f50be,_0x1e5d40,_0x44e841),_0x158d89['restore']());

}else _0x48d4b2=_0x459b5b?_0x3c05a2['x']-_0x3da894/0x2+_0x411b58:_0x3c05a2['x']+_0x411b58,_0x4277f6=_0x459b5b?_0x3c05a2['y']-_0x29f1c5/0x2+_0x3f50be:_0x3c05a2['y']+_0x3f50be,0x0<_0x1e5d40&&0x0<_0x44e841&&(_0x158d89['globalAlpha']=_0x1eb2c9,_0x158d89['drawImage'](_0x3c05a2['pic'],_0x4bddff,_0x234a05,_0x1e5d40,_0x44e841,_0x48d4b2,_0x4277f6,_0x3da894,_0x29f1c5),_0x158d89['globalAlpha']=0x1);

},'quickDraw':function(_0x1f72f2){
!0x0==this[_0x1f72f2]['animate']&&!0x1==this['main']['gamePaused']&&this['runAnim'](_0x1f72f2);
this['drawer']({
'pic':this[_0x1f72f2]['im'],'x':this[_0x1f72f2]['x'],'y':this[_0x1f72f2]['y'],'frameX':this[_0x1f72f2]['frameX'],'frameY':this[_0x1f72f2]['frameY'],'frame':!0x1==this['checkFrame'](_0x1f72f2)?0x0:this[_0x1f72f2]['frames'][this[_0x1f72f2]['frame']],'cent':this[_0x1f72f2]['cent'],'rot':void 0x0==this[_0x1f72f2]['rot']?this['rot']:this[_0x1f72f2]['rot'],'offX':this[_0x1f72f2]['off']['x'],'offY':this[_0x1f72f2]['off']['y'],'scX':this['scX']*this[_0x1f72f2]['scX'],'scY':this['scY']*this[_0x1f72f2]['scY']
});

},'drawer':function(_0x4775cf){
var _0x41b24f=null==_0x4775cf['alp']&&0x0!=_0x4775cf['alp']?0x1:_0x4775cf['alp'],_0x5b2b73=null==_0x4775cf['scX']?0x1:_0x4775cf['scX'],_0x29ea4e=null==_0x4775cf['scY']?0x1:_0x4775cf['scY'],_0x46540e=null==_0x4775cf['flipX']?0x1:_0x4775cf['flipX'],_0x523058=null==_0x4775cf['flipY']?0x1:_0x4775cf['flipY'];
if(!(0x0==_0x41b24f||0x0==_0x5b2b73||0x0==_0x29ea4e)){
var _0x14650c=_0x4775cf['ctx']||ig['system']['context'],_0x53a52a=_0x4775cf['offX']||0x0,_0x44e3e3=_0x4775cf['offY']||0x0,_0x4093b5=_0x4775cf['cent']||!0x1,_0x307855=null==_0x4775cf['rot']?0x0:_0x4775cf['rot'],_0x566cfd=_0x4775cf['frameX']||0x1,_0x30dd9e=_0x4775cf['frameY']||0x1,_0x366b38=_0x4775cf['frame']||0x0,_0x52b69e=_0x4775cf['pic']['width']/_0x566cfd*(_0x366b38%_0x566cfd),_0x366b38=_0x4775cf['pic']['height']/_0x30dd9e*Math['floor'](_0x366b38/_0x566cfd),_0xec0369=_0x4775cf['pic']['width']/_0x566cfd,_0x539ec6=_0x4775cf['pic']['height']/_0x30dd9e,_0x566cfd=_0x4775cf['pic']['width']/_0x566cfd*_0x5b2b73,_0x30dd9e=_0x4775cf['pic']['height']/_0x30dd9e*_0x29ea4e,_0x53a52a=_0x53a52a*_0xec0369,_0x44e3e3=_0x44e3e3*_0x539ec6;
0x0>=_0x41b24f||(_0x566cfd=_0x4093b5?_0x4775cf['x']-_0x566cfd/0x2+_0x53a52a:_0x4775cf['x']+_0x53a52a,_0x4093b5=_0x4093b5?_0x4775cf['y']-_0x30dd9e/0x2+_0x44e3e3:_0x4775cf['y']+_0x44e3e3,0x0!=_0x53a52a&&(_0x53a52a=-_0x53a52a),0x0!=_0x44e3e3&&(_0x44e3e3=-_0x44e3e3),0x0<_0xec0369&&0x0<_0x539ec6&&(_0x14650c['save'](),_0x14650c['translate']((_0x566cfd-ig['game']['screen']['x'])*ig['system']['scale'],(_0x4093b5-ig['game']['screen']['y'])*ig['system']['scale']),_0x14650c['scale'](_0x5b2b73,_0x29ea4e),_0x14650c['rotate'](_0x4775cf['rad']?_0x4775cf['rad']:0x2*Math['PI']/0x168*_0x307855),_0x14650c['scale'](_0x46540e,_0x523058),_0x14650c['globalAlpha']=_0x41b24f,_0x14650c['drawImage'](_0x4775cf['pic']['data'],Math['floor'](_0x52b69e)*ig['system']['scale'],Math['floor'](_0x366b38)*ig['system']['scale'],Math['floor'](_0xec0369)*ig['system']['scale'],Math['floor'](_0x539ec6)*ig['system']['scale'],Math['floor'](_0x53a52a)*ig['system']['scale'],Math['floor'](_0x44e3e3)*ig['system']['scale'],Math['floor'](_0xec0369)*ig['system']['scale'],Math['floor'](_0x539ec6)*ig['system']['scale']),_0x14650c['restore']()));

}
},'textSet':function(_0x11f602,_0x143875,_0x4635cc,_0x3fc7e7){
void 0x0!=_0x11f602&&(this['ctxRef']=_0x3fc7e7=_0x3fc7e7||ig['system']['context'],_0x3fc7e7['font']=_0x11f602+'px\x20'+(_0x4635cc||'fire'),_0x143875&&(_0x3fc7e7['fillStyle']=_0x143875));

},'textW':function(_0x310617,_0x555efd){
this['textSet'](_0x555efd);
var _0x3db04f=_0x3db04f||ig['system']['context'];
return Math['floor'](_0x3db04f['measureText'](_0x310617)['width']);

},'textMax':function(_0x3492ac){
this['textSet'](_0x3492ac['px'],'white');
return this['textW'](_0x3492ac['tx'])>_0x3492ac['maxWidth']?_0x3492ac['maxWidth']/this['textW'](_0x3492ac['tx']):0x1;

},'textDraw':function(_0x2dbe09){
var _0x2d20be=_0x2dbe09['rot']?_0x2dbe09['rot']:0x0,_0x2a6932=_0x2dbe09['tx']?_0x2dbe09['tx']:0x0,_0x4a5c65=_0x2dbe09['x']?_0x2dbe09['x']:0x0,_0x2f9ea2=_0x2dbe09['y']?_0x2dbe09['y']:0x0,_0x29f079=void 0x0==_0x2dbe09['scX']?0x1:_0x2dbe09['scX'],_0x25fc37=void 0x0==_0x2dbe09['scY']?0x1:_0x2dbe09['scY'],_0x38c068=void 0x0==_0x2dbe09['scX']?0x1:_0x2dbe09['scX'],_0x30a27f=void 0x0==_0x2dbe09['scY']?0x1:_0x2dbe09['scY'],_0x4c36ae=_0x2dbe09['stroke']?_0x2dbe09['stroke']:!0x1,_0x14db9b=void 0x0==_0x2dbe09['strokeAlp']?0x1:_0x2dbe09['strokeAlp'],_0x3464e4=_0x2dbe09['strokeColour']?_0x2dbe09['strokeColour']:'black',_0x1f3009=void 0x0==_0x2dbe09['alp']?0x1:_0x2dbe09['alp'],_0x375dda=_0x2dbe09['col']?_0x2dbe09['col']:this['ctx']['fillStyle'],_0x407818=_0x2dbe09['font']||'fire',_0x585574=_0x2dbe09['px']||0xa,_0x4c59bc=_0x2dbe09['strokeLine']||0x3,_0x3acc7d=_0x2dbe09['followScreen']||!0x0,_0x271f73=_0x2dbe09['align']||'center';
if(0x0!=_0x1f3009){
var _0xf280d4=_0x2dbe09['ctx']||ig['system']['context'];
this['ctxRef']=_0x2dbe09['ctx']||ig['system']['context'];
_0xf280d4['font']=_0x585574+'px\x20'+_0x407818;
void 0x0!=_0x2dbe09['maxWidth']&&this['textW'](_0x2a6932)*_0x29f079>_0x2dbe09['maxWidth']&&(_0x38c068=_0x2dbe09['maxWidth']/this['textW'](_0x2a6932),_0x30a27f=_0x25fc37/_0x29f079*_0x38c068);
'left'==_0x271f73?_0x4a5c65+=0.5*this['textW'](_0x2a6932)*_0x38c068:'right'==_0x271f73&&(_0x4a5c65-=0.5*this['textW'](_0x2a6932)*_0x38c068);
_0xf280d4['save']();
_0x2dbe09=_0xf280d4['measureText']('M')['width']*_0x30a27f;
!0x0==_0x3acc7d?_0xf280d4['translate']((_0x4a5c65-ig['game']['screen']['x'])*ig['system']['scale'],(_0x2f9ea2-ig['game']['screen']['y'])*ig['system']['scale']):_0xf280d4['translate'](_0x4a5c65,_0x2f9ea2);
_0xf280d4['scale'](_0x38c068,_0x30a27f);
_0xf280d4['rotate'](_0x2d20be?0x2*Math['PI']/0x168*_0x2d20be:0x0);
_0x2d20be=0.4*_0x2dbe09;
_0xf280d4['textBaseline']='alphabetic';
!0x0==_0x4c36ae&&(_0xf280d4['fillStyle']=_0x3464e4,_0xf280d4['globalAlpha']=_0x14db9b,_0xf280d4['lineWidth']=_0x4c59bc,_0xf280d4['lineCap']='round',_0xf280d4['lineJoin']='round',_0xf280d4['strokeStyle']=_0x3464e4,_0xf280d4['strokeText'](_0x2a6932,-this['textW'](_0x2a6932)/0x2,_0x2d20be+0.05*_0x585574),_0xf280d4['fillText'](_0x2a6932,-this['textW'](_0x2a6932)/0x2,_0x2d20be+0.05*_0x585574),_0xf280d4['strokeText'](_0x2a6932,-this['textW'](_0x2a6932)/0x2,_0x2d20be),_0xf280d4['fillText'](_0x2a6932,-this['textW'](_0x2a6932)/0x2,_0x2d20be));
_0xf280d4['fillStyle']=_0x375dda;
_0xf280d4['globalAlpha']=_0x1f3009;
_0xf280d4['fillText'](_0x2a6932,-this['textW'](_0x2a6932)/0x2,_0x2d20be);
_0xf280d4['restore']();

}
},'checkStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),'localStorage'in window&&null!==window['localStorage'];

}catch(_0x436fbd){
return!0x1;

}
},'shuffleArray':function(_0x2d2187){
for(var _0x42f48d=_0x2d2187['length'],_0x6ecb0f,_0x1f4c23;
0x0<_0x42f48d;
)_0x1f4c23=Math['floor'](Math['random']()*_0x42f48d),_0x42f48d--,_0x6ecb0f=_0x2d2187[_0x42f48d],_0x2d2187[_0x42f48d]=_0x2d2187[_0x1f4c23],_0x2d2187[_0x1f4c23]=_0x6ecb0f;
return _0x2d2187;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.ring')['requires']('impact.entity','game.entities.pointer','game.entities.plain')['defines'](function(){
EntityRing=EntityPlain['extend']({
'size':{
'x':0x32,'y':0x32
},'scX':0x0,'scY':0x0,'alp':0x1,'growSize':1.5,'im':new ig['Image']('media/graphics/game/ui/ring.png'),'im2':new ig['Image']('media/graphics/game/ui/ring2.png'),'init':function(_0x596d3b,_0x35e140,_0x325f57){
this['parent'](_0x596d3b,_0x35e140,_0x325f57);
this['ctx']=ig['system']['context'];
ig['global']['wm']||(this['imShape']=this['parents']['rectShape']?this['im']:this['im2'],this['tweenF']('grow'),ig['game']['sortEntitiesDeferred']());

},'tweenF':function(_0x1e54c4){
switch(_0x1e54c4){
case'grow':this['tweener']('this',{
'scX':this['growSize'],'scY':this['growSize'],'alp':0x0
},0.3,'die');
break;
case'die':this['kill']();

}
},'draw':function(){
this['parent']();
this['drawer']({
'pic':this['imShape'],'x':this['pos']['x'],'y':this['pos']['y'],'scX':this['scX'],'scY':this['scY'],'frameX':this['sheetX'],'frame':this['frame'],'offX':0.5,'offY':0.5,'alp':this['alp']
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button')['requires']('impact.entity','game.entities.buttons.ring')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'fillColor':null,'layer':0x0,'isClicked':!0x1,'scale':{
'x':0x1,'y':0x1
},'animImage':new ig['Image']('media/graphics/game/ui/bt1.png'),'enabled':!0x0,'isShown':!0x0,'withText':!0x1,'isTweening':!0x1,'anchor':{
'x':0x0,'y':0x0
},'rectShape':!0x1,'buttonText':'','alpha':0x1,'playSFX':!0x0,'textColor':'#3D448A','init':function(_0x342694,_0x3313c4,_0x579132){
this['parent'](_0x342694,_0x3313c4,_0x579132);
this['setAnim']();
this['setAnchor'](this['anchor']['x'],this['anchor']['y']);
this['layer']=ig['game']['currentLayer'];
this['scaleX0']=this['scale']['x'];
this['scaleY0']=this['scale']['y'];
this['scaleX1']=0.9*this['scaleX0'];
this['scaleY1']=0.9*this['scaleY0'];
this['scaleX2']=1.04*this['scaleX0'];
this['scaleY2']=1.04*this['scaleY0'];

},'ready':function(){
this['parent']();
this['clickTime']=ig['system']['clock']['delta']();

},'setAnim':function(){
this['animSheet']=new ig['AnimationSheet'](this['animImage']['path'],this['animImage']['width'],this['animImage']['height']);
this['addAnim']('idle',0x1,[0x0],!0x0);
this['size']['x']=this['animSheet']['width']*this['scale']['x'];
this['size']['y']=this['animSheet']['height']*this['scale']['y'];

},'clicked':function(){
var _0x426574=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta']();
if(!(0.35>this['clickTime']-_0x426574)&&this['enabled']&&ig['game']['currentLayer']==this['layer']){
this['isClicked']=!0x0;
this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025)['start']();
if(this['rectShape'])var _0x971249=_0x426574=0x16;
else _0x426574=0x0,_0x971249=0xa;
this['spawnEntity'](EntityRing,this['pos']['x']-_0x426574,this['pos']['y']-_0x971249);
this['playSFX']&&ig['soundHandler']['sfxPlayer']['play']('button');

}
},'released':function(){
this['isClicked']&&this['enabled']&&(ig['domHandler']['getElementById']('#canvas')['css']('cursor','default'),this['isClicked']=!0x1,this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025,{
'onComplete':function(){
this['callback']();

}['bind'](this)
})['start']());

},'leave':function(){
this['isClicked']=!0x1;
ig['domHandler']['getElementById']('#canvas')['css']('cursor','default');
this['tween']({
'scale':{
'x':this['scaleX0'],'y':this['scaleY0']
}
},0.025)['start']();

},'over':function(){
ig['game']['currentLayer']==this['layer']&&this['enabled']&&!this['isTweening']&&(this['isTweening']=!0x0,ig['domHandler']['getElementById']('#canvas')['css']('cursor','pointer'),this['tween']({
'scale':{
'x':this['scaleX2'],'y':this['scaleY2']
}
},0.025,{
'onComplete':function(){
this['isTweening']=!0x1;

}['bind'](this)
})['start']());

},'draw':function(){
if(this['isShown']){
var _0x79d24a=ig['system']['context'];
_0x79d24a['save']();
_0x79d24a['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x']+this['size']['x']/0x2-this['offset']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y']+this['size']['y']/0x2-this['offset']['y']));
_0x79d24a['scale'](this['scale']['x'],this['scale']['y']);
_0x79d24a['globalAlpha']=this['alpha'];
this['currentAnim']&&this['currentAnim']['draw'](-this['size']['x']/0x2,-this['size']['y']/0x2);
this['withText']&&this['drawText']();
_0x79d24a['restore']();

}
},'callback':function(){

},'drawText':function(){
ig['game']['setTextStyle']('28px\x20mainfont',this['textColor'],'center');
ig['system']['context']['fillText'](this['buttonText'],0x0,0x8);

},'setShown':function(_0x565fd2){
this['isShown']=this['enabled']=_0x565fd2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x261438){
this['pos']=new Vector2(_0x261438['pos']['x'],_0x261438['pos']['y']);
this['size']=new Vector2(_0x261438['size']['x'],_0x261438['size']['y']);
var _0xb8c849='more-games',_0xe994dd='www.google.com',_0x46d7a9=!0x1;
_0x261438['div_layer_name']&&(_0xb8c849=_0x261438['div_layer_name']);
_0x261438['link']&&(_0xe994dd=_0x261438['link']);
_0x261438['newWindow']&&(_0x46d7a9=_0x261438['newWindow']);
this['createClickableLayer'](_0xb8c849,_0xe994dd,_0x46d7a9);

},'createClickableLayer':function(_0x5394d9,_0x42a806,_0x4ed7d0){
this['identifier']=_0x5394d9;
var _0x1f6d39=ig['domHandler']['getElementById']('#'+_0x5394d9);
_0x1f6d39?(ig['domHandler']['show'](_0x1f6d39),ig['domHandler']['attr'](_0x1f6d39,'href',_0x42a806)):this['createClickableOutboundLayer'](_0x5394d9,_0x42a806,this['invisImagePath'],_0x4ed7d0);

},'update':function(_0x3b54b9,_0x330caa){
this['pos']['x']===_0x3b54b9&&this['pos']['y']===_0x330caa||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x186873,_0x46cdb7,_0x51fedb,_0x28840f){
var _0x412464=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x412464,'id',_0x186873);
var _0xace22b=ig['domHandler']['create']('a');
_0x28840f?(ig['domHandler']['attr'](_0xace22b,'href',_0x46cdb7),ig['domHandler']['attr'](_0xace22b,'target','_blank')):ig['domHandler']['attr'](_0xace22b,'href',_0x46cdb7);
_0x46cdb7=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x46cdb7,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x46cdb7,'src',_0x51fedb);
_0x51fedb=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x28840f=ig['domHandler']['getElementById']('#canvas');
var _0x450a81=ig['domHandler']['getOffsets'](_0x28840f);
_0x28840f=_0x450a81['left'];
_0x450a81=_0x450a81['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x28840f=Math['floor'](_0x28840f+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x450a81=Math['floor'](_0x450a81+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x498ad5=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x51fedb=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x28840f=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x450a81=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x498ad5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51fedb=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x28840f=ig['domHandler']['getElementById']('#canvas'),_0x450a81=ig['domHandler']['getOffsets'](_0x28840f),_0x28840f=_0x450a81['left'],_0x450a81=_0x450a81['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x28840f=Math['floor'](_0x28840f+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x450a81=Math['floor'](_0x450a81+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x498ad5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x51fedb=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x28840f=Math['floor'](_0x28840f+this['pos']['x']*_0x51fedb)+'px',_0x450a81=Math['floor'](_0x450a81+this['pos']['y']*_0x51fedb)+'px',_0x498ad5=Math['floor'](this['size']['x']*_0x51fedb)+'px',_0x51fedb=Math['floor'](this['size']['y']*_0x51fedb)+'px');
ig['domHandler']['css'](_0x412464,{
'float':'left','position':'absolute','left':_0x28840f,'top':_0x450a81,'width':_0x498ad5,'height':_0x51fedb,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x412464,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0xace22b,_0x46cdb7);
ig['domHandler']['appendChild'](_0x412464,_0xace22b);
ig['domHandler']['appendToBody'](_0x412464);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x186873]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x186873]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x186873]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x186873]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x186873]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x69a672,_0x575f6d,_0x22ea55){
this['parent'](_0x69a672,_0x575f6d,_0x22ea55);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x22ea55&&_0x22ea55['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x22ea55['div_layer_name']?_0x22ea55['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x364315=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x364315);

},'hide':function(){
var _0x1fb246=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1fb246);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x55616c,_0x24c3ed,_0x1a9a19){
this['parent'](_0x55616c,_0x24c3ed,_0x1a9a19);
if(_0x1a9a19)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x55616c=_0x1a9a19['div_layer_name'],console['log']('settings.centralize:',_0x1a9a19['centralize']),_0x1a9a19['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x55616c='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x55616c,'centralize':centralize
});

}catch(_0x1f6d0e){
console['log'](_0x1f6d0e);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt1.png'),'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','withText':!0x0,'buttonText':_STRINGS['Game']['MoreGame'],'anchor':{
'x':0.5,'y':0x0
},'init':function(_0x2b3ff3,_0xf15d17,_0x37bf49){
this['parent'](_0x2b3ff3,_0xf15d17,_0x37bf49);
ig['global']['wm']||(this['div_layer_name']=_0x37bf49['div_layer_name']?_0x37bf49['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x46034b=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x46034b);

},'hide':function(){
var _0x5d7f98=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x5d7f98);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x5ca031,_0x451639,_0x53a714){
this['parent'](_0x5ca031,_0x451639,_0x53a714);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x77e09d){
console['log'](_0x77e09d);

}
}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'update':function(){
this['parent']();
this['updateOriginalShieldOpening']();

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawOriginalShieldOpening']());

},'updateOriginalShieldOpening':function(){
this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['sheildTimer']=new ig['Timer'](0.05));
this['sheildTimer']&&0x0<this['sheildTimer']['delta']()&&(0x3>this['shieldAnim']?(this['shieldAnim']++,this['sheildTimer']['reset']()):(this['sheildTimer']=null,this['moveTimer']=new ig['Timer'](0.001),this['mIconTimer']=new ig['Timer'](0.05),this['titleTimer']=new ig['Timer'](0.15)));
this['moveTimer']&&0x0<this['moveTimer']['delta']()&&(this['move']+=0.3,this['moveTimer']['reset']());
this['mIconTimer']&&0x0<this['mIconTimer']['delta']()&&(0xc>this['mIconAnim']?(this['mIconAnim']++,this['moveTimer']['reset']()):this['mIconTimer']=null);
this['titleTimer']&&0x0<this['titleTimer']['delta']()&&(0xb>this['titleAnim']?(this['titleAnim']++,this['titleTimer']['reset']()):(this['titleTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x1)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawOriginalShieldOpening':function(){
if(this['moveTimer']){
var _0x2c2d74=ig['system']['context'];
_0x2c2d74['save']();
var _0x263160=ig['system']['width']/0x2,_0x418965=ig['system']['height']/0x2;
_0x2c2d74['translate'](_0x263160,_0x418965);
_0x2c2d74['rotate'](this['move']*Math['PI']/0xb4);
_0x2c2d74['beginPath']();
_0x2c2d74['moveTo'](0x0,0x0);
for(var _0x34a49c=0x0,_0x6f2b54=0x1;
0x30>=_0x6f2b54;
_0x6f2b54+=0x1)_0x2c2d74['lineTo'](0x0+0x320*Math['cos'](0x2*_0x6f2b54*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x6f2b54*Math['PI']/0x30)),_0x34a49c++,0x2==_0x34a49c&&(_0x34a49c=0x0,_0x2c2d74['lineTo'](0x0,0x0));
_0x2c2d74['translate'](-_0x263160,-_0x418965);
_0x263160=_0x2c2d74['createRadialGradient'](_0x263160,_0x418965,0x64,_0x263160,_0x418965,0xfa);
_0x263160['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x263160['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x2c2d74['fillStyle']=_0x263160;
_0x2c2d74['fill']();
_0x2c2d74['restore']();

}this['shieldImage']['drawTile'](ig['system']['width']/0x2-0x5b,0x0-(0x300-ig['system']['height'])/0x2,this['shieldAnim'],0xb6,0x300);
this['moveTimer']&&(this['mIconImage']['drawTile'](ig['system']['width']/0x2-0x60,ig['system']['height']/0x2-0x46,this['mIconAnim'],0xa6,0xa0),this['titleImage']['drawTile'](ig['system']['width']/0x2-0xcc,ig['system']['height']/0x2+0x64,this['titleAnim'],0x199,0x4c));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x4de8c8,_0x3f3b37,_0x11bdb6){
this['parent'](_0x4de8c8,_0x3f3b37,_0x11bdb6);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x18ffac){
console['log'](_0x18ffac);

}
}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'update':function(){
this['parent']();
this['updateKittyOpening']();

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['kittyTimer']=new ig['Timer'](0.15));
this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawKittyOpening':function(){
var _0x55634e=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x55634e['addColorStop'](0x0,'#ffed94');
_0x55634e['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x55634e;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x2710,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x8,'y':0x8
},'init':function(_0xf737dd,_0x11e743,_0x179051){
this['parent'](_0xf737dd,_0x11e743,_0x179051);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x269fa3,_0xcb1fbd,_0x3a9532){
this['parent'](_0x269fa3,_0xcb1fbd,_0x3a9532);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x1b31f9){
for(k in dynamicClickableEntityDivs)if(k==_0x1b31f9)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0xa4e6b7,_0x3eb534,_0x25603f){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0xa4e6b7)?(ig['game']['showOverlay']([_0xa4e6b7]),$('#'+_0xa4e6b7)['find']('[href]')['attr']('href',_0x3eb534)):this['createClickableOutboundLayer'](_0xa4e6b7,_0x3eb534,'media/graphics/misc/invisible.png',_0x25603f));

},'createClickableOutboundLayer':function(_0x527d61,_0x167074,_0x378b86,_0x3510ce){
var _0x576716=ig['$new']('div');
_0x576716['id']=_0x527d61;
document['body']['appendChild'](_0x576716);
$('#'+_0x576716['id'])['css']('float','left');
$('#'+_0x576716['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x576716['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x576716['id'])['css']('position','absolute');
var _0x3dd79b=w/0x2-destW/0x2,_0x508830=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x576716['id'])['css']('left',this['pos']['x']),$('#'+_0x576716['id'])['css']('top',this['pos']['y'])):($('#'+_0x576716['id'])['css']('left',_0x3dd79b+this['pos']['x']*multiplier),$('#'+_0x576716['id'])['css']('top',_0x508830+this['pos']['y']*multiplier));
_0x3510ce?$('#'+_0x576716['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x167074+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x378b86+'\x27></a>'):$('#'+_0x576716['id'])['html']('<a\x20href=\x27'+_0x167074+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x378b86+'\x27></a>');
dynamicClickableEntityDivs[_0x527d61]={

};
dynamicClickableEntityDivs[_0x527d61]['width']=$('#'+_0x576716['id'])['width']();
dynamicClickableEntityDivs[_0x527d61]['height']=$('#'+_0x576716['id'])['height']();
dynamicClickableEntityDivs[_0x527d61]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x527d61]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x50dea0=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x50dea0['length'];
i++)_0x50dea0[i]!=this&&(_0x50dea0[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0xfd7b51=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xfd7b51['length'];
i++)_0xfd7b51[i]!=this&&(_0xfd7b51[i]['isSelected']=!0x1);

},'update':function(){
this['parent']();
this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.fade')['requires']('impact.entity')['defines'](function(){
EntityFade=ig['Entity']['extend']({
'size':{
'x':0x2,'y':0x2
},'name':'fade','alpha':0x0,'fadeOut':!0x0,'end':!0x1,'zIndex':0xbb8,'init':function(_0x3e1a85,_0xbaa2a8,_0x2e8f76){
this['parent'](_0x3e1a85,_0xbaa2a8,_0x2e8f76);
this['fadeOut']||(this['alpha']=0x1);

},'update':function(){
if(!this['end'])if(this['fadeOut']){
var _0x505f9d=this['alpha']+0.06;
0x1>_0x505f9d?this['alpha']=_0x505f9d:(this['alpha']=0x1,this['end']=!0x0,this['callback'](),this['kill']());

}else _0x505f9d=this['alpha']-0.07,0x0<_0x505f9d?this['alpha']=_0x505f9d:(this['alpha']=0x0,this['end']=!0x0,this['callback'](),this['kill']());

},'draw':function(){
ig['system']['context']['save']();
ig['system']['context']['globalAlpha']=this['alpha'];
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['restore']();

},'callback':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.nentities.base-entity')['requires']('impact.entity')['defines'](function(){
EntityBaseEntity=ig['Entity']['extend']({
'image':null,'init':function(_0x4dccde,_0x45946a,_0x3e66c5){
this['parent'](_0x4dccde,_0x45946a,_0x3e66c5);
this['setupAnim']();

},'setupAnim':function(){
this['animSheet']=new ig['AnimationSheet'](this['image']['path'],this['image']['width'],this['image']['height']);
this['addAnim']('idle',0x1,[0x0],!0x0);
this['size']['x']=this['image']['width'];
this['size']['y']=this['image']['height'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.cover')['requires']('impact.entity')['defines'](function(){
EntityCover=ig['Entity']['extend']({
'size':{
'x':0x2,'y':0x2
},'alpha':0x0,'zIndex':0x2710,'isFading':!0x1,'init':function(_0x2c8413,_0xba12c7,_0x333bd3){
this['parent'](_0x2c8413,_0xba12c7,_0x333bd3);

},'fadeIn':function(_0x23a6d4){
this['isFading']||(this['isFading']=!0x0,this['alpha']=0x0,this['tween']({
'alpha':0x1
},0.4,{
'onComplete':function(){
this['isFading']=!0x1;
'function'==typeof _0x23a6d4&&_0x23a6d4();

}['bind'](this)
})['start']());

},'fadeOut':function(_0xaaf3dc){
this['isFading']||(this['isFading']=!0x0,this['alpha']=0x1,this['tween']({
'alpha':0x0
},0.4,{
'onComplete':function(){
this['isFading']=!0x1;
'function'==typeof _0xaaf3dc&&_0xaaf3dc();

}['bind'](this)
})['start']());

},'draw':function(){
this['isFading']&&(ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['alpha'],ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['restore']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup')['requires']('impact.entity')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup.png',0x161,0x162),'zIndex':0x3e8,'dY':0x64,'dt':0.45,'isLevelSelect':!0x1,'scale':{
'x':0x1,'y':0x1
},'title':'','titleDY':0x32,'coverAlpha':0x0,'alpha':0x1,'autoShown':!0x0,'fontText':'38px\x20mainfont','init':function(_0x1aa0a0,_0x225bc7,_0x3afead){
this['parent'](_0x1aa0a0,_0x225bc7,_0x3afead);
ig['game']['currentLayer']=ig['game']['layers']['POPUP'];
this['easingIn']=_0x3afead['easingIn']?_0x3afead['easingIn']:ig['Tween']['Easing']['Quintic']['EaseOut'];
this['easingOut']=_0x3afead['easingOut']?_0x3afead['easingOut']:ig['Tween']['Easing']['Quintic']['EaseIn'];
this['setAnim']();
this['ctx']=ig['system']['context'];
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2+ig['game']['screen']['x'];
this['pos']['y']=-this['size']['y']-this['dY'];
this['y0']=(ig['system']['height']-this['size']['y'])/0x2;
this['titleX']=ig['system']['width']/0x2;
this['autoShown']&&(0x0==this['alpha']?this['fadeIn']():this['moveIn']());

},'setAnim':function(){
this['addAnim']('idle',0x1,[0x0],!0x0);
this['size']['x']=this['animSheet']['width']*this['scale']['x'];
this['size']['y']=this['animSheet']['height']*this['scale']['y'];

},'moveIn':function(){
ig['game']['home']['scrollDisabled']=!0x0;
ig['game']['fullscreenButton']['hide']();
var _0x3770c7=this;
this['tween']({
'pos':{
'y':this['y0']
},'coverAlpha':0.6
},this['dt'],{
'easing':this['easingIn'],'onComplete':function(){
_0x3770c7['callbackIn']();

}
})['start']();

},'moveOut':function(_0x2a3c29){
ig['game']['home']['scrollDisabled']=!0x1;
ig['game']['fullscreenButton']['show']();
var _0x36ba52=this;
this['tween']({
'pos':{
'y':-this['size']['y']-this['dY']
},'coverAlpha':0x0
},this['dt'],{
'delay':0.2,'easing':this['easingOut'],'onComplete':function(){
ig['game']['currentLayer']=ig['game']['layers']['BASE'];
_0x36ba52['callback'](_0x2a3c29);
_0x36ba52['kill']();

}
})['start']();

},'update':function(){
this['parent']();
this['titleY']=this['pos']['y']+this['titleDY'];
this['smokeY']=this['pos']['y'];
this['smokeX']=this['pos']['x'];

},'fadeIn':function(){
this['alpha']=0x0;
this['pos']['y']=this['y0'];
var _0x1bdf48=this;
this['tween']({
'coverAlpha':0.6,'alpha':0x1
},this['dt'],{
'easing':this['easingIn'],'onComplete':function(){
_0x1bdf48['callbackIn']();

}
})['start']();

},'fadeOut':function(_0x361326){
var _0x2ac20e=this;
this['tween']({
'coverAlpha':0x0,'alpha':0x0
},this['dt'],{
'easing':this['easingOut'],'onComplete':function(){
ig['game']['currentLayer']=ig['game']['layers']['BASE'];
_0x2ac20e['callback'](_0x361326);
_0x2ac20e['kill']();

}
})['start']();

},'draw':function(){
ig['system']['context']['save']();
ig['system']['context']['globalAlpha']=this['coverAlpha'];
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['globalAlpha']=this['alpha'];
this['parent']();
ig['system']['context']['fillStyle']='#FFF';
ig['system']['context']['font']=this['fontText'];
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['title'],this['titleX'],this['titleY']);
this['drawMoreText']();
ig['system']['context']['restore']();

},'drawMoreText':function(){

},'callback':function(){

},'callbackIn':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-confirm')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonConfirm=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt1.png'),'withText':!0x0,'anchor':{
'x':0.5,'y':0x0
},'init':function(_0xbce965,_0x74c5cd,_0xf5ae2){
this['parent'](_0xbce965,_0x74c5cd,_0xf5ae2);
ig['game']['save']('vName',ig['game']['cName']);

},'callback':function(){
''!=ig['game']['nameInput']['val']()&&(ig['game']['home']['scrollDisabled']=!0x1,ig['game']['fullscreenButton']['show'](),this['parents']['title']==_STRINGS['Game']['Setting']?this['parents']['moveOut']():(ig['game']['cName']=ig['game']['nameInput']['val'](),ig['game']['save']('cName',ig['game']['cName']),this['parents']['fadeOut'](),ig['game']['nameInput']['fadeOut']()));

},'update':function(){
this['parent']();
this['alpha']=this['parents']['alpha'];

},'drawText':function(){
ig['game']['setTextStyle']('28px\x20mainfont','#3D448A','center');
ig['system']['context']['fillText'](_STRINGS['Game']['Confirm'],0x0,0xa);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-arrow')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonArrow=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt-play.png'),'isNext':!0x0,'rectShape':!0x0,'anchor':{
'x':0.5,'y':0x0
},'init':function(_0x395900,_0xd5459,_0x55b98d){
this['parent'](_0x395900,_0xd5459,_0x55b98d);
this['isNext']||(this['currentAnim']['flip']['x']=!0x0);

},'callback':function(){
this['isNext']?this['parents']['goNext']():this['parents']['goPrev']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-select')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSelect=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt1.png'),'withText':!0x0,'itemID':0x0,'anchor':{
'x':0.5,'y':0x0
},'init':function(_0x23cd7e,_0x468027,_0x4e549b){
this['parent'](_0x23cd7e,_0x468027,_0x4e549b);
this['buttonText']=_STRINGS['Game']['Select'];
this['setupButton'](this['itemID']);

},'setupButton':function(_0x51c228){
this['itemID']=_0x51c228;
this['buttonText']=_STRINGS['Game']['Select'];
this['enabled']=!0x0;

},'update':function(){
this['parent']();
this['alpha']=this['parents']['alpha'];

},'callback':function(){
var _0x3debe1=ig['game']['load']('avatars');
_0x3debe1[ig['game']['storyID']]=ig['game']['avatarID']=this['itemID'];
ig['game']['save']('avatars',_0x3debe1);
this['setupButton'](this['itemID']);
this['parents']['moveOut']();
ig['game']['scene']=ig['game']['load']('nextScene');
ig['game']['spawnEntity'](EntityFade,0x0,0x0,{
'callback':function(){
ig['game']['director']['jumpTo'](LevelGame);

}
});

},'clicked':function(){
var _0x1ee420=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta']();
!(0.35>this['clickTime']-_0x1ee420)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025)['start'](),this['playSFX']&&ig['soundHandler']['sfxPlayer']['play']('button'));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-back')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonBack=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/back.png'),'anchor':{
'x':0.5,'y':0.5
},'rectShape':!0x0,'init':function(_0x1f1daf,_0x58e097,_0x311a34){
this['parent'](_0x1f1daf,_0x58e097,_0x311a34);

},'callback':function(){
this['parents']['moveOut']();

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-appearance')['requires']('game.entities.ui.popup','game.entities.buttons.button-confirm','game.entities.buttons.button-arrow','game.entities.buttons.button-select','game.entities.buttons.button-back')['defines'](function(){
EntityPopupAppearance=EntityPopup['extend']({
'da':0.05,'itemAlpha':0x1,'fadeIn':!0x1,'fadeOut':!0x1,'autoShown':!0x1,'popupAppearance':!0x0,'titleDY':-0x78,'dY':0xfa,'dt':0.4,'fontText':'32px\x20mainfont','init':function(_0x101281,_0x2cc9af,_0xed1494){
this['animSheet']=new ig['AnimationSheet'](ig['game']['backImage']['path'],ig['game']['backImage']['width']/0x2,ig['game']['backImage']['height']);
this['parent'](_0x101281,_0x2cc9af,_0xed1494);
this['y0']+=0x1e;
this['title']=_STRINGS['Game']['ChangeAppearance'];
this['items']=[ig['game']['characters'][ig['game']['mainCharacter']]['Neutral'],ig['game']['characters'][ig['game']['mainCharacter']]['Neutral1'],ig['game']['characters'][ig['game']['mainCharacter']]['Neutral2']];
this['itemID']=0x0;
this['totalItems']=this['items']['length'];
this['itemImage']=this['items'][this['itemID']];
this['calculateItemDeviation']();
this['confirmDY']=this['size']['y']+0x14;
this['btSelect']=this['spawnEntity'](EntityButtonSelect,ig['game']['centerX'],0x0);
this['btNext']=this['spawnEntity'](EntityButtonArrow,this['pos']['x']+this['size']['x']+0x32,0x0);
this['btPrev']=this['spawnEntity'](EntityButtonArrow,this['pos']['x']-0x32,0x0,{
'isNext':!0x1
});
this['btPrev']['setShown'](!0x1);
this['btArrowDY']=(this['size']['y']-this['btNext']['size']['y'])/0x2;
this['btSelectDY']=this['size']['y']+0x1e;
ig['game']['sortEntitiesDeferred']();
this['moveIn']();

},'update':function(){
this['parent']();
this['titleY']=this['pos']['y']+this['titleDY'];
this['btSelect']['pos']['y']=this['pos']['y']+this['btSelectDY'];
this['btNext']['pos']['y']=this['btPrev']['pos']['y']=this['pos']['y']+this['btArrowDY'];
if(this['fadeOut']){
var _0x346afa=this['itemAlpha']-this['da'];
0x0<_0x346afa?this['itemAlpha']=_0x346afa:(this['itemAlpha']=0x0,this['itemImage']=this['items'][this['itemID']],this['calculateItemDeviation'](),this['btSelect']['setupButton'](this['itemID']),this['fadeOut']=!0x1,this['fadeIn']=!0x0);

}else this['fadeIn']&&(_0x346afa=this['itemAlpha']+this['da'],0x1>_0x346afa?this['itemAlpha']=_0x346afa:(this['itemAlpha']=0x1,this['fadeIn']=!0x1));

},'calculateItemDeviation':function(){
this['itemX']=(ig['system']['width']-this['itemImage']['width'])/0x2;
this['itemDY']=(this['size']['y']-this['itemImage']['height'])/0x2-0x46;

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['globalAlpha']=this['itemAlpha'];
this['itemImage']['draw'](this['itemX'],this['pos']['y']+this['itemDY']);
ig['system']['context']['restore']();

},'drawMoreText':function(){
ig['system']['context']['fillStyle']='#fff';
ig['system']['context']['font']=this['fontText'];
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillStyle']='rgba(256,256,256,0.8)';
ig['system']['context']['fillText'](this['title'],this['titleX']+0x1,this['titleY']+0x1);

},'goNext':function(){
this['itemID']++;
this['itemID']==this['totalItems']-0x1&&this['btNext']['setShown'](!0x1);
this['btPrev']['isShown']||this['btPrev']['setShown'](!0x0);
this['fadeOut']=!0x0;

},'goPrev':function(){
this['itemID']--;
0x0==this['itemID']&&this['btPrev']['setShown'](!0x1);
this['btNext']['isShown']||this['btNext']['setShown'](!0x0);
this['fadeOut']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.input')['requires']('impact.entity')['defines'](function(){
EntityInput=ig['Entity']['extend']({
'zIndex':0x7d0,'name':'name','fontSize':0x1e,'padding':0x4,'isShown':!0x0,'focus':!0x1,'init':function(_0x243f84,_0x2a15e5,_0x3bd108){
this['parent'](_0x243f84,_0x2a15e5,_0x3bd108);
this['boxWidth']=0x118;
this['createInputField']();
this['ix']=ig['game']['centerX']-this['boxWidth']/0x2;
this['iy']=0x13f;
this['moveTo'](this['ix'],this['iy']);
ig['game']['nameInput']=this;
this['hide']();

},'val':function(_0x19714f){
var _0xb4a366=this['getBox']();
if(_0xb4a366){
if(null==_0x19714f)return _0xb4a366['val']();
_0xb4a366['val'](_0x19714f);

}
},'empty':function(){
var _0x528618=this['getBox']();
_0x528618&&(_0x528618['val'](''),ig['domHandler']['css'](_0x528618,{
'display':'none','visibility':'hidden'
}));

},'moveTo':function(_0x4549d3,_0x3a61e8){
this['pos']['x']=_0x4549d3;
this['pos']['y']=_0x3a61e8;
this['updateSizePos']();

},'createInputField':function(){
var _0x371123=this['getBox']();
_0x371123||(_0x371123=ig['domHandler']['create']('input'),ig['domHandler']['attr'](_0x371123,'id',this['name']+'Box'),ig['domHandler']['appendToBody'](_0x371123),ig['domHandler']['attr'](_0x371123,'type','text'),ig['domHandler']['attr'](_0x371123,'placeholder','name'),ig['domHandler']['attr'](_0x371123,'maxLength','12'),ig['ua']['mobile']&&(ig['domHandler']['attr'](_0x371123,'onfocus','if(ig.game.homecontrol)ig.game.homecontrol.inputFocus();
'),ig['domHandler']['attr'](_0x371123,'onblur','if(ig.game.homecontrol)ig.game.homecontrol.inputBlur();
')),ig['domHandler']['css'](_0x371123,{
'position':'absolute','margin':'0','padding':this['padding']+'px','background':'#eafde7','border':'none','textAlign':'center','outline':'none','zIndex':0x7d0,'fontFamily':'CurseCasualRegular','color':'#8185D4','borderRadius':'15px','fontSize':this['fontSize']+'px','boxSizing':'border-box','border':'3px\x20solid\x20#8185D4'
}),this['updateSizePos'](),ig['ua']['mobile']&&!ig['ua']['iOS']&&(_0x371123['keypress'](function(_0x5cc211){
0xd==_0x5cc211['keyCode']&&$(this)['blur']();

}),_0x371123['focus'](function(){
this['moveUp']();

}['bind'](this)),_0x371123['blur'](function(){
this['moveDown']();

}['bind'](this))));

},'moveUp':function(){
this['moveToY'](0xc3);

},'moveDown':function(){
this['moveToY'](0xc3);

},'moveToY':function(_0x41119e){
null==this['interval']&&(this['interval']=window['setInterval'](function(){
this['moveTo'](this['pos']['x'],_0x41119e);

}['bind'](this),0x64));
null==this['timeOut']&&(this['timeOut']=window['setTimeout'](function(){
this['interval']&&(clearInterval(this['interval']),this['interval']=null);
this['timeOut']&&(clearTimeout(this['timeOut']),this['timeOut']=null);

}['bind'](this),0x258));

},'blurInput':function(){
var _0x18c958=this['getBox']();
_0x18c958&&_0x18c958['blur']();

},'updateSizePos':function(){
var _0x2f1cea=this['getBox'](),_0x2974fa=ig['domHandler']['getElementById']('#canvas'),_0x19fa3c=0x3*_0x2974fa['height']()/0x291;
0x2>_0x19fa3c&&(_0x19fa3c=0x2);
ig['ua']['mobile']?ig['domHandler']['css'](_0x2f1cea,{
'width':this['boxWidth']*ig['sizeHandler']['sizeRatio']['x']+'px','left':this['pos']['x']*ig['sizeHandler']['sizeRatio']['x']+'px','top':this['pos']['y']*ig['sizeHandler']['sizeRatio']['y']+'px','fontSize':Math['floor'](this['fontSize']*ig['sizeHandler']['sizeRatio']['y'])+'px','padding':Math['floor'](this['padding']*ig['sizeHandler']['sizeRatio']['y'])+'px','borderWidth':_0x19fa3c+'px'
}):(_0x2974fa=ig['domHandler']['getOffsets'](_0x2974fa),ig['domHandler']['css'](_0x2f1cea,{
'width':this['boxWidth']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px','left':_0x2974fa['left']+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x']+'px','top':_0x2974fa['top']+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y']+'px','fontSize':Math['floor'](this['fontSize']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px','padding':Math['floor'](this['padding']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px','borderWidth':_0x19fa3c+'px'
}));

},'hide':function(){
if(this['isShown']){
var _0x32d8ed=this['getBox']();
_0x32d8ed&&ig['domHandler']['css'](_0x32d8ed,{
'display':'none'
});
this['isShown']=!0x1;

}
},'show':function(){
if(!this['isShown']){
var _0x33c01a=this['getBox']();
_0x33c01a&&ig['domHandler']['css'](_0x33c01a,{
'display':'block'
});
this['isShown']=!0x0;

}
},'fadeIn':function(){
if(!this['isShown']){
this['isShown']=!0x0;
var _0x124ddf=this['getBox']();
_0x124ddf&&_0x124ddf['fadeIn'](0x96,'linear',function(){
this['isShown']=!0x0;

}['bind'](this));

}
},'fadeOut':function(){
if(this['isShown']){
this['isShown']=!0x1;
var _0x3fe738=this['getBox']();
_0x3fe738&&_0x3fe738['fadeOut'](0x96,'linear',function(){
this['isShown']=!0x1;

}['bind'](this));

}
},'getBox':function(){
return ig['domHandler']['getElementById']('#'+(this['name']+'Box'));

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-kitty')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningKitty','x':0x208,'y':0xd4
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-yes')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonYes=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt-small.png'),'rectShape':!0x0,'anchor':{
'x':0.5,'y':0x0
},'withText':!0x0,'buttonText':_STRINGS['Game']['Yes'],'init':function(_0x3758a9,_0x46f57d,_0x3751b5){
this['parent'](_0x3758a9,_0x46f57d,_0x3751b5);

},'callback':function(){
ig['game']['scene']=ig['game']['load']('scene');
this['parents']['moveOut']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-no')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNo=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt-small.png'),'rectShape':!0x0,'anchor':{
'x':0.5,'y':0x0
},'withText':!0x0,'buttonText':_STRINGS['Game']['No'],'init':function(_0x48dc1a,_0x4cebd2,_0x7b6ea6){
this['parent'](_0x48dc1a,_0x4cebd2,_0x7b6ea6);

},'callback':function(){
ig['game']['scene']=ig['game']['data'][0x0]['no'];
ig['game']['save']('scene',ig['game']['scene']);
this['parents']['moveOut']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-continue')['requires']('game.entities.ui.popup','game.entities.buttons.button-yes','game.entities.buttons.button-no')['defines'](function(){
EntityPopupContinue=EntityPopup['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup-small.png',0x161,0xcc),'init':function(_0x19f1c8,_0x322fd3,_0x1124a6){
this['parent'](_0x19f1c8,_0x322fd3,_0x1124a6);
this['btYes']=this['spawnEntity'](EntityButtonYes,ig['system']['width']/0x2-0x46,0x0);
this['btNo']=this['spawnEntity'](EntityButtonNo,ig['system']['width']/0x2+0x46,0x0);
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
this['btYes']['pos']['y']=this['btNo']['pos']['y']=this['pos']['y']+0x73;

},'callback':function(){
ig['game']['director']['jumpTo'](LevelGame);

},'draw':function(){
this['parent']();
ig['system']['context']['textAlign']='center';
ig['system']['context']['font']='36px\x20mainfont';
ig['system']['context']['fillStyle']='#FFFFFF';
ig['system']['context']['fillText'](_STRINGS['Game']['Continue'],ig['system']['width']/0x2,this['pos']['y']+0x4b);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button','game.entities.ui.popup-continue')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt.png'),'withText':!0x0,'rectShape':!0x0,'anchor':{
'x':0.5,'y':0x0
},'init':function(_0x2680b6,_0x33dcc0,_0x2ab03d){
this['parent'](_0x2680b6,_0x33dcc0,_0x2ab03d);

},'callback':function(){
ig['game']['load']('scenes')[ig['game']['storyID']]==ig['game']['data'][0x0]['no']?(ig['game']['updateScene'](ig['game']['data'][0x0]['no']),this['parents']['cover']['fadeIn'](function(){
ig['game']['director']['jumpTo'](LevelGame);

})):this['spawnEntity'](EntityPopupContinue,0x0,0x0);

},'drawText':function(){
ig['system']['context']['fillStyle']='#FFF';
ig['system']['context']['font']='42px\x20mainfont';
ig['system']['context']['textAlign']='center';
ig['system']['context']['textBaseline']='alphabetic';
ig['system']['context']['fillText'](_STRINGS['Game']['MainStory'],0x0,0xf);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider')['requires']('impact.entity')['defines'](function(){
EntitySlider=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'bar0':new ig['Image']('media/graphics/game/ui/bar0.png'),'bar1':new ig['Image']('media/graphics/game/ui/bar1.png'),'slider':new ig['Image']('media/graphics/game/ui/slider.png'),'isMusic':!0x0,'init':function(_0x3a0484,_0x297bb6,_0x2dc518){
this['parent'](_0x3a0484,_0x297bb6,_0x2dc518);
this['animSheet']=new ig['AnimationSheet'](this['bar1']['path'],this['bar1']['width'],this['bar1']['height']);
this['size']['x']=this['bar1']['width'];
this['size']['y']=this['bar1']['height'];
this['posX0']=this['pos']['x']-0x19;
this['sliderDy']=(this['bar1']['height']-this['slider']['height'])/0x2;
this['barDy']=(this['bar1']['height']-this['bar0']['height'])/0x2;
this['minX']=this['pos']['x']+0x19;
this['maxX']=this['pos']['x']+this['size']['x']-0xf;
this['sliderX']=this['minX'];

},'draw':function(){
this['bar0']['draw'](this['posX0'],this['pos']['y']+this['barDy']);
var _0x34e9b9=this['sliderX']-this['pos']['x']+this['slider']['width']/0x2;
0x0>_0x34e9b9?_0x34e9b9=0x0:_0x34e9b9>this['bar1']['width']&&(_0x34e9b9=this['bar1']['width']);
ig['system']['context']['drawImage'](this['bar1']['data'],0x0,0x0,_0x34e9b9,this['bar1']['height'],this['pos']['x'],this['pos']['y'],_0x34e9b9,this['bar1']['height']);
this['slider']['draw'](this['sliderX'],this['pos']['y']+this['sliderDy']);

},'clicking':function(){
var _0x260273=ig['game']['io']['getClickPos']()['x']-this['slider']['width']/0x2;
this['sliderX']=_0x260273<this['minX']?this['minX']:_0x260273>this['maxX']?this['maxX']:_0x260273;

},'clicked':function(){
this['playSound']=!0x0;

},'update':function(){
this['parent']();
if(ig['input']['released']('click')&&this['playSound']){
this['playSound']=!0x1;
var _0x357da6=(this['sliderX']-this['minX'])/(this['maxX']-this['minX']);
this['isMusic']?(ig['game']['save']('music',_0x357da6),ig['soundHandler']['bgmPlayer']['volume'](_0x357da6)):(ig['game']['save']('sound',_0x357da6),ig['soundHandler']['sfxPlayer']['volume'](_0x357da6));
ig['soundHandler']['sfxPlayer']['play']('button');

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-sound')['requires']('game.entities.ui.slider')['defines'](function(){
EntitySliderSound=EntitySlider['extend']({
'sound':new ig['Image']('media/graphics/game/ui/sound.png'),'isMusic':!0x1,'init':function(_0xe6b635,_0x3c1012,_0x13191f){
this['parent'](_0xe6b635,_0x3c1012,_0x13191f);
_0xe6b635=ig['game']['load']('sound');
this['sliderX']=this['minX']+_0xe6b635*(this['maxX']-this['minX']);

},'draw':function(){
this['parent']();
this['sound']['draw'](this['posX0'],this['pos']['y']+this['barDy']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-music')['requires']('game.entities.ui.slider')['defines'](function(){
EntitySliderMusic=EntitySlider['extend']({
'music':new ig['Image']('media/graphics/game/ui/music.png'),'init':function(_0xf6875d,_0xd0be9b,_0x222671){
this['parent'](_0xf6875d,_0xd0be9b,_0x222671);
_0xf6875d=ig['game']['load']('music');
this['sliderX']=this['minX']+_0xf6875d*(this['maxX']-this['minX']);

},'draw':function(){
this['parent']();
this['music']['draw'](this['posX0'],this['pos']['y']+this['barDy']);

},'clicking':function(){
this['parent']();
ig['soundHandler']['bgmPlayer']['volume']((this['sliderX']-this['minX'])/(this['maxX']-this['minX']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-ok')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonOK=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt-small.png'),'rectShape':!0x0,'anchor':{
'x':0.5,'y':0x0
},'withText':!0x0,'buttonText':_STRINGS['Game']['OK'],'init':function(_0xa4e67f,_0xcab454,_0x26370e){
this['parent'](_0xa4e67f,_0xcab454,_0x26370e);
ig['game']['save']('vName',ig['game']['cName']);

},'callback':function(){
this['parents']['title']==_STRINGS['Game']['Setting']?this['parents']['moveOut']():(ig['game']['cName']=ig['game']['nameInput']['val'](),ig['game']['save']('cName',ig['game']['cName']),this['parents']['fadeOut'](),ig['game']['nameInput']['fadeOut']());

},'update':function(){
this['parent']();
this['alpha']=this['parents']['alpha'];

},'drawText':function(){
ig['game']['setTextStyle']('28px\x20mainfont','#fff','center');
ig['system']['context']['fillText'](this['buttonText'],0x0,0xa);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-setting')['requires']('game.entities.ui.popup','game.entities.ui.slider-sound','game.entities.ui.slider-music','game.entities.buttons.button-ok')['defines'](function(){
EntityPopupSetting=EntityPopup['extend']({
'init':function(_0x101a50,_0x32ce19,_0x1fc09c){
this['parent'](_0x101a50,_0x32ce19,_0x1fc09c);
this['sliderSound']=this['spawnEntity'](EntitySliderSound,this['pos']['x']+0x3c,0x0);
this['sliderMusic']=this['spawnEntity'](EntitySliderMusic,this['pos']['x']+0x3c,0x0);
this['btOK']=this['spawnEntity'](EntityButtonOK,ig['system']['width']/0x2,0x0,{
'anchor':{
'x':0.5
}
});
this['title']=_STRINGS['Game']['Setting'];
this['bt_moregames']=ig['game']['getEntityByName']('moregames');
this['bt_moregames']['hide']();

},'update':function(){
this['parent']();
this['sliderSound']['pos']['y']=this['pos']['y']+0x6e;
this['sliderMusic']['pos']['y']=this['pos']['y']+0xbe;
this['btOK']['pos']['y']=this['pos']['y']+0x11d;

},'callback':function(){
this['bt_moregames']['show']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button','game.entities.ui.popup-setting')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/setting.png'),'rectShape':!0x0,'callback':function(){
this['spawnEntity'](EntityPopupSetting,0x0,0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-random')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonRandom=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/randomize.png'),'rectShape':!0x0,'anchor':{
'x':0.5,'y':0x0
},'buttonText':_STRINGS['Game']['Random'],'init':function(_0x392dd6,_0x41d90b,_0xb33709){
this['parent'](_0x392dd6,_0x41d90b,_0xb33709);

},'callback':function(){
var _0x3d04d7='Rob\x20Luke\x20Eric\x20Tony\x20Daisy\x20Jane\x20Sarah\x20Hana\x20Lindsay'['split']('\x20'),_0x3ce9b0;
do _0x3ce9b0=Math['floor'](Math['random']()*_0x3d04d7['length']);
while(_0x3d04d7[_0x3ce9b0]==ig['game']['nameInput']['val']());
ig['game']['nameInput']['val'](_0x3d04d7[_0x3ce9b0]);

},'update':function(){
this['parent']();
this['alpha']=this['parents']['alpha'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.name-input')['requires']('game.entities.ui.popup','game.entities.buttons.button-ok','game.entities.buttons.button-random','game.entities.buttons.button-confirm')['defines'](function(){
EntityNameInput=EntityPopup['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup-small.png',0x161,0xcc),'titleDY':-0x14,'dt':0.25,'alpha':0x0,'init':function(_0xb55e53,_0x1a6d54,_0x2b2b1d){
this['parent'](_0xb55e53,_0x1a6d54,_0x2b2b1d);
this['title2Y']=this['pos']['y']+this['titleDY'];
ig['game']['nameInput']['val'](ig['game']['cName']);
ig['game']['nameInput']['moveTo'](0x151,0xc3);
ig['game']['nameInput']['fadeIn']();
this['textX']=this['pos']['x']+this['size']['x']-0x10;
this['textY']=this['pos']['y']+this['size']['y']-0x10;
this['btOK']=this['spawnEntity'](EntityButtonConfirm,ig['game']['centerX'],this['pos']['y']+this['size']['y']-this['titleDY']-0x6);
this['btRandom']=this['spawnEntity'](EntityButtonRandom,ig['game']['centerX'],this['pos']['y']+this['size']['y']-0x69);
(this['bt_moregames']=ig['game']['getEntityByName']('moregames'))&&this['bt_moregames']['hide']();
this['moveIn']();

},'callback':function(){
this['bt_moregames']&&this['bt_moregames']['show']();

},'drawMoreText':function(){
ig['game']['setTextStyle']('24px\x20mainfont','#FFF','right');
ig['system']['context']['fillText'](_STRINGS['Game']['Max12'],this['textX'],this['textY']);
ig['game']['setTextStyle']('23px\x20mainfont','#FFF','center');
ig['system']['context']['fillText'](_STRINGS['Game']['EnterName2'],ig['game']['centerX'],this['title2Y']+0xa);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-change-name')['requires']('game.entities.buttons.button','game.entities.ui.name-input')['defines'](function(){
EntityButtonChangeName=EntityButton['extend']({
'withText':!0x0,'itemID':0x0,'anchor':{
'x':0.5,'y':0x0
},'init':function(_0xd9ce70,_0x43ef2a,_0x3fa38d){
this['parent'](_0xd9ce70,_0x43ef2a,_0x3fa38d);
this['buttonText']=_STRINGS['Game']['ChangeName'];

},'callback':function(){
ig['game']['spawnEntity'](EntityNameInput,0x0,0x0,{
'easingIn':ig['Tween']['Easing']['Linear']['EaseNone'],'easingOut':ig['Tween']['Easing']['Linear']['EaseNone']
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'alpha':0x0,'zIndex':0x1388,'title':'title','panel':{
'x':0x0,'y':0x0,'w':0x190,'h':0x1f4,'radius':{
'tl':0x0,'tr':0x0,'bl':0x0,'br':0x0
},'fillColor':'#FFF'
},'header':{
'x':0x0,'y':0x0,'w':0x190,'h':0x32,'radius':{
'tl':0x10,'tr':0x10,'bl':0x0,'br':0x0
},'fillColor':'#3D448A'
},'footer':{
'x':0x0,'y':0x0,'w':0x190,'h':0x46,'radius':{
'tl':0x0,'tr':0x0,'bl':0x10,'br':0x10
},'fillColor':'#3D448A'
},'size':{
'x':0x190,'y':0x1f4
},'sizeTween':0x1,'init':function(_0x1ff0c2,_0x4dfdff,_0x21cc56){
this['parent'](_0x1ff0c2,_0x4dfdff,_0x21cc56);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['POPUP'];
this['panel']['w']=this['header']['w']=this['footer']['w']=this['size']['x'];
this['panel']['x']=(ig['system']['width']-this['panel']['w'])/0x2;
this['header']['x']=this['footer']['x']=this['panel']['x'];
this['header']['y']=(ig['system']['height']-this['size']['y'])/0x2;
this['panel']['y']=this['header']['y']+this['header']['h']-0x2;
this['footer']['y']=this['header']['y']+this['size']['y']-this['footer']['h'];
this['panel']['h']=this['size']['y']-(this['footer']['h']+this['header']['h'])+0x4;
this['titleX']=this['panel']['x']+0xf;
this['titleY']=this['header']['y']+0x23;

},'draw':function(){
ig['system']['context']['save']();
ig['system']['context']['globalAlpha']=this['alpha'];
ig['game']['drawBlackOverlay']();
this['drawRect'](this['panel']);
this['drawRect'](this['header']);
this['drawRect'](this['footer']);
ig['game']['setTextStyle']('24px\x20mainfont','#FFF','left');
ig['system']['context']['fillText'](this['title'],this['titleX'],this['titleY']);
this['extraDraw']();
ig['system']['context']['restore']();

},'extraDraw':function(){

},'fadeOut':function(){
this['tween']({
'alpha':0x0
},0.25,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'drawRect':function(_0x394771){
var _0xd8cdb4=_0x394771['x'],_0x4ffdd1=_0x394771['y']*this['sizeTween'],_0x3ad8bd=_0x394771['w']*this['sizeTween'],_0x414248=_0x394771['h']*this['sizeTween'],_0xf3ea6a=_0x394771['radius'],_0x19d073=ig['system']['context'];
_0x19d073['beginPath']();
_0x19d073['moveTo'](_0xd8cdb4+_0xf3ea6a['tl'],_0x4ffdd1);
_0x19d073['lineTo'](_0xd8cdb4+_0x3ad8bd-_0xf3ea6a['tr'],_0x4ffdd1);
_0x19d073['quadraticCurveTo'](_0xd8cdb4+_0x3ad8bd,_0x4ffdd1,_0xd8cdb4+_0x3ad8bd,_0x4ffdd1+_0xf3ea6a['tr']);
_0x19d073['lineTo'](_0xd8cdb4+_0x3ad8bd,_0x4ffdd1+_0x414248-_0xf3ea6a['br']);
_0x19d073['quadraticCurveTo'](_0xd8cdb4+_0x3ad8bd,_0x4ffdd1+_0x414248,_0xd8cdb4+_0x3ad8bd-_0xf3ea6a['br'],_0x4ffdd1+_0x414248);
_0x19d073['lineTo'](_0xd8cdb4+_0xf3ea6a['bl'],_0x4ffdd1+_0x414248);
_0x19d073['quadraticCurveTo'](_0xd8cdb4,_0x4ffdd1+_0x414248,_0xd8cdb4,_0x4ffdd1+_0x414248-_0xf3ea6a['bl']);
_0x19d073['lineTo'](_0xd8cdb4,_0x4ffdd1+_0xf3ea6a['tl']);
_0x19d073['quadraticCurveTo'](_0xd8cdb4,_0x4ffdd1,_0xd8cdb4+_0xf3ea6a['tl'],_0x4ffdd1);
_0x19d073['closePath']();
_0x19d073['fillStyle']=_0x394771['fillColor'];
_0x19d073['fill']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-continue-story')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonContinueStory=EntityButton['extend']({
'withText':!0x0,'itemID':0x0,'anchor':{
'x':0.5,'y':0.5
},'init':function(_0x5787d7,_0x58188c,_0x11ddd1){
this['parent'](_0x5787d7,_0x58188c,_0x11ddd1);
this['buttonText']=_STRINGS['Game']['BtContinue'];

},'callback':function(){
this['homeController']['cover']['fadeIn'](function(){
-0x1==ig['game']['scene']?ig['game']['director']['jumpTo'](LevelChangeAppearance):-0x2==ig['game']['scene']?ig['game']['director']['jumpTo'](LevelTextMessaging):ig['game']['director']['jumpTo'](LevelGame);

});

},'update':function(){
this['parent']();
this['alpha']=this['panel']['alpha'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-read-now')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReadNow=EntityButton['extend']({
'withText':!0x0,'itemID':0x0,'anchor':{
'x':0.5,'y':0.5
},'init':function(_0x5c9e5e,_0x521564,_0x1cfd9e){
this['parent'](_0x5c9e5e,_0x521564,_0x1cfd9e);
this['buttonText']=_STRINGS['Game']['ReadNow'];
_0x5c9e5e=ig['game']['load']('scenes');
ig['game']['scene']=_0x5c9e5e[ig['game']['storyID']];

},'callback':function(){
this['homeController']['cover']['fadeIn'](function(){
ig['game']['director']['jumpTo'](LevelGame);

});

},'update':function(){
this['parent']();
this['alpha']=this['panel']['alpha'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.panel-replay')['requires']('game.entities.ui.panel','game.entities.buttons.button-back')['defines'](function(){
EntityPanelReplay=EntityPanel['extend']({
'size':{
'x':0x190,'y':0xfa
},'init':function(_0x212503,_0x3ff13d,_0x345847){
this['parent'](_0x212503,_0x3ff13d,_0x345847);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['POPUP2'];
this['title']=ig['game']['currentStory']['title'];
this['texts']=ig['game']['wrapText'](_STRINGS['Game']['ReplayMessage'],this['panel']['w']-0x1e,'22px\x20mainfont');
_0x212503=0x16+0x1c*(this['texts']['length']-0x1);
this['textY']=this['header']['y']+this['header']['h']+0x23;
this['textX']=this['panel']['x']+0xcd;
this['text2']=_STRINGS['Game']['ReplayCost']['replace']('%h',ig['game']['currentStory']['replayCost']);
this['textY2']=this['textY']+_0x212503+0x14;
this['title']=_STRINGS['Game']['Replay'];
this['spawnEntity'](EntityButtonReplay,this['panel']['x']+0x2*this['panel']['w']/0x3,this['footer']['y']+this['footer']['h']/0x2,{
'panel':this,'homeController':this['homeController'],'spawnPop':!0x1
});
this['spawnEntity'](EntityButtonBack,this['panel']['x']+this['panel']['w']/0x3,this['footer']['y']+this['footer']['h']/0x2,{
'panel':this
});
ig['game']['sortEntitiesDeferred']();
this['tween']({
'alpha':0x1
},0.25)['start']();

},'fadeOut':function(){
this['tween']({
'alpha':0x0
},0.25,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'extraDraw':function(){
ig['game']['setTextStyle']('22px\x20mainfont','#555','center');
ig['game']['drawTextMultiLines'](this['texts'],this['textX'],this['textY'],0x1c);
ig['system']['context']['fillText'](this['text2'],this['textX'],this['textY2']);

},'kill':function(){
ig['game']['currentLayer']=ig['game']['layers']['POPUP'];
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.panel-replay2')['requires']('game.entities.ui.popup','game.entities.buttons.button-back')['defines'](function(){
EntityPanelReplay2=EntityPopup['extend']({
'zIndex':0x3f2,'init':function(_0x47aeec,_0x595b81,_0x59fd13){
this['parent'](_0x47aeec,_0x595b81,_0x59fd13);
ig['game']['currentLayer']=ig['game']['layers']['POPUP2'];
_0x47aeec=ig['system']['width']/0x2;
this['title']=_STRINGS['Game']['Replay'];
this['texts']=ig['game']['wrapText'](_STRINGS['Game']['ReplayMessage'],this['size']['x']-0x1e,'22px\x20mainfont');
this['textX']=_0x47aeec;
this['text2']=_STRINGS['Game']['ReplayCost']['replace']('%h',ig['game']['currentStory']['replayCost']);
this['buttonReplay']=this['spawnEntity'](EntityButtonReplay,_0x47aeec+0x46,0x0,{
'panel':this,'homeController':this['homeController'],'spawnPop':!0x1
});
this['buttonBack']=this['spawnEntity'](EntityButtonBack,_0x47aeec-0x46,0x0,{
'panel':this
});
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
this['textY']=this['pos']['y']+this['size']['y']/0x2-0x28;
this['textY2']=this['pos']['y']+this['size']['y']/0x2+0x1e;
this['buttonReplay']&&(this['buttonReplay']['pos']['y']=this['pos']['y']+this['size']['y']-0x46);
this['buttonBack']&&(this['buttonBack']['pos']['y']=this['pos']['y']+this['size']['y']-0x46);

},'extraDraw':function(){
ig['game']['setTextStyle']('22px\x20mainfont','#3D448A','center');
ig['game']['drawTextMultiLines'](this['texts'],this['textX'],this['textY'],0x1c);
ig['system']['context']['fillText'](this['text2'],this['textX'],this['textY2']);

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['globalAlpha']=this['alpha'];
this['extraDraw']();
ig['system']['context']['restore']();

},'callback':function(){
ig['game']['currentLayer']=ig['game']['layers']['POPUP'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button','game.entities.ui.panel-replay','game.entities.ui.panel-replay2')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/replay.png'),'disableImage':new ig['Image']('media/graphics/game/ui/replay-disable.png'),'rectShape':!0x0,'anchor':{
'x':0.5,'y':0.5
},'spawnPop':!0x0,'init':function(_0x2d7687,_0xaca464,_0x4af2c2){
this['parent'](_0x2d7687,_0xaca464,_0x4af2c2);
this['spawnPop']||(_0x2d7687=ig['game']['load']('health'),ig['game']['load']('wealth'),_0x2d7687<ig['game']['currentStory']['replayCost']&&(this['enabled']=!0x1,_0x2d7687=new ig['AnimationSheet'](this['disableImage']['path'],this['disableImage']['width'],this['disableImage']['height']),this['currentAnim']=new ig['Animation'](_0x2d7687,0x1,[0x0],!0x0)));

},'callback':function(){
if(this['spawnPop'])ig['game']['spawnEntity'](EntityPanelReplay2,0x0,0x0,{
'homeController':this['homeController']
});
else{
ig['game']['updateHearts'](-ig['game']['currentStory']['replayCost']);
var _0xd0b77f=ig['game']['load']('avatars');
_0xd0b77f[ig['game']['storyID']]=ig['game']['avatarID']=0x0;
ig['game']['save']('avatars',_0xd0b77f);
ig['game']['updateScene'](ig['game']['data'][0x0]['no']);
this['homeController']['cover']['fadeIn'](function(){
ig['game']['director']['jumpTo'](LevelGame);

});

}
},'update':function(){
this['parent']();
this['alpha']=this['panel']['alpha'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-unlock')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonUnlock=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt1-disabled.png'),'withText':!0x0,'itemID':0x0,'anchor':{
'x':0.5,'y':0.5
},'init':function(_0x577211,_0x33643d,_0x2741fa){
this['parent'](_0x577211,_0x33643d,_0x2741fa);
this['buttonText']=_STRINGS['Game']['UnlockStory'];
this['enabled']||(this['textColor']='#3D448A');

},'callback':function(){
ig['game']['updateHearts'](-this['storyCost']);
ig['game']['updateDiamond'](-this['storyCost2']);
ig['game']['unlockCosts'][ig['game']['storyID']]=0x0;
ig['game']['unlockCosts2'][ig['game']['storyID']]=0x0;
ig['game']['save']('unlockCosts',ig['game']['unlockCosts']);
ig['game']['save']('unlockCosts2',ig['game']['unlockCosts2']);
this['btStory']['unlockStory']();
this['panel']['updateStory']();

},'update':function(){
this['parent']();
this['alpha']=this['panel']['alpha'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.panel-story')['requires']('game.entities.ui.panel','game.entities.buttons.button-continue-story','game.entities.buttons.button-read-now','game.entities.buttons.button-back','game.entities.buttons.button-replay','game.entities.buttons.button-unlock')['defines'](function(){
EntityPanelStory=EntityPanel['extend']({
'images':[new ig['Image']('media/graphics/game/stories-banners/game0.png'),new ig['Image']('media/graphics/game/stories-banners/game1.png'),new ig['Image']('media/graphics/game/stories-banners/game2.png'),new ig['Image']('media/graphics/game/stories-banners/game3.png'),new ig['Image']('media/graphics/game/stories-banners/game4.png')],'continue':!0x0,'size':{
'x':0x190,'y':0x1f4
},'storyUnlocked':!0x0,'sizeTween':0x0,'init':function(_0x81fcfb,_0x58cb12,_0x318735){
this['parent'](_0x81fcfb,_0x58cb12,_0x318735);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['POPUP'];
this['homeController']['scrollDisabled']=!0x0;
(_0x81fcfb=ig['game']['getEntitiesByType'](EntityButtonMoreGames)[0x0])&&_0x81fcfb['hide']();
this['image']=this['images'][ig['game']['storyID']];
this['imageX']=this['panel']['x'];
this['imageY']=this['header']['y']+this['header']['h'];
ig['game']['sortEntitiesDeferred']();
this['tween']({
'alpha':0x1,'sizeTween':0x1
},0.25,{
'onComplete':function(){
this['isTweening']=!0x0;
this['moveIn']();

}['bind'](this)
})['start']();

},'moveOut':function(){
this['tween']({
'alpha':0x0
},0.05)['start']();
this['tween']({
'sizeTween':0x0
},0.25)['start']();

},'moveIn':function(){
var _0x23aa76=this['panel']['x']+this['panel']['w']/0x2,_0xdd0110=this['panel']['y']+this['panel']['h']/0x2;
this['textY']=this['imageY']+this['image']['height']+0x3c;
var _0x4dde47=this['textX']=_0x23aa76;
this['storyUnlocked']?(this['title']=ig['game']['currentStory']['title'],this['texts']=ig['game']['wrapText'](ig['game']['currentStory']['intro'],this['panel']['w']-0x1e,'22px\x20mainfont'),this['continue']?(this['spawnEntity'](EntityButtonContinueStory,_0x23aa76,_0xdd0110,{
'homeController':this['homeController'],'panel':this
}),this['spawnEntity'](EntityButtonReplay,this['panel']['x']+0x2*this['panel']['w']/0x3,this['footer']['y']+this['footer']['h']/0x2,{
'panel':this,'homeController':this['homeController']
}),_0x4dde47=this['panel']['x']+this['panel']['w']/0x3):this['spawnEntity'](EntityButtonReadNow,_0x23aa76,_0xdd0110,{
'homeController':this['homeController'],'panel':this
})):(this['title']=_STRINGS['Game']['UnlockStory'],this['btUnlock']=this['spawnEntity'](EntityButtonUnlock,_0x23aa76,_0xdd0110,{
'homeController':this['homeController'],'panel':this,'enabled':this['unlockable'],'storyCost':this['storyCost'],'storyCost2':this['storyCost2'],'btStory':this['btStory']
}),this['texts']=ig['game']['wrapText'](_STRINGS['Game']['NotEnoughHearts']['replace']('%h',function(){
return this['storyCost']+'\x20'+_STRINGS['Game']['Hearts']+'\x20and\x20'+this['storyCost2']+'\x20'+_STRINGS['Game']['Wealth'];

}['bind'](this)),this['panel']['w']-0x1e,'22px\x20mainfont'));
this['spawnEntity'](EntityButtonBack,_0x4dde47,this['footer']['y']+this['footer']['h']/0x2,{
'panel':this
});

},'updateStory':function(){
this['title']=ig['game']['currentStory']['title'];
this['texts']=ig['game']['wrapText'](ig['game']['currentStory']['intro'],this['panel']['w']-0x1e,'22px\x20mainfont');
this['btUnlock']['kill']();
this['spawnEntity'](EntityButtonReadNow,this['panel']['x']+this['panel']['w']/0x2,this['panel']['y']+this['panel']['h']/0x2,{
'homeController':this['homeController'],'panel':this
});

},'extraDraw':function(){
this['image']['draw'](this['imageX'],this['imageY']);
ig['game']['setTextStyle']('22px\x20mainfont','#555','center');
ig['game']['drawTextMultiLines'](this['texts'],this['textX'],this['textY'],0x1c);

},'kill':function(){
ig['game']['currentLayer']=ig['game']['layers']['BASE'];
var _0x37abc8=ig['game']['getEntitiesByType'](EntityButtonMoreGames)[0x0];
_0x37abc8&&_0x37abc8['hide']();
this['homeController']['scrollDisabled']=!0x1;
this['parent']();

},'draw':function(){
ig['system']['context']['save']();
ig['system']['context']['globalAlpha']=this['alpha'];
ig['game']['drawBlackOverlay']();
this['drawRect'](this['panel']);
this['drawRect'](this['header']);
this['drawRect'](this['footer']);
this['isTweening']&&(ig['game']['setTextStyle']('24px\x20mainfont','#FFF','left'),ig['system']['context']['fillText'](this['title'],this['titleX'],this['titleY']),this['extraDraw']());
ig['system']['context']['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.panel-story2')['requires']('game.entities.ui.popup','game.entities.buttons.button-continue-story','game.entities.buttons.button-read-now','game.entities.buttons.button-back','game.entities.buttons.button-replay','game.entities.buttons.button-unlock')['defines'](function(){
EntityPanelStory2=EntityPopup['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/popup-chapter.png',0x191,0x1f9),'images':[new ig['Image']('media/graphics/game/stories-banners/game0.png'),new ig['Image']('media/graphics/game/stories-banners/game1.png'),new ig['Image']('media/graphics/game/stories-banners/game2.png'),new ig['Image']('media/graphics/game/stories-banners/game3.png'),new ig['Image']('media/graphics/game/stories-banners/game4.png')],'continue':!0x0,'storyUnlocked':!0x0,'init':function(_0x38ee7d,_0x3120fd,_0x581846){
this['parent'](_0x38ee7d,_0x3120fd,_0x581846);
this['homeController']['scrollDisabled']=!0x0;
(this['btMoreGames']=ig['game']['getEntitiesByType'](EntityButtonMoreGames)[0x0])&&this['btMoreGames']['hide']();
this['image']=this['images'][ig['game']['storyID']];
this['title']=ig['game']['currentStory']['title'];
this['imageX']=ig['system']['width']/0x2-this['image']['width']/0x2;
this['moveInPanel']();

},'update':function(){
this['parent']();
this['imageY']=this['pos']['y']+0x4b;
this['textY']=this['pos']['y']+this['image']['height']+0x7d;
this['btContinue']&&(this['btContinue']['pos']['y']=this['pos']['y']+this['size']['y']/0x2);
this['btReplay']&&(this['btReplay']['pos']['y']=this['pos']['y']+this['size']['y']-0x46);
this['btUnlock']&&(this['btUnlock']['pos']['y']=this['pos']['y']+this['size']['y']/0x2);
this['btBack']&&(this['btBack']['pos']['y']=this['storyUnlocked']?this['continue']?this['pos']['y']+this['size']['y']-0x46:this['pos']['y']+0xa:this['pos']['y']+0xa);
this['btReadNow']&&(this['btReadNow']['pos']['y']=this['pos']['y']+this['size']['y']/0x2);

},'moveInPanel':function(){
var _0x23dc0f=ig['system']['width']/0x2,_0x487d55=ig['system']['height']/0x2,_0x20c521=ig['game']['load']('vName');
ig['game']['currentStory']['intro']=ig['game']['currentStory']['intro']['split']('maincharacter')['join'](ig['game']['mainCharacter']);
''==_0x20c521&&(_0x20c521=ig['game']['mainCharacter']);
ig['game']['currentStory']['intro']=ig['game']['currentStory']['intro']['split'](ig['game']['mainCharacter'])['join'](_0x20c521);
ig['game']['currentStory']['intro']=ig['game']['currentStory']['intro']['split'](_0x20c521)['join'](ig['game']['cName']);
this['textX']=_0x23dc0f;
_0x20c521=this['pos']['x']+0x28;
this['storyUnlocked']?(this['title']=ig['game']['currentStory']['title'],this['texts']=ig['game']['wrapText'](ig['game']['currentStory']['intro'],this['size']['x']-0xa5,'10px\x20mainfont'),this['continue']?(this['btContinue']=this['spawnEntity'](EntityButtonContinueStory,_0x23dc0f,_0x487d55,{
'homeController':this['homeController'],'panel':this
}),this['btReplay']=this['spawnEntity'](EntityButtonReplay,_0x23dc0f+0x46,_0x487d55,{
'panel':this,'homeController':this['homeController']
}),_0x20c521=_0x23dc0f-0x46):this['btReadNow']=this['spawnEntity'](EntityButtonReadNow,_0x23dc0f,_0x487d55,{
'homeController':this['homeController'],'panel':this
})):(this['title']=_STRINGS['Game']['UnlockStory'],this['btUnlock']=this['spawnEntity'](EntityButtonUnlock,_0x23dc0f,_0x487d55,{
'homeController':this['homeController'],'panel':this,'enabled':this['unlockable'],'storyCost':this['storyCost'],'storyCost2':this['storyCost2'],'btStory':this['btStory']
}),this['texts']=ig['game']['wrapText'](_STRINGS['Game']['NotEnoughHearts']['replace']('%h',function(){
return this['storyCost']+'\x20'+_STRINGS['Game']['Hearts']+'\x20and\x20'+this['storyCost2']+'\x20'+_STRINGS['Game']['Wealth'];

}['bind'](this)),this['size']['x']-0x1e,'22px\x20mainfont'));
this['btBack']=this['spawnEntity'](EntityButtonBack,_0x20c521,_0x487d55,{
'panel':this
});

},'updateStory':function(){
this['title']=ig['game']['currentStory']['title'];
this['texts']=ig['game']['wrapText'](ig['game']['currentStory']['intro'],this['size']['x']-0xa5,'10px\x20mainfont');
this['btUnlock']['kill']();
this['btReadNow']=this['spawnEntity'](EntityButtonReadNow,this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,{
'homeController':this['homeController'],'panel':this
});

},'extraDraw':function(){
this['image']['draw'](this['imageX'],this['imageY']);
ig['game']['setTextStyle']('16.5px\x20mainfont','#3D448A','center');
ig['game']['drawTextMultiLines'](this['texts'],this['textX'],this['textY'],0x14);

},'draw':function(){
this['parent']();
ig['system']['context']['save']();
ig['system']['context']['globalAlpha']=this['alpha'];
this['extraDraw']();
ig['system']['context']['restore']();

},'callback':function(){
this['btMoreGames']&&this['btMoreGames']['show']();
this['homeController']['scrollDisabled']=!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-story')['requires']('game.entities.ui.panel-story','game.entities.ui.panel-story2')['defines'](function(){
EntityButtonStory=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'images':[new ig['Image']('media/graphics/game/stories/game0.png'),new ig['Image']('media/graphics/game/stories/game1.png'),new ig['Image']('media/graphics/game/stories/game2.png'),new ig['Image']('media/graphics/game/stories/game3.png'),new ig['Image']('media/graphics/game/stories/game4.png')],'unlockImg':new ig['Image']('media/graphics/game/ui/full-story.png'),'lockImg':new ig['Image']('media/graphics/game/ui/locked.png'),'anchor':{
'x':0.5,'y':0x0
},'scale':{
'x':0x1,'y':0x1
},'isClicked':!0x1,'unLocked':!0x0,'isOver':!0x0,'clickedPos':{

},'storyID':0x0,'storyCost':0x0,'storyCost2':0x0,'init':function(_0x3c15c6,_0x3791e8,_0x2ca36a){
this['parent'](_0x3c15c6,_0x3791e8,_0x2ca36a);
this['animImage']=this['images'][this['storyID']];
this['animSheet']=new ig['AnimationSheet'](this['animImage']['path'],this['animImage']['width'],this['animImage']['height']);
this['addAnim']('idle',0x1,[0x0],!0x0);
this['size']['x']=this['animSheet']['width']*this['scale']['x'];
this['size']['y']=this['animSheet']['height']*this['scale']['y'];
this['setAnchor'](this['anchor']['x'],this['anchor']['y']);
this['layer']=ig['game']['currentLayer'];
this['dy']=this['pos']['y']-this['parents']['mockedY'];
this['storyCost']=ig['game']['unlockCosts'][this['storyID']];
this['storyCost2']=ig['game']['unlockCosts2'][this['storyID']];
0x0==this['storyCost']&&0x0==this['storyCost2']?(this['unLocked']=!0x0,this['overlayImg']=this['unlockImg']):(this['unLocked']=!0x1,this['overlayImg']=this['lockImg']);

},'unlockStory':function(){
this['unLocked']=!0x0;
this['overlayImg']=this['unlockImg'];

},'clicked':function(){
var _0x647600=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta']();
!(0.35>this['clickTime']-_0x647600)&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,this['clickedPos']=ig['copy'](ig['game']['io']['getClickPos']()));

},'released':function(){
if(this['isClicked']){
this['isClicked']=!0x1;
var _0x28b901=ig['game']['io']['getClickPos']();
0x5<Math['abs'](_0x28b901['x']-this['clickedPos']['x'])||0x5<Math['abs'](_0x28b901['y']-this['clickedPos']['y'])||this['callback']();

}
},'leave':function(){
this['isClicked']=!0x1;
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.025)['start']();

},'over':function(){
this['isClicked']=!0x1;
ig['game']['currentLayer']==this['layer']&&this['tween']({
'scale':{
'x':1.02,'y':1.02
}
},0.025)['start']();

},'callback':function(){
ig['game']['setupStory'](this['storyID']);
ig['soundHandler']['sfxPlayer']['play']('button');
if(this['unLocked']){
var _0x447074=ig['game']['load']('scenes');
_0x447074[ig['game']['storyID']]==ig['game']['data'][0x0]['no']?(ig['game']['updateScene'](ig['game']['data'][0x0]['no']),ig['game']['spawnEntity'](EntityPanelStory2,0x0,0x0,{
'homeController':this['parents'],'continue':!0x1
})):(ig['game']['scene']=_0x447074[ig['game']['storyID']],ig['game']['spawnEntity'](EntityPanelStory2,0x0,0x0,{
'homeController':this['parents']
}));

}
},'update':function(){
this['parent']();
this['pos']['y']=this['parents']['mockedY']+this['dy'];

},'draw':function(){
var _0x1ec5d5=-this['size']['x']/0x2,_0x97294c=-this['size']['y']/0x2,_0x153df8=this['size']['y']-this['overlayImg']['height']-0x1e,_0x40f057=ig['system']['context'];
_0x40f057['save']();
_0x40f057['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x']+this['size']['x']/0x2-this['offset']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y']+this['size']['y']/0x2-this['offset']['y']));
_0x40f057['scale'](this['scale']['x'],this['scale']['y']);
this['currentAnim']&&this['currentAnim']['draw'](_0x1ec5d5,_0x97294c);
this['overlayImg']['draw'](_0x1ec5d5,_0x97294c+_0x153df8);
ig['game']['setTextStyle']('26px\x20mainfont','#3D448A','left');
ig['system']['context']['fillText'](_STRINGS['Game']['Chapter']+(this['storyID']+0x1),_0x1ec5d5+0xc,_0x97294c+0x28+_0x153df8);
_0x40f057['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.aside-banner')['requires']('impact.entity')['defines'](function(){
EntityAsideBanner=ig['Entity']['extend']({
'zIndex':0x32,'asideBanner':new ig['Image']('media/graphics/game/aside-banner.png'),'wealthImg':new ig['Image']('media/graphics/game/ui/wealth.png'),'healthImg':new ig['Image']('media/graphics/game/ui/health.png'),'init':function(_0x3b2954,_0x1e22fb,_0xa710bd){
this['parent'](_0x3b2954,_0x1e22fb,_0xa710bd);
this['size']['x']=this['asideBanner']['width'];
this['size']['y']=this['asideBanner']['height'];

},'draw':function(){
this['asideBanner']['draw'](0x0,0x0);
this['healthImg']['draw'](0x8,0x7);
this['wealthImg']['draw'](0x137,0x7);
var _0x1e37dd=ig['system']['context'];
_0x1e37dd['fillStyle']='#3d4e66';
_0x1e37dd['textAlign']='center';
_0x1e37dd['font']='bold\x2022px\x20mainfont';
_0x1e37dd['fillText'](ig['game']['health'],0x4a,0x25);
_0x1e37dd['fillText'](ig['game']['wealth'],0x179,0x25);
var _0x4f4830=this['parents']['residualY'];
if(0x0!=_0x4f4830){
_0x1e37dd['fillStyle']='rgba(0,0,0,0.25)';
_0x1e37dd['beginPath']();
var _0x199189=ig['game']['io']['getClickPos']()['x'];
0x1a4>_0x199189||(0x0<_0x4f4830?(0xa0<_0x4f4830&&(_0x4f4830=0xa0),_0x1e37dd['moveTo'](0x1a4,this['parents']['maxMockedY']),_0x1e37dd['quadraticCurveTo'](_0x199189,this['parents']['maxMockedY']+_0x4f4830,ig['system']['width'],this['parents']['maxMockedY'])):(-0xa0>_0x4f4830&&(_0x4f4830=-0xa0),_0x1e37dd['moveTo'](0x1a4,ig['system']['height']),_0x1e37dd['quadraticCurveTo'](_0x199189,ig['system']['height']+_0x4f4830,ig['system']['width'],ig['system']['height'])),_0x1e37dd['closePath'](),_0x1e37dd['fill']());

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.menu')['requires']('impact.entity','game.entities.buttons.button-play','game.entities.buttons.button-more-games','game.entities.buttons.button-setting','game.entities.buttons.button-change-name','game.entities.buttons.button-story','game.entities.ui.aside-banner','game.entities.ui.panel')['defines'](function(){
EntityMenuController=ig['Entity']['extend']({
'scrollDisabled':!0x1,'init':function(_0x17715c,_0x5be3f8,_0x36f9f7){
this['parent'](_0x17715c,_0x5be3f8,_0x36f9f7);
0x0==ig['game']['getEntitiesByType'](EntityPointerSelector)['length']&&this['spawnEntity'](EntityPointerSelector,0x0,0x0);
ig['domHandler']['getElementById']('#canvas')['css']('cursor','default');
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['BASE'];
this['mockedY']=this['maxMockedY']=0x0;
this['minMockedY']=ig['system']['height']-0x41d;
this['clickedY']=this['dY']=0x0;
this['clickedTime']=ig['system']['clock']['delta']();
this['inertia']=0x4;
this['moveByInertia']=!0x1;
this['scrollSpeed']=0x64;
for(_0x17715c=this['residualY']=this['speed']=0x0;
0x4>_0x17715c;
_0x17715c++)this['spawnEntity'](EntityButtonStory,0x2b2,0x7+0x105*_0x17715c,{
'storyID':_0x17715c
});
this['spawnEntity'](EntityAsideBanner,0x0,0x0);
this['spawnEntity'](EntityButtonSetting,0x19a,ig['system']['height']-0xa,{
'anchor':{
'x':0x1,'y':0x1
}
});
this['spawnEntity'](EntityButtonMoreGames,0xd2,ig['system']['height']-0xa0);
this['spawnEntity'](EntityButtonChangeName,0xd2,ig['system']['height']-0xe6);
ig['game']['fullscreenButton']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xe,ig['system']['height']-0x43,{
'enterImage':new ig['Image']('media/graphics/sprites/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/sprites/exit-fullscreen.png')
});
this['cover']=ig['game']['spawnEntity'](EntityCover,0x0,0x0);
this['cover']['fadeOut']();
ig['game']['sortEntitiesDeferred']();
ig['input']['bind'](ig['KEY']['MWHEEL_DOWN'],'scroll-down');
ig['input']['bind'](ig['KEY']['MWHEEL_UP'],'scroll-up');
ig['game']['currentBgm']&&(_0x17715c=ig['game']['load']('music'),ig['soundHandler']['sfxPlayer']['soundList'][ig['game']['currentBgm']]['fade'](_0x17715c,0x0,0.8));
ig['game']['currentSfx']&&(_0x17715c=ig['game']['load']('sound'),ig['soundHandler']['sfxPlayer']['soundList'][ig['game']['currentSfx']]['fade'](_0x17715c,0x0,0.8));
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['Peaceful']);
ig['game']['bgmPlaying']=!0x0;
ig['game']['currentBgm']='Peaceful';
ig['game']['home']=this;

},'draw':function(){
ig['system']['context']['fillStyle']='#3D448A';
ig['system']['context']['fillRect'](ig['game']['screen']['x'],ig['game']['screen']['y'],ig['system']['width'],ig['system']['height']);

},'update':function(){
this['parent']();
if(!this['scrollDisabled']){
if(ig['input']['state']('scroll-down')){
var _0x734f69=this['mockedY']+this['scrollSpeed'];
this['mockedY']=_0x734f69<this['maxMockedY']?_0x734f69:this['maxMockedY'];

}ig['input']['state']('scroll-up')&&(_0x734f69=this['mockedY']-this['scrollSpeed'],this['mockedY']=_0x734f69>this['minMockedY']?_0x734f69:this['minMockedY']);
ig['input']['pressed']('click')&&(this['clickedY']=ig['game']['io']['getClickPos']()['y'],this['dY']=this['mockedY']-this['clickedY'],this['clickedTime']=ig['system']['clock']['delta']());
ig['input']['state']('click')&&(_0x734f69=ig['game']['io']['getClickPos']()['y']+this['dY'],this['checkMovingPosibility'](_0x734f69),this['calSpeed'](),this['clickedY']=ig['game']['io']['getClickPos']()['y'],this['clickedTime']=ig['system']['clock']['delta']());
ig['input']['released']('click')&&(this['moveByInertia']=!0x0,0x0!=this['residualY']&&(this['stopTweens'](),this['tween']({
'residualY':0x0
},0.25)['start']()));
if(this['moveByInertia']){
if(0x0<this['speed']){
if(this['speed']-=this['inertia'],0x0>=this['speed']){
this['moveByInertia']=!0x1;
return;

}
}else if(this['speed']+=this['inertia'],0x0<=this['speed']){
this['moveByInertia']=!0x1;
return;

}_0x734f69=this['mockedY']+this['speed'];
this['checkMovingPosibility'](_0x734f69);

}
}
},'calSpeed':function(){
var _0x8e7f6c=ig['system']['clock']['delta']()-this['clickedTime'],_0xb506cb=ig['game']['io']['getClickPos']()['y']-this['clickedY'];
0x0!=_0x8e7f6c?(this['speed']=_0xb506cb/_0x8e7f6c/0x14,0x3c<Math['abs'](this['speed'])&&(this['speed']=0x0<this['speed']?0x3c:-0x3c)):this['speed']=0x0;

},'checkMovingPosibility':function(_0x3881e3){
_0x3881e3<this['minMockedY']?(this['mockedY']=this['minMockedY'],this['moveByInertia']?this['moveByInertia']=!0x1:this['residualY']=_0x3881e3-this['minMockedY']):_0x3881e3>this['maxMockedY']?(this['mockedY']=this['maxMockedY'],this['moveByInertia']?this['moveByInertia']=!0x1:this['residualY']=_0x3881e3-this['maxMockedY']):this['mockedY']=_0x3881e3;

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.menu')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/home.png'),'rectShape':!0x0,'init':function(_0x3fecda,_0x40a464,_0x1aa909){
this['parent'](_0x3fecda,_0x40a464,_0x1aa909);
this['pos']['y']-=this['size']['y'];

},'callback':function(){
ig['game']['spawnEntity'](EntityFade,0x0,0x0,{
'callback':function(){
ig['game']['director']['jumpTo'](LevelMenu);

}
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.nentities.metrics')['requires']('impact.entity')['defines'](function(){
EntityMetrics=ig['Entity']['extend']({
'wealthImg':new ig['Image']('media/graphics/game/ui/wealth2.png'),'healthImg':new ig['Image']('media/graphics/game/ui/health2.png'),'wealth':0x0,'health':0x0,'drawMetrics':!0x1,'init':function(_0x47d723,_0x37a598,_0x5c328f){
this['parent'](_0x47d723,_0x37a598,_0x5c328f);
this['fadeTime']=1.2;
this['timer']=new ig['Timer'](this['fadeTime']);
this['timer']['pause']();
this['alpha']=0x1;

},'update':function(){
this['parent']();
this['drawMetrics']&&(this['alpha']=0x1-(this['timer']['delta']()+this['fadeTime'])/this['fadeTime'],0x0>=this['alpha']&&(this['drawMetrics']=!0x1,this['timer']['reset'](),this['timer']['pause']()));

},'draw':function(){
if(this['drawMetrics']){
var _0xd9241c=ig['system']['context'];
_0xd9241c['globalAlpha']=this['alpha'];
_0xd9241c['textAlign']='left';
_0xd9241c['font']='bold\x2020px\x20mainfont';
_0xd9241c['strokeStyle']='#FFF';
_0xd9241c['lineWidth']=0x4;
_0xd9241c['fillStyle']='#F00';
_0xd9241c['lineJoin']='round';
var _0x17dbd8=0x0,_0x3f7190=0x1e*((this['timer']['delta']()+this['fadeTime'])/this['fadeTime']),_0x54f817=_0x3f7190-0x18;
0x0!=this['wealth']&&(this['wealthImg']['draw'](this['pos']['x'],this['pos']['y']-0x28*_0x17dbd8-_0x3f7190),0x0>this['wealth']?this['drawText'](_0xd9241c,this['wealth']['toString'](),this['pos']['x']+0x23,this['pos']['y']-0x28*_0x17dbd8-_0x54f817):this['drawText'](_0xd9241c,'+'+this['wealth']['toString'](),this['pos']['x']+0x23,this['pos']['y']-0x28*_0x17dbd8-_0x54f817),_0x17dbd8++);
0x0!=this['health']&&(this['healthImg']['draw'](this['pos']['x'],this['pos']['y']-0x28*_0x17dbd8-_0x3f7190),0x0>this['health']?this['drawText'](_0xd9241c,this['health']['toString'](),this['pos']['x']+0x23,this['pos']['y']-0x28*_0x17dbd8-_0x54f817):this['drawText'](_0xd9241c,'+'+this['health']['toString'](),this['pos']['x']+0x23,this['pos']['y']-0x28*_0x17dbd8-_0x54f817));
_0xd9241c['globalAlpha']=0x1;

}
},'showMetrics':function(_0x29218e,_0xd8f1df,_0x19e824,_0x1ae6dd){
0x0==_0x19e824&&0x0==_0x1ae6dd||(this['pos']['x']=_0x29218e,this['pos']['y']=_0xd8f1df,this['wealth']=_0x19e824,this['health']=_0x1ae6dd,this['drawMetrics']=!0x0,this['timer']['unpause']());

},'drawText':function(_0x1e041c,_0x23938d,_0x3b7038,_0x56b691){
_0x1e041c['strokeText'](_0x23938d,_0x3b7038,_0x56b691);
_0x1e041c['fillText'](_0x23938d,_0x3b7038,_0x56b691);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-next')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNext=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/next.png'),'rectShape':!0x0,'init':function(_0x28fc14,_0x2b3295,_0x38ce40){
this['parent'](_0x28fc14,_0x2b3295,_0x38ce40);
this['pos']['y']-=this['size']['y'];
this['pos']['x']-=this['size']['x'];

},'callback':function(){
this['parents']['goNext']();

},'fadeIn':function(){
this['isShown']=!0x0;
this['alpha']=0x0;
this['tween']({
'alpha':0x1
},0.2,{
'delay':0x1,'onComplete':function(){
this['setShown'](!0x0);

}['bind'](this)
})['start']();

},'hide':function(){
this['alpha']=0x0;
this['stopTweens']();
this['setShown'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonContinue=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/bt-play.png'),'rectShape':!0x0,'init':function(_0x3e62bd,_0x3af3,_0x37a626){
this['parent'](_0x3e62bd,_0x3af3,_0x37a626);

},'callback':function(){
this['parents']['moveOut']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.popup-pause')['requires']('game.entities.ui.popup','game.entities.ui.slider-sound','game.entities.ui.slider-music','game.entities.buttons.button-home','game.entities.buttons.button-continue')['defines'](function(){
EntityPopupPause=EntityPopup['extend']({
'init':function(_0x5bb7f8,_0x5d3696,_0x15e1e0){
this['parent'](_0x5bb7f8,_0x5d3696,_0x15e1e0);
this['sliderSound']=this['spawnEntity'](EntitySliderSound,this['pos']['x']+0x46,0x0);
this['sliderMusic']=this['spawnEntity'](EntitySliderMusic,this['pos']['x']+0x46,0x0);
this['btHome']=this['spawnEntity'](EntityButtonHome,ig['system']['width']/0x2-0x32,0x0,{
'anchor':{
'x':0.5
}
});
this['btCont']=this['spawnEntity'](EntityButtonContinue,ig['system']['width']/0x2+0x32,0x0,{
'anchor':{
'x':0.5
}
});
this['title']=_STRINGS['Game']['Pause'];

},'update':function(){
this['parent']();
this['sliderSound']['pos']['y']=this['pos']['y']+0x6e;
this['sliderMusic']['pos']['y']=this['pos']['y']+0xbe;
this['btHome']['pos']['y']=this['btCont']['pos']['y']=this['pos']['y']+0x11d;

},'callback':function(){
this['game']['unpause']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button','game.entities.ui.popup-pause')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'animImage':new ig['Image']('media/graphics/game/ui/pause.png'),'isGame':!0x0,'rectShape':!0x0,'init':function(_0x18689d,_0x5c9e1b,_0x5b6564){
this['parent'](_0x18689d,_0x5c9e1b,_0x5b6564);
this['pos']['x']-=this['size']['x'];

},'callback':function(){
this['isGame']&&this['parents']['pause']();
ig['game']['spawnEntity'](EntityPopupPause,0x0,0x0,{
'game':this['parents']
});

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.nentities.dialogue')['requires']('impact.entity')['defines'](function(){
EntityDialogue=ig['Entity']['extend']({
'dialogue':new ig['Image']('media/graphics/game/ui/dialogue.png'),'dialogue2':new ig['Image']('media/graphics/game/ui/dialogue2.png'),'tip':new ig['Image']('media/graphics/game/ui/dialogue-tip.png'),'position':0x0,'texts':[],'textData':[],'lineHeight':0x18,'isShown':!0x1,'autoShown':!0x1,'init':function(_0x2572a1,_0x4bfdb1,_0x33fb7a){
this['parent'](_0x2572a1,_0x4bfdb1,_0x33fb7a);
this['size']['x']=this['dialogue']['width'];
this['size']['y']=this['dialogue']['height'];
this['gameController']=this['parents']['parents'];
this['pos']['x']=-0x3e8;
this['pos']['y']=0x78;
this['tipY']=this['pos']['y']+0x40;
this['clipHeight']=this['size']['y'];

},'setup':function(_0x455e18,_0x3a49ec){
this['position']=_0x3a49ec;
this['drawText']=this['stopTween']=!0x1;
-0x1==this['position']?(this['pos']['x']=(ig['system']['width']-this['dialogue']['width'])/0x2,this['textX']=this['pos']['x']+0x23,this['clipWidth']=this['size']['x'],this['clipX']=this['pos']['x']):(this['clipWidth']=this['size']['x']+this['tip']['width'],0x0===this['position']?(this['pos']['x']=0x18b,this['textX']=this['pos']['x']+0x2d,this['clipX']=this['tipX']=this['pos']['x']-this['tip']['width']+0x3):(this['pos']['x']=ig['system']['width']-this['size']['x']-0x18b,this['textX']=this['pos']['x']+0x28,this['tipX']=this['pos']['x']+this['size']['x']-0x3+this['tip']['width'],this['clipX']=this['pos']['x']));
this['generateLines'](_0x455e18);
this['currentLine']=this['currentLetter']=0x0;

},'generateLines':function(_0x3390bd){
var _0x3bc2c1=_0x3390bd['split']('\x0a');
this['texts']['splice'](0x0);
_0x3390bd=0x0;
for(var _0x4559bf=_0x3bc2c1['length'];
_0x3390bd<_0x4559bf;
_0x3390bd++){
var _0x23b707=ig['game']['wrapText'](_0x3bc2c1[_0x3390bd],this['size']['x']-0x46,'20px\x20mainfont');
this['texts']=this['texts']['concat'](_0x23b707);

}_0x4559bf=this['texts']['length'];
_0x3bc2c1=this['pos']['y']+(this['size']['y']-_0x4559bf*this['lineHeight'])/0x2-0x8;
this['textData']['splice'](0x0);
_0x23b707=''==this['parents']['characterName']?-0x14:0x14;
for(_0x3390bd=0x0;
_0x3390bd<_0x4559bf;
_0x3390bd++)this['textData'][_0x3390bd]={

},this['textData'][_0x3390bd]['y']=_0x3bc2c1+(_0x3390bd+0x1)*this['lineHeight']+_0x23b707,this['textData'][_0x3390bd]['txt']='';
0x1===_0x4559bf&&(ig['system']['context']['font']='20px\x20mainfont',_0x3390bd=ig['system']['context']['measureText'](this['texts'][0x0])['width'],this['textX']=this['getCenterX']()-_0x3390bd/0x2);
this['gameController']['buttonY0']=this['pos']['y']+this['size']['y']+0x1e;
for(_0x3390bd=0x0;
_0x3390bd<this['gameController']['noOfButtons'];
_0x3390bd++)this['gameController']['buttons'][_0x3390bd]['updatePos'](this['getCenterX']());

},'show':function(){
this['isShown']=''==ig['game']['getEntitiesByType'](EntityGameController)[0x0]['currentScene']['dialogue']?!0x1:!0x0;
this['clipHeight']=this['size']['y'];
this['tween']({
'clipHeight':0x0
},0.3,{
'onComplete':function(){
this['drawText']=!0x0;
this['parents']['showCName']=!0x0;
this['stopTween']=!0x1;
this['typeWriter']();

}['bind'](this)
})['start']();

},'hide':function(){
this['clipHeight']=0x0;
this['tween']({
'clipHeight':this['size']['y']
},0.25,{
'onComplete':function(){
this['isShown']=!0x1;
this['autoShown']&&this['show']();
this['autoShown']=!0x1;

}['bind'](this)
})['start']();
this['drawText']=!0x1;

},'draw':function(){
if(this['isShown']){
ig['system']['context']['save']();
0x1<this['clipHeight']&&(ig['system']['context']['beginPath'](),ig['system']['context']['rect'](this['clipX'],this['pos']['y']+this['clipHeight'],this['clipWidth'],this['size']['y']-this['clipHeight']),ig['system']['context']['closePath'](),ig['system']['context']['clip']());
this['dialogueImg']=''==this['parents']['characterName']?this['dialogue2']:this['dialogue'];
this['dialogueImg']['draw'](this['pos']['x'],this['pos']['y']);
-0x1!=this['position']&&(ig['system']['context']['translate'](this['tipX'],this['tipY']),0x1===this['position']&&ig['system']['context']['scale'](-0x1,0x1),this['tip']['draw'](0x0,0x0));
ig['system']['context']['restore']();
if(this['drawText']){
ig['system']['context']['font']='20px\x20mainfont';
ig['system']['context']['fillStyle']='#343B6E';
ig['system']['context']['textAlign']='left';
for(var _0x20ea45=0x0;
_0x20ea45<this['textData']['length'];
_0x20ea45++)ig['system']['context']['fillText'](this['textData'][_0x20ea45]['txt'],this['textX'],this['textData'][_0x20ea45]['y']);

}this['parents']['showCName']&&(ig['game']['setTextStyle']('28px\x20mainfont','#343B6E','left'),ig['game']['setStrokeStyle']('#FFF',0x5),ig['game']['drawTextStroke'](this['parents']['characterName'],this['pos']['x']+0x23,this['pos']['y']+0x22));

}
},'typeWriter':function(){
if(!this['stopTween'])if(this['currentLetter']<this['texts'][this['currentLine']]['length'])this['textData'][this['currentLine']]['txt']+=this['texts'][this['currentLine']]['charAt'](this['currentLetter']),this['currentLetter']++,this['timeOut']=setTimeout(this['typeWriter']['bind'](this),0x19);
else if(this['currentLine']<this['texts']['length']-0x1)this['currentLetter']=0x0,this['currentLine']++,this['timeOut']=setTimeout(this['typeWriter']['bind'](this),0x19);
else{
clearTimeout(this['timeOut']);
this['timeOut']=null;
if(!this['gameController']['tapActivated'])for(var _0xb0be31=0x0;
_0xb0be31<this['gameController']['noOfButtons'];
_0xb0be31++)this['stopTween']||this['gameController']['buttons'][_0xb0be31]['zoomIn'](0.2*(_0xb0be31+0x1));
this['gameController']['buttonsEnabled']=!0x0;
this['parents']['characterAnim']&&this['parents']['showAnim']();

}
},'fastShow':function(){
if(!this['stopTween']){
this['drawText']=this['stopTween']=!0x0;
this['isShown']=''==ig['game']['getEntitiesByType'](EntityGameController)[0x0]['currentScene']['dialogue']?!0x1:!0x0;
this['stopTweens']();
for(var _0x39613d=this['clipHeight']=0x0;
_0x39613d<this['texts']['length'];
_0x39613d++)this['textData'][_0x39613d]['txt']=this['texts'][_0x39613d];
if(!this['gameController']['tapActivated'])for(var _0x54d3c4=this['gameController']['buttons'],_0x39613d=0x0;
_0x39613d<this['gameController']['noOfButtons'];
_0x39613d++)_0x54d3c4[_0x39613d]['fastShow']();
this['gameController']['buttonsEnabled']=!0x0;
this['parents']['characterAnim']&&this['parents']['showAnim']();
this['parents']['isShaking']&&this['parents']['shakeAvatar']();

}
},'pause':function(){
this['pauseTweens']();
this['stopTween']=!0x0;
this['timeOut']&&(clearTimeout(this['timeOut']),this['timeOut']=null);

},'unpause':function(){
this['resumeTweens']();
this['stopTween']=!0x1;
this['typeWriter']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.nentities.character')['requires']('game.entities.nentities.dialogue')['defines'](function(){
EntityCharacter=ig['Entity']['extend']({
'position':-0x1,'isShaking':!0x1,'showCName':!0x1,'shakingValue':0x0,'characterName':'','isCurrentAnim':!0x1,'init':function(_0x4ba2ab,_0x1d6408,_0x490be5){
this['parent'](_0x4ba2ab,_0x1d6408,_0x490be5);
this['animSheet']=new ig['AnimationSheet'](ig['game']['backImage']['path'],ig['game']['backImage']['width']/0x2,ig['game']['backImage']['height']);
this['addAnim']('flash',0.5,[0x0,0x1,0x0,0x1],!0x0);
this['timer']=new ig['Timer'](0x5);
this['posY0']=0xa0;
this['posY2']=this['posY0']+0x104;
this['size']['x']=ig['game']['backImage']['width']/0x2;
this['avatarDy']=-0x32;
this['cNameY']=this['posY0']+ig['game']['backImage']['height']+0x28;
this['dialogue']=this['spawnEntity'](EntityDialogue,0x0,this['posY0']+0xc8);
this['isHidden']=!0x0;

},'update':function(){
this['parent']();
0x0<this['timer']['delta']()&&(this['timer']['reset'](),this['currentAnim']['rewind']());
this['isShaking']&&0x0<this['shakingValue']&&(this['shakingValue']-=0.5,0x0>=this['shakingValue']&&(this['isShaking']=!0x1,this['avatarDx']=this['avatarDx0'],this['avatarDy']=this['avatarDy0'],this['shakingValue']=0x0,this['parents']['fastShow']||this['dialogue']['show']()),this['avatarDx']=this['avatarDx0']+this['shakingValue']*(Math['random']()-0.5),this['avatarDy']=this['avatarDy0']+this['shakingValue']*(Math['random']()-0.5));
this['showCharacterAnim']&&(this['characterAnim']['update'](),0x1==this['characterAnim']['loopCount']&&(this['showCharacterAnim']=!0x1));

},'shakeAvatar':function(){
this['avatarDx0']=this['avatarDx'];
this['avatarDy0']=this['avatarDy'];
this['shakingValue']=0xa;

},'setup':function(_0x3c67df,_0x3958ce,_0x287fae,_0x292a5e,_0x5d2251,_0x43d32b){
this['stopTween']=!0x1;
this['isShaking']='undefined'!=typeof _0x43d32b;
this['characterAnim']=null;
this['showCharacterAnim']=!0x1;
'undefined'!=typeof _0x287fae?(_0x287fae==ig['game']['mainCharacter']?(this['characterName']=ig['game']['cName'],0x0!==ig['game']['avatarID']&&(_0x292a5e+=ig['game']['avatarID'],'undefined'!=typeof _0x5d2251&&(_0x5d2251+=ig['game']['avatarID']))):this['characterName']=_0x287fae,-0x1==[this['parents']['currentScene']['emo']]&&(ig['game']['dataMap']['emo'][this['parents']['currentScene']['emo']]='None'),-0x1=='Professor;
???;
Student\x201;
Student\x202;
News\x20Anchor;
Bully\x201;
Bully\x202;
Royal\x20Guard'['split'](';
')['indexOf'](_0x287fae)?'None'!=ig['game']['dataMap']['emo'][this['parents']['currentScene']['emo']]?(this['avatarImage']=ig['game']['characters'][_0x287fae][_0x292a5e],this['avatarDx']=(this['size']['x']-this['avatarImage']['width'])/0x2,'undefined'!=typeof _0x5d2251&&(this['characterAnim']=new ig['Animation'](ig['game']['characterAnims'][_0x287fae][_0x5d2251],0.5,[0x0,0x1,0x0,0x1],!0x0))):(this['avatarImage']=null,_0x3958ce=-0x1):(this['avatarImage']=null,_0x3958ce=-0x1)):this['avatarImage']=null;
_0x3958ce='undefined'==typeof _0x3958ce?-0x1:_0x3958ce;
this['dialogue']['setup'](_0x3c67df,_0x3958ce);
this['position']!=_0x3958ce&&(this['position']=_0x3958ce,0x0===_0x3958ce?(this['posX0']=0x24,this['pos']['x']=this['startX']=-this['size']['x']):(this['posX0']=ig['system']['width']-this['size']['x']-0x24,this['pos']['x']=this['startX']=ig['system']['width']));

},'show':function(){
this['isHidden']=!0x1;
this['scale']['x']=this['scale']['y']=0.1;
this['pos']['y']=this['posY2'];
var _0x55c2eb=this['posX0']+ig['game']['screen']['x'];
this['cNameX']=_0x55c2eb+this['size']['x']/0x2;
this['tween']({
'pos':{
'x':_0x55c2eb,'y':this['posY0']
},'scale':{
'x':0x1,'y':0x1
}
},0.35,{
'onComplete':function(){
this['isShaking']?this['shakeAvatar']():this['dialogue']['show']();
setTimeout(function(){
this['showCName']=!0x0;

}['bind'](this),0x12c);

}['bind'](this)
})['start']();

},'showAnim':function(){
this['showCharacterAnim']=!0x0;
this['characterAnim']['rewind']();

},'fastShow':function(){
this['stopTween']||(this['stopTween']=!0x0,this['isHidden']=!0x1,this['showCName']=!0x0,this['stopTweens'](),this['pos']['x']=this['posX0']+ig['game']['screen']['x'],this['pos']['y']=this['posY0'],this['scale']['x']=this['scale']['y']=0x1,this['cNameX']=this['pos']['x']+this['size']['x']/0x2,this['dialogue']['fastShow']());

},'hide':function(_0x917814){
this['dialogue']['hide']();
this['showCName']=!0x1;
_0x917814&&ig['game']['dataMap']['characters'][this['parents']['currentScene']['character']]==this['characterName']?(this['parents']['updateScene'](),this['dialogue']['autoShown']=!0x0,this['isShaking']&&this['shakeAvatar']()):this['tween']({
'pos':{
'x':this['startX']+ig['game']['screen']['x'],'y':this['posY2']
},'scale':{
'x':0.1,'y':0.1
}
},0.25,{
'onComplete':function(){
this['isHidden']=!0x0;
this['characterName']='';
_0x917814&&(this['parents']['updateScene'](),this['show']());

}['bind'](this)
})['start']();

},'draw':function(){
this['isHidden']||(ig['system']['context']['save'](),0x1==this['position']?(ig['system']['context']['translate'](this['pos']['x'],this['pos']['y']),ig['system']['context']['scale'](-this['scale']['x'],this['scale']['y']),this['currentAnim']['draw'](-this['size']['x'],0x0),this['showCharacterAnim']?this['characterAnim']['draw'](-this['avatarDx']-this['avatarImage']['width'],this['avatarDy']-0x5f):this['avatarImage']&&this['avatarImage']['draw'](-this['avatarDx']-this['avatarImage']['width'],this['avatarDy']-0x5f)):this['avatarImage']&&(ig['system']['context']['translate'](this['pos']['x'],this['pos']['y']),ig['system']['context']['scale'](this['scale']['x'],this['scale']['y']),this['currentAnim']['draw'](0x0,0x0),this['showCharacterAnim']?this['characterAnim']['draw'](this['avatarDx'],this['avatarDy']-0x5f):this['avatarImage']['draw'](this['avatarDx'],this['avatarDy']-0x5f)),ig['system']['context']['restore']());

},'pause':function(){
this['pauseTweens']();
this['dialogue']['pause']();

},'unpause':function(){
this['resumeTweens']();
this['dialogue']['unpause']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.nentities.option')['requires']('game.entities.buttons.button')['defines'](function(){
EntityOption=EntityButton['extend']({
'withText':!0x0,'playSFX':!0x1,'isTweening':!0x1,'init':function(_0x264d64,_0x4d588c,_0x1483ef){
this['animImage']=ig['game']['optionImage'];
this['parent'](_0x264d64,_0x4d588c,_0x1483ef);
this['x0']=ig['game']['centerX']-this['size']['x']/0x2;

},'setup':function(_0x3cb58a,_0x5ee5d3,_0x2054fc,_0x5cabc3,_0x1de18d){
this['buttonText']=_0x3cb58a;
this['scene']=_0x5ee5d3;
this['actionNo']=_0x2054fc;
this['wealth']=_0x1de18d;
this['health']=_0x5cabc3;
this['scale']['x']=this['scale']['y']=0.8;
this['alpha']=0x0;
this['setShown'](!0x0);

},'zoomIn':function(_0x39d855){
this['isTweening']||(this['pos']['x']=this['x0'],this['isTweening']=!0x0,this['tween']({
'scale':{
'x':1.1,'y':1.1
},'alpha':0x1
},0.2,{
'onComplete':function(){
this['isTweening']=!0x1;
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.2)['start']();

}['bind'](this),'delay':_0x39d855
})['start']());

},'clicked':function(){
var _0x48e69e=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta']();
!(0.35>this['clickTime']-_0x48e69e)&&this['enabled']&&ig['game']['currentLayer']==this['layer']&&(this['isClicked']=!0x0,this['tween']({
'scale':{
'x':this['scaleX1'],'y':this['scaleY1']
}
},0.025)['start'](),this['playSFX']&&ig['soundHandler']['sfxPlayer']['play']('button'));

},'fastShow':function(){
this['stopTweens']();
this['pos']['x']=this['x0'];
this['scale']['x']=this['scale']['y']=this['alpha']=0x1;

},'fadeOut':function(_0x36cb5a){
this['isTweening']=!0x0;
this['tween']({
'alpha':0x0,'pos':{
'x':this['hideX']
}
},0.25,{
'onComplete':function(){
this['isTweening']=!0x1;
this['hide']();

}['bind'](this),'delay':_0x36cb5a
})['start']();

},'callback':function(){
if(this['parents']['buttonsEnabled']){
ig['soundHandler']['sfxPlayer']['play']('button');
this['parents']['metrics']['showMetrics'](this['pos']['x']+this['size']['x']-0x32,this['pos']['y']-0x28,this['wealth'],this['health']);
0x0<this['wealth']&&ig['game']['updateDiamond'](this['wealth']);
0x0<this['health']&&ig['game']['updateHearts'](this['health']);
for(var _0x5315d3=0x0;
_0x5315d3<this['parents']['noOfButtons'];
_0x5315d3++)this['parents']['buttons'][_0x5315d3]['fadeOut'](0.04*_0x5315d3);
setTimeout(function(){
this['handleAction']();

}['bind'](this),0x15e);

}
},'update':function(){
this['parent']();
this['posRingX']=this['pos']['x'];
this['posRingY']=this['pos']['y'];

},'handleAction':function(){
switch(this['actionNo']){
case-0x1:ig['game']['updateScene'](this['scene']);
this['parents']['setupScene']();
break;
case 0x0:ig['game']['spawnEntity'](EntityFade,0x0,0x0,{
'callback':function(){
ig['game']['director']['jumpTo'](LevelMenu);

}
});
ig['game']['updateScene'](ig['game']['data'][0x0]['no']);
break;
case 0x1:ig['game']['spawnEntity'](EntityFade,0x0,0x0,{
'callback':function(){
ig['game']['director']['jumpTo'](LevelChangeAppearance);

}
});
ig['game']['updateScene'](-0x1,this['scene']);
break;
case 0x2:0x0===ig['game']['storyID']?0x112==ig['game']['scene']?(_TEXT_MESSAGES=_TEXT_MESSAGES1,ig['game']['nameAbbre']='L'):0x14b==ig['game']['scene']&&(_TEXT_MESSAGES=_TEXT_MESSAGES2,ig['game']['nameAbbre']='L'):0x3===ig['game']['storyID']&&(0x33==ig['game']['scene']?(_TEXT_MESSAGES=_TEXT_MESSAGES3,ig['game']['nameAbbre']='L'):0x36==ig['game']['scene']&&(_TEXT_MESSAGES=_TEXT_MESSAGES4,ig['game']['nameAbbre']='C')),ig['game']['spawnEntity'](EntityFade,0x0,0x0,{
'callback':function(){
ig['game']['director']['jumpTo'](LevelTextMessaging);

}
}),ig['game']['updateScene'](-0x2,this['scene']);

}
},'pause':function(){
this['isTweening']&&this['pauseTweens']();

},'unpause':function(){
this['isTweening']&&this['resumeTweens']();

},'hide':function(){
this['pos']['x']=-0x3e8;
this['setShown'](!0x1);

},'updatePos':function(_0x1ef9e6){
this['pos']['y']=this['parents']['buttonY0']+0x46*this['btNo'];
this['x0']=_0x1ef9e6-this['size']['x']/0x2;
this['hideX']=_0x1ef9e6>ig['game']['centerX']?-this['size']['x']:ig['system']['width']+this['size']['x'];

},'drawText':function(){
if(0x1==ig['game']['storyID']&&0xef==ig['game']['scene'])var _0x2a6195='19px\x20mainfont',_0x2f1b11=0x6;
else _0x2a6195='25px\x20mainfont',_0x2f1b11=0x7;
ig['game']['setTextStyle'](_0x2a6195,'#343B6E','center');
ig['system']['context']['fillText'](this['buttonText'],0x0,_0x2f1b11);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.nentities.hand')['requires']('impact.entity')['defines'](function(){
EntityHand=ig['Entity']['extend']({
'zIndex':0x3e8,'animSheet':new ig['AnimationSheet']('media/graphics/game/ui/hand.png',0xaa,0xb1),'dx':0x16,'dy':0x1e,'isShown':!0x1,'init':function(_0x2d7f7e,_0x440e9e,_0x9f7050){
this['parent'](_0x2d7f7e,_0x440e9e,_0x9f7050);
this['addAnim']('tap',0.17,[0x1,0x1,0x0,0x1,0x1,0x1,0x0,0x1]);
this['currentAnim']['alpha']=0x0;
this['pos']['x']=0x1cc;
this['pos']['y']=0x140;

},'fadeIn':function(){
this['isShown']=!0x0;
this['tween']({
'currentAnim':{
'alpha':0x1
}
},0.25)['start']();

},'fadeOut':function(){
this['isShown']&&(this['isShown']=!0x1,this['stopTweens'](),this['tween']({
'currentAnim':{
'alpha':0x0
}
},0.22)['start']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game')['requires']('impact.entity','game.entities.buttons.button-home','game.entities.nentities.metrics','game.entities.buttons.button-next','game.entities.buttons.button-pause','game.entities.nentities.character','game.entities.nentities.option','game.entities.nentities.hand')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'buttonsEnabled':!0x1,'bgImage':null,'isReady':!0x1,'bg':-0x1,'showCharacter':!0x0,'isPaused':!0x1,'nextScene':0x0,'buttonY0':0x258,'bgX':0x0,'endSceneNo':0x9,'countScene':0x0,'wealthImg':new ig['Image']('media/graphics/game/ui/wealth.png'),'healthImg':new ig['Image']('media/graphics/game/ui/health.png'),'init':function(_0x227348,_0x4d61d5,_0x2eda97){
this['parent'](_0x227348,_0x4d61d5,_0x2eda97);
0x0==ig['game']['getEntitiesByType'](EntityPointerSelector)['length']&&this['spawnEntity'](EntityPointerSelector,0x0,0x0);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['BASE'];
this['size']['x']=ig['system']['width'];
this['size']['y']=ig['system']['height'];
ig['game']['avatarID']=ig['game']['load']('avatars')[ig['game']['storyID']];
this['character']=this['spawnEntity'](EntityCharacter,0x0,0x0);
this['buttons']=[];
this['buttons'][0x0]=this['spawnEntity'](EntityOption,-0x3e8,this['buttonY0'],{
'btNo':0x0,'zIndex':0x68
});
this['buttons'][0x1]=this['spawnEntity'](EntityOption,-0x3e8,this['buttonY0']+0x46,{
'btNo':0x1,'zIndex':0x68
});
this['buttons'][0x2]=this['spawnEntity'](EntityOption,-0x3e8,this['buttonY0']+0x8c,{
'btNo':0x2,'zIndex':0x68
});
this['buttons'][0x3]=this['spawnEntity'](EntityOption,-0x3e8,this['buttonY0']+0xd2,{
'btNo':0x3,'zIndex':0x68
});
this['btNext']=this['spawnEntity'](EntityButtonNext,ig['system']['width']-0xa,ig['system']['height']-0xa,{
'layer':ig['game']['currentLayer'],'zIndex':this['zIndex']+0x8
});
this['spawnEntity'](EntityButtonPause,ig['system']['width']-0xa,0xa,{
'layer':ig['game']['currentLayer'],'zIndex':this['zIndex']+0x8
});
this['metrics']=this['spawnEntity'](EntityMetrics,0x0,0x0,{
'zIndex':0x6e
});
this['hand']=this['spawnEntity'](EntityHand,0x0,0x0);
this['handTimer']=new ig['Timer'](4.2);
this['handTimer']['pause']();
this['cover']=ig['game']['spawnEntity'](EntityCover,0x0,0x0);
this['started']=!0x1;
this['setupScene']();
this['updateScene']();
ig['game']['sortEntitiesDeferred']();
this['clickTime']=ig['system']['clock']['delta']();

},'pause':function(){
this['isPaused']=!0x0;
ig['game']['currentSfx']&&(ig['game']['load']('sound'),ig['soundHandler']['sfxPlayer']['soundList'][ig['game']['currentSfx']]['pause']());
this['pauseTweens']();
this['handTimer']['pause']();
this['character']['pause']();
for(var _0x16b699=0x0;
_0x16b699<this['buttons']['length'];
_0x16b699++)this['buttons'][_0x16b699]['pause']();

},'unpause':function(){
this['isPaused']=!0x1;
ig['game']['currentSfx']&&(ig['game']['load']('sound'),ig['soundHandler']['sfxPlayer']['soundList'][ig['game']['currentSfx']]['play']());
this['resumeTweens']();
this['handTimer']['unpause']();
this['character']['unpause']();
for(var _0x56dd61=0x0;
_0x56dd61<this['buttons']['length'];
_0x56dd61++)this['buttons'][_0x56dd61]['unpause']();

},'goNext':function(){
this['stopTweens']();
this['bgX']=0x0;
var _0xf8f5e7=ig['game']['maxScenes'][ig['game']['storyID']],_0x57d243=!0x0;
do{
var _0x3cc169=this['getCurrentSceneID'](),_0x3cc169=ig['game']['data'][_0x3cc169];
0x0<_0x3cc169['options']['length']||_0x3cc169['scene']>_0xf8f5e7?_0x57d243=!0x1:(ig['game']['scene']=_0x3cc169['scene'],ig['game']['scene']==ig['game']['endSceneNo']&&(_0x57d243=!0x1));

}while(_0x57d243);
this['setupScene'](!0x0);
this['updateScene']();
this['resetHandTimer']();
this['hand']['fadeOut']();
this['fastShow']=!0x0;
this['character']['fastShow']();

},'sfxIsPlaying':function(_0x4f8b5e){
return ig['soundHandler']['sfxPlayer']['soundList'][_0x4f8b5e]['playing']();

},'sfxVol':function(_0x5ca480,_0xf5628d){
ig['soundHandler']['sfxPlayer']['soundList'][_0x5ca480]['volume'](_0xf5628d);

},'sfxPlay':function(_0x798f6e){
try{
var _0x18ae1f=ig['game']['load']('sound');
ig['soundHandler']['sfxPlayer']['soundList'][ig['game']['currentSfx']]['fade'](0x0,_0x18ae1f,0.8);
ig['soundHandler']['sfxPlayer']['play'](_0x798f6e);

}catch(_0x107dd0){

}
},'getCurrentSceneID':function(){
for(var _0x55c6cc=0x0,_0x38f9ca=0x0,_0x608eff=ig['game']['data']['length'];
_0x38f9ca<_0x608eff;
_0x38f9ca++)if(ig['game']['data'][_0x38f9ca]['no']==ig['game']['scene']){
_0x55c6cc=_0x38f9ca;
break;

}return _0x55c6cc;

},'setupScene':function(_0xf1fbd){
ig['game']['updateScene'](ig['game']['scene']);
var _0x593008=this['getCurrentSceneID']();
this['currentScene']=ig['game']['data'][_0x593008];
null!=this['currentScene']['bgm']&&ig['game']['currentBgm']!=ig['game']['dataMap']['bgm'][this['currentScene']['bgm']]&&(ig['game']['bgmPlaying']&&(ig['game']['bgmPlaying']=!0x1,ig['soundHandler']['bgmPlayer']['stop']()),ig['game']['currentBgm']&&(_0x593008=ig['game']['load']('music'),ig['soundHandler']['sfxPlayer']['soundList'][ig['game']['currentBgm']]['fade'](_0x593008,0x0,0.8)),ig['game']['currentBgm']=ig['game']['dataMap']['bgm'][this['currentScene']['bgm']],this['sfxPlay'](ig['game']['currentBgm']));
this['currentScene']['sfx']?ig['game']['currentSfx']?ig['soundHandler']['sfxPlayer']['soundList'][this['currentScene']['sfx']]!=ig['game']['currentSfx']&&(_0x593008=ig['game']['load']('sound'),ig['soundHandler']['sfxPlayer']['soundList'][ig['game']['currentSfx']]['fade'](_0x593008,0x0,0.8),ig['game']['currentSfx']=ig['game']['dataMap']['sfx'][this['currentScene']['sfx']],this['sfxPlay'](ig['game']['currentSfx'])):(ig['game']['currentSfx']=ig['game']['dataMap']['sfx'][this['currentScene']['sfx']],this['sfxPlay'](ig['game']['currentSfx'])):ig['game']['currentSfx']&&(_0x593008=ig['game']['load']('sound'),ig['soundHandler']['sfxPlayer']['soundList'][ig['game']['currentSfx']]['fade'](_0x593008,0x0,0.8));
_0x593008=ig['game']['maxScenes'][ig['game']['storyID']];
0x0==this['currentScene']['options']['length']&&ig['game']['scene']!=ig['game']['endSceneNo']&&ig['game']['scene']<_0x593008?this['btNext']['fadeIn']():this['btNext']['hide']();
this['fastShow']=this['isReady']=this['buttonsEnabled']=this['tapActivated']=!0x1;
this['bgX']=0x0;
var _0x882d56=!0x0;
_0xf1fbd||(0x0===this['currentScene']['bgPanning']?this['started']?(this['moveBgLeft'](),_0x882d56=!0x1):(this['bgImage']=ig['game']['bgImages'][ig['game']['dataMap']['bgs'][this['currentScene']['bg']]],this['bgX']=ig['system']['width']-this['bgImage']['width']):0x1===this['currentScene']['bgPanning']?this['started']?(this['moveBgRight'](),_0x882d56=!0x1):this['bgX']=0x0:_0x882d56=!0x0);
_0xf1fbd?(this['updateScene'](),this['isReady']=!0x0,this['character']['fastShow']()):this['started']?this['currentScene']['bg']!=this['bg']?(this['character']['hide'](!0x1),this['cover']['fadeIn'](function(){
this['updateScene']();
this['cover']['fadeOut'](function(){
_0x882d56&&this['character']['show']();
this['isReady']=!0x0;

}['bind'](this));

}['bind'](this))):(this['isReady']=!0x0,this['character']['hide'](_0x882d56)):(this['cover']['fadeOut'](function(){
_0x882d56&&this['character']['show']();
this['isReady']=!0x0;

}['bind'](this)),this['started']=!0x0);

},'updateScene':function(){
this['currentScene']['bg']!=this['bg']&&null!==this['currentScene']['bg']&&(this['bgImage']='Black'==ig['game']['dataMap']['bgs'][this['currentScene']['bg']]?'B':'White'==ig['game']['dataMap']['bgs'][this['currentScene']['bg']]?'W':ig['game']['bgImages'][ig['game']['dataMap']['bgs'][this['currentScene']['bg']]],this['bg']=this['currentScene']['bg']);
var _0x2d9dd0=this['currentScene'];
this['noOfButtons']=_0x2d9dd0['options']['length'];
var _0x37770c=ig['game']['load']('vName');
_0x2d9dd0['dialogue']=_0x2d9dd0['dialogue']['replace']('maincharacter',ig['game']['mainCharacter']);
''==_0x37770c&&(_0x37770c=ig['game']['mainCharacter']);
_0x2d9dd0['dialogue']=_0x2d9dd0['dialogue']['replace'](ig['game']['mainCharacter'],_0x37770c);
_0x2d9dd0['dialogue']=_0x2d9dd0['dialogue']['replace'](_0x37770c,ig['game']['cName']);
'MainCharacter'==ig['game']['dataMap']['characters'][_0x2d9dd0['character']]&&(ig['game']['dataMap']['characters'][_0x2d9dd0['character']]=ig['game']['mainCharacter']);
this['character']['setup'](_0x2d9dd0['dialogue'],_0x2d9dd0['pos'],ig['game']['dataMap']['characters'][_0x2d9dd0['character']],ig['game']['dataMap']['emo'][_0x2d9dd0['emo']],ig['game']['dataMap']['anim'][_0x2d9dd0['anim']],_0x2d9dd0['shaking']);
switch(this['noOfButtons']){
case 0x0:this['tapActivated']=!0x0;
this['nextScene']=_0x2d9dd0['scene'];
this['handTimer']['unpause']();
break;
case 0x1:this['buttons'][0x0]['setup'](_0x2d9dd0['options'][0x0]['text'],_0x2d9dd0['options'][0x0]['scene'],_0x2d9dd0['options'][0x0]['action'],_0x2d9dd0['options'][0x0]['item1'],_0x2d9dd0['options'][0x0]['item2']);
break;
case 0x2:for(_0x37770c=0x0;
_0x37770c<this['buttons']['length']-0x2;
_0x37770c++)this['buttons'][_0x37770c]['setup'](_0x2d9dd0['options'][_0x37770c]['text'],_0x2d9dd0['options'][_0x37770c]['scene'],_0x2d9dd0['options'][_0x37770c]['action'],_0x2d9dd0['options'][_0x37770c]['item1'],_0x2d9dd0['options'][_0x37770c]['item2']);
break;
case 0x3:for(_0x37770c=0x0;
_0x37770c<this['buttons']['length']-0x1;
_0x37770c++)this['buttons'][_0x37770c]['setup'](_0x2d9dd0['options'][_0x37770c]['text'],_0x2d9dd0['options'][_0x37770c]['scene'],_0x2d9dd0['options'][_0x37770c]['action'],_0x2d9dd0['options'][_0x37770c]['item1'],_0x2d9dd0['options'][_0x37770c]['item2']);
break;
case 0x4:for(_0x37770c=0x0;
_0x37770c<this['buttons']['length'];
_0x37770c++)this['buttons'][_0x37770c]['setup'](_0x2d9dd0['options'][_0x37770c]['text'],_0x2d9dd0['options'][_0x37770c]['scene'],_0x2d9dd0['options'][_0x37770c]['action'],_0x2d9dd0['options'][_0x37770c]['item1'],_0x2d9dd0['options'][_0x37770c]['item2']);

}
},'draw':function(){
ig['system']['context']['save']();
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
null!=this['bgImage']?'W'==this['bgImage']?(ig['system']['context']['fillStyle']='#FFF',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height'])):'B'!=this['bgImage']&&this['bgImage']['draw'](this['bgX'],0x0):ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
this['healthImg']['draw'](0xa,0xa);
this['wealthImg']['draw'](ig['system']['width']/0x2-0x32,0xa);
ig['system']['context']['fillStyle']='#3d4e66';
ig['system']['context']['textAlign']='center';
ig['system']['context']['font']='bold\x2022px\x20mainfont';
ig['system']['context']['fillText'](ig['game']['health'],0x4c,0x28);
ig['system']['context']['fillText'](ig['game']['wealth'],ig['system']['width']/0x2+0x10,0x28);
ig['system']['context']['restore']();

},'resetParams':function(){
ig['game']['wealth']=ig['game']['health']=0x0;
ig['game']['save']('wealth',ig['game']['wealth']);
ig['game']['save']('health',ig['game']['health']);

},'update':function(){
this['parent']();
0x0<this['handTimer']['delta']()&&(this['resetHandTimer'](),this['hand']['fadeIn']());

},'resetHandTimer':function(){
this['handTimer']['reset']();
this['handTimer']['pause']();

},'clicked':function(){
var _0x53d72a=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta']();
!(0.35>this['clickTime']-_0x53d72a)&&!this['isPaused']&&this['isReady']&&(this['buttonsEnabled']?this['tapActivated']&&(ig['soundHandler']['sfxPlayer']['play']('button'),ig['game']['scene']=this['nextScene'],this['setupScene'](),this['resetHandTimer'](),this['hand']['fadeOut']()):(0x0===this['currentScene']['bgPanning']?(this['stopTweens'](),this['bgX']=ig['system']['width']-this['bgImage']['width'],this['updateScene']()):0x1===this['currentScene']['bgPanning']&&(this['stopTweens'](),this['bgX']=0x0,this['updateScene']()),this['fastShow']=!0x0,this['character']['fastShow']()));

},'moveBgLeft':function(){
this['bgX']=0x0;
this['tween']({
'bgX':ig['system']['width']-this['bgImage']['width']
},1.7,{
'onComplete':function(){
this['updateScene']();
this['character']['show']();

}['bind'](this)
})['start']();

},'moveBgRight':function(){
this['bgX']=ig['system']['width']-this['bgImage']['width'];
this['tween']({
'bgX':0x0
},1.7,{
'onComplete':function(){
this['updateScene']();
this['character']['show']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.change-appearance')['requires']('impact.entity')['defines'](function(){
EntityChangeAppearanceController=ig['Entity']['extend']({
'init':function(_0x57025d,_0x5ea777,_0x22d3bb){
this['parent'](_0x57025d,_0x5ea777,_0x22d3bb);
0x0==ig['game']['getEntitiesByType'](EntityPointerSelector)['length']&&this['spawnEntity'](EntityPointerSelector,0x0,0x0);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['BASE'];
this['bg']=ig['game']['bgImages']['Bedroom'];
this['cover']=ig['game']['spawnEntity'](EntityCover,0x0,0x0);
this['cover']['fadeOut'](function(){
this['spawnEntity'](EntityPopupAppearance,0x0,0x0,{
'easingIn':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'easingOut':ig['Tween']['Easing']['Quadratic']['EaseInOut']
});

}['bind'](this));

},'draw':function(){
this['bg']['draw'](0x0,0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.change-appearance')['requires']('game.entities.controllers.change-appearance')['defines'](function(){
LevelChangeAppearance={
'entities':[{
'type':'EntityChangeAppearanceController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.text-messaging')['requires']('impact.entity','game.entities.nentities.hand')['defines'](function(){
EntityTextMessagingController=ig['Entity']['extend']({
'loadingImg':new ig['Image']('media/graphics/game/text-messaging/loading.png'),'init':function(_0x5857bd,_0x50a70a,_0x30311e){
this['parent'](_0x5857bd,_0x50a70a,_0x30311e);
0x0==ig['game']['getEntitiesByType'](EntityPointerSelector)['length']&&this['spawnEntity'](EntityPointerSelector,0x0,0x0);
this['zIndex']=ig['game']['currentLayer']=ig['game']['layers']['BASE'];
this['y0']=0x32;
this['mID']=0x0;
this['messages']=[];
this['hand']=ig['game']['spawnEntity'](EntityHand,0x0,0x0);
this['handTimer']=new ig['Timer'](4.2);
this['btPause']=this['spawnEntity'](EntityButtonPause,ig['system']['width']-0xa,0xa,{
'layer':ig['game']['currentLayer'],'zIndex':this['zIndex']+0x8
});
this['btNext']=this['spawnEntity'](EntityButtonNext,ig['system']['width']-0xa,ig['system']['height']-0xa,{
'layer':ig['game']['currentLayer'],'zIndex':this['zIndex']+0x8
});
this['clickTime']=ig['system']['clock']['delta']();
_0x5857bd=new ig['AnimationSheet'](this['loadingImg']['path'],0x37,0xf);
this['loadingAnim']=new ig['Animation'](_0x5857bd,0.25,[0x0,0x1,0x2]);
this['drawLoading']=!0x1;
this['loadingTimer']=new ig['Timer'](0x2);
this['loadingTimer']['pause']();
this['drawLoading']=!0x1;
ig['game']['spawnEntity'](EntityCover,0x0,0x0)['fadeOut'](function(){
this['spawnMessage']();

}['bind'](this));

},'startLoading':function(_0x16ee41){
this['loadingTimer']['set'](_0x16ee41);
this['loadingTimer']['unpause']();
this['drawLoading']=!0x0;
this['loadingAnim']['rewind']();
ig['soundHandler']['sfxPlayer']['play']('chatNotification');

},'spawnMessage':function(){
if(this['mID']==_TEXT_MESSAGES['length'])this['goNext']();
else{
var _0xcd654=_TEXT_MESSAGES[this['mID']];
'MainCharacter'==_0xcd654['character']&&(_0xcd654['character']=ig['game']['mainCharacter']);
var _0x3a119a=_0xcd654['character']!=ig['game']['mainCharacter'];
_0x3a119a==this['lastBubbleIsLeft']&&(this['y0']-=0xf);
this['nextMessage']=this['spawnEntity'](EntityTextMessage,0x0,this['y0'],{
'message':_0xcd654,'bubbleLeft':_0x3a119a,'showCharacterName':_0x3a119a&&!this['lastBubbleIsLeft']
});
this['nextMessage']['isLoading']||ig['soundHandler']['sfxPlayer']['play']('chat');
this['lastBubbleIsLeft']=_0x3a119a;
this['messages']['push'](this['nextMessage']);
this['y0']+=this['nextMessage']['size']['y']+0x19;
_0xcd654=this['nextMessage']['pos']['y']+this['nextMessage']['size']['y']-(ig['system']['height']-0x46);
if(0x0<_0xcd654){
for(_0x3a119a=0x0;
_0x3a119a<this['messages']['length'];
_0x3a119a++)this['messages'][_0x3a119a]['moveUp'](_0xcd654);
this['y0']-=_0xcd654;

}this['mID']++;

}
},'draw':function(){
var _0x177234=ig['system']['context'];
_0x177234['fillStyle']='#FFF';
_0x177234['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'resetHandTimer':function(){
this['handTimer']['reset']();
this['handTimer']['pause']();

},'goNext':function(){
ig['game']['scene']=ig['game']['load']('nextScene');
ig['game']['spawnEntity'](EntityFade,0x0,0x0,{
'callback':function(){
ig['game']['director']['jumpTo'](LevelGame);

}
});

},'pause':function(){
this['isPaused']=!0x0;
this['drawLoading']&&this['loadingTimer']['pause']();
this['handTimer']['pause']();

},'unpause':function(){
this['isPaused']=!0x1;
this['drawLoading']&&this['loadingTimer']['unpause']();
this['handTimer']['unpause']();

},'update':function(){
if(!this['isPaused']){
this['drawLoading']&&(0x0<this['loadingTimer']['delta']()?(this['drawLoading']=!0x1,this['loadingTimer']['reset'](),this['loadingTimer']['pause'](),this['nextMessage']['finishLoading']()):this['loadingAnim']['update']());
if(ig['input']['pressed']('click')){
var _0x61f19=this['clickTime'];
this['clickTime']=ig['system']['clock']['delta']();
if(0.25>this['clickTime']-_0x61f19||this['drawLoading'])return;
_0x61f19=ig['game']['io']['getClickPos']();
if(this['isInsideEntity'](_0x61f19,this['btPause'])||this['isInsideEntity'](_0x61f19,this['btNext']))return;
this['spawnMessage']();
this['hand']['fadeOut']();
this['handTimer']['reset']();

}0x0<this['handTimer']['delta']()&&(this['resetHandTimer'](),this['hand']['fadeIn']());

}
},'isInsideEntity':function(_0x33050f,_0x1bd9ef){
return _0x33050f['x']>_0x1bd9ef['pos']['x']&&_0x33050f['x']<_0x1bd9ef['pos']['x']+_0x1bd9ef['size']['x']&&_0x33050f['y']>_0x1bd9ef['pos']['y']&&_0x33050f['y']<_0x1bd9ef['pos']['y']+_0x1bd9ef['size']['y'];

}
});
EntityTextMessage=ig['Entity']['extend']({
'icons':{
'name':new ig['Image']('media/graphics/game/text-messaging/name.png'),'smile':new ig['Image']('media/graphics/game/text-messaging/smile.png'),'sad':new ig['Image']('media/graphics/game/text-messaging/sad.png')
},'bubbleLeft':!0x0,'isLoading':!0x1,'padding':0xb,'fontSize':0x16,'texts':[],'alpha':0x0,'textAlpha':0x0,'message':{

},'init':function(_0x44cb7f,_0x298a18,_0x547cd8){
this['parent'](_0x44cb7f,_0x298a18,_0x547cd8);
this['font']=this['fontSize']+'px\x20font1';
this['loadingAnim']=this['parents']['loadingAnim'];
this['showCharacterName']&&(this['nameImage']=this['icons']['name'],this['cName']=this['message']['character']['trim'](),this['nameAbbre']=ig['game']['nameAbbre']);
_0x44cb7f=this['message']['image']['trim']();
if(''!=_0x44cb7f)this['image']=this['icons'][_0x44cb7f],this['pos']['x']=this['bubbleLeft']?0x3c:ig['system']['width']-0xa-this['image']['width'],this['size']['y']=this['image']['height'];
else{
_0x547cd8=ig['system']['context'];
_0x547cd8['font']=this['font'];
this['maxTextWidth']=ig['system']['width']-0x70;
this['generateLines'](this['message']['text']);
_0x44cb7f=this['texts']['length'];
var _0xb627c1=0x0;
for(_0x298a18=0x0;
_0x298a18<_0x44cb7f;
_0x298a18++){
var _0xee1d22=_0x547cd8['measureText'](this['texts'][_0x298a18])['width'];
_0xee1d22>_0xb627c1&&(_0xb627c1=_0xee1d22);

}this['lineHeight']=1.25*this['fontSize'];
this['size']['x']=_0xb627c1+0x2*this['padding'];
this['size']['y']=this['fontSize']+0x2*this['padding']+(_0x44cb7f-0x1)*this['lineHeight'];
if(this['bubbleLeft']){
this['pos']['x']=0x3c;
for(_0x298a18=_0x547cd8=0x0;
_0x298a18<_0x44cb7f;
_0x298a18++)_0x547cd8+=this['texts'][_0x298a18]['split']('\x20')['length'];
this['isLoading']=!0x0;
this['parents']['startLoading'](0.2*_0x547cd8);

}else this['pos']['x']=ig['system']['width']-0xa-this['size']['x'];
this['textX']=this['pos']['x']+this['padding'];

}this['tween']({
'alpha':0x1
},0.2)['start']();

},'finishLoading':function(){
this['isLoading']=!0x1;
ig['soundHandler']['sfxPlayer']['play']('chat');
this['tween']({
'textAlpha':0x1
},0.2)['start']();

},'update':function(){
this['parent']();
0x0>this['pos']['y']+this['size']['y']&&this['kill']();
this['drawLoading']&&this['loadingAnim']['update']();

},'moveUp':function(_0x427f9a){
this['tween']({
'pos':{
'y':this['pos']['y']-_0x427f9a
}
},0.25)['start']();

},'draw':function(){
var _0x317a57=ig['system']['context'];
_0x317a57['save']();
_0x317a57['globalAlpha']=this['alpha'];
this['showCharacterName']&&(this['nameImage']['draw'](0x8,this['pos']['y']+0x2),ig['game']['setTextStyle'](this['font'],'#FFF','center'),ig['system']['context']['fillText'](this['nameAbbre'],0x1e,this['pos']['y']+0x1f),ig['game']['setTextStyle']('20px\x20font1','#999','left'),ig['system']['context']['fillText'](this['cName'],this['pos']['x']+0x8,this['pos']['y']-0x5));
if(this['image'])this['image']['draw'](this['pos']['x'],this['pos']['y']);
else if(this['parents']['drawLoading']&&this['isLoading'])this['loadingAnim']['draw'](0x42,this['pos']['y']+0xf);
else{
if(this['bubbleLeft']){
_0x317a57['globalAlpha']=this['textAlpha'];
var _0x1382d3=0x0;

}else _0x1382d3=0x19;
this['roundRect'](this['pos']['x']-_0x1382d3,this['pos']['y'],this['size']['x']+0x1d,this['size']['y'],0x10,this['bubbleLeft']);
ig['game']['setTextStyle'](this['font'],'#222','left');
ig['game']['drawTextMultiLines'](this['texts'],this['textX']-_0x1382d3,this['pos']['y']+this['padding']+0.8*this['fontSize'],this['lineHeight']);

}_0x317a57['restore']();

},'roundRect':function(_0x3d9443,_0xcec6e5,_0x4a0e5c,_0x1d4e77,_0x41d7a0,_0xd1a818){
var _0x33dadf=ig['system']['context'];
_0x33dadf['beginPath']();
_0x33dadf['moveTo'](_0x3d9443+_0x41d7a0,_0xcec6e5);
_0x33dadf['lineTo'](_0x3d9443+_0x4a0e5c-_0x41d7a0,_0xcec6e5);
_0x33dadf['quadraticCurveTo'](_0x3d9443+_0x4a0e5c,_0xcec6e5,_0x3d9443+_0x4a0e5c,_0xcec6e5+_0x41d7a0);
_0xd1a818?(_0x33dadf['lineTo'](_0x3d9443+_0x4a0e5c,_0xcec6e5+_0x1d4e77-_0x41d7a0),_0x33dadf['quadraticCurveTo'](_0x3d9443+_0x4a0e5c,_0xcec6e5+_0x1d4e77,_0x3d9443+_0x4a0e5c-_0x41d7a0,_0xcec6e5+_0x1d4e77),_0x33dadf['lineTo'](_0x3d9443,_0xcec6e5+_0x1d4e77),_0x33dadf['fillStyle']='#ccc'):(_0x33dadf['lineTo'](_0x3d9443+_0x4a0e5c,_0xcec6e5+_0x1d4e77),_0x33dadf['lineTo'](_0x3d9443+_0x41d7a0,_0xcec6e5+_0x1d4e77),_0x33dadf['quadraticCurveTo'](_0x3d9443,_0xcec6e5+_0x1d4e77,_0x3d9443,_0xcec6e5+_0x1d4e77-_0x41d7a0),_0x33dadf['fillStyle']='#00A6DE');
_0x33dadf['lineTo'](_0x3d9443,_0xcec6e5+_0x41d7a0);
_0x33dadf['quadraticCurveTo'](_0x3d9443,_0xcec6e5,_0x3d9443+_0x41d7a0,_0xcec6e5);
_0x33dadf['closePath']();
_0x33dadf['fill']();

},'generateLines':function(_0x46e9c6){
_0x46e9c6=_0x46e9c6['split']('\x0a');
for(var _0x4521a5=0x0,_0x1e4494=_0x46e9c6['length'];
_0x4521a5<_0x1e4494;
_0x4521a5++){
var _0x223a8c=this['wrapText'](_0x46e9c6[_0x4521a5],this['maxTextWidth']);
this['texts']=this['texts']['concat'](_0x223a8c);

}
},'wrapText':function(_0x1a4bb5,_0x1610dd){
var _0x56fe81=_0x1a4bb5['split']('\x20'),_0x86daa7='',_0x30ebaf=[],_0x28abf7='',_0x279b6c,_0x106a07=ig['system']['context'];
_0x106a07['font']=this['font'];
for(var _0x276df5=0x0;
_0x276df5<_0x56fe81['length'];
_0x276df5++)_0x28abf7=_0x86daa7+_0x56fe81[_0x276df5]+'\x20',_0x279b6c=_0x106a07['measureText'](_0x28abf7),_0x279b6c=_0x279b6c['width'],_0x279b6c>_0x1610dd?(_0x30ebaf['push'](_0x86daa7),_0x86daa7=_0x56fe81[_0x276df5]+'\x20'):_0x86daa7=_0x28abf7;
_0x30ebaf['push'](_0x86daa7);
return _0x30ebaf;

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.text-messaging')['requires']('game.entities.controllers.text-messaging')['defines'](function(){
LevelTextMessaging={
'entities':[{
'type':'EntityTextMessagingController','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.nimpact','plugins.fullscreen','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.entities.ui.fade','game.entities.nentities.base-entity','game.entities.ui.cover','game.entities.ui.popup-appearance','game.entities.input','game.levels.opening','game.levels.menu','game.levels.game','game.levels.change-appearance','game.levels.text-messaging')['defines'](function(){
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['$$_$']+_['_$']+_['$$__']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'.\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['__$']+_['__$']+_['$$$']+_['$$$$']+'(\x5c\x22\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)<'+_['___']+'){
\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'!=\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'){
'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+(![]+'')[_['_$_']]+_['_$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'(\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['$__']+_['___']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['$__']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+'\x5c'+_['__$']+_['$$$']+_['__$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+'...\x5c\x22);
$(\x5c\x22#'+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c\x22).\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'();
'+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+_['$$__']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$_$']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+');

}
}'+'\x22')())();
MyGame=ig['Game']['extend']({
'name':'MJS-married-to-a-prince','version':'4.1','sessionData':{

},'io':null,'paused':![],'tweens':null,'scene':0x1,'layers':{
'BASE':0x0,'POPUP':0x64,'POPUP2':0xc8
},'bgImages':{
'Classroom':new ig['Image']('media/graphics/game/backgrounds/classroom.png'),'School\x20Hallway':new ig['Image']('media/graphics/game/backgrounds/school-hallway.png'),'Car\x20Interior':new ig['Image']('media/graphics/game/backgrounds/car-interior.png'),'Dining\x20Room':new ig['Image']('media/graphics/game/backgrounds/dining-room.png'),'Bedroom,\x20Main':new ig['Image']('media/graphics/game/backgrounds/player-bedroom.png'),'Mobile\x20Phone,\x20Messages':new ig['Image']('media/graphics/game/backgrounds/text-messages.png'),'Bedroom':new ig['Image']('media/graphics/game/backgrounds/bedroom.png'),'Living\x20Room':new ig['Image']('media/graphics/game/backgrounds/living-room.png'),'City\x20Street':new ig['Image']('media/graphics/game/backgrounds/city-street.png'),'Faculty\x20Room':new ig['Image']('media/graphics/game/backgrounds/faculty-room.png')
},'backImage':new ig['Image']('media/graphics/game/ui/character-back.png'),'optionImage':new ig['Image']('media/graphics/game/ui/option.png'),'characters':{
'Mia':{
'Neutral':new ig['Image']('media/graphics/game/characters/mia-neutral.png'),'Neutral1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-neutral.png'),'Neutral2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-neutral.png'),'Smiling':new ig['Image']('media/graphics/game/characters/mia-smiling.png'),'Smiling1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-smiling.png'),'Smiling2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-smiling.png'),'Yawning':new ig['Image']('media/graphics/game/characters/mia-yawning.png'),'Yawning1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-yawning.png'),'Yawning2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-yawning.png'),'Thinking':new ig['Image']('media/graphics/game/characters/mia-thinking.png'),'Thinking1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-thinking.png'),'Thinking2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-thinking.png'),'Worried':new ig['Image']('media/graphics/game/characters/mia-worried.png'),'Worried1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-worried.png'),'Worried2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-worried.png'),'Crying':new ig['Image']('media/graphics/game/characters/mia-crying.png'),'Crying1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-crying.png'),'Crying2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-crying.png'),'Angry':new ig['Image']('media/graphics/game/characters/mia-angry.png'),'Angry1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-angry.png'),'Angry2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-angry.png'),'Shock':new ig['Image']('media/graphics/game/characters/mia-shock.png'),'Shock1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-shock.png'),'Shock2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-shock.png'),'Sigh':new ig['Image']('media/graphics/game/characters/mia-sigh.png'),'Sigh1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-sigh.png'),'Sigh2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-sigh.png'),'Blushing':new ig['Image']('media/graphics/game/characters/mia-blushing.png'),'Blushing1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-blushing.png'),'Blushing2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-blushing.png'),'Annoyed':new ig['Image']('media/graphics/game/characters/mia-angry.png'),'Annoyed1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-angry.png'),'Annoyed2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-angry.png'),'Surprised':new ig['Image']('media/graphics/game/characters/mia-yawning.png'),'Surprised1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-yawning.png'),'Surprised2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-yawning.png'),'Serious':new ig['Image']('media/graphics/game/characters/mia-angry.png'),'Serious1':new ig['Image']('media/graphics/game/characters/change-appearance/mia-casual-angry.png'),'Serious2':new ig['Image']('media/graphics/game/characters/change-appearance/mia-chic-angry.png')
},'Chance':{
'Neutral':new ig['Image']('media/graphics/game/characters/chance-neutral.png'),'Neutral2':new ig['Image']('media/graphics/game/characters/chance-shirtless-neutral.png'),'Angry':new ig['Image']('media/graphics/game/characters/chance-angry.png'),'Angry2':new ig['Image']('media/graphics/game/characters/chance-shirtless-angry.png'),'Sigh':new ig['Image']('media/graphics/game/characters/chance-sigh.png'),'Sigh2':new ig['Image']('media/graphics/game/characters/chance-shirtless-sigh.png'),'Annoyed':new ig['Image']('media/graphics/game/characters/chance-annoyed.png'),'Annoyed2':new ig['Image']('media/graphics/game/characters/chance-shirtless-annoyed.png'),'Surprised':new ig['Image']('media/graphics/game/characters/chance-sigh.png'),'Surprised2':new ig['Image']('media/graphics/game/characters/chance-shirtless-sigh.png'),'Smiling':new ig['Image']('media/graphics/game/characters/chance-smiling.png'),'Smiling2':new ig['Image']('media/graphics/game/characters/chance-shirtless-smiling.png')
},'Lisa':{
'Neutral':new ig['Image']('media/graphics/game/characters/lisa-neutral.png'),'Smiling':new ig['Image']('media/graphics/game/characters/lisa-smiling.png'),'Thinking':new ig['Image']('media/graphics/game/characters/lisa-thinking.png'),'Surprised':new ig['Image']('media/graphics/game/characters/lisa-surprised.png'),'Shy':new ig['Image']('media/graphics/game/characters/lisa-shy.png'),'Proud':new ig['Image']('media/graphics/game/characters/lisa-proud.png'),'Worried':new ig['Image']('media/graphics/game/characters/lisa-surprised.png'),'Annoyed':new ig['Image']('media/graphics/game/characters/lisa-thinking.png'),'Sigh':new ig['Image']('media/graphics/game/characters/lisa-thinking.png'),'Angry':new ig['Image']('media/graphics/game/characters/lisa-surprised.png')
},'Mom':{
'Neutral':new ig['Image']('media/graphics/game/characters/mom-neutral.png'),'Smiling':new ig['Image']('media/graphics/game/characters/mom-smiling.png'),'Sigh':new ig['Image']('media/graphics/game/characters/mom-sigh.png')
},'Queen\x20Elizabeth':{
'Smiling':new ig['Image']('media/graphics/game/characters/queen-smiling.png'),'Serious':new ig['Image']('media/graphics/game/characters/queen-serious.png')
},'Faith':{
'Neutral':new ig['Image']('media/graphics/game/characters/faith.png')
}
},'characterAnims':{

},'mainCharacter':'Mia','dataMap1':{
'bgs':['Black','Classroom','School\x20Hallway','Car\x20Interior','Dining\x20Room','Bedroom,\x20Main','Mobile\x20Phone,\x20Messages','Bedroom','Living\x20Room'],'characters':['MainCharacter','Chance','Lisa','Mom','Queen\x20Elizabeth','Professor','???','Student\x201','Student\x202','News\x20Anchor','Bully\x201','Bully\x202','Faith'],'emo':['Neutral','Smiling','Yawning','Thinking','Worried','Crying','Angry','Shock','Sigh','Blushing','None','Annoyed','Surprised','Shy','Serious','Proud'],'anim':['Smilling','Crying','Blinking'],'sfx':['Thud','Cheering','TV\x20White\x20Noise','Helicopter\x20Sounds','Cheering\x20and\x20Camera\x20Shutter','Knocking','Door\x20Sliding\x20Open','School\x20Bell','Steps','Crash','Handbreak','Car\x20Door\x20Slam','Car\x20Door\x20Closing','Engine\x20Starting','Car\x20Moving','Steps\x20on\x20Wood','Tapping','Alarm','Birds\x20Chirping'],'bgm':['Peaceful','Dramatic']
},'dataMap2':{
'bgs':['Black','Classroom','School\x20Hallway','Car\x20Interior','Dining\x20Room','Bedroom,\x20Main','Mobile\x20Phone,\x20Messages','Bedroom','Living\x20Room','City\x20Street','Faculty\x20Room'],'characters':['MainCharacter','Chance','Lisa','Mom','Queen\x20Elizabeth','Professor','???','Student\x201','Student\x202','News\x20Anchor','Bully\x201','Bully\x202','Faith','Royal\x20Guard'],'emo':['Neutral','Smiling','Yawning','Thinking','Worried','Crying','Angry','Shock','Sigh','Blushing','None','Annoyed','Surprised','Shy','Serious','Proud','Glare'],'anim':['Smilling','Crying','Blinking'],'sfx':['Thud','Cheering','TV\x20White\x20Noise','Helicopter\x20Sounds','Cheering\x20and\x20Camera\x20Shutter','Knocking','Door\x20Sliding\x20Open','School\x20Bell','Steps','Crash','Handbreak','Car\x20Door\x20Slam','Car\x20Door\x20Closing','Engine\x20Starting','Car\x20Moving','Steps\x20on\x20Wood','Tapping','Alarm','Birds\x20Chirping','Page\x20Flipping','Clock\x20Tick','Chatter'],'bgm':['Peaceful','Dramatic']
},'dataMap3':{
'bgs':['Black','Classroom','School\x20Hallway','Car\x20Interior','Dining\x20Room','Bedroom,\x20Main','Mobile\x20Phone,\x20Messages','Bedroom','Living\x20Room','City\x20Street','Faculty\x20Room'],'characters':['MainCharacter','Chance','Lisa','Mom','Queen\x20Elizabeth','Professor','???','Student\x201','Student\x202','News\x20Anchor','Bully\x201','Bully\x202','Faith','Royal\x20Guard'],'emo':['Neutral','Smiling','Yawning','Thinking','Worried','Crying','Angry','Shock','Sigh','Blushing','None','Annoyed','Surprised','Shy','Serious','Proud','Glare','Neutral2','Angry2','Sigh2','Annoyed2','Surprised2','Smiling2'],'anim':['Smilling','Crying','Blinking'],'sfx':['Thud','Cheering','TV\x20White\x20Noise','Helicopter\x20Sounds','Cheering\x20and\x20Camera\x20Shutter','Knocking','Door\x20Sliding\x20Open','School\x20Bell','Steps','Crash','Handbreak','Car\x20Door\x20Slam','Car\x20Door\x20Closing','Engine\x20Starting','Car\x20Moving','Steps\x20on\x20Wood','Tapping','Alarm','Birds\x20Chirping','Page\x20Flipping','Clock\x20Tick','Chatter'],'bgm':['Peaceful','Dramatic']
},'cName':'','vName':'','currentLayer':0x0,'savedCurrentLayer':0x0,'storyID':0x0,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['currentLayer']=this['layers']['BASE'];
this['isMobile']=ig['ua']['mobile'];
this['spawnEntity'](EntityPointerSelector,0x0,0x0);
this['setupStory'](0x0);
this['showCName']=!![];
this['centerX']=ig['system']['width']/0x2;
this['centerY']=ig['system']['height']/0x2;
this['cName']=this['load']('cName');
if(this['cName']=='')this['cName']=this['mainCharacter'];
this['nameInput']=this['spawnEntity'](EntityInput,-0x3e8,-0x3e8,{
'name':'name'
});
ig['soundHandler']['sfxPlayer']['volume'](ig['game']['load']('sound'));
ig['soundHandler']['bgmPlayer']['volume'](ig['game']['load']('music'));
this['unlockCosts']=this['load']('unlockCosts');
this['unlockCosts2']=this['load']('unlockCosts2');
this['health']=this['load']('health');
this['wealth']=this['load']('wealth');
this['maxScenes']=this['load']('maxScenes');
this['finalize']();

},'setupStory':function(_0xf85854){
this['storyID']=_0xf85854;
this['currentStory']=_STORIES[_0xf85854];
this['data']=this['currentStory']['data'];
this['endSceneNo']=this['currentStory']['endSceneNo'];
switch(this['storyID']){
case 0x0:ig['game']['dataMap']=ig['game']['dataMap1'];
break;
case 0x1:ig['game']['dataMap']=ig['game']['dataMap2'];
break;
case 0x2:ig['game']['dataMap']=ig['game']['dataMap3'];
break;
case 0x3:ig['game']['dataMap']=ig['game']['dataMap3'];
break;

}
},'updateHearts':function(_0x77a550){
this['health']+=_0x77a550;
this['save']('health',this['health']);

},'updateDiamond':function(_0x4564b5){
this['wealth']+=_0x4564b5;
this['save']('wealth',this['wealth']);

},'updateScene':function(_0x23d80e,_0x4c3534){
ig['game']['scene']=_0x23d80e;
var _0x4d141f=this['load']('scenes');
_0x4d141f[this['storyID']]=_0x23d80e;
this['save']('scenes',_0x4d141f);
if(_0x4c3534){
ig['game']['save']('nextScene',_0x4c3534);

}var _0xfc68c3=this['maxScenes'][this['storyID']];
if(_0x23d80e>_0xfc68c3){
this['maxScenes'][this['storyID']]=_0x23d80e;
this['save']('maxScenes',this['maxScenes']);

}
},'cheat':function(){
this['updateHearts'](0x50);

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'scenes':[0x1,0x1,0x1,0x1,0x1],'avatars':[0x0,0x0,0x0,0x0,0x0],'maxScenes':[0x0,0x0,0x0,0x0,0x0],'nextScene':0x0,'cName':'','vName':'','health':0x0,'wealth':0x0,'unlockCosts':[0x0,0x0,0x0,0x0,0xb4],'unlockCosts2':[0x0,0x0,0x0,0x0,0xf0]
};

},'resetLocalStorage':function(){
var _0x594d18=this['initData']();
for(var _0x117cd5 in _0x594d18){
this['sessionData'][_0x117cd5]=_0x594d18[_0x117cd5];

}this['storage']['set'](this['storageName'],_0x594d18);
return'Hooray!';

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0xb48018=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0xb48018,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0xb48018);

}else{
console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
}
},'finalize':function(){
if(ig['ua']['mobile']){
var _0x675c3e=ig['domHandler']['getElementById']('#play');
ig['domHandler']['attr'](_0x675c3e,'onclick','ig.soundHandler.sfxPlayer.play(\x22staticSound\x22);
ig.game.splashClick();
');
ig['domHandler']['show'](_0x675c3e);

}else{
this['start']();

}ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0xdcf3a0){
console['log'](_0xdcf3a0);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGame,LevelTextMessaging,LevelChangeAppearance]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1d7b46){
console['log'](_0x1d7b46);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['unmuteAll']();

},'fpsCount':function(){
if(!this['fpsTimer']){
this['fpsTimer']=new ig['Timer'](0x1);

}if(this['fpsTimer']&&this['fpsTimer']['delta']()<0x0){
if(this['fpsCounter']!=null){
this['fpsCounter']++;

}else{
this['fpsCounter']=0x0;

}
}else{
ig['game']['fps']=this['fpsCounter'];
this['fpsCounter']=0x0;
this['fpsTimer']['reset']();

}
},'endGame':function(){
console['log']('End\x20game');
ig['soundHandler']['bgmPlayer']['stop']();
ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...');
this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'splashClick':function(){
var _0x18e53c=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x18e53c);
ig['apiHandler']['run']('MJSFooter');
ig['apiHandler']['run']('MJSHeader');
ig['game']['start']();

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x4c8d57){
for(i=0x0;
i<_0x4c8d57['length'];
i++){
if($('#'+_0x4c8d57[i]))$('#'+_0x4c8d57[i])['show']();
if(document['getElementById'](_0x4c8d57[i]))document['getElementById'](_0x4c8d57[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x1e0ef0){
for(i=0x0;
i<_0x1e0ef0['length'];
i++){
if($('#'+_0x1e0ef0[i]))$('#'+_0x1e0ef0[i])['hide']();
if(document['getElementById'](_0x1e0ef0[i]))document['getElementById'](_0x1e0ef0[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
if(this['paused']){
this['updateWhilePaused']();
this['checkWhilePaused']();

}else{
this['parent']();
this['tweens']['update'](this['tweens']['now']());
if(ig['ua']['mobile']&&ig['soundHandler']){
ig['soundHandler']['forceLoopBGM']();

}
}
},'updateWhilePaused':function(){
for(var _0x5328f7=0x0;
_0x5328f7<this['entities']['length'];
_0x5328f7++){
if(this['entities'][_0x5328f7]['ignorePause']){
this['entities'][_0x5328f7]['update']();

}
}
},'checkWhilePaused':function(){
var _0x331d56={

};
for(var _0x3ecf9=0x0;
_0x3ecf9<this['entities']['length'];
_0x3ecf9++){
var _0x1da2bd=this['entities'][_0x3ecf9];
if(_0x1da2bd['ignorePause']){
if(_0x1da2bd['type']==ig['Entity']['TYPE']['NONE']&&_0x1da2bd['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1da2bd['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x46232d={

},_0x1eaf3e=Math['floor'](_0x1da2bd['pos']['x']/this['cellSize']),_0x50a0ce=Math['floor'](_0x1da2bd['pos']['y']/this['cellSize']),_0x452a7c=Math['floor']((_0x1da2bd['pos']['x']+_0x1da2bd['size']['x'])/this['cellSize'])+0x1,_0x1f09da=Math['floor']((_0x1da2bd['pos']['y']+_0x1da2bd['size']['y'])/this['cellSize'])+0x1;
for(var _0x55875d=_0x1eaf3e;
_0x55875d<_0x452a7c;
_0x55875d++){
for(var _0x1cc506=_0x50a0ce;
_0x1cc506<_0x1f09da;
_0x1cc506++){
if(!_0x331d56[_0x55875d]){
_0x331d56[_0x55875d]={

};
_0x331d56[_0x55875d][_0x1cc506]=[_0x1da2bd];

}else if(!_0x331d56[_0x55875d][_0x1cc506]){
_0x331d56[_0x55875d][_0x1cc506]=[_0x1da2bd];

}else{
var _0x42db5b=_0x331d56[_0x55875d][_0x1cc506];
for(var _0x46c94b=0x0;
_0x46c94b<_0x42db5b['length'];
_0x46c94b++){
if(_0x1da2bd['touches'](_0x42db5b[_0x46c94b])&&!_0x46232d[_0x42db5b[_0x46c94b]['id']]){
_0x46232d[_0x42db5b[_0x46c94b]['id']]=!![];
ig['Entity']['checkPair'](_0x1da2bd,_0x42db5b[_0x46c94b]);

}
}_0x42db5b['push'](_0x1da2bd);

}
}
}
}
}
},'draw':function(){
this['parent']();
this['dctf']();

},'dctf':function(){
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x17f0ca,_0x5888d7,_0x1833ba){
var _0x551d3a=_0x17f0ca['canvas'];
_0x17f0ca['clearRect'](0x0,0x0,_0x5888d7,_0x1833ba);
_0x551d3a['style']['display']='none';
_0x551d3a['offsetHeight'];
_0x551d3a['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['globalAlpha']=0.35;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width']/0x4,ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
if(this['debug']&&this['debug']['length']>0x0){
for(i=0x0;
i<this['debug']['length'];
i++){
ig['system']['context']['font']='10px\x20Arial';
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
}
}
}
},'debugCL':function(_0x58f5a6){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x58f5a6);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x58f5a6);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x58f5a6);

}this['debugLine']++;

}console['log'](_0x58f5a6);

},'debugEnable':function(){
if(ig['input']['pressed']('click')){
this['debugEnableTimer']=new ig['Timer'](0x2);

}if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0){
if(ig['input']['released']('click')){
this['debugEnableTimer']=null;

}
}else if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0){
this['debugEnableTimer']=null;
if(this['viewDebug']){
this['viewDebug']=![];

}else{
this['viewDebug']=!![];

}
}
},'wrapText':function(_0x1dd7e3,_0x5726d2,_0x185e4e){
var _0x5fbe92=_0x1dd7e3['split']('\x20');
var _0x3fd291='';
var _0x5edf4d=[];
var _0xe9addd='';
var _0x5c02c7;
var _0x1898fb=0x0;
ig['system']['context']['font']=_0x185e4e;
for(var _0x23a813=0x0;
_0x23a813<_0x5fbe92['length'];
_0x23a813++){
_0xe9addd=_0x3fd291+_0x5fbe92[_0x23a813]+'\x20';
_0x5c02c7=ig['system']['context']['measureText'](_0xe9addd);
_0x1898fb=_0x5c02c7['width'];
if(_0x1898fb>_0x5726d2){
_0x5edf4d['push'](_0x3fd291);
_0x3fd291=_0x5fbe92[_0x23a813]+'\x20';

}else{
_0x3fd291=_0xe9addd;

}
}_0x5edf4d['push'](_0x3fd291);
return _0x5edf4d;

},'drawBlackOverlay':function(){
ig['system']['context']['fillStyle']='rgba(0,0,0,0.75)';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'setTextStyle':function(_0x45c207,_0x396416,_0x2f71e0){
ig['system']['context']['textBaseline']='alphabetic';
ig['system']['context']['font']=_0x45c207;
ig['system']['context']['fillStyle']=_0x396416;
ig['system']['context']['textAlign']=_0x2f71e0;

},'setStrokeStyle':function(_0x299de1,_0x520000){
ig['system']['context']['strokeStyle']=_0x299de1;
ig['system']['context']['lineWidth']=_0x520000;
ig['system']['context']['lineJoin']='round';

},'drawTextStrokeMultiLines':function(_0x22d9f6,_0x5ae3d4,_0x54ecb4,_0x31d00f){
for(var _0x221f01=0x0;
_0x221f01<_0x22d9f6['length'];
_0x221f01++){
ig['game']['drawTextStroke'](_0x22d9f6[_0x221f01],_0x5ae3d4,_0x54ecb4+_0x221f01*_0x31d00f);

}
},'drawTextMultiLines':function(_0x42f1d8,_0x2f110a,_0x59446b,_0x2c094b){
for(var _0x476905=0x0;
_0x476905<_0x42f1d8['length'];
_0x476905++){
ig['system']['context']['fillText'](_0x42f1d8[_0x476905],_0x2f110a,_0x59446b+_0x476905*_0x2c094b);

}
},'drawTextStroke':function(_0x3e397f,_0x38b810,_0x5bbfbc){
ig['system']['context']['strokeText'](_0x3e397f,_0x38b810,_0x5bbfbc);
ig['system']['context']['fillText'](_0x3e397f,_0x38b810,_0x5bbfbc);

},'drawTextShadow':function(_0x3c1443,_0x102acd,_0x17f51e){
ig['system']['context']['fillText'](_0x3c1443,_0x102acd,_0x17f51e);
ig['system']['context']['fillStyle']='rgba(0,0,0,0.8)';
ig['system']['context']['fillText'](_0x3c1443,_0x102acd+0x3,_0x17f51e+0x3);

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x10e71f=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x10e71f,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x10e71f,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

}ig['soundHandler']=null;
ig['soundHandler']=new ig['SoundHandler']();
ig['sizeHandler']['reorient']();
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'!'+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+',\x5c\x22'+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['$$$_']+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+_['$$_$']+'\x5c\x22!='+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['$$$_']+_['_$']+_['$$$$']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'&&('+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+_['__']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+_['$$$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

},'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

},'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

}),\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'('+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+');
'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'(\x5c'+_['__$']+_['$$_']+_['$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$$_']+','+_['_$']+'=\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.$(\x5c\x22'+_['$$__']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c\x22),\x5c'+_['__$']+_['$_$']+_['$$_']+'='+_['___']+';
\x5c'+_['__$']+_['$_$']+_['$$_']+'<'+_['_$']+'.'+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$__']+_['$$$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+';
\x5c'+_['__$']+_['$_$']+_['$$_']+'++)'+_['$$$_']+'='+_['_$']+'[\x5c'+_['__$']+_['$_$']+_['$$_']+'].\x5c'+_['__$']+_['$__']+_['$$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22'+_['_$_']+_['$$_$']+'\x5c\x22),\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'('+_['$$$_']+')
}();
'+'\x22')())();

});


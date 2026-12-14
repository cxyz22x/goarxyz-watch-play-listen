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
'Loading':'Loading','LogoLine1':'Some\x20text\x20here','LogoLine2':'','LogoLine3':'none','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'Settings':'SETTINGS','On':'ON','Off':'OFF','WellDone':'WELL\x20DONE!','Score':'SCORE','BestScore':'BEST\x20SCORE','WordNotFound':'Word\x20not\x20found\x20in\x20the\x20list','GameOver':'GAME\x20OVER','HiddenWord':'Hidden\x20Word','GiveUp':'GIVE\x20UP','Instruction':'INSTRUCTIONS','Instructions':[['Guess\x20the\x20hidden\x20word\x20in\x206\x20tries.'],['Type\x20a\x20valid\x20word\x20then\x20press\x20\x22Enter\x22.','Letters\x20can\x20be\x20repeated.'],['The\x20letters\x20of\x20your\x20answers\x20will\x20be\x20highlighted','based\x20on\x20the\x20hidden\x20word.']],'NotInWord':'Not\x20found\x20in\x20the\x20hidden\x20word','InWordWrongOrder':'Correct\x20letter\x20but\x20wrong\x20order','InwordCorrectOrder':'Correct\x20letters\x20and\x20order'
},'Results':{
'Title':'High\x20score'
}
},_PUZZLE_WORDS='adult\x20after\x20again\x20agent\x20agree\x20ahead\x20alarm\x20album\x20alert\x20alike\x20alive\x20allow\x20alone\x20along\x20alter\x20among\x20anger\x20angle\x20angry\x20apart\x20apple\x20apply\x20arena\x20argue\x20arise\x20array\x20aside\x20asset\x20audio\x20audit\x20avoid\x20award\x20aware\x20badly\x20baker\x20bases\x20basic\x20basis\x20beach\x20began\x20begin\x20begun\x20being\x20below\x20bench\x20billy\x20birth\x20black\x20blame\x20blind\x20block\x20blood\x20board\x20boost\x20booth\x20bound\x20brain\x20brand\x20bread\x20break\x20breed\x20brief\x20bring\x20broad\x20broke\x20brown\x20build\x20built\x20buyer\x20cable\x20calif\x20carry\x20catch\x20cause\x20chain\x20chair\x20chart\x20chase\x20cheap\x20check\x20chest\x20chief\x20child\x20china\x20chose\x20civil\x20claim\x20class\x20clean\x20clear\x20click\x20clock\x20close\x20coach\x20coast\x20could\x20count\x20court\x20cover\x20craft\x20crash\x20cream\x20crime\x20cross\x20crowd\x20crown\x20curve\x20cycle\x20daily\x20dance\x20dated\x20dealt\x20death\x20debut\x20delay\x20depth\x20doing\x20doubt\x20dozen\x20draft\x20drama\x20drawn\x20dream\x20dress\x20drill\x20drink\x20drive\x20drove\x20dying\x20eager\x20early\x20earth\x20eight\x20elite\x20empty\x20enemy\x20enjoy\x20enter\x20entry\x20equal\x20error\x20event\x20every\x20exact\x20exist\x20extra\x20faith\x20false\x20fault\x20fiber\x20field\x20fifth\x20fifty\x20fight\x20final\x20first\x20fixed\x20flash\x20fleet\x20floor\x20fluid\x20focus\x20force\x20forth\x20forty\x20forum\x20found\x20frame\x20frank\x20fraud\x20fresh\x20front\x20fruit\x20fully\x20funny\x20giant\x20given\x20glass\x20globe\x20going\x20grace\x20grade\x20grand\x20grant\x20grass\x20great\x20green\x20gross\x20group\x20grown\x20guard\x20guess\x20guest\x20guide\x20happy\x20harry\x20heart\x20heavy\x20hence\x20henry\x20horse\x20hotel\x20house\x20human\x20ideal\x20image\x20index\x20inner\x20input\x20issue\x20japan\x20jimmy\x20joint\x20jones\x20judge\x20known\x20label\x20large\x20laser\x20later\x20laugh\x20layer\x20learn\x20lease\x20least\x20leave\x20legal\x20level\x20lewis\x20light\x20limit\x20links\x20lives\x20local\x20logic\x20loose\x20lower\x20lucky\x20lunch\x20lying\x20magic\x20major\x20maker\x20march\x20maria\x20match\x20maybe\x20mayor\x20meant\x20media\x20metal\x20might\x20minor\x20minus\x20mixed\x20model\x20money\x20month\x20moral\x20motor\x20mount\x20mouse\x20mouth\x20movie\x20music\x20needs\x20never\x20newly\x20night\x20noise\x20north\x20noted\x20novel\x20nurse\x20occur\x20ocean\x20offer\x20often\x20order\x20other\x20ought\x20paint\x20panel\x20paper\x20party\x20peace\x20peter\x20phase\x20phone\x20photo\x20piece\x20pilot\x20pitch\x20place\x20plain\x20plane\x20plant\x20plate\x20point\x20pound\x20power\x20press\x20price\x20pride\x20prime\x20print\x20prior\x20prize\x20proof\x20proud\x20prove\x20queen\x20quick\x20quiet\x20quite\x20radio\x20raise\x20range\x20rapid\x20ratio\x20reach\x20ready\x20refer\x20right\x20rival\x20river\x20robin\x20roger\x20roman\x20rough\x20round\x20route\x20royal\x20rural\x20scale\x20scene\x20scope\x20score\x20sense\x20serve\x20seven\x20shall\x20shape\x20share\x20sharp\x20sheet\x20shelf\x20shell\x20shift\x20shirt\x20shock\x20shoot\x20short\x20shown\x20sight\x20since\x20sixth\x20sixty\x20sized\x20skill\x20sleep\x20slide\x20small\x20smart\x20smile\x20smith\x20smoke\x20solid\x20solve\x20sorry\x20sound\x20south\x20space\x20spare\x20speak\x20speed\x20spend\x20spent\x20spice\x20split\x20spoke\x20sport\x20staff\x20stage\x20stake\x20stand\x20start\x20state\x20steam\x20steel\x20stick\x20still\x20stock\x20stone\x20stood\x20store\x20storm\x20story\x20strip\x20stuck\x20study\x20stuff\x20style\x20sugar\x20suite\x20super\x20sweet\x20table\x20taken\x20taste\x20taxes\x20teach\x20teeth\x20terry\x20texas\x20thank\x20theft\x20their\x20theme\x20there\x20these\x20thick\x20thing\x20think\x20third\x20those\x20three\x20threw\x20throw\x20tight\x20times\x20tired\x20title\x20today\x20topic\x20total\x20touch\x20tough\x20tower\x20track\x20trade\x20train\x20treat\x20trend\x20trial\x20tried\x20tries\x20truck\x20truly\x20trust\x20truth\x20twice\x20under\x20undue\x20union\x20unity\x20until\x20upper\x20upset\x20urban\x20usage\x20usual\x20valid\x20value\x20video\x20virus\x20visit\x20vital\x20voice\x20waste\x20watch\x20water\x20wheel\x20where\x20which\x20while\x20white\x20whole\x20whose\x20woman\x20women\x20world\x20worry\x20worse\x20worst\x20worth\x20would\x20wound\x20write\x20wrong\x20wrote\x20yield\x20young\x20youth'['split']('\x20'),_WORDS='aahed\x20aalii\x20aargh\x20aarti\x20abaca\x20abaci\x20aback\x20abacs\x20abaft\x20abaka\x20abamp\x20aband\x20abase\x20abash\x20abask\x20abate\x20abaya\x20abbas\x20abbed\x20abbes\x20abbey\x20abbot\x20abcee\x20abeam\x20abear\x20abele\x20abets\x20abhor\x20abide\x20abies\x20abled\x20abler\x20ables\x20ablet\x20ablow\x20abmho\x20abode\x20abohm\x20aboil\x20aboma\x20aboon\x20abord\x20abore\x20abort\x20about\x20above\x20abram\x20abray\x20abrim\x20abrin\x20abris\x20absey\x20absit\x20abuna\x20abune\x20abuse\x20abuts\x20abuzz\x20abyes\x20abysm\x20abyss\x20acais\x20acari\x20accas\x20accoy\x20acerb\x20acers\x20aceta\x20ached\x20aches\x20achoo\x20acids\x20acidy\x20acing\x20acini\x20ackee\x20acker\x20acmes\x20acmic\x20acned\x20acnes\x20acock\x20acold\x20acorn\x20acred\x20acres\x20acrid\x20acted\x20actin\x20acton\x20actor\x20acute\x20acyls\x20adage\x20adapt\x20adaws\x20adays\x20addax\x20added\x20adder\x20addio\x20addle\x20adeem\x20adept\x20adhan\x20adieu\x20adios\x20adits\x20adman\x20admen\x20admin\x20admit\x20admix\x20adobe\x20adobo\x20adopt\x20adore\x20adorn\x20adown\x20adoze\x20adrad\x20adred\x20adsum\x20aduki\x20adult\x20adunc\x20adust\x20advew\x20adyta\x20adzed\x20adzes\x20aecia\x20aedes\x20aegis\x20aeons\x20aerie\x20aeros\x20aesir\x20afald\x20afara\x20afars\x20afear\x20affix\x20afire\x20aflaj\x20afoot\x20afore\x20afoul\x20afrit\x20afros\x20after\x20again\x20agama\x20agami\x20agape\x20agars\x20agast\x20agate\x20agave\x20agaze\x20agene\x20agent\x20agers\x20agger\x20aggie\x20aggri\x20aggro\x20aggry\x20aghas\x20agila\x20agile\x20aging\x20agios\x20agism\x20agist\x20agita\x20aglee\x20aglet\x20agley\x20agloo\x20aglow\x20aglus\x20agmas\x20agoge\x20agone\x20agons\x20agony\x20agood\x20agora\x20agree\x20agria\x20agrin\x20agued\x20agues\x20aguti\x20ahead\x20aheap\x20ahent\x20ahigh\x20ahind\x20ahing\x20ahint\x20ahold\x20ahull\x20ahuru\x20aided\x20aider\x20aides\x20aidoi\x20aidos\x20aiery\x20aigas\x20ailed\x20aimed\x20aimer\x20ainee\x20ainga\x20aioli\x20aired\x20airer\x20airns\x20airth\x20airts\x20aisle\x20aitch\x20aitus\x20aiver\x20aizle\x20ajiva\x20ajuga\x20ajwan\x20akees\x20akela\x20akene\x20aking\x20akita\x20akkas\x20alaap\x20alack\x20alamo\x20aland\x20alane\x20alang\x20alans\x20alant\x20alapa\x20alaps\x20alarm\x20alary\x20alate\x20alays\x20albas\x20albee\x20album\x20alcid\x20alcos\x20aldea\x20alder\x20aldol\x20aleck\x20alecs\x20alefs\x20aleft\x20aleph\x20alert\x20alews\x20aleye\x20alfas\x20algae\x20algal\x20algas\x20algid\x20algin\x20algor\x20algum\x20alias\x20alibi\x20alien\x20alifs\x20align\x20alike\x20aline\x20alist\x20alive\x20aliya\x20alkie\x20alkos\x20alkyd\x20alkyl\x20allay\x20allee\x20allel\x20alley\x20allis\x20allod\x20allot\x20allow\x20alloy\x20allyl\x20almah\x20almas\x20almeh\x20almes\x20almud\x20almug\x20alods\x20aloed\x20aloes\x20aloft\x20aloha\x20aloin\x20alone\x20along\x20aloof\x20aloud\x20alowe\x20alpha\x20altar\x20alter\x20altho\x20altos\x20alula\x20alums\x20alure\x20alway\x20amahs\x20amain\x20amass\x20amate\x20amaut\x20amaze\x20amban\x20amber\x20ambit\x20amble\x20ambos\x20ambry\x20ameba\x20ameer\x20amend\x20amene\x20amens\x20ament\x20amias\x20amice\x20amici\x20amide\x20amido\x20amids\x20amies\x20amiga\x20amigo\x20amine\x20amino\x20amins\x20amirs\x20amiss\x20amity\x20amlas\x20amman\x20ammon\x20ammos\x20amnia\x20amnic\x20amnio\x20amoks\x20amole\x20among\x20amort\x20amour\x20amove\x20amowt\x20amped\x20ample\x20amply\x20ampul\x20amrit\x20amuck\x20amuse\x20amyls\x20anana\x20anata\x20ancho\x20ancle\x20ancon\x20andro\x20anear\x20anele\x20anent\x20angas\x20angel\x20anger\x20angle\x20anglo\x20angry\x20angst\x20anigh\x20anile\x20anils\x20anima\x20anime\x20animi\x20anion\x20anise\x20anker\x20ankhs\x20ankle\x20ankus\x20anlas\x20annal\x20annas\x20annat\x20annex\x20annoy\x20annul\x20anoas\x20anode\x20anole\x20anomy\x20ansae\x20antae\x20antar\x20antas\x20anted\x20antes\x20antic\x20antis\x20antra\x20antre\x20antsy\x20anvil\x20anyon\x20aorta\x20apace\x20apage\x20apaid\x20apart\x20apayd\x20apays\x20apeak\x20apeek\x20apers\x20apert\x20apery\x20apgar\x20aphid\x20aphis\x20apian\x20aping\x20apiol\x20apish\x20apism\x20apnea\x20apode\x20apods\x20apoop\x20aport\x20appal\x20appay\x20appel\x20apple\x20apply\x20appro\x20appui\x20appuy\x20apres\x20apron\x20apses\x20apsis\x20apsos\x20apted\x20apter\x20aptly\x20aquae\x20aquas\x20araba\x20araks\x20arame\x20arars\x20arbas\x20arbor\x20arced\x20arcus\x20ardeb\x20ardor\x20ardri\x20aread\x20areae\x20areal\x20arear\x20areas\x20areca\x20aredd\x20arede\x20arefy\x20areic\x20arena\x20arene\x20arepa\x20arere\x20arete\x20arets\x20arett\x20argal\x20argan\x20argil\x20argle\x20argol\x20argon\x20argot\x20argue\x20argus\x20arhat\x20arias\x20ariel\x20ariki\x20arils\x20ariot\x20arise\x20arish\x20arked\x20arled\x20arles\x20armed\x20armer\x20armet\x20armil\x20armor\x20arnas\x20arnut\x20aroba\x20aroha\x20aroid\x20aroma\x20arose\x20arpas\x20arpen\x20arrah\x20arras\x20array\x20arret\x20arris\x20arrow\x20arsed\x20arses\x20arsey\x20arsis\x20arson\x20artal\x20artel\x20artic\x20artis\x20artsy\x20aruhe\x20arums\x20arval\x20arvos\x20aryls\x20asana\x20ascot\x20ascus\x20asdic\x20ashed\x20ashen\x20ashes\x20ashet\x20aside\x20asked\x20asker\x20askew\x20askoi\x20askos\x20aspen\x20asper\x20aspic\x20aspis\x20aspro\x20assai\x20assam\x20assay\x20asset\x20assez\x20assot\x20aster\x20astir\x20astun\x20asway\x20aswim\x20asyla\x20ataps\x20ataxy\x20atigi\x20atilt\x20atimy\x20atlas\x20atman\x20atmas\x20atocs\x20atoke\x20atoks\x20atoll\x20atoms\x20atomy\x20atone\x20atony\x20atopy\x20atria\x20atrip\x20attap\x20attar\x20attic\x20atuas\x20audad\x20audio\x20audit\x20auger\x20aught\x20augur\x20aulas\x20aulic\x20auloi\x20aulos\x20aumil\x20aunes\x20aunts\x20aunty\x20aurae\x20aural\x20aurar\x20auras\x20aurei\x20aures\x20auric\x20auris\x20aurum\x20autos\x20auxin\x20avail\x20avale\x20avant\x20avast\x20avels\x20avens\x20avers\x20avert\x20avgas\x20avian\x20avine\x20avion\x20avise\x20aviso\x20avize\x20avoid\x20avows\x20avyze\x20await\x20awake\x20award\x20aware\x20awarn\x20awash\x20awato\x20awave\x20aways\x20awdls\x20aweel\x20aweto\x20awful\x20awing\x20awmry\x20awned\x20awner\x20awoke\x20awols\x20awork\x20axels\x20axial\x20axile\x20axils\x20axing\x20axiom\x20axion\x20axite\x20axled\x20axles\x20axman\x20axmen\x20axoid\x20axone\x20axons\x20ayahs\x20ayelp\x20aygre\x20ayins\x20ayont\x20ayres\x20ayrie\x20azans\x20azide\x20azido\x20azine\x20azlon\x20azoic\x20azole\x20azons\x20azote\x20azoth\x20azuki\x20azure\x20azurn\x20azury\x20azygy\x20azyme\x20azyms\x20baaed\x20baals\x20babas\x20babel\x20babes\x20babka\x20baboo\x20babul\x20babus\x20bacca\x20bacco\x20baccy\x20bacha\x20bachs\x20backs\x20bacon\x20baddy\x20badge\x20badly\x20baels\x20baffs\x20baffy\x20bafts\x20bagel\x20baggy\x20baghs\x20bagie\x20bahts\x20bahut\x20bails\x20bairn\x20baith\x20baits\x20baiza\x20baize\x20bajan\x20bajra\x20bajri\x20bajus\x20baked\x20baken\x20baker\x20bakes\x20bakra\x20balas\x20balds\x20baldy\x20baled\x20baler\x20bales\x20balks\x20balky\x20bally\x20balms\x20balmy\x20baloo\x20balsa\x20balti\x20balun\x20balus\x20bambi\x20banak\x20banal\x20banco\x20bancs\x20banda\x20bandh\x20bands\x20bandy\x20baned\x20banes\x20bangs\x20bania\x20banjo\x20banks\x20banns\x20bants\x20bantu\x20banty\x20bapus\x20barbe\x20barbs\x20barby\x20barca\x20barde\x20bardo\x20bards\x20bardy\x20bared\x20barer\x20bares\x20barfs\x20barge\x20baric\x20barks\x20barky\x20barms\x20barmy\x20barns\x20barny\x20baron\x20barps\x20barra\x20barre\x20barro\x20barry\x20barye\x20basal\x20basan\x20based\x20baser\x20bases\x20basho\x20basic\x20basil\x20basin\x20basis\x20basks\x20bason\x20basse\x20bassi\x20basso\x20bassy\x20basta\x20baste\x20basti\x20basto\x20basts\x20batch\x20bated\x20bates\x20bathe\x20baths\x20batik\x20baton\x20batta\x20batts\x20battu\x20batty\x20bauds\x20bauks\x20baulk\x20baurs\x20bavin\x20bawds\x20bawdy\x20bawls\x20bawns\x20bawrs\x20bawty\x20bayed\x20bayes\x20bayle\x20bayou\x20bayts\x20bazar\x20bazoo\x20beach\x20beads\x20beady\x20beaks\x20beaky\x20beams\x20beamy\x20beano\x20beans\x20beany\x20beard\x20beare\x20bears\x20beast\x20beath\x20beats\x20beaty\x20beaus\x20beaut\x20beaux\x20bebop\x20becap\x20becke\x20becks\x20bedad\x20bedel\x20bedes\x20bedew\x20bedim\x20bedye\x20beech\x20beedi\x20beefs\x20beefy\x20beeps\x20beers\x20beery\x20beets\x20befit\x20befog\x20begad\x20began\x20begar\x20begat\x20begem\x20beget\x20begin\x20begot\x20begum\x20begun\x20beige\x20beigy\x20being\x20bekah\x20belah\x20belar\x20belay\x20belch\x20belee\x20belga\x20belie\x20belle\x20bells\x20belly\x20belon\x20below\x20belts\x20bemad\x20bemas\x20bemix\x20bemud\x20bench\x20bends\x20bendy\x20benes\x20benet\x20benis\x20benne\x20benni\x20benny\x20bento\x20bents\x20benty\x20bepat\x20beray\x20beres\x20beret\x20bergs\x20berko\x20berks\x20berme\x20berms\x20berob\x20berry\x20berth\x20beryl\x20besat\x20besaw\x20besee\x20beses\x20beset\x20besit\x20besom\x20besot\x20besti\x20bests\x20betas\x20beted\x20betel\x20betes\x20beths\x20betid\x20beton\x20betta\x20betty\x20bevel\x20bever\x20bevor\x20bevue\x20bevvy\x20bewet\x20bewig\x20bezel\x20bezes\x20bezil\x20bhaji\x20bhang\x20bhels\x20bhoot\x20bhuna\x20bhuts\x20biali\x20bialy\x20bibbs\x20bible\x20biccy\x20bicep\x20bices\x20biddy\x20bided\x20bider\x20bides\x20bidet\x20bidis\x20bidon\x20bield\x20biers\x20biffo\x20biffs\x20biffy\x20bifid\x20bigae\x20biggs\x20biggy\x20bigha\x20bight\x20bigly\x20bigos\x20bigot\x20bijou\x20biked\x20biker\x20bikes\x20bikie\x20bilbo\x20bilby\x20biled\x20biles\x20bilge\x20bilgy\x20bilks\x20bills\x20billy\x20bimah\x20bimas\x20bimbo\x20binal\x20bindi\x20binds\x20biner\x20bines\x20binge\x20bingo\x20bings\x20bingy\x20binit\x20binks\x20bints\x20biogs\x20biome\x20biont\x20biota\x20biped\x20bipod\x20birch\x20birds\x20birks\x20birle\x20birls\x20biros\x20birrs\x20birse\x20birsy\x20birth\x20bises\x20bisks\x20bison\x20biter\x20bites\x20bitos\x20bitou\x20bitsy\x20bitte\x20bitts\x20bitty\x20bivia\x20bivvy\x20bizes\x20bizzo\x20bizzy\x20blabs\x20black\x20blade\x20blads\x20blady\x20blaer\x20blaes\x20blaff\x20blags\x20blahs\x20blain\x20blame\x20blams\x20bland\x20blank\x20blare\x20blart\x20blase\x20blash\x20blast\x20blate\x20blats\x20blatt\x20blaud\x20blawn\x20blaws\x20blays\x20blaze\x20bleak\x20blear\x20bleat\x20blebs\x20bleed\x20bleep\x20blees\x20blend\x20blent\x20blert\x20bless\x20blest\x20blets\x20bleys\x20blimp\x20blimy\x20blind\x20bling\x20blini\x20blink\x20blins\x20bliny\x20blips\x20bliss\x20blist\x20blite\x20blitz\x20blive\x20bloat\x20blobs\x20block\x20blocs\x20blogs\x20bloke\x20blond\x20blood\x20bloom\x20bloop\x20blore\x20blots\x20blown\x20blows\x20blowy\x20blubs\x20blude\x20bludy\x20blued\x20bluer\x20blues\x20bluet\x20bluey\x20bluff\x20bluid\x20blume\x20blunk\x20blunt\x20blurb\x20blurs\x20blurt\x20blush\x20blype\x20boabs\x20boaks\x20board\x20boars\x20boart\x20boast\x20boats\x20bobac\x20bobak\x20bobas\x20bobby\x20bobol\x20bocca\x20bocce\x20bocci\x20boche\x20bocks\x20boded\x20bodes\x20bodge\x20bodle\x20boeps\x20boets\x20boeuf\x20boffo\x20boffs\x20bogan\x20bogey\x20boggy\x20bogie\x20bogle\x20bogus\x20bohea\x20bohos\x20boils\x20boing\x20boink\x20boite\x20boked\x20bokes\x20bokos\x20bolar\x20bolas\x20bolds\x20boles\x20bolix\x20bolls\x20bolos\x20bolts\x20bolus\x20bomas\x20bombe\x20bombo\x20bombs\x20bonce\x20bonds\x20boned\x20bones\x20boney\x20bongo\x20bongs\x20bonie\x20bonks\x20bonne\x20bonny\x20bonus\x20bonza\x20bonze\x20booby\x20boody\x20booed\x20boofy\x20boogy\x20boohs\x20books\x20booky\x20bools\x20booms\x20boomy\x20boong\x20boons\x20boord\x20boors\x20boose\x20boost\x20booth\x20boots\x20booty\x20booze\x20boozy\x20borak\x20boral\x20boras\x20borax\x20borde\x20bords\x20bored\x20boree\x20borel\x20borer\x20bores\x20borgo\x20boric\x20borks\x20borms\x20borna\x20borne\x20boron\x20borts\x20borty\x20bortz\x20bosks\x20bosky\x20bosom\x20boson\x20bossy\x20bosun\x20botas\x20botch\x20botel\x20bothy\x20botte\x20botts\x20botty\x20bouge\x20bough\x20bouks\x20boule\x20boult\x20bound\x20bouns\x20bourd\x20bourg\x20bourn\x20bouse\x20bousy\x20bouts\x20bovid\x20bowat\x20bowed\x20bowel\x20bower\x20bowes\x20bowet\x20bowie\x20bowls\x20bowne\x20bowrs\x20bowse\x20boxed\x20boxen\x20boxer\x20boxes\x20boyar\x20boyau\x20boyed\x20boyfs\x20boygs\x20boyla\x20boyos\x20boysy\x20bozos\x20braai\x20brace\x20brach\x20brack\x20bract\x20brads\x20braes\x20brags\x20braid\x20brail\x20brain\x20brake\x20braks\x20braky\x20brame\x20brand\x20brank\x20brans\x20brant\x20brash\x20brass\x20brast\x20brats\x20brava\x20brave\x20bravi\x20bravo\x20brawl\x20brawn\x20braws\x20braxy\x20brays\x20braza\x20braze\x20bread\x20break\x20bream\x20brede\x20breds\x20breed\x20breem\x20breer\x20brees\x20breid\x20breis\x20breme\x20brens\x20brent\x20brere\x20brers\x20breve\x20brews\x20breys\x20briar\x20bribe\x20brick\x20bride\x20brief\x20brier\x20bries\x20brigs\x20briks\x20brill\x20brims\x20brine\x20bring\x20brink\x20brins\x20briny\x20brios\x20brise\x20brisk\x20briss\x20brith\x20brits\x20britt\x20brize\x20broad\x20broch\x20brock\x20brods\x20brogh\x20brogs\x20broil\x20broke\x20brome\x20bromo\x20bronc\x20brond\x20brood\x20brook\x20brool\x20broom\x20broos\x20brose\x20brosy\x20broth\x20brown\x20brows\x20brugh\x20bruin\x20bruit\x20brule\x20brume\x20brung\x20brunt\x20brush\x20brusk\x20brust\x20brute\x20bruts\x20buats\x20buaze\x20bubal\x20bubas\x20bubba\x20bubby\x20bubus\x20buchu\x20bucko\x20bucks\x20bucku\x20budas\x20buddy\x20budge\x20budis\x20budos\x20buffa\x20buffe\x20buffi\x20buffo\x20buffs\x20buffy\x20bufos\x20buggy\x20bugle\x20buhls\x20buhrs\x20buiks\x20build\x20built\x20buist\x20bukes\x20bulbs\x20bulge\x20bulgy\x20bulks\x20bulky\x20bulla\x20bulls\x20bully\x20bulse\x20bumbo\x20bumfs\x20bumph\x20bumps\x20bumpy\x20bunas\x20bunce\x20bunch\x20bunco\x20bunde\x20bundh\x20bunds\x20bundt\x20bundu\x20bundy\x20bungs\x20bungy\x20bunia\x20bunje\x20bunjy\x20bunko\x20bunks\x20bunns\x20bunny\x20bunts\x20bunty\x20bunya\x20buoys\x20buppy\x20buran\x20buras\x20burbs\x20burds\x20buret\x20burgh\x20burgs\x20burin\x20burka\x20burke\x20burks\x20burls\x20burly\x20burns\x20burnt\x20buroo\x20burps\x20burqa\x20burro\x20burrs\x20burry\x20bursa\x20burse\x20burst\x20busby\x20bused\x20buses\x20bushy\x20busks\x20busky\x20bussu\x20busti\x20busts\x20busty\x20butch\x20buteo\x20butes\x20butle\x20butte\x20butts\x20butty\x20butut\x20butyl\x20buxom\x20buyer\x20buzzy\x20bwana\x20bwazi\x20byded\x20bydes\x20byked\x20bykes\x20bylaw\x20byres\x20byrls\x20byssi\x20bytes\x20byway\x20caaed\x20cabal\x20cabas\x20cabby\x20caber\x20cabin\x20cable\x20cabob\x20caboc\x20cabre\x20cacao\x20cacas\x20cache\x20cacky\x20cacti\x20caddy\x20cadee\x20cades\x20cadet\x20cadge\x20cadgy\x20cadie\x20cadis\x20cadre\x20caeca\x20caese\x20cafes\x20caffs\x20caged\x20cager\x20cages\x20cagey\x20cagot\x20cahow\x20caids\x20cains\x20caird\x20cairn\x20cajon\x20cajun\x20caked\x20cakes\x20cakey\x20calfs\x20calid\x20calif\x20calix\x20calks\x20calla\x20calls\x20calms\x20calmy\x20calos\x20calpa\x20calps\x20calve\x20calyx\x20caman\x20camas\x20camel\x20cameo\x20cames\x20camis\x20camos\x20campi\x20campo\x20camps\x20campy\x20camus\x20canal\x20candy\x20caned\x20caneh\x20caner\x20canes\x20cangs\x20canid\x20canna\x20canns\x20canny\x20canoe\x20canon\x20canso\x20canst\x20canto\x20cants\x20canty\x20capas\x20caped\x20caper\x20capes\x20caphs\x20capiz\x20caple\x20capon\x20capos\x20capot\x20capul\x20caput\x20carap\x20carat\x20carbo\x20carbs\x20carby\x20cardi\x20cards\x20cardy\x20cared\x20carer\x20cares\x20caret\x20carex\x20cargo\x20carks\x20carle\x20carls\x20carns\x20carny\x20carob\x20carol\x20carom\x20carpi\x20carps\x20carrs\x20carry\x20carse\x20carta\x20carte\x20carts\x20carve\x20carvy\x20casas\x20casco\x20cased\x20cases\x20casks\x20casky\x20caste\x20casts\x20casus\x20catch\x20cater\x20cates\x20catty\x20cauda\x20cauks\x20cauld\x20caulk\x20cauls\x20caums\x20caups\x20causa\x20cause\x20cavas\x20caved\x20cavel\x20caver\x20caves\x20cavie\x20cavil\x20cawed\x20cawks\x20caxon\x20cease\x20ceaze\x20cebid\x20cecal\x20cecum\x20cedar\x20ceded\x20ceder\x20cedes\x20cedis\x20ceiba\x20ceili\x20ceils\x20celeb\x20cella\x20celli\x20cello\x20cells\x20celom\x20celts\x20cense\x20cento\x20cents\x20centu\x20ceorl\x20cepes\x20cerci\x20cered\x20ceres\x20cerge\x20ceria\x20ceric\x20cerne\x20ceros\x20certs\x20cesse\x20cesta\x20cesti\x20cetes\x20cetyl\x20chace\x20chack\x20chaco\x20chado\x20chads\x20chafe\x20chaff\x20chaft\x20chain\x20chair\x20chais\x20chalk\x20chals\x20champ\x20chams\x20chang\x20chank\x20chant\x20chaos\x20chape\x20chaps\x20chapt\x20chara\x20chard\x20chare\x20chark\x20charm\x20charr\x20chars\x20chart\x20chary\x20chase\x20chasm\x20chats\x20chave\x20chavs\x20chawk\x20chaws\x20chaya\x20chays\x20cheap\x20cheat\x20check\x20cheek\x20cheep\x20cheer\x20chefs\x20cheka\x20chela\x20chelp\x20chemo\x20chere\x20chert\x20chess\x20chest\x20cheth\x20chevy\x20chews\x20chewy\x20chiao\x20chias\x20chibs\x20chica\x20chich\x20chick\x20chico\x20chics\x20chide\x20chief\x20chiel\x20chiks\x20child\x20chile\x20chili\x20chill\x20chimb\x20chime\x20chimo\x20chimp\x20china\x20chine\x20chino\x20chins\x20chips\x20chirk\x20chirl\x20chirm\x20chiro\x20chirp\x20chirr\x20chirt\x20chiru\x20chits\x20chive\x20chivs\x20chivy\x20chizz\x20chock\x20choco\x20chocs\x20chode\x20chogs\x20choir\x20choke\x20choko\x20choky\x20chola\x20choli\x20cholo\x20chomp\x20chons\x20choof\x20chook\x20choom\x20chops\x20chord\x20chore\x20chose\x20chota\x20chott\x20chout\x20choux\x20chowk\x20chows\x20chubs\x20chuck\x20chufa\x20chuff\x20chugs\x20chump\x20chums\x20chunk\x20churl\x20churn\x20churr\x20chuse\x20chute\x20chyle\x20chyme\x20chynd\x20ciaos\x20cibol\x20cided\x20cider\x20cides\x20ciels\x20cigar\x20ciggy\x20cilia\x20cills\x20cimar\x20cimex\x20cinch\x20cinct\x20cines\x20cions\x20cippi\x20circa\x20circs\x20cires\x20cirls\x20cirri\x20cisco\x20cissy\x20cists\x20cital\x20cited\x20citer\x20cites\x20cives\x20civet\x20civic\x20civie\x20civil\x20civvy\x20clach\x20clack\x20clade\x20clads\x20claes\x20clags\x20claim\x20clame\x20clamp\x20clams\x20clang\x20clank\x20clans\x20claps\x20clapt\x20claro\x20clart\x20clary\x20clash\x20clasp\x20class\x20clast\x20clats\x20claut\x20clave\x20clavi\x20claws\x20clays\x20clean\x20clear\x20cleat\x20cleck\x20cleek\x20cleep\x20clefs\x20cleft\x20clegs\x20cleik\x20clems\x20clepe\x20clept\x20clerk\x20cleve\x20clews\x20click\x20clied\x20clies\x20cliff\x20clift\x20climb\x20clime\x20cline\x20cling\x20clink\x20clint\x20clipe\x20clips\x20clipt\x20cloak\x20cloam\x20clock\x20clods\x20cloff\x20clogs\x20cloke\x20clomb\x20clomp\x20clone\x20clonk\x20clons\x20cloop\x20cloot\x20clops\x20close\x20clote\x20cloth\x20clots\x20cloud\x20clour\x20clous\x20clout\x20clove\x20clown\x20clows\x20cloye\x20cloys\x20cloze\x20clubs\x20cluck\x20clued\x20clues\x20clump\x20clung\x20clunk\x20clype\x20cnida\x20coach\x20coact\x20coala\x20coals\x20coaly\x20coapt\x20coarb\x20coast\x20coate\x20coati\x20coats\x20cobbs\x20cobby\x20cobia\x20coble\x20cobra\x20cobza\x20cocas\x20cocci\x20cocco\x20cocky\x20cocoa\x20cocos\x20codas\x20codec\x20coded\x20coden\x20coder\x20codes\x20codex\x20codon\x20coeds\x20coffs\x20cogie\x20cogon\x20cogue\x20cohab\x20cohoe\x20cohog\x20cohos\x20coifs\x20coign\x20coils\x20coins\x20coirs\x20coits\x20coked\x20cokes\x20colas\x20colby\x20colds\x20coled\x20coles\x20coley\x20colic\x20colin\x20colls\x20colly\x20colog\x20colon\x20color\x20colts\x20colza\x20comae\x20comal\x20comas\x20combe\x20combi\x20combo\x20combs\x20comby\x20comer\x20comes\x20comet\x20comfy\x20comic\x20comix\x20comma\x20commo\x20comms\x20commy\x20compo\x20comps\x20compt\x20comte\x20comus\x20conch\x20condo\x20coned\x20cones\x20coney\x20confs\x20conga\x20conge\x20congo\x20conia\x20conic\x20conin\x20conks\x20conky\x20conne\x20conns\x20conte\x20conto\x20conus\x20convo\x20cooch\x20cooed\x20cooee\x20cooer\x20cooey\x20coofs\x20cooks\x20cooky\x20cools\x20cooly\x20coomb\x20cooms\x20coomy\x20coons\x20coops\x20coopt\x20coost\x20coots\x20cooze\x20copal\x20copay\x20coped\x20copen\x20coper\x20copes\x20coppy\x20copra\x20copse\x20copsy\x20coral\x20coram\x20corbe\x20corby\x20cords\x20cored\x20corer\x20cores\x20corey\x20corgi\x20coria\x20corks\x20corky\x20corms\x20corni\x20corno\x20corns\x20cornu\x20corny\x20corps\x20corse\x20corso\x20cosec\x20cosed\x20coses\x20coset\x20cosey\x20cosie\x20costa\x20coste\x20costs\x20cotan\x20coted\x20cotes\x20coths\x20cotta\x20cotts\x20couch\x20coude\x20cough\x20could\x20count\x20coupe\x20coups\x20courb\x20courd\x20coure\x20cours\x20court\x20couth\x20coved\x20coven\x20cover\x20coves\x20covet\x20covey\x20covin\x20cowal\x20cowan\x20cowed\x20cower\x20cowks\x20cowls\x20cowps\x20cowry\x20coxae\x20coxal\x20coxed\x20coxes\x20coyed\x20coyer\x20coyly\x20coypu\x20cozed\x20cozen\x20cozes\x20cozey\x20cozie\x20craal\x20crabs\x20crack\x20craft\x20crags\x20craic\x20craig\x20crake\x20crame\x20cramp\x20crams\x20crane\x20crank\x20crans\x20crape\x20craps\x20crapy\x20crare\x20crash\x20crass\x20crate\x20crave\x20crawl\x20craws\x20crays\x20craze\x20crazy\x20creak\x20cream\x20credo\x20creds\x20creed\x20creek\x20creel\x20creep\x20crees\x20creme\x20crems\x20crena\x20crepe\x20crept\x20crepy\x20cress\x20crest\x20crewe\x20crews\x20cribs\x20crick\x20cried\x20crier\x20cries\x20crime\x20crimp\x20crims\x20crine\x20crios\x20cripe\x20crise\x20crisp\x20crith\x20crits\x20croak\x20croci\x20crock\x20crocs\x20croft\x20crogs\x20cromb\x20crome\x20crone\x20cronk\x20crony\x20crook\x20crool\x20croon\x20crops\x20crore\x20cross\x20crost\x20croup\x20crout\x20crowd\x20crown\x20crows\x20croze\x20cruck\x20crude\x20cruds\x20crudy\x20cruel\x20crues\x20cruet\x20crumb\x20crump\x20cruor\x20crura\x20cruse\x20crush\x20crust\x20crusy\x20cruve\x20crwth\x20crypt\x20ctene\x20cubby\x20cubeb\x20cubed\x20cuber\x20cubes\x20cubic\x20cubit\x20cuddy\x20cuffo\x20cuffs\x20cuifs\x20cuing\x20cuish\x20cuits\x20cukes\x20culch\x20culet\x20culex\x20culls\x20cully\x20culms\x20culpa\x20culti\x20cults\x20culty\x20cumec\x20cumin\x20cundy\x20cunei\x20cupel\x20cupid\x20cuppa\x20cuppy\x20curat\x20curbs\x20curch\x20curds\x20curdy\x20cured\x20curer\x20cures\x20curet\x20curfs\x20curia\x20curie\x20curio\x20curli\x20curls\x20curly\x20curns\x20curny\x20currs\x20curry\x20curse\x20cursi\x20curst\x20curve\x20curvy\x20cusec\x20cushy\x20cusks\x20cusps\x20cusso\x20cutch\x20cuter\x20cutes\x20cutey\x20cutie\x20cutin\x20cutis\x20cutto\x20cutty\x20cutup\x20cuvee\x20cwtch\x20cyano\x20cyans\x20cyber\x20cycad\x20cycas\x20cycle\x20cyclo\x20cyder\x20cylix\x20cymae\x20cymar\x20cymas\x20cymes\x20cymol\x20cynic\x20cysts\x20cytes\x20cyton\x20czars\x20dabba\x20daces\x20dacha\x20dacks\x20dadah\x20dadas\x20daddy\x20dados\x20daffs\x20daffy\x20dagga\x20daggy\x20dagos\x20dahls\x20daily\x20daine\x20daint\x20dairy\x20daisy\x20daker\x20daled\x20dales\x20dalis\x20dalle\x20dally\x20dalts\x20daman\x20damar\x20dames\x20damme\x20damns\x20damps\x20dampy\x20dance\x20dandy\x20dangs\x20danio\x20danks\x20danny\x20dants\x20daraf\x20darbs\x20darcy\x20dared\x20darer\x20dares\x20darga\x20dargs\x20daric\x20daris\x20darks\x20darky\x20darns\x20darre\x20darts\x20darzi\x20dashi\x20dashy\x20datal\x20dated\x20dater\x20dates\x20datos\x20datto\x20datum\x20daube\x20daubs\x20dauby\x20dauds\x20dault\x20daunt\x20daurs\x20dauts\x20daven\x20davit\x20dawah\x20dawds\x20dawed\x20dawen\x20dawks\x20dawns\x20dawts\x20dayan\x20daych\x20daynt\x20dazed\x20dazer\x20dazes\x20deads\x20deair\x20deals\x20dealt\x20deans\x20deare\x20dearn\x20dears\x20deary\x20deash\x20death\x20deave\x20deaws\x20deawy\x20debag\x20debar\x20debby\x20debel\x20debes\x20debit\x20debts\x20debud\x20debug\x20debus\x20debut\x20debye\x20decad\x20decaf\x20decal\x20decay\x20decko\x20decks\x20decor\x20decos\x20decoy\x20decry\x20dedal\x20deeds\x20deedy\x20deely\x20deems\x20deens\x20deeps\x20deere\x20deers\x20deets\x20deeve\x20deevs\x20defat\x20defer\x20deffo\x20defis\x20defog\x20degas\x20degum\x20deice\x20deids\x20deify\x20deign\x20deils\x20deism\x20deist\x20deity\x20deked\x20dekes\x20dekko\x20delay\x20deled\x20deles\x20delfs\x20delft\x20delis\x20dells\x20delly\x20delos\x20delph\x20delta\x20delts\x20delve\x20deman\x20demes\x20demic\x20demit\x20demob\x20demon\x20demos\x20dempt\x20demur\x20denar\x20denay\x20denes\x20denet\x20denim\x20denis\x20dense\x20dents\x20deoxy\x20depot\x20depth\x20derat\x20deray\x20derby\x20dered\x20deres\x20derig\x20derma\x20derms\x20derns\x20deros\x20derro\x20derry\x20derth\x20dervs\x20desex\x20deshi\x20desks\x20desse\x20deter\x20detox\x20deuce\x20devas\x20devel\x20devil\x20devon\x20devot\x20dewan\x20dewar\x20dewax\x20dewed\x20dexes\x20dexie\x20dhaks\x20dhals\x20dhobi\x20dhole\x20dholl\x20dhols\x20dhoti\x20dhows\x20dhuti\x20diact\x20dials\x20diary\x20diazo\x20dibbs\x20diced\x20dicer\x20dices\x20dicey\x20dicht\x20dicks\x20dicky\x20dicot\x20dicta\x20dicts\x20dicty\x20diddy\x20didie\x20didos\x20didst\x20diebs\x20diene\x20diets\x20diffs\x20dight\x20digit\x20dikas\x20diked\x20diker\x20dikes\x20dikey\x20dilli\x20dills\x20dilly\x20dimer\x20dimes\x20dimly\x20dimps\x20dinar\x20dined\x20diner\x20dines\x20dinge\x20dingo\x20dings\x20dingy\x20dinic\x20dinky\x20dinna\x20dinos\x20dints\x20diode\x20diols\x20diota\x20dippy\x20dipso\x20diram\x20direr\x20dirge\x20dirke\x20dirks\x20dirls\x20dirts\x20dirty\x20disas\x20disci\x20disco\x20discs\x20dishy\x20disks\x20disme\x20dital\x20ditas\x20ditch\x20dited\x20dites\x20ditsy\x20ditto\x20ditts\x20ditty\x20ditzy\x20divan\x20divas\x20dived\x20diver\x20dives\x20divis\x20divot\x20divvy\x20diwan\x20dixie\x20dixit\x20dizen\x20dizzy\x20djinn\x20djins\x20doabs\x20doats\x20dobby\x20dobie\x20dobla\x20dobra\x20dobro\x20docht\x20docks\x20docos\x20doddy\x20dodge\x20dodgy\x20dodos\x20doeks\x20doers\x20doest\x20doeth\x20doffs\x20doges\x20dogey\x20doggo\x20doggy\x20dogie\x20dogma\x20dohyo\x20doilt\x20doily\x20doing\x20doits\x20dojos\x20dolce\x20dolci\x20doled\x20doles\x20dolia\x20dolls\x20dolly\x20dolma\x20dolor\x20dolos\x20dolts\x20domal\x20domed\x20domes\x20domic\x20donah\x20donas\x20donee\x20doner\x20donga\x20dongs\x20donko\x20donna\x20donne\x20donny\x20donor\x20donsy\x20donut\x20doobs\x20doody\x20dooks\x20doole\x20dools\x20dooly\x20dooms\x20doomy\x20doona\x20doorn\x20doors\x20doozy\x20dopas\x20doped\x20doper\x20dopes\x20dopey\x20dorad\x20dorba\x20dorbs\x20doree\x20doric\x20doris\x20dorks\x20dorky\x20dorms\x20dormy\x20dorps\x20dorrs\x20dorsa\x20dorse\x20dorts\x20dorty\x20dosed\x20doseh\x20doser\x20doses\x20dotal\x20doted\x20doter\x20dotes\x20dotty\x20douar\x20doubt\x20douce\x20doucs\x20dough\x20douks\x20doula\x20douma\x20doums\x20doups\x20doura\x20douse\x20douts\x20doved\x20doven\x20dover\x20doves\x20dovie\x20dowar\x20dowds\x20dowdy\x20dowed\x20dowel\x20dower\x20dowie\x20dowle\x20dowls\x20dowly\x20downa\x20downs\x20downy\x20dowps\x20dowry\x20dowse\x20dowts\x20doxie\x20doyen\x20doyly\x20dozed\x20dozen\x20dozer\x20dozes\x20drabs\x20drack\x20draco\x20draff\x20draft\x20drags\x20drail\x20drain\x20drake\x20drama\x20drams\x20drank\x20drant\x20drape\x20draps\x20drats\x20drave\x20drawl\x20drawn\x20draws\x20drays\x20dread\x20dream\x20drear\x20dreck\x20dreed\x20drees\x20dregs\x20dreks\x20drent\x20drere\x20dress\x20drest\x20dreys\x20dribs\x20drice\x20dried\x20drier\x20dries\x20drift\x20drill\x20drily\x20drink\x20drips\x20dript\x20drive\x20droid\x20droil\x20droit\x20drole\x20droll\x20drome\x20drone\x20drony\x20droob\x20droog\x20drook\x20drool\x20droop\x20drops\x20dropt\x20dross\x20drouk\x20drove\x20drown\x20drows\x20drubs\x20drugs\x20druid\x20drums\x20drunk\x20drupe\x20druse\x20drusy\x20druxy\x20dryad\x20dryer\x20dryly\x20dsobo\x20dsomo\x20duads\x20duals\x20duans\x20duars\x20dubbo\x20ducal\x20ducat\x20duces\x20duchy\x20ducks\x20ducky\x20ducts\x20duddy\x20duded\x20dudes\x20duels\x20duets\x20duett\x20duffs\x20dufus\x20duing\x20duits\x20dukas\x20duked\x20dukes\x20dukka\x20dules\x20dulia\x20dulls\x20dully\x20dulse\x20dumas\x20dumbo\x20dumbs\x20dumka\x20dumky\x20dummy\x20dumps\x20dumpy\x20dunam\x20dunce\x20dunch\x20dunes\x20dungs\x20dungy\x20dunks\x20dunno\x20dunny\x20dunsh\x20dunts\x20duomi\x20duomo\x20duped\x20duper\x20dupes\x20duple\x20duply\x20duppy\x20dural\x20duras\x20dured\x20dures\x20durgy\x20durns\x20duroc\x20duros\x20duroy\x20durra\x20durrs\x20durry\x20durst\x20durum\x20durzi\x20dusks\x20dusky\x20dusts\x20dusty\x20dutch\x20duvet\x20duxes\x20dwaal\x20dwale\x20dwalm\x20dwams\x20dwang\x20dwarf\x20dwaum\x20dweeb\x20dwell\x20dwelt\x20dwile\x20dwine\x20dyads\x20dyers\x20dying\x20dyked\x20dykes\x20dykey\x20dynel\x20dynes\x20dzhos\x20eager\x20eagle\x20eagre\x20eales\x20eaned\x20eards\x20eared\x20earls\x20early\x20earns\x20earst\x20earth\x20eased\x20easel\x20easer\x20eases\x20easle\x20easts\x20eaten\x20eater\x20eathe\x20eaved\x20eaves\x20ebbed\x20ebbet\x20ebons\x20ebony\x20ebook\x20ecads\x20eched\x20eches\x20echos\x20eclat\x20ecrus\x20edema\x20edged\x20edger\x20edges\x20edict\x20edify\x20edile\x20edits\x20educe\x20educt\x20eejit\x20eerie\x20eeven\x20eevns\x20effed\x20egads\x20egers\x20egest\x20eggar\x20egged\x20egger\x20egmas\x20egret\x20ehing\x20eider\x20eidos\x20eight\x20eigne\x20eiked\x20eikon\x20eilds\x20eisel\x20eject\x20eking\x20ekkas\x20elain\x20eland\x20elans\x20elate\x20elbow\x20elchi\x20elder\x20eldin\x20elect\x20elegy\x20elemi\x20elfed\x20elfin\x20eliad\x20elide\x20elint\x20elite\x20elmen\x20eloge\x20elogy\x20eloin\x20elope\x20elops\x20elpee\x20elsin\x20elude\x20elute\x20elvan\x20elver\x20elves\x20emacs\x20email\x20embar\x20embay\x20embed\x20ember\x20embog\x20embow\x20embox\x20embus\x20emcee\x20emeer\x20emend\x20emery\x20emeus\x20emirs\x20emits\x20emmas\x20emmer\x20emmet\x20emmew\x20emmys\x20emong\x20emote\x20emove\x20empts\x20empty\x20emule\x20emure\x20emyde\x20emyds\x20enact\x20enarm\x20enate\x20ended\x20ender\x20endew\x20endow\x20endue\x20enema\x20enemy\x20enews\x20enfix\x20eniac\x20enjoy\x20enlit\x20enmew\x20ennog\x20ennui\x20enoki\x20enols\x20enorm\x20enows\x20enrol\x20ensew\x20ensky\x20ensue\x20enter\x20entia\x20entry\x20enure\x20envoi\x20envoy\x20enzym\x20eorls\x20eosin\x20epact\x20epees\x20ephah\x20ephas\x20ephod\x20ephor\x20epics\x20epoch\x20epode\x20epopt\x20epoxy\x20epris\x20eprom\x20equal\x20equid\x20equip\x20erase\x20erbia\x20erect\x20erevs\x20ergon\x20ergos\x20ergot\x20erica\x20erick\x20erics\x20ering\x20erned\x20ernes\x20erode\x20erose\x20erred\x20error\x20erses\x20eruct\x20erugo\x20erupt\x20eruvs\x20erven\x20ervil\x20escar\x20escot\x20esile\x20eskar\x20esker\x20esnes\x20essay\x20esses\x20ester\x20estoc\x20estop\x20estro\x20etage\x20etape\x20etats\x20etens\x20ethal\x20ether\x20ethic\x20ethos\x20ethyl\x20etnas\x20ettin\x20ettle\x20etude\x20etuis\x20etwee\x20etyma\x20eughs\x20euked\x20eupad\x20euros\x20eusol\x20evade\x20evens\x20event\x20evert\x20every\x20evets\x20evhoe\x20evict\x20evils\x20evite\x20evohe\x20evoke\x20ewers\x20ewest\x20ewhow\x20ewked\x20exact\x20exalt\x20exams\x20excel\x20exeat\x20execs\x20exeem\x20exeme\x20exert\x20exies\x20exile\x20exine\x20exing\x20exist\x20exits\x20exode\x20exons\x20expat\x20expel\x20expos\x20extol\x20extra\x20exude\x20exuls\x20exult\x20exurb\x20eyass\x20eyers\x20eying\x20eyots\x20eyras\x20eyres\x20eyrie\x20eyrir\x20fable\x20faced\x20facer\x20faces\x20facet\x20facia\x20facts\x20faddy\x20faded\x20fader\x20fades\x20fadge\x20fados\x20faena\x20faery\x20faffs\x20faggy\x20fagin\x20faiks\x20fails\x20faine\x20fains\x20faint\x20fairs\x20fairy\x20faith\x20faked\x20faker\x20fakes\x20fakey\x20fakir\x20falaj\x20falls\x20false\x20famed\x20fames\x20fanal\x20fancy\x20fands\x20fanes\x20fanga\x20fango\x20fangs\x20fanks\x20fanon\x20fanos\x20fanum\x20faqir\x20farad\x20farce\x20farci\x20farcy\x20fards\x20fared\x20farer\x20fares\x20farle\x20farls\x20farms\x20faros\x20farse\x20farts\x20fasci\x20fasti\x20fasts\x20fatal\x20fated\x20fates\x20fatly\x20fatso\x20fatty\x20fatwa\x20faugh\x20fauld\x20fault\x20fauna\x20fauns\x20faurd\x20fauts\x20fauve\x20favas\x20favel\x20faver\x20faves\x20favor\x20favus\x20fawns\x20fawny\x20faxed\x20faxes\x20fayed\x20fayer\x20fayne\x20fayre\x20fazed\x20fazes\x20feals\x20feare\x20fears\x20fease\x20feast\x20feats\x20feaze\x20fecal\x20feces\x20fecht\x20fecit\x20fecks\x20fedex\x20feebs\x20feeds\x20feels\x20feens\x20feers\x20feese\x20feeze\x20fehme\x20feign\x20feint\x20feist\x20felid\x20fella\x20fells\x20felly\x20felon\x20felts\x20felty\x20femal\x20femes\x20femme\x20femmy\x20femur\x20fence\x20fends\x20fendy\x20fenis\x20fenks\x20fenny\x20fents\x20feods\x20feoff\x20feral\x20ferer\x20feres\x20feria\x20ferly\x20fermi\x20ferms\x20ferns\x20ferny\x20ferry\x20fesse\x20festa\x20fests\x20festy\x20fetal\x20fetas\x20fetch\x20feted\x20fetes\x20fetid\x20fetor\x20fetta\x20fetts\x20fetus\x20fetwa\x20feuar\x20feuds\x20feued\x20fever\x20fewer\x20feyed\x20feyer\x20feyly\x20fezes\x20fezzy\x20fiars\x20fiats\x20fiber\x20fibre\x20fibro\x20fices\x20fiche\x20fichu\x20ficin\x20ficos\x20ficus\x20fidge\x20fidos\x20fiefs\x20field\x20fiend\x20fient\x20fiere\x20fiers\x20fiery\x20fiest\x20fifed\x20fifer\x20fifes\x20fifth\x20fifty\x20fight\x20figos\x20fiked\x20fikes\x20filar\x20filch\x20filed\x20filer\x20files\x20filet\x20fille\x20fillo\x20fills\x20filly\x20filmi\x20films\x20filmy\x20filos\x20filth\x20filum\x20final\x20finca\x20finch\x20finds\x20fined\x20finer\x20fines\x20finis\x20finks\x20finny\x20finos\x20fiord\x20fique\x20fired\x20firer\x20fires\x20firie\x20firks\x20firms\x20firns\x20firry\x20first\x20firth\x20fiscs\x20fishy\x20fisks\x20fists\x20fisty\x20fitch\x20fitly\x20fitna\x20fitte\x20fitts\x20fiver\x20fives\x20fixed\x20fixer\x20fixes\x20fixit\x20fizzy\x20fjeld\x20fjord\x20flabs\x20flack\x20flaff\x20flags\x20flail\x20flair\x20flake\x20flaks\x20flaky\x20flame\x20flamm\x20flams\x20flamy\x20flank\x20flans\x20flaps\x20flare\x20flary\x20flash\x20flask\x20flats\x20flawn\x20flaws\x20flawy\x20flaxy\x20flays\x20fleam\x20fleas\x20fleck\x20fleer\x20flees\x20fleet\x20flegs\x20fleme\x20flesh\x20flews\x20flexo\x20fleys\x20flick\x20flics\x20flied\x20flier\x20flies\x20flimp\x20flims\x20fling\x20flint\x20flips\x20flirs\x20flirt\x20flisk\x20flite\x20flits\x20flitt\x20float\x20flock\x20flocs\x20floes\x20flogs\x20flong\x20flood\x20floor\x20flops\x20flora\x20flors\x20flory\x20flosh\x20floss\x20flota\x20flote\x20flour\x20flout\x20flown\x20flows\x20flubs\x20flued\x20flues\x20fluey\x20fluff\x20fluid\x20fluke\x20fluky\x20flume\x20flump\x20flung\x20flunk\x20fluor\x20flurr\x20flush\x20flute\x20fluty\x20fluyt\x20flyby\x20flyer\x20flype\x20flyte\x20foals\x20foams\x20foamy\x20focal\x20focus\x20foehn\x20fogey\x20foggy\x20fogie\x20fogle\x20fohns\x20foids\x20foils\x20foins\x20foist\x20folds\x20foley\x20folia\x20folic\x20folie\x20folio\x20folks\x20folky\x20folly\x20fomes\x20fonda\x20fonds\x20fondu\x20fonly\x20fonts\x20foods\x20foody\x20fools\x20foots\x20footy\x20foram\x20foray\x20forbs\x20forby\x20force\x20fordo\x20fords\x20forel\x20fores\x20forex\x20forge\x20forgo\x20forks\x20forky\x20forme\x20forms\x20forte\x20forth\x20forts\x20forty\x20forum\x20forza\x20forze\x20fossa\x20fosse\x20fouat\x20fouds\x20fouer\x20fouet\x20foule\x20fouls\x20found\x20fount\x20fours\x20fouth\x20fovea\x20fowls\x20fowth\x20foxed\x20foxes\x20foxie\x20foyer\x20foyle\x20foyne\x20frabs\x20frack\x20fract\x20frags\x20frail\x20fraim\x20frame\x20franc\x20frank\x20frape\x20fraps\x20frass\x20frate\x20frati\x20frats\x20fraud\x20fraus\x20frays\x20freak\x20freed\x20freer\x20frees\x20freet\x20freit\x20fremd\x20frena\x20freon\x20frere\x20fresh\x20frets\x20friar\x20fribs\x20fried\x20frier\x20fries\x20frigs\x20frill\x20frise\x20frisk\x20frist\x20frith\x20frits\x20fritt\x20fritz\x20frize\x20frizz\x20frock\x20froes\x20frogs\x20frond\x20frons\x20front\x20frore\x20frorn\x20frory\x20frosh\x20frost\x20froth\x20frown\x20frows\x20frowy\x20froze\x20frugs\x20fruit\x20frump\x20frush\x20frust\x20fryer\x20fubar\x20fubby\x20fubsy\x20fucus\x20fuddy\x20fudge\x20fuels\x20fuero\x20fuffs\x20fuffy\x20fugal\x20fuggy\x20fugie\x20fugio\x20fugle\x20fugly\x20fugue\x20fugus\x20fujis\x20fulls\x20fully\x20fumed\x20fumer\x20fumes\x20fumet\x20fundi\x20funds\x20fundy\x20fungi\x20fungo\x20fungs\x20funks\x20funky\x20funny\x20fural\x20furan\x20furca\x20furls\x20furol\x20furor\x20furrs\x20furry\x20furth\x20furze\x20furzy\x20fused\x20fusee\x20fusel\x20fuses\x20fusil\x20fussy\x20fusts\x20fusty\x20futon\x20fuzed\x20fuzee\x20fuzes\x20fuzil\x20fuzzy\x20fyces\x20fyked\x20fykes\x20fyles\x20fyrds\x20fytte\x20gabby\x20gable\x20gaddi\x20gades\x20gadge\x20gadid\x20gadis\x20gadje\x20gadjo\x20gadso\x20gaffe\x20gaffs\x20gaged\x20gager\x20gages\x20gaids\x20gaily\x20gains\x20gairs\x20gaits\x20gaitt\x20gajos\x20galah\x20galas\x20galax\x20galea\x20gales\x20galls\x20gally\x20galop\x20galut\x20galvo\x20gamas\x20gamay\x20gamba\x20gambe\x20gambo\x20gambs\x20gamed\x20gamer\x20games\x20gamey\x20gamic\x20gamin\x20gamma\x20gamme\x20gammy\x20gamps\x20gamut\x20ganch\x20gandy\x20ganef\x20ganev\x20gangs\x20ganja\x20ganof\x20gants\x20gaols\x20gaped\x20gaper\x20gapes\x20gapos\x20gappy\x20garbe\x20garbo\x20garbs\x20garda\x20garis\x20garni\x20garre\x20garth\x20garum\x20gases\x20gasps\x20gaspy\x20gassy\x20gasts\x20gated\x20gater\x20gates\x20gaths\x20gator\x20gaucy\x20gauds\x20gaudy\x20gauge\x20gauje\x20gault\x20gaums\x20gaumy\x20gaunt\x20gaups\x20gaurs\x20gauss\x20gauze\x20gauzy\x20gavel\x20gavot\x20gawcy\x20gawds\x20gawks\x20gawky\x20gawps\x20gawsy\x20gayal\x20gayer\x20gayly\x20gazal\x20gazar\x20gazed\x20gazer\x20gazes\x20gazon\x20gazoo\x20geals\x20geans\x20geare\x20gears\x20geats\x20gebur\x20gecko\x20gecks\x20geeks\x20geeky\x20geeps\x20geese\x20geest\x20geist\x20geits\x20gelds\x20gelee\x20gelid\x20gelly\x20gelts\x20gemel\x20gemma\x20gemmy\x20gemot\x20genal\x20genas\x20genes\x20genet\x20genic\x20genie\x20genii\x20genip\x20genny\x20genoa\x20genom\x20genre\x20genro\x20gents\x20genty\x20genua\x20genus\x20geode\x20geoid\x20gerah\x20gerbe\x20geres\x20gerle\x20germs\x20germy\x20gerne\x20gesse\x20gesso\x20geste\x20gests\x20getas\x20getup\x20geums\x20geyan\x20geyer\x20ghast\x20ghats\x20ghaut\x20ghazi\x20ghees\x20ghest\x20ghost\x20ghoul\x20ghyll\x20giant\x20gibed\x20gibel\x20giber\x20gibes\x20gibli\x20gibus\x20giddy\x20gifts\x20gigas\x20gighe\x20gigot\x20gigue\x20gilas\x20gilds\x20gilet\x20gills\x20gilly\x20gilpy\x20gilts\x20gimel\x20gimme\x20gimps\x20gimpy\x20ginge\x20gings\x20ginks\x20ginny\x20ginzo\x20gipon\x20gippo\x20gippy\x20gipsy\x20girds\x20girls\x20girly\x20girns\x20giron\x20giros\x20girrs\x20girsh\x20girth\x20girts\x20gismo\x20gisms\x20gists\x20gites\x20giust\x20gived\x20given\x20giver\x20gives\x20gizmo\x20glace\x20glade\x20glads\x20glady\x20glaik\x20glair\x20glams\x20gland\x20glans\x20glare\x20glary\x20glass\x20glaum\x20glaur\x20glaze\x20glazy\x20gleam\x20glean\x20gleba\x20glebe\x20gleby\x20glede\x20gleds\x20gleed\x20gleek\x20glees\x20gleet\x20gleis\x20glens\x20glent\x20gleys\x20glial\x20glias\x20glibs\x20glide\x20gliff\x20glift\x20glike\x20glime\x20glims\x20glint\x20glisk\x20glits\x20glitz\x20gloam\x20gloat\x20globe\x20globi\x20globs\x20globy\x20glode\x20glogg\x20gloms\x20gloom\x20gloop\x20glops\x20glory\x20gloss\x20glost\x20glout\x20glove\x20glows\x20gloze\x20glued\x20gluer\x20glues\x20gluey\x20glugs\x20glume\x20glums\x20gluon\x20glute\x20gluts\x20glyph\x20gnarl\x20gnarr\x20gnars\x20gnash\x20gnats\x20gnawn\x20gnaws\x20gnome\x20gnows\x20goads\x20goafs\x20goals\x20goary\x20goats\x20goaty\x20goban\x20gobbi\x20gobbo\x20gobby\x20gobos\x20godet\x20godly\x20godso\x20goels\x20goers\x20goety\x20gofer\x20goffs\x20gogga\x20gogos\x20goier\x20going\x20golds\x20goldy\x20golem\x20goles\x20golfs\x20golly\x20golpe\x20golps\x20gombo\x20gomer\x20gompa\x20gonad\x20gonef\x20goner\x20gongs\x20gonia\x20gonif\x20gonks\x20gonna\x20gonof\x20gonys\x20gonzo\x20gooby\x20goods\x20goody\x20gooey\x20goofs\x20goofy\x20googs\x20gooks\x20gooky\x20goold\x20gools\x20gooly\x20goons\x20goony\x20goops\x20goopy\x20goors\x20goory\x20goose\x20goosy\x20gopak\x20gopik\x20goral\x20goras\x20gored\x20gores\x20gorge\x20goris\x20gorms\x20gormy\x20gorps\x20gorse\x20gorsy\x20gosht\x20gosse\x20goths\x20gotta\x20gouge\x20gouks\x20goura\x20gourd\x20gouts\x20gouty\x20gowan\x20gowds\x20gowfs\x20gowks\x20gowls\x20gowns\x20goxes\x20goyim\x20graal\x20grabs\x20grace\x20grade\x20grads\x20graff\x20graft\x20grail\x20grain\x20graip\x20grama\x20grame\x20gramp\x20grams\x20grana\x20grand\x20grans\x20grant\x20grape\x20graph\x20grapy\x20grasp\x20grass\x20grate\x20grave\x20gravs\x20gravy\x20grays\x20graze\x20great\x20grebe\x20grece\x20greed\x20greek\x20green\x20grees\x20greet\x20grege\x20grego\x20grein\x20grens\x20grenz\x20grese\x20greve\x20grews\x20greys\x20grice\x20gride\x20grids\x20grief\x20griff\x20grift\x20grigs\x20grike\x20grill\x20grime\x20grimy\x20grind\x20grins\x20griot\x20gripe\x20grips\x20gript\x20gripy\x20grise\x20grist\x20grisy\x20grith\x20grits\x20grize\x20groan\x20groat\x20grody\x20grogs\x20groin\x20groks\x20groma\x20grone\x20groof\x20groom\x20grope\x20gross\x20grosz\x20grots\x20grouf\x20group\x20grout\x20grove\x20growl\x20grown\x20grows\x20grubs\x20grued\x20gruel\x20grues\x20grufe\x20gruff\x20grume\x20grump\x20grunt\x20gryce\x20gryde\x20gryke\x20grype\x20grypt\x20guaco\x20guana\x20guano\x20guans\x20guard\x20guars\x20guava\x20gucks\x20gucky\x20gudes\x20guess\x20guest\x20guffs\x20gugas\x20guide\x20guids\x20guild\x20guile\x20guilt\x20guimp\x20guiro\x20guise\x20gulag\x20gular\x20gulas\x20gulch\x20gules\x20gulfs\x20gulfy\x20gulls\x20gully\x20gulph\x20gulps\x20gulpy\x20gumbo\x20gumma\x20gummy\x20gumps\x20gundy\x20gunge\x20gungy\x20gunks\x20gunky\x20gunny\x20guppy\x20gurge\x20gurls\x20gurly\x20gurns\x20gurry\x20gursh\x20gurus\x20gushy\x20gusla\x20gusle\x20gusli\x20gussy\x20gusto\x20gusts\x20gusty\x20gutsy\x20gutta\x20gutty\x20guyed\x20guyle\x20guyot\x20guyse\x20gwine\x20gyals\x20gybed\x20gybes\x20gyeld\x20gymps\x20gynae\x20gynie\x20gynny\x20gyoza\x20gyppo\x20gyppy\x20gypsy\x20gyral\x20gyred\x20gyres\x20gyron\x20gyros\x20gyrus\x20gytes\x20gyved\x20gyves\x20haafs\x20haars\x20habit\x20hable\x20habus\x20hacek\x20hacks\x20hadal\x20haded\x20hades\x20hadji\x20hadst\x20haems\x20haets\x20haffs\x20hafiz\x20hafts\x20haggs\x20hahas\x20haick\x20haika\x20haiks\x20haiku\x20hails\x20haily\x20hains\x20haint\x20hairs\x20hairy\x20haith\x20hajes\x20hajis\x20hajji\x20hakam\x20hakas\x20hakea\x20hakes\x20hakim\x20hakus\x20halal\x20haled\x20haler\x20hales\x20halfa\x20halfs\x20halid\x20hallo\x20halls\x20halma\x20halms\x20halon\x20halos\x20halse\x20halts\x20halva\x20halve\x20hamal\x20hamba\x20hamed\x20hames\x20hammy\x20hamza\x20hanap\x20hance\x20hanch\x20hands\x20handy\x20hangi\x20hangs\x20hanks\x20hanky\x20hansa\x20hanse\x20hants\x20haole\x20haoma\x20hapax\x20haply\x20happy\x20hapus\x20haram\x20hards\x20hardy\x20hared\x20harem\x20hares\x20harim\x20harks\x20harls\x20harms\x20harns\x20haros\x20harps\x20harpy\x20harry\x20harsh\x20harts\x20hashy\x20hasks\x20hasps\x20hasta\x20haste\x20hasty\x20hatch\x20hated\x20hater\x20hates\x20hatha\x20hauds\x20haufs\x20haugh\x20hauld\x20haulm\x20hauls\x20hault\x20haunt\x20hause\x20haute\x20haven\x20haver\x20haves\x20havoc\x20hawed\x20hawks\x20hawms\x20hawse\x20hayed\x20hayer\x20hayey\x20hayle\x20hazan\x20hazed\x20hazel\x20hazer\x20hazes\x20heads\x20heady\x20heald\x20heals\x20heame\x20heaps\x20heapy\x20heard\x20heare\x20hears\x20heart\x20heast\x20heath\x20heats\x20heave\x20heavy\x20heben\x20hebes\x20hecht\x20hecks\x20heder\x20hedge\x20hedgy\x20heeds\x20heedy\x20heels\x20heeze\x20hefte\x20hefts\x20hefty\x20heids\x20heigh\x20heils\x20heirs\x20heist\x20hejab\x20hejra\x20heled\x20heles\x20helio\x20helix\x20hello\x20hells\x20helms\x20helos\x20helot\x20helps\x20helve\x20hemal\x20hemes\x20hemic\x20hemin\x20hemps\x20hempy\x20hence\x20hends\x20henge\x20henna\x20henny\x20henry\x20hents\x20hepar\x20herbs\x20herby\x20herds\x20heres\x20herls\x20herma\x20herms\x20herns\x20heroe\x20heron\x20heros\x20herry\x20herse\x20hertz\x20herye\x20hesps\x20hests\x20hetes\x20heths\x20heuch\x20heugh\x20hevea\x20hewed\x20hewer\x20hewgh\x20hexad\x20hexed\x20hexer\x20hexes\x20hexyl\x20heyed\x20hiant\x20hicks\x20hided\x20hider\x20hides\x20hiems\x20highs\x20hight\x20hijab\x20hijra\x20hiked\x20hiker\x20hikes\x20hikoi\x20hilar\x20hilch\x20hillo\x20hills\x20hilly\x20hilts\x20hilum\x20hilus\x20himbo\x20hinau\x20hinds\x20hinge\x20hings\x20hinky\x20hinny\x20hints\x20hiois\x20hiply\x20hippo\x20hippy\x20hired\x20hiree\x20hirer\x20hires\x20hissy\x20hists\x20hitch\x20hithe\x20hived\x20hiver\x20hives\x20hizen\x20hoaed\x20hoagy\x20hoard\x20hoars\x20hoary\x20hoast\x20hobby\x20hobos\x20hocks\x20hocus\x20hodad\x20hodja\x20hoers\x20hogan\x20hogen\x20hoggs\x20hoghs\x20hohed\x20hoick\x20hoiks\x20hoing\x20hoise\x20hoist\x20hoked\x20hokes\x20hokey\x20hokis\x20hokku\x20hokum\x20holds\x20holed\x20holes\x20holey\x20holks\x20holla\x20hollo\x20holly\x20holms\x20holon\x20holts\x20homas\x20homed\x20homer\x20homes\x20homey\x20homie\x20homme\x20homos\x20honan\x20honda\x20honds\x20honed\x20honer\x20hones\x20honey\x20hongi\x20hongs\x20honks\x20honky\x20honor\x20hooch\x20hoods\x20hoody\x20hooey\x20hoofs\x20hooka\x20hooks\x20hooky\x20hooly\x20hoons\x20hoops\x20hoord\x20hoosh\x20hoots\x20hooty\x20hoove\x20hoped\x20hoper\x20hopes\x20hoppy\x20horah\x20horal\x20horas\x20horde\x20horis\x20horme\x20horns\x20horse\x20horst\x20horsy\x20hosed\x20hosel\x20hosen\x20hoser\x20hoses\x20hosey\x20hosta\x20hosts\x20hotch\x20hotel\x20hoten\x20hotly\x20hotty\x20houff\x20houfs\x20hough\x20hound\x20houri\x20hours\x20house\x20houts\x20hovea\x20hoved\x20hovel\x20hoven\x20hover\x20hoves\x20howbe\x20howdy\x20howes\x20howff\x20howfs\x20howks\x20howls\x20howre\x20howso\x20hoxed\x20hoxes\x20hoyas\x20hoyed\x20hoyle\x20hubby\x20hucks\x20hudna\x20hudud\x20huers\x20huffs\x20huffy\x20huger\x20huggy\x20huhus\x20huias\x20hulas\x20hules\x20hulks\x20hulky\x20hullo\x20hulls\x20hully\x20human\x20humas\x20humfs\x20humic\x20humid\x20humor\x20humph\x20humps\x20humpy\x20humus\x20hunch\x20hunks\x20hunky\x20hunts\x20hurds\x20hurls\x20hurly\x20hurra\x20hurry\x20hurst\x20hurts\x20hushy\x20husks\x20husky\x20husos\x20hussy\x20hutch\x20hutia\x20huzza\x20huzzy\x20hwyls\x20hydra\x20hydro\x20hyena\x20hyens\x20hying\x20hykes\x20hylas\x20hyleg\x20hyles\x20hylic\x20hymen\x20hymns\x20hynde\x20hyoid\x20hyped\x20hyper\x20hypes\x20hypha\x20hypos\x20hyrax\x20hyson\x20hythe\x20iambi\x20iambs\x20icers\x20iched\x20iches\x20ichor\x20icier\x20icily\x20icing\x20icker\x20ickle\x20icons\x20ictal\x20ictic\x20ictus\x20idant\x20ideal\x20ideas\x20idees\x20ident\x20idiom\x20idiot\x20idled\x20idler\x20idles\x20idola\x20idols\x20idyll\x20idyls\x20iftar\x20igapo\x20igged\x20igloo\x20iglus\x20ihram\x20ikans\x20ikats\x20ikons\x20ileac\x20ileal\x20ileum\x20ileus\x20iliac\x20iliad\x20ilial\x20ilium\x20iller\x20illth\x20image\x20imago\x20imams\x20imari\x20imaum\x20imbar\x20imbed\x20imbue\x20imide\x20imido\x20imids\x20imine\x20imino\x20immew\x20immit\x20immix\x20imped\x20impel\x20impis\x20imply\x20impot\x20imshi\x20imshy\x20inane\x20inapt\x20inarm\x20inbye\x20incle\x20incog\x20incur\x20incus\x20incut\x20indew\x20index\x20indie\x20indol\x20indow\x20indri\x20indue\x20inept\x20inerm\x20inert\x20infer\x20infix\x20infos\x20infra\x20ingan\x20ingle\x20ingot\x20inion\x20inked\x20inker\x20inkle\x20inlay\x20inlet\x20inned\x20inner\x20inorb\x20input\x20inrun\x20inset\x20intel\x20inter\x20intil\x20intis\x20intra\x20intro\x20inula\x20inure\x20inurn\x20inust\x20invar\x20inwit\x20iodic\x20iodid\x20iodin\x20ionic\x20iotas\x20ippon\x20irade\x20irate\x20irids\x20iring\x20irked\x20iroko\x20irone\x20irons\x20irony\x20isbas\x20ishes\x20isled\x20isles\x20islet\x20isnae\x20issei\x20issue\x20istle\x20itchy\x20items\x20ither\x20ivied\x20ivies\x20ivory\x20ixias\x20ixora\x20ixtle\x20izard\x20izars\x20izzat\x20jaaps\x20jabot\x20jacal\x20jacks\x20jacky\x20jaded\x20jades\x20jafas\x20jagas\x20jager\x20jaggs\x20jaggy\x20jagir\x20jagra\x20jails\x20jakes\x20jakey\x20jalap\x20jalop\x20jambe\x20jambo\x20jambs\x20jambu\x20james\x20jammy\x20janes\x20janns\x20janny\x20janty\x20japan\x20japed\x20japer\x20japes\x20jarks\x20jarls\x20jarps\x20jarta\x20jarul\x20jasey\x20jaspe\x20jasps\x20jatos\x20jauks\x20jaunt\x20jaups\x20javas\x20javel\x20jawan\x20jawed\x20jaxie\x20jazzy\x20jeans\x20jeats\x20jebel\x20jedis\x20jeels\x20jeely\x20jeeps\x20jeers\x20jefes\x20jeffs\x20jehad\x20jehus\x20jelab\x20jello\x20jells\x20jelly\x20jembe\x20jemmy\x20jenny\x20jerid\x20jerks\x20jerky\x20jerry\x20jesse\x20jests\x20jesus\x20jetes\x20jeton\x20jetty\x20jeune\x20jewed\x20jewel\x20jewie\x20jhala\x20jiaos\x20jibbs\x20jibed\x20jiber\x20jibes\x20jiffs\x20jiffy\x20jiggy\x20jigot\x20jihad\x20jills\x20jilts\x20jimmy\x20jimpy\x20jingo\x20jinks\x20jinne\x20jinni\x20jinns\x20jirds\x20jirga\x20jirre\x20jisms\x20jived\x20jiver\x20jives\x20jivey\x20jnana\x20jobed\x20jobes\x20jocko\x20jocks\x20jodel\x20joeys\x20johns\x20joins\x20joint\x20joist\x20joked\x20joker\x20jokes\x20jokey\x20jokol\x20joled\x20joles\x20jolls\x20jolly\x20jolts\x20jolty\x20jomon\x20jomos\x20jones\x20jongs\x20jonty\x20jooks\x20joram\x20jorum\x20jotas\x20jotty\x20jotun\x20joual\x20jougs\x20jouks\x20joule\x20jours\x20joust\x20jowar\x20jowed\x20jowls\x20jowly\x20joyed\x20jubas\x20jubes\x20jucos\x20judas\x20judge\x20judos\x20jugal\x20jugum\x20juice\x20juicy\x20jujus\x20juked\x20jukes\x20jukus\x20julep\x20jumar\x20jumbo\x20jumby\x20jumps\x20jumpy\x20junco\x20junks\x20junky\x20junta\x20junto\x20jupes\x20jupon\x20jural\x20jurat\x20jurel\x20juror\x20justs\x20jutes\x20jutty\x20juves\x20kaama\x20kabab\x20kabar\x20kabob\x20kacha\x20kades\x20kadis\x20kafir\x20kagos\x20kagus\x20kahal\x20kaiak\x20kaids\x20kaies\x20kaifs\x20kaika\x20kaiks\x20kails\x20kaims\x20kaing\x20kains\x20kakas\x20kakis\x20kalam\x20kales\x20kalif\x20kalis\x20kalpa\x20kamas\x20kames\x20kamik\x20kamis\x20kamme\x20kanae\x20kanas\x20kandy\x20kaneh\x20kanes\x20kanga\x20kangs\x20kanji\x20kants\x20kanzu\x20kaons\x20kapas\x20kaphs\x20kapok\x20kappa\x20kaput\x20karas\x20karat\x20karks\x20karma\x20karns\x20karoo\x20karri\x20karst\x20karsy\x20karts\x20karzy\x20kasha\x20kasme\x20katas\x20katis\x20katti\x20kaugh\x20kauri\x20kauru\x20kaury\x20kavas\x20kawas\x20kawau\x20kawed\x20kayak\x20kayle\x20kayos\x20kazis\x20kazoo\x20kbars\x20kebab\x20kebar\x20kebob\x20kecks\x20kedge\x20kedgy\x20keech\x20keefs\x20keeks\x20keels\x20keeno\x20keens\x20keeps\x20keets\x20keeve\x20kefir\x20kehua\x20keirs\x20kelep\x20kelim\x20kells\x20kelly\x20kelps\x20kelpy\x20kelts\x20kelty\x20kembo\x20kembs\x20kemps\x20kempt\x20kempy\x20kenaf\x20kench\x20kendo\x20kenos\x20kente\x20kents\x20kepis\x20kerbs\x20kerel\x20kerfs\x20kerky\x20kerma\x20kerne\x20kerns\x20keros\x20kerry\x20kerve\x20kesar\x20kests\x20ketas\x20ketch\x20ketol\x20kevel\x20kevil\x20kexes\x20keyed\x20khadi\x20khafs\x20khaki\x20khans\x20khaph\x20khats\x20khaya\x20khazi\x20kheda\x20kheth\x20khets\x20khoja\x20khors\x20khoum\x20khuds\x20kiaat\x20kiang\x20kibbe\x20kibbi\x20kibei\x20kibes\x20kibla\x20kicks\x20kicky\x20kiddo\x20kiddy\x20kidel\x20kidge\x20kiefs\x20kiers\x20kieve\x20kight\x20kikes\x20kikoi\x20kiley\x20kilim\x20kills\x20kilns\x20kilos\x20kilps\x20kilts\x20kilty\x20kimbo\x20kinas\x20kinda\x20kinds\x20kindy\x20kines\x20kings\x20kinin\x20kinks\x20kinky\x20kinos\x20kiore\x20kiosk\x20kipes\x20kippa\x20kipps\x20kirby\x20kirks\x20kirns\x20kirri\x20kisan\x20kissy\x20kists\x20kited\x20kiter\x20kites\x20kithe\x20kiths\x20kitty\x20kivas\x20kiwis\x20klang\x20klaps\x20klett\x20klick\x20klieg\x20kliks\x20klong\x20kloof\x20kluge\x20klutz\x20knack\x20knags\x20knaps\x20knarl\x20knars\x20knaur\x20knave\x20knawe\x20knead\x20kneed\x20kneel\x20knees\x20knell\x20knelt\x20knife\x20knish\x20knits\x20knive\x20knobs\x20knock\x20knoll\x20knops\x20knosp\x20knots\x20knout\x20knowe\x20known\x20knows\x20knubs\x20knurl\x20knurr\x20knurs\x20knuts\x20koala\x20koans\x20koaps\x20koban\x20kobos\x20koels\x20koffs\x20kofta\x20kohas\x20kohls\x20koine\x20kojis\x20koker\x20kokra\x20kokum\x20kolas\x20kolos\x20kombu\x20konbu\x20kondo\x20konks\x20kooks\x20kooky\x20koori\x20kopek\x20kophs\x20kopje\x20koppa\x20korai\x20koras\x20korat\x20kores\x20korma\x20korun\x20korus\x20koses\x20kotch\x20kotos\x20kotow\x20koura\x20kraal\x20krabs\x20kraft\x20krait\x20krang\x20krans\x20kranz\x20kraut\x20kreep\x20kreng\x20krewe\x20krill\x20krona\x20krone\x20kroon\x20krubi\x20ksars\x20kudos\x20kudus\x20kudzu\x20kufis\x20kugel\x20kuias\x20kukri\x20kukus\x20kulak\x20kulan\x20kulas\x20kulfi\x20kumys\x20kuris\x20kurre\x20kurta\x20kurus\x20kusso\x20kutas\x20kutch\x20kutis\x20kutus\x20kuzus\x20kvass\x20kvell\x20kwela\x20kyack\x20kyaks\x20kyang\x20kyars\x20kyats\x20kybos\x20kydst\x20kyles\x20kylie\x20kylin\x20kylix\x20kyloe\x20kynde\x20kynds\x20kypes\x20kyrie\x20kytes\x20kythe\x20laari\x20labda\x20label\x20labis\x20labor\x20labra\x20laced\x20lacer\x20laces\x20lacet\x20lacey\x20lacks\x20laded\x20laden\x20lader\x20lades\x20ladle\x20laers\x20laevo\x20lagan\x20lager\x20lahar\x20laich\x20laics\x20laids\x20laigh\x20laika\x20laiks\x20laird\x20lairs\x20lairy\x20laith\x20laity\x20laked\x20laker\x20lakes\x20lakhs\x20lakin\x20laksa\x20laldy\x20lalls\x20lamas\x20lambs\x20lamby\x20lamed\x20lamer\x20lames\x20lamia\x20lammy\x20lamps\x20lanai\x20lanas\x20lance\x20lanch\x20lande\x20lands\x20lanes\x20lanks\x20lanky\x20lants\x20lapel\x20lapin\x20lapis\x20lapje\x20lapse\x20larch\x20lards\x20lardy\x20laree\x20lares\x20large\x20largo\x20laris\x20larks\x20larky\x20larns\x20larum\x20larva\x20lased\x20laser\x20lases\x20lassi\x20lasso\x20lassu\x20lasts\x20latah\x20latch\x20lated\x20laten\x20later\x20latex\x20lathe\x20lathi\x20laths\x20lathy\x20latke\x20latte\x20lauan\x20lauch\x20lauds\x20laufs\x20laugh\x20laund\x20laura\x20lavas\x20laved\x20laver\x20laves\x20lavra\x20lawed\x20lawer\x20lawin\x20lawks\x20lawns\x20lawny\x20laxer\x20laxes\x20laxly\x20layed\x20layer\x20layin\x20layup\x20lazar\x20lazed\x20lazes\x20lazos\x20lazzi\x20lazzo\x20leach\x20leads\x20leady\x20leafs\x20leafy\x20leaks\x20leaky\x20leams\x20leans\x20leant\x20leany\x20leaps\x20leapt\x20leare\x20learn\x20lears\x20leary\x20lease\x20leash\x20least\x20leats\x20leave\x20leavy\x20leaze\x20leben\x20leccy\x20ledge\x20ledgy\x20ledum\x20leear\x20leech\x20leeks\x20leeps\x20leers\x20leery\x20leese\x20leets\x20lefte\x20lefts\x20lefty\x20legal\x20leger\x20leges\x20legge\x20leggy\x20legit\x20lehrs\x20lehua\x20leirs\x20leish\x20leman\x20lemed\x20lemel\x20lemes\x20lemma\x20lemon\x20lemur\x20lends\x20lenes\x20lengs\x20lenis\x20lenos\x20lense\x20lenti\x20lento\x20leone\x20leper\x20lepid\x20lepra\x20lepta\x20lered\x20leres\x20lerps\x20lesbo\x20leses\x20lests\x20letch\x20lethe\x20letup\x20leuch\x20leuco\x20leuds\x20leugh\x20levee\x20level\x20lever\x20levin\x20levis\x20lewis\x20lexes\x20lexis\x20lezes\x20lezza\x20lezzy\x20liana\x20liane\x20liang\x20liard\x20liars\x20liart\x20libel\x20liber\x20libra\x20libri\x20lichi\x20licht\x20licit\x20licks\x20lidar\x20lidos\x20liefs\x20liege\x20liens\x20liers\x20lieus\x20lieve\x20lifer\x20lifes\x20lifts\x20ligan\x20liger\x20ligge\x20light\x20ligne\x20liked\x20liken\x20liker\x20likes\x20likin\x20lilac\x20lills\x20lilos\x20lilts\x20liman\x20limas\x20limax\x20limba\x20limbi\x20limbo\x20limbs\x20limby\x20limed\x20limen\x20limes\x20limey\x20limit\x20limma\x20limns\x20limos\x20limpa\x20limps\x20linac\x20linch\x20linds\x20lindy\x20lined\x20linen\x20liner\x20lines\x20liney\x20linga\x20lingo\x20lings\x20lingy\x20linin\x20links\x20linky\x20linns\x20linny\x20linos\x20lints\x20linty\x20linum\x20linux\x20lions\x20lipid\x20lipin\x20lipos\x20lippy\x20liras\x20lirks\x20lirot\x20lisks\x20lisle\x20lisps\x20lists\x20litai\x20litas\x20lited\x20liter\x20lites\x20lithe\x20litho\x20liths\x20litre\x20lived\x20liven\x20liver\x20lives\x20livid\x20livor\x20livre\x20llama\x20llano\x20loach\x20loads\x20loafs\x20loams\x20loamy\x20loans\x20loast\x20loath\x20loave\x20lobar\x20lobby\x20lobed\x20lobes\x20lobos\x20lobus\x20local\x20lochs\x20locks\x20locos\x20locum\x20locus\x20loden\x20lodes\x20lodge\x20loess\x20lofts\x20lofty\x20logan\x20loges\x20loggy\x20logia\x20logic\x20logie\x20login\x20logoi\x20logon\x20logos\x20lohan\x20loids\x20loins\x20loipe\x20loirs\x20lokes\x20lolls\x20lolly\x20lolog\x20lomas\x20lomed\x20lomes\x20loner\x20longa\x20longe\x20longs\x20looby\x20looed\x20looey\x20loofa\x20loofs\x20looie\x20looks\x20looms\x20loons\x20loony\x20loops\x20loopy\x20loord\x20loose\x20loots\x20loped\x20loper\x20lopes\x20loppy\x20loral\x20loran\x20lords\x20lordy\x20lorel\x20lores\x20loric\x20loris\x20lorry\x20losed\x20losel\x20losen\x20loser\x20loses\x20lossy\x20lotah\x20lotas\x20lotes\x20lotic\x20lotos\x20lotte\x20lotto\x20lotus\x20loued\x20lough\x20louie\x20louis\x20louma\x20lound\x20louns\x20loupe\x20loups\x20loure\x20lours\x20loury\x20louse\x20lousy\x20louts\x20lovat\x20loved\x20lover\x20loves\x20lovey\x20lowan\x20lowed\x20lower\x20lowes\x20lowly\x20lownd\x20lowne\x20lowns\x20lowps\x20lowry\x20lowse\x20lowts\x20loxed\x20loxes\x20loyal\x20lozen\x20luach\x20luaus\x20lubed\x20lubes\x20lubra\x20luces\x20lucid\x20lucks\x20lucky\x20lucre\x20ludes\x20ludic\x20ludos\x20luffa\x20luffs\x20luged\x20luger\x20luges\x20lulls\x20lulus\x20lumas\x20lumen\x20lumme\x20lummy\x20lumps\x20lumpy\x20lunar\x20lunas\x20lunch\x20lunes\x20lunet\x20lunge\x20lungi\x20lungs\x20lunks\x20lunts\x20lupin\x20lupus\x20lurch\x20lured\x20lurer\x20lures\x20lurex\x20lurgi\x20lurgy\x20lurid\x20lurks\x20lurry\x20lurve\x20luser\x20lushy\x20lusks\x20lusts\x20lusty\x20lusus\x20lutea\x20luted\x20luter\x20lutes\x20luvvy\x20luxes\x20lweis\x20lyams\x20lyard\x20lyart\x20lyase\x20lycea\x20lycee\x20lycra\x20lying\x20lymes\x20lymph\x20lynch\x20lynes\x20lyres\x20lyric\x20lysed\x20lyses\x20lysin\x20lysis\x20lysol\x20lyssa\x20lyted\x20lytes\x20lythe\x20lytic\x20lytta\x20maaed\x20maare\x20maars\x20mabes\x20macaw\x20maced\x20macer\x20maces\x20mache\x20machi\x20macho\x20machs\x20macks\x20macle\x20macon\x20macro\x20madam\x20madge\x20madid\x20madly\x20madre\x20mafia\x20mafic\x20mages\x20maggs\x20magic\x20magma\x20magot\x20magus\x20mahoe\x20mahua\x20mahwa\x20maids\x20maiko\x20maiks\x20maile\x20maill\x20mails\x20maims\x20mains\x20maire\x20mairs\x20maise\x20maist\x20maize\x20major\x20makar\x20maker\x20makes\x20makis\x20makos\x20malam\x20malar\x20malas\x20malax\x20males\x20malic\x20malik\x20malis\x20malls\x20malms\x20malmy\x20malts\x20malty\x20malva\x20malwa\x20mamas\x20mamba\x20mambo\x20mamee\x20mamey\x20mamie\x20mamma\x20mammy\x20manas\x20manat\x20mandi\x20maned\x20maneh\x20manes\x20manet\x20manga\x20mange\x20mango\x20mangs\x20mangy\x20mania\x20manic\x20manis\x20manky\x20manly\x20manna\x20manor\x20manos\x20manse\x20manta\x20manto\x20manty\x20manul\x20manus\x20mapau\x20maple\x20maqui\x20marae\x20marah\x20maras\x20march\x20marcs\x20mardy\x20mares\x20marge\x20margs\x20maria\x20marid\x20marka\x20marks\x20marle\x20marls\x20marly\x20marms\x20maron\x20maror\x20marri\x20marry\x20marse\x20marsh\x20marts\x20marvy\x20masas\x20mased\x20maser\x20mases\x20mashy\x20masks\x20mason\x20massa\x20masse\x20massy\x20masts\x20masty\x20masus\x20matai\x20match\x20mated\x20mater\x20mates\x20matey\x20maths\x20matin\x20matlo\x20matte\x20matts\x20matza\x20matzo\x20mauby\x20mauds\x20mauls\x20maund\x20mauri\x20mauts\x20mauve\x20maven\x20mavie\x20mavin\x20mavis\x20mawed\x20mawks\x20mawky\x20mawrs\x20maxed\x20maxes\x20maxim\x20maxis\x20mayan\x20mayas\x20maybe\x20mayed\x20mayor\x20mayos\x20mayst\x20mazed\x20mazer\x20mazes\x20mazey\x20mazut\x20mbira\x20meads\x20meals\x20mealy\x20meane\x20means\x20meant\x20meany\x20meare\x20mease\x20meath\x20meats\x20meaty\x20mebos\x20mecca\x20mecks\x20medal\x20media\x20medic\x20medii\x20medle\x20meeds\x20meers\x20meets\x20meffs\x20meins\x20meint\x20meiny\x20meith\x20mekka\x20melas\x20melds\x20melee\x20melic\x20melik\x20mells\x20melon\x20melts\x20melty\x20memes\x20memos\x20menad\x20mends\x20mened\x20menes\x20menge\x20mengs\x20mensa\x20mense\x20mensh\x20menta\x20mento\x20menus\x20meous\x20meows\x20merch\x20mercs\x20mercy\x20merde\x20mered\x20merel\x20merer\x20meres\x20merge\x20meril\x20meris\x20merit\x20merks\x20merle\x20merls\x20merry\x20merse\x20mesal\x20mesas\x20mesel\x20meses\x20meshy\x20mesic\x20mesne\x20meson\x20messy\x20mesto\x20metal\x20meted\x20meter\x20metes\x20metho\x20meths\x20metic\x20metif\x20metis\x20metol\x20metre\x20metro\x20meuse\x20meved\x20meves\x20mewed\x20mewls\x20meynt\x20mezes\x20mezze\x20mezzo\x20mhorr\x20miaou\x20miaow\x20miasm\x20miaul\x20micas\x20miche\x20micht\x20micks\x20micky\x20micos\x20micra\x20micro\x20middy\x20midge\x20midgy\x20midis\x20midst\x20miens\x20mieve\x20miffs\x20miffy\x20mifty\x20miggs\x20might\x20mihis\x20miked\x20mikes\x20mikra\x20milch\x20milds\x20miler\x20miles\x20milia\x20milko\x20milks\x20milky\x20mille\x20mills\x20milor\x20milos\x20milpa\x20milts\x20milty\x20miltz\x20mimed\x20mimeo\x20mimer\x20mimes\x20mimic\x20mimsy\x20minae\x20minar\x20minas\x20mince\x20mincy\x20minds\x20mined\x20miner\x20mines\x20minge\x20mings\x20mingy\x20minim\x20minis\x20minke\x20minks\x20minny\x20minor\x20minos\x20mints\x20minty\x20minus\x20mired\x20mires\x20mirex\x20mirin\x20mirks\x20mirky\x20mirly\x20mirth\x20mirvs\x20mirza\x20misch\x20misdo\x20miser\x20mises\x20misgo\x20misos\x20missa\x20missy\x20mists\x20misty\x20mitch\x20miter\x20mites\x20mitis\x20mitre\x20mitts\x20mixed\x20mixen\x20mixer\x20mixes\x20mixte\x20mixup\x20mizen\x20mizzy\x20mneme\x20moans\x20moats\x20mobby\x20mobes\x20mobie\x20moble\x20mocha\x20mochs\x20mochy\x20mocks\x20modal\x20model\x20modem\x20moder\x20modes\x20modge\x20modii\x20modus\x20moers\x20mofos\x20moggy\x20mogul\x20mohel\x20mohrs\x20mohua\x20mohur\x20moils\x20moira\x20moire\x20moist\x20moits\x20mojos\x20mokes\x20mokis\x20mokos\x20molal\x20molar\x20molas\x20molds\x20moldy\x20moles\x20molla\x20molls\x20molly\x20molto\x20molts\x20momes\x20momma\x20mommy\x20momus\x20monad\x20monal\x20monas\x20monde\x20mondo\x20moner\x20money\x20mongo\x20mongs\x20monie\x20monks\x20monos\x20monte\x20month\x20monty\x20mooch\x20moods\x20moody\x20mooed\x20mooks\x20moola\x20mooli\x20mools\x20mooly\x20moons\x20moony\x20moops\x20moors\x20moory\x20moose\x20moots\x20moove\x20moped\x20moper\x20mopes\x20mopey\x20moppy\x20mopsy\x20mopus\x20morae\x20moral\x20moras\x20morat\x20moray\x20morel\x20mores\x20moria\x20morne\x20morns\x20moron\x20morph\x20morra\x20morro\x20morse\x20morts\x20mosed\x20moses\x20mosey\x20mosks\x20mosso\x20mossy\x20moste\x20mosts\x20moted\x20motel\x20moten\x20motes\x20motet\x20motey\x20moths\x20mothy\x20motif\x20motis\x20motor\x20motte\x20motto\x20motts\x20motty\x20motus\x20motza\x20mouch\x20moues\x20mould\x20mouls\x20moult\x20mound\x20mount\x20moups\x20mourn\x20mouse\x20moust\x20mousy\x20mouth\x20moved\x20mover\x20moves\x20movie\x20mowas\x20mowed\x20mower\x20mowra\x20moxas\x20moxie\x20moyas\x20moyle\x20moyls\x20mozed\x20mozes\x20mozos\x20mpret\x20mucho\x20mucic\x20mucid\x20mucin\x20mucks\x20mucky\x20mucor\x20mucro\x20mucus\x20muddy\x20mudge\x20mudir\x20mudra\x20muffs\x20mufti\x20mugga\x20muggs\x20muggy\x20muhly\x20muids\x20muils\x20muirs\x20muist\x20mujik\x20mulch\x20mulct\x20muled\x20mules\x20muley\x20mulga\x20mulla\x20mulls\x20mulse\x20mulsh\x20mumms\x20mummy\x20mumps\x20mumsy\x20mumus\x20munch\x20munga\x20mungo\x20mungs\x20munis\x20munts\x20muntu\x20muons\x20mural\x20muras\x20mured\x20mures\x20murex\x20murid\x20murks\x20murky\x20murls\x20murly\x20murra\x20murre\x20murri\x20murrs\x20murry\x20murti\x20murva\x20musar\x20musca\x20mused\x20muser\x20muses\x20muset\x20musha\x20mushy\x20music\x20musit\x20musks\x20musky\x20musos\x20musse\x20mussy\x20musth\x20musts\x20musty\x20mutch\x20muted\x20muter\x20mutes\x20mutis\x20muton\x20mutts\x20muxed\x20muxes\x20muzzy\x20mvule\x20myall\x20mylar\x20mynah\x20mynas\x20myoid\x20myoma\x20myope\x20myops\x20myopy\x20myrrh\x20mysid\x20mythi\x20myths\x20mythy\x20myxos\x20mzees\x20naams\x20naans\x20nabes\x20nabis\x20nabks\x20nabla\x20nabob\x20nache\x20nacho\x20nacre\x20nadas\x20nadir\x20naeve\x20naevi\x20naffs\x20nagas\x20naggy\x20nagor\x20nahal\x20naiad\x20naifs\x20naiks\x20nails\x20naira\x20nairu\x20naive\x20naked\x20naker\x20nakfa\x20nalas\x20naled\x20nalla\x20named\x20namer\x20names\x20namma\x20nanas\x20nance\x20nancy\x20nandu\x20nanna\x20nanny\x20nanua\x20napas\x20naped\x20napes\x20napoo\x20nappa\x20nappe\x20nappy\x20naras\x20narco\x20narcs\x20nards\x20nares\x20naric\x20naris\x20narks\x20narky\x20narre\x20nasal\x20nashi\x20nasty\x20natal\x20natch\x20nates\x20natis\x20natty\x20nauch\x20naunt\x20naval\x20navar\x20navel\x20naves\x20navew\x20navvy\x20nawab\x20nazes\x20nazir\x20nazis\x20neafe\x20neals\x20neaps\x20nears\x20neath\x20neats\x20nebek\x20nebel\x20necks\x20neddy\x20needs\x20needy\x20neeld\x20neele\x20neemb\x20neems\x20neeps\x20neese\x20neeze\x20negro\x20negus\x20neifs\x20neigh\x20neist\x20neive\x20nelis\x20nelly\x20nemas\x20nemns\x20nempt\x20nenes\x20neons\x20neper\x20nepit\x20neral\x20nerds\x20nerdy\x20nerka\x20nerks\x20nerol\x20nerts\x20nertz\x20nerve\x20nervy\x20nests\x20netes\x20netop\x20netts\x20netty\x20neuks\x20neume\x20neums\x20nevel\x20never\x20neves\x20nevus\x20newed\x20newel\x20newer\x20newie\x20newly\x20newsy\x20newts\x20nexts\x20nexus\x20ngaio\x20ngana\x20ngati\x20ngoma\x20ngwee\x20nicad\x20nicer\x20niche\x20nicht\x20nicks\x20nicky\x20nicol\x20nidal\x20nided\x20nides\x20nidor\x20nidus\x20niece\x20niefs\x20nieve\x20nifes\x20niffs\x20niffy\x20nifty\x20niger\x20nighs\x20night\x20nihil\x20nikau\x20nills\x20nimbi\x20nimbs\x20nimps\x20nines\x20ninja\x20ninny\x20ninon\x20ninth\x20nipas\x20nippy\x20niqab\x20nirls\x20nirly\x20nisei\x20nisse\x20nisus\x20niter\x20nites\x20nitid\x20niton\x20nitre\x20nitro\x20nitry\x20nitty\x20nival\x20nixed\x20nixer\x20nixes\x20nixie\x20nizam\x20nkosi\x20noahs\x20nobby\x20noble\x20nobly\x20nocks\x20nodal\x20noddy\x20nodes\x20nodus\x20noels\x20noggs\x20nohow\x20noils\x20noily\x20noint\x20noirs\x20noise\x20noisy\x20noles\x20nolls\x20nolos\x20nomad\x20nomas\x20nomen\x20nomes\x20nomic\x20nomoi\x20nomos\x20nonas\x20nonce\x20nones\x20nonet\x20nongs\x20nonis\x20nonny\x20nonyl\x20nooit\x20nooks\x20nooky\x20noons\x20noops\x20noose\x20nopal\x20noria\x20noris\x20norks\x20norma\x20norms\x20north\x20nosed\x20noser\x20noses\x20nosey\x20notal\x20notch\x20noted\x20noter\x20notes\x20notum\x20nould\x20noule\x20nouls\x20nouns\x20nouny\x20noups\x20novae\x20novas\x20novel\x20novum\x20noway\x20nowed\x20nowls\x20nowts\x20nowty\x20noxal\x20noxes\x20noyau\x20noyed\x20noyes\x20nubby\x20nubia\x20nucha\x20nuddy\x20nuder\x20nudes\x20nudge\x20nudie\x20nudzh\x20nuffs\x20nugae\x20nuked\x20nukes\x20nulla\x20nulls\x20numbs\x20numen\x20nunny\x20nurds\x20nurdy\x20nurls\x20nurrs\x20nurse\x20nutso\x20nutsy\x20nutty\x20nyaff\x20nyala\x20nying\x20nylon\x20nymph\x20nyssa\x20oaked\x20oaken\x20oaker\x20oakum\x20oared\x20oases\x20oasis\x20oasts\x20oaten\x20oater\x20oaths\x20oaves\x20obang\x20obeah\x20obeli\x20obese\x20obeys\x20obias\x20obied\x20obiit\x20obits\x20objet\x20oboes\x20obole\x20oboli\x20obols\x20occam\x20occur\x20ocean\x20ocher\x20oches\x20ochre\x20ochry\x20ocker\x20ocrea\x20octad\x20octal\x20octan\x20octas\x20octet\x20octyl\x20oculi\x20odahs\x20odals\x20odder\x20oddly\x20odeon\x20odeum\x20odism\x20odist\x20odium\x20odors\x20odour\x20odsos\x20odyle\x20odyls\x20ofays\x20offal\x20offed\x20offer\x20oflag\x20often\x20ofter\x20ogams\x20ogees\x20oggin\x20ogham\x20ogive\x20ogled\x20ogler\x20ogles\x20ogmic\x20ogres\x20ohias\x20ohing\x20ohmic\x20ohone\x20oidia\x20oiled\x20oiler\x20oinks\x20oints\x20ojime\x20okapi\x20okays\x20okehs\x20okras\x20oktas\x20olden\x20older\x20oldie\x20oleic\x20olein\x20olent\x20oleos\x20oleum\x20olios\x20olive\x20ollas\x20ollav\x20oller\x20ollie\x20ology\x20olpae\x20olpes\x20omasa\x20omber\x20ombre\x20ombus\x20omega\x20omens\x20omers\x20omits\x20omlah\x20omovs\x20omrah\x20oncer\x20onces\x20oncet\x20oncus\x20onely\x20oners\x20onery\x20onion\x20onium\x20onkus\x20onlay\x20onned\x20onset\x20ontic\x20oobit\x20oohed\x20oomph\x20oonts\x20ooped\x20oorie\x20ooses\x20ootid\x20oozed\x20oozes\x20opahs\x20opals\x20opens\x20opepe\x20opera\x20opine\x20oping\x20opium\x20oppos\x20opsin\x20opted\x20opter\x20optic\x20orach\x20oracy\x20orals\x20orang\x20orant\x20orate\x20orbed\x20orbit\x20orcas\x20orcin\x20order\x20ordos\x20oread\x20orfes\x20organ\x20orgia\x20orgic\x20orgue\x20oribi\x20oriel\x20orixa\x20orles\x20orlon\x20orlop\x20ormer\x20ornis\x20orpin\x20orris\x20ortho\x20orval\x20orzos\x20oscar\x20oshac\x20osier\x20osmic\x20osmol\x20ossia\x20ostia\x20otaku\x20otary\x20other\x20ottar\x20otter\x20ottos\x20oubit\x20oucht\x20ought\x20ouija\x20oulks\x20oumas\x20ounce\x20oundy\x20oupas\x20ouped\x20ouphe\x20ouphs\x20ourie\x20ousel\x20ousts\x20outby\x20outdo\x20outed\x20outer\x20outgo\x20outre\x20outro\x20ouzel\x20ouzos\x20ovals\x20ovary\x20ovate\x20ovels\x20ovens\x20overs\x20overt\x20ovine\x20ovist\x20ovoid\x20ovoli\x20ovolo\x20ovule\x20owche\x20owing\x20owled\x20owler\x20owlet\x20owned\x20owner\x20owres\x20owrie\x20owsen\x20oxbow\x20oxers\x20oxeye\x20oxide\x20oxids\x20oxime\x20oxims\x20oxlip\x20oxter\x20oyers\x20ozeki\x20ozone\x20ozzie\x20paals\x20pacas\x20paced\x20pacer\x20paces\x20pacey\x20pacha\x20packs\x20pacos\x20pacta\x20pacts\x20paddy\x20padis\x20padle\x20padma\x20padre\x20padri\x20paean\x20paeon\x20pagan\x20paged\x20pager\x20pages\x20pagle\x20pagod\x20pagri\x20paiks\x20pails\x20pains\x20paint\x20paire\x20pairs\x20paisa\x20paise\x20pakka\x20palas\x20palay\x20palea\x20paled\x20paler\x20pales\x20palet\x20palki\x20palla\x20palls\x20pally\x20palms\x20palmy\x20palpi\x20palps\x20palsy\x20pampa\x20panax\x20pance\x20panda\x20pands\x20pandy\x20paned\x20panel\x20panes\x20panga\x20pangs\x20panic\x20panim\x20panne\x20pansy\x20panto\x20pants\x20panty\x20paoli\x20paolo\x20papal\x20papas\x20papaw\x20paper\x20papes\x20pappi\x20pappy\x20parae\x20paras\x20parch\x20pardi\x20pards\x20pardy\x20pared\x20pareo\x20parer\x20pares\x20pareu\x20parev\x20parge\x20pargo\x20paris\x20parka\x20parki\x20parks\x20parky\x20parle\x20parly\x20parol\x20parps\x20parra\x20parrs\x20parry\x20parse\x20parti\x20parts\x20party\x20parve\x20parvo\x20paseo\x20pases\x20pasha\x20pashm\x20paspy\x20passe\x20pasta\x20paste\x20pasts\x20pasty\x20patch\x20pated\x20paten\x20pater\x20pates\x20paths\x20patin\x20patio\x20patly\x20patsy\x20patte\x20patty\x20patus\x20pauas\x20pauls\x20pause\x20pavan\x20paved\x20paven\x20paver\x20paves\x20pavid\x20pavin\x20pavis\x20pawas\x20pawaw\x20pawed\x20pawer\x20pawks\x20pawky\x20pawls\x20pawns\x20paxes\x20payed\x20payee\x20payer\x20payor\x20paysd\x20peace\x20peach\x20peage\x20peags\x20peaks\x20peaky\x20peals\x20peans\x20peare\x20pearl\x20pears\x20peart\x20pease\x20peats\x20peaty\x20peavy\x20peaze\x20pebas\x20pecan\x20pechs\x20pecke\x20pecks\x20pecky\x20pedal\x20pedes\x20pedro\x20peece\x20peeks\x20peels\x20peens\x20peeoy\x20peepe\x20peeps\x20peers\x20peery\x20peeve\x20peggy\x20peghs\x20peins\x20peise\x20peize\x20pekan\x20pekes\x20pekin\x20pekoe\x20pelas\x20peles\x20pelfs\x20pells\x20pelma\x20pelon\x20pelta\x20pelts\x20penal\x20pence\x20pends\x20pendu\x20pened\x20penes\x20pengo\x20penie\x20penks\x20penna\x20penne\x20penni\x20penny\x20pents\x20peons\x20peony\x20pepla\x20pepos\x20peppy\x20perai\x20perce\x20perch\x20perdu\x20perdy\x20perea\x20peres\x20peril\x20peris\x20perks\x20perky\x20perms\x20perns\x20perps\x20perry\x20perse\x20perst\x20perts\x20perve\x20pervs\x20pesky\x20pesos\x20pesto\x20pests\x20pesty\x20petal\x20petar\x20peter\x20petit\x20petre\x20petti\x20petto\x20petty\x20pewee\x20pewit\x20peyse\x20phage\x20phang\x20phare\x20phase\x20pheer\x20phene\x20pheon\x20phese\x20phial\x20phlox\x20phoca\x20phohs\x20phone\x20phono\x20phons\x20phony\x20photo\x20phots\x20phpht\x20phuts\x20phyla\x20phyle\x20piano\x20pians\x20pibal\x20pical\x20picas\x20piccy\x20picks\x20picky\x20picot\x20picra\x20picul\x20piece\x20piend\x20piers\x20piert\x20pieta\x20piets\x20piety\x20piezo\x20piggy\x20pight\x20pigmy\x20piing\x20pikas\x20pikau\x20piked\x20piker\x20pikes\x20pikey\x20pikis\x20pikul\x20pilaf\x20pilao\x20pilar\x20pilau\x20pilaw\x20pilch\x20pilea\x20piled\x20pilei\x20piler\x20piles\x20pilis\x20pills\x20pilot\x20pilow\x20pilum\x20pilus\x20pimas\x20pimps\x20pinas\x20pinch\x20pined\x20pines\x20piney\x20pingo\x20pings\x20pinko\x20pinks\x20pinky\x20pinna\x20pinny\x20pinon\x20pinot\x20pinta\x20pinto\x20pints\x20pinup\x20pions\x20piony\x20pious\x20pioye\x20pioys\x20pipal\x20pipas\x20piped\x20piper\x20pipes\x20pipet\x20pipis\x20pipit\x20pippy\x20pipul\x20pique\x20pirai\x20pirls\x20pirns\x20pirog\x20pisco\x20pises\x20pisky\x20pisos\x20piste\x20pitas\x20pitch\x20piths\x20pithy\x20piton\x20pitta\x20piums\x20pivot\x20pixel\x20pixes\x20pixie\x20pized\x20pizes\x20pizza\x20plaas\x20place\x20plack\x20plage\x20plaid\x20plain\x20plait\x20plane\x20plank\x20plans\x20plant\x20plaps\x20plash\x20plasm\x20plast\x20plate\x20plats\x20platy\x20playa\x20plays\x20plaza\x20plead\x20pleas\x20pleat\x20plebe\x20plebs\x20plena\x20pleon\x20plesh\x20plews\x20plica\x20plied\x20plier\x20plies\x20plims\x20pling\x20plink\x20ploat\x20plods\x20plong\x20plonk\x20plook\x20plops\x20plots\x20plotz\x20plouk\x20plows\x20ploys\x20pluck\x20plues\x20pluff\x20plugs\x20plumb\x20plume\x20plump\x20plums\x20plumy\x20plunk\x20plush\x20plyer\x20poach\x20poaka\x20poake\x20poboy\x20pocks\x20pocky\x20podal\x20poddy\x20podex\x20podge\x20podgy\x20podia\x20poems\x20poeps\x20poesy\x20poets\x20pogey\x20pogge\x20pogos\x20poilu\x20poind\x20point\x20poise\x20pokal\x20poked\x20poker\x20pokes\x20pokey\x20pokie\x20polar\x20poled\x20poler\x20poles\x20poley\x20polio\x20polis\x20polje\x20polka\x20polks\x20polls\x20polly\x20polos\x20polts\x20polyp\x20polys\x20pombe\x20pomes\x20pommy\x20pomos\x20pomps\x20ponce\x20poncy\x20ponds\x20pones\x20poney\x20ponga\x20pongo\x20pongs\x20pongy\x20ponks\x20ponts\x20ponty\x20ponzu\x20pooch\x20poods\x20pooed\x20poofs\x20poofy\x20poohs\x20pooja\x20pooka\x20pooks\x20pools\x20poons\x20poops\x20poori\x20poort\x20poots\x20poove\x20poovy\x20popes\x20poppa\x20poppy\x20popsy\x20porae\x20poral\x20porch\x20pored\x20porer\x20pores\x20porge\x20porgy\x20porks\x20porky\x20porns\x20porny\x20porta\x20ports\x20porty\x20posed\x20poser\x20poses\x20posey\x20posho\x20posit\x20posse\x20posts\x20potae\x20potch\x20poted\x20potes\x20potin\x20potoo\x20potsy\x20potto\x20potts\x20potty\x20pouch\x20pouff\x20poufs\x20pouke\x20pouks\x20poule\x20poulp\x20poult\x20pound\x20poupe\x20poupt\x20pours\x20pouts\x20pouty\x20powan\x20power\x20powin\x20pownd\x20powns\x20powny\x20powre\x20poxed\x20poxes\x20poynt\x20poyou\x20poyse\x20pozzy\x20praam\x20prads\x20prahu\x20prams\x20prana\x20prang\x20prank\x20praos\x20prase\x20prate\x20prats\x20pratt\x20praty\x20praus\x20prawn\x20prays\x20predy\x20preed\x20preen\x20prees\x20preif\x20prems\x20premy\x20prent\x20preop\x20preps\x20presa\x20prese\x20press\x20prest\x20preve\x20prexy\x20preys\x20prial\x20price\x20pricy\x20pride\x20pried\x20prief\x20prier\x20pries\x20prigs\x20prill\x20prima\x20prime\x20primi\x20primo\x20primp\x20prims\x20primy\x20prink\x20print\x20prion\x20prior\x20prise\x20prism\x20priss\x20privy\x20prize\x20proas\x20probe\x20probs\x20prods\x20proem\x20profs\x20progs\x20proin\x20proke\x20prole\x20proll\x20promo\x20proms\x20prone\x20prong\x20pronk\x20proof\x20props\x20prore\x20prose\x20proso\x20pross\x20prost\x20prosy\x20proud\x20proul\x20prove\x20prowl\x20prows\x20proxy\x20proyn\x20prude\x20prune\x20prunt\x20pruta\x20pryer\x20pryse\x20psalm\x20pseud\x20pshaw\x20psion\x20psoae\x20psoai\x20psoas\x20psora\x20psych\x20psyop\x20pubes\x20pubic\x20pubis\x20pucan\x20pucer\x20puces\x20pucka\x20pucks\x20puddy\x20pudge\x20pudgy\x20pudic\x20pudor\x20pudsy\x20pudus\x20puers\x20puffs\x20puffy\x20puggy\x20pugil\x20puhas\x20pujah\x20pujas\x20puked\x20puker\x20pukes\x20pukka\x20pukus\x20pulao\x20pulas\x20puled\x20puler\x20pules\x20pulik\x20pulis\x20pulka\x20pulks\x20pulli\x20pulls\x20pulmo\x20pulps\x20pulpy\x20pulse\x20pulus\x20pumas\x20pumie\x20pumps\x20punas\x20punce\x20punch\x20punga\x20pungs\x20punji\x20punka\x20punks\x20punky\x20punny\x20punto\x20punts\x20punty\x20pupae\x20pupal\x20pupas\x20pupil\x20puppy\x20pupus\x20purda\x20pured\x20puree\x20purer\x20pures\x20purge\x20purim\x20purin\x20puris\x20purls\x20purpy\x20purrs\x20purse\x20pursy\x20purty\x20puses\x20pushy\x20pusle\x20putid\x20puton\x20putti\x20putto\x20putts\x20putty\x20puzel\x20pyats\x20pyets\x20pygal\x20pygmy\x20pyins\x20pylon\x20pyned\x20pynes\x20pyoid\x20pyots\x20pyral\x20pyran\x20pyres\x20pyrex\x20pyric\x20pyros\x20pyxed\x20pyxes\x20pyxie\x20pyxis\x20pzazz\x20qadis\x20qaids\x20qanat\x20qibla\x20qophs\x20qorma\x20quack\x20quads\x20quaff\x20quags\x20quail\x20quair\x20quais\x20quake\x20quaky\x20quale\x20qualm\x20quant\x20quare\x20quark\x20quart\x20quash\x20quasi\x20quass\x20quate\x20quats\x20quayd\x20quays\x20qubit\x20quean\x20queen\x20queer\x20quell\x20queme\x20quena\x20quern\x20query\x20quest\x20queue\x20queyn\x20queys\x20quich\x20quick\x20quids\x20quiet\x20quiff\x20quill\x20quilt\x20quims\x20quina\x20quine\x20quino\x20quins\x20quint\x20quipo\x20quips\x20quipu\x20quire\x20quirk\x20quirt\x20quist\x20quite\x20quits\x20quoad\x20quods\x20quoif\x20quoin\x20quoit\x20quoll\x20quonk\x20quops\x20quota\x20quote\x20quoth\x20qursh\x20quyte\x20rabat\x20rabbi\x20rabic\x20rabid\x20rabis\x20raced\x20racer\x20races\x20rache\x20racks\x20racon\x20radar\x20radge\x20radii\x20radio\x20radix\x20radon\x20raffs\x20rafts\x20ragas\x20ragde\x20raged\x20ragee\x20rager\x20rages\x20ragga\x20raggs\x20raggy\x20ragis\x20rahed\x20rahui\x20raias\x20raids\x20raiks\x20raile\x20rails\x20raine\x20rains\x20rainy\x20raird\x20raise\x20raita\x20raits\x20rajah\x20rajas\x20rajes\x20raked\x20rakee\x20raker\x20rakes\x20rakis\x20rakus\x20rales\x20rally\x20ralph\x20ramal\x20ramee\x20ramen\x20ramet\x20ramie\x20ramin\x20ramis\x20rammy\x20ramps\x20ramus\x20ranas\x20rance\x20ranch\x20rands\x20randy\x20ranee\x20range\x20rangi\x20rangy\x20ranid\x20ranis\x20ranke\x20ranks\x20rants\x20raped\x20raper\x20rapes\x20raphe\x20rapid\x20rappe\x20rared\x20raree\x20rarer\x20rares\x20rarks\x20rased\x20raser\x20rases\x20rasps\x20raspy\x20rasse\x20rasta\x20ratal\x20ratan\x20ratas\x20ratch\x20rated\x20ratel\x20rater\x20rates\x20ratha\x20rathe\x20raths\x20ratio\x20ratoo\x20ratos\x20ratty\x20ratus\x20rauns\x20raupo\x20raved\x20ravel\x20raven\x20raver\x20raves\x20ravin\x20rawer\x20rawin\x20rawly\x20rawns\x20raxed\x20raxes\x20rayah\x20rayas\x20rayed\x20rayle\x20rayne\x20rayon\x20razed\x20razee\x20razer\x20razes\x20razoo\x20razor\x20reach\x20react\x20readd\x20reads\x20ready\x20reaks\x20realm\x20realo\x20reals\x20reame\x20reams\x20reamy\x20reans\x20reaps\x20rearm\x20rears\x20reast\x20reata\x20reate\x20reave\x20rebar\x20rebbe\x20rebec\x20rebel\x20rebid\x20rebit\x20rebop\x20rebus\x20rebut\x20rebuy\x20recal\x20recap\x20recce\x20recco\x20reccy\x20recit\x20recks\x20recon\x20recta\x20recti\x20recto\x20recur\x20recut\x20redan\x20redds\x20reddy\x20reded\x20redes\x20redia\x20redid\x20redip\x20redly\x20redon\x20redos\x20redox\x20redry\x20redub\x20redux\x20redye\x20reech\x20reede\x20reeds\x20reedy\x20reefs\x20reefy\x20reeks\x20reeky\x20reels\x20reens\x20reest\x20reeve\x20refed\x20refel\x20refer\x20reffo\x20refit\x20refix\x20refly\x20refry\x20regal\x20regar\x20reges\x20reggo\x20regie\x20regma\x20regna\x20regos\x20regur\x20rehab\x20rehem\x20reifs\x20reify\x20reign\x20reiki\x20reiks\x20reink\x20reins\x20reird\x20reist\x20reive\x20rejig\x20rejon\x20reked\x20rekes\x20rekey\x20relax\x20relay\x20relet\x20relic\x20relie\x20relit\x20reman\x20remap\x20remen\x20remet\x20remex\x20remit\x20remix\x20renal\x20renay\x20rends\x20renew\x20reney\x20renga\x20renig\x20renin\x20renne\x20rente\x20rents\x20reoil\x20repay\x20repeg\x20repel\x20repin\x20repla\x20reply\x20repos\x20repot\x20repps\x20repro\x20reran\x20rerig\x20rerun\x20resat\x20resaw\x20resay\x20resee\x20reses\x20reset\x20resew\x20resid\x20resin\x20resit\x20resod\x20resow\x20resto\x20rests\x20resty\x20retag\x20retax\x20retch\x20retem\x20retes\x20retia\x20retie\x20retro\x20retry\x20reuse\x20revel\x20revet\x20revie\x20revue\x20rewan\x20rewax\x20rewed\x20rewet\x20rewin\x20rewon\x20rewth\x20rexes\x20rheas\x20rheme\x20rheum\x20rhies\x20rhime\x20rhine\x20rhino\x20rhody\x20rhomb\x20rhone\x20rhumb\x20rhyme\x20rhyne\x20rhyta\x20rials\x20riant\x20riata\x20ribas\x20ribby\x20ribes\x20riced\x20ricer\x20rices\x20ricey\x20richt\x20ricin\x20ricks\x20rider\x20rides\x20ridge\x20ridgy\x20riels\x20riems\x20rieve\x20rifer\x20riffs\x20rifle\x20rifte\x20rifts\x20rifty\x20riggs\x20right\x20rigid\x20rigol\x20rigor\x20riled\x20riles\x20riley\x20rille\x20rills\x20rimae\x20rimed\x20rimer\x20rimes\x20rimus\x20rinds\x20rindy\x20rines\x20rings\x20rinks\x20rinse\x20rioja\x20riots\x20riped\x20ripen\x20riper\x20ripes\x20ripps\x20risen\x20riser\x20rises\x20rishi\x20risks\x20risky\x20risps\x20risus\x20rites\x20ritts\x20ritzy\x20rival\x20rivas\x20rived\x20rivel\x20riven\x20river\x20rives\x20rivet\x20rivos\x20riyal\x20rizas\x20roach\x20roads\x20roams\x20roans\x20roars\x20roary\x20roast\x20roate\x20robed\x20robes\x20robin\x20roble\x20robot\x20rocks\x20rocky\x20roded\x20rodeo\x20rodes\x20roger\x20rogue\x20roguy\x20roils\x20roily\x20roins\x20roist\x20rojak\x20rojis\x20roked\x20roker\x20rokes\x20rolag\x20roles\x20rolfs\x20rolls\x20romal\x20roman\x20romas\x20romeo\x20romps\x20ronde\x20rondo\x20roneo\x20rones\x20ronin\x20ronne\x20ronte\x20ronts\x20roods\x20roofs\x20roofy\x20rooks\x20rooky\x20rooms\x20roomy\x20roons\x20roops\x20roopy\x20roosa\x20roose\x20roost\x20roots\x20rooty\x20roped\x20roper\x20ropes\x20ropey\x20roque\x20roral\x20rores\x20roric\x20rorid\x20rorie\x20rorts\x20rorty\x20rosed\x20roses\x20roset\x20roshi\x20rosin\x20rosit\x20rosti\x20rosts\x20rotal\x20rotan\x20rotas\x20rotch\x20roted\x20rotes\x20rotis\x20rotls\x20roton\x20rotor\x20rotos\x20rotte\x20rouen\x20roues\x20rouge\x20rough\x20roule\x20rouls\x20roums\x20round\x20roups\x20roupy\x20rouse\x20roust\x20route\x20routh\x20routs\x20roved\x20roven\x20rover\x20roves\x20rowan\x20rowdy\x20rowed\x20rowel\x20rowen\x20rower\x20rowme\x20rownd\x20rowth\x20rowts\x20royal\x20royne\x20royst\x20rozet\x20rozit\x20ruana\x20rubai\x20rubby\x20rubel\x20rubes\x20rubin\x20ruble\x20rubus\x20ruche\x20rucks\x20rudas\x20rudds\x20ruddy\x20ruder\x20rudes\x20rudie\x20ruers\x20ruffe\x20ruffs\x20rugae\x20rugal\x20rugby\x20ruggy\x20ruing\x20ruins\x20rukhs\x20ruled\x20ruler\x20rules\x20rumal\x20rumba\x20rumbo\x20rumen\x20rumes\x20rumly\x20rummy\x20rumor\x20rumpo\x20rumps\x20rumpy\x20runch\x20runds\x20runed\x20runes\x20rungs\x20runic\x20runny\x20runts\x20runty\x20rupee\x20rupia\x20rural\x20rurps\x20rurus\x20rusas\x20ruses\x20rushy\x20rusks\x20rusma\x20russe\x20rusts\x20rusty\x20ruths\x20rutin\x20rutty\x20ryals\x20rybat\x20ryked\x20rykes\x20rymme\x20rynds\x20ryots\x20ryper\x20sabal\x20sabed\x20saber\x20sabes\x20sabin\x20sabir\x20sable\x20sabot\x20sabra\x20sabre\x20sacks\x20sacra\x20saddo\x20sades\x20sadhe\x20sadhu\x20sadis\x20sadly\x20sados\x20sadza\x20safed\x20safer\x20safes\x20sagas\x20sager\x20sages\x20saggy\x20sagos\x20sagum\x20saheb\x20sahib\x20saice\x20saick\x20saics\x20saids\x20saiga\x20sails\x20saims\x20saine\x20sains\x20saint\x20sairs\x20saist\x20saith\x20sajou\x20sakai\x20saker\x20sakes\x20sakia\x20sakis\x20salad\x20salal\x20salep\x20sales\x20salet\x20salic\x20salix\x20salle\x20sally\x20salmi\x20salol\x20salon\x20salop\x20salpa\x20salps\x20salsa\x20salse\x20salto\x20salts\x20salty\x20salue\x20salve\x20salvo\x20saman\x20samas\x20samba\x20sambo\x20samek\x20samel\x20samen\x20sames\x20samey\x20samfu\x20sammy\x20sampi\x20samps\x20sands\x20sandy\x20saned\x20saner\x20sanes\x20sanga\x20sangh\x20sango\x20sangs\x20sanko\x20sansa\x20santo\x20sants\x20sapan\x20sapid\x20sapor\x20sappy\x20saran\x20sards\x20sared\x20saree\x20sarge\x20sargo\x20sarin\x20saris\x20sarks\x20sarky\x20sarod\x20saros\x20sarus\x20saser\x20sasin\x20sasse\x20sassy\x20satai\x20satay\x20sated\x20satem\x20sates\x20satin\x20satis\x20satyr\x20sauba\x20sauce\x20sauch\x20saucy\x20saugh\x20sauls\x20sault\x20sauna\x20saunt\x20saury\x20saute\x20sauts\x20saved\x20saver\x20saves\x20savey\x20savin\x20savor\x20savoy\x20savvy\x20sawah\x20sawed\x20sawer\x20saxes\x20sayed\x20sayer\x20sayid\x20sayne\x20sayon\x20sayst\x20sazes\x20scabs\x20scads\x20scaff\x20scags\x20scail\x20scala\x20scald\x20scale\x20scall\x20scalp\x20scaly\x20scamp\x20scams\x20scand\x20scans\x20scant\x20scapa\x20scape\x20scapi\x20scare\x20scarf\x20scarp\x20scars\x20scart\x20scary\x20scath\x20scats\x20scatt\x20scaud\x20scaup\x20scaur\x20scaws\x20sceat\x20scena\x20scend\x20scene\x20scent\x20schav\x20schmo\x20schul\x20schwa\x20scion\x20sclim\x20scody\x20scoff\x20scogs\x20scold\x20scone\x20scoog\x20scoop\x20scoot\x20scopa\x20scope\x20scops\x20score\x20scorn\x20scots\x20scoug\x20scoup\x20scour\x20scout\x20scowl\x20scowp\x20scows\x20scrab\x20scrae\x20scrag\x20scram\x20scran\x20scrap\x20scrat\x20scraw\x20scray\x20scree\x20screw\x20scrim\x20scrip\x20scrod\x20scrog\x20scrow\x20scrub\x20scrum\x20scuba\x20scudi\x20scudo\x20scuds\x20scuff\x20scuft\x20scugs\x20sculk\x20scull\x20sculp\x20sculs\x20scums\x20scups\x20scurf\x20scurs\x20scuse\x20scuta\x20scute\x20scuts\x20scuzz\x20scyes\x20sdayn\x20sdein\x20seals\x20seame\x20seams\x20seamy\x20seans\x20seare\x20sears\x20sease\x20seats\x20seaze\x20sebum\x20secco\x20sechs\x20sects\x20sedan\x20seder\x20sedes\x20sedge\x20sedgy\x20sedum\x20seeds\x20seedy\x20seeks\x20seeld\x20seels\x20seely\x20seems\x20seeps\x20seepy\x20seers\x20sefer\x20segar\x20segni\x20segno\x20segol\x20segos\x20segue\x20seifs\x20seils\x20seine\x20seirs\x20seise\x20seism\x20seity\x20seize\x20sekos\x20sekts\x20selah\x20seles\x20selfs\x20sella\x20selle\x20sells\x20selva\x20semee\x20semes\x20semie\x20semis\x20senas\x20sends\x20sengi\x20senna\x20senor\x20sensa\x20sense\x20sensi\x20sente\x20senti\x20sents\x20senvy\x20senza\x20sepad\x20sepal\x20sepia\x20sepic\x20sepoy\x20septa\x20septs\x20serac\x20serai\x20seral\x20sered\x20serer\x20seres\x20serfs\x20serge\x20seric\x20serif\x20serin\x20serks\x20seron\x20serow\x20serra\x20serre\x20serrs\x20serry\x20serum\x20serve\x20servo\x20sesey\x20sessa\x20setae\x20setal\x20seton\x20setts\x20setup\x20seven\x20sever\x20sewan\x20sewar\x20sewed\x20sewel\x20sewen\x20sewer\x20sewin\x20sexed\x20sexer\x20sexes\x20sexto\x20sexts\x20seyen\x20shack\x20shade\x20shads\x20shady\x20shaft\x20shags\x20shahs\x20shake\x20shako\x20shakt\x20shaky\x20shale\x20shall\x20shalm\x20shalt\x20shaly\x20shama\x20shame\x20shams\x20shand\x20shank\x20shans\x20shape\x20shaps\x20shard\x20share\x20shark\x20sharn\x20sharp\x20shash\x20shaul\x20shave\x20shawl\x20shawm\x20shawn\x20shaws\x20shaya\x20shays\x20shchi\x20sheaf\x20sheal\x20shear\x20sheas\x20sheds\x20sheel\x20sheen\x20sheep\x20sheer\x20sheet\x20sheik\x20shelf\x20shell\x20shend\x20shent\x20sheol\x20sherd\x20shere\x20shets\x20sheva\x20shewn\x20shews\x20shiai\x20shied\x20shiel\x20shier\x20shies\x20shift\x20shill\x20shily\x20shims\x20shine\x20shins\x20shiny\x20ships\x20shire\x20shirk\x20shirr\x20shirs\x20shirt\x20shish\x20shiso\x20shist\x20shiur\x20shiva\x20shive\x20shivs\x20shlep\x20shlub\x20shmek\x20shoal\x20shoat\x20shock\x20shoed\x20shoer\x20shoes\x20shogi\x20shogs\x20shoji\x20shola\x20shone\x20shook\x20shool\x20shoon\x20shoos\x20shoot\x20shope\x20shops\x20shore\x20shorl\x20shorn\x20short\x20shote\x20shots\x20shott\x20shout\x20shove\x20showd\x20shown\x20shows\x20showy\x20shoyu\x20shred\x20shrew\x20shris\x20shrow\x20shrub\x20shrug\x20shtik\x20shtum\x20shtup\x20shuck\x20shule\x20shuln\x20shuls\x20shuns\x20shunt\x20shura\x20shush\x20shute\x20shuts\x20shwas\x20shyer\x20shyly\x20sials\x20sibbs\x20sibyl\x20sices\x20sicht\x20sicko\x20sicks\x20sidas\x20sided\x20sider\x20sides\x20sidha\x20sidhe\x20sidle\x20siege\x20sield\x20siens\x20sient\x20sieth\x20sieur\x20sieve\x20sifts\x20sighs\x20sight\x20sigil\x20sigla\x20sigma\x20signa\x20signs\x20sijos\x20sikas\x20siker\x20sikes\x20silds\x20siled\x20silen\x20siler\x20siles\x20silex\x20silks\x20silky\x20sills\x20silly\x20silos\x20silts\x20silty\x20silva\x20simar\x20simas\x20simba\x20simis\x20simps\x20simul\x20since\x20sinds\x20sined\x20sines\x20sinew\x20singe\x20sings\x20sinhs\x20sinks\x20sinky\x20sinus\x20siped\x20sipes\x20sippy\x20sired\x20siree\x20siren\x20sires\x20sirih\x20siris\x20siroc\x20sirra\x20sirup\x20sisal\x20sises\x20sissy\x20sists\x20sitar\x20sited\x20sites\x20sithe\x20sitka\x20situp\x20situs\x20siver\x20sixer\x20sixes\x20sixmo\x20sixte\x20sixth\x20sixty\x20sizar\x20sized\x20sizel\x20sizer\x20sizes\x20skags\x20skail\x20skald\x20skart\x20skate\x20skats\x20skatt\x20skaws\x20skean\x20skear\x20skeed\x20skeef\x20skeen\x20skeer\x20skees\x20skeet\x20skegg\x20skegs\x20skein\x20skelf\x20skell\x20skelm\x20skelp\x20skene\x20skens\x20skeos\x20skeps\x20skers\x20skets\x20skews\x20skids\x20skied\x20skier\x20skies\x20skiey\x20skiff\x20skill\x20skimo\x20skimp\x20skims\x20skink\x20skins\x20skint\x20skios\x20skips\x20skirl\x20skirr\x20skirt\x20skite\x20skits\x20skive\x20skivy\x20sklim\x20skoal\x20skoff\x20skols\x20skool\x20skort\x20skosh\x20skran\x20skrik\x20skuas\x20skugs\x20skulk\x20skull\x20skunk\x20skyed\x20skyer\x20skyey\x20skyfs\x20skyre\x20skyrs\x20skyte\x20slabs\x20slack\x20slade\x20slaes\x20slags\x20slaid\x20slain\x20slake\x20slams\x20slane\x20slang\x20slank\x20slant\x20slaps\x20slart\x20slash\x20slate\x20slats\x20slaty\x20slave\x20slaws\x20slays\x20sleds\x20sleek\x20sleep\x20sleer\x20sleet\x20slept\x20slews\x20sleys\x20slice\x20slick\x20slide\x20slier\x20slily\x20slime\x20slims\x20slimy\x20sling\x20slink\x20slipe\x20slips\x20slipt\x20slish\x20slits\x20slive\x20sloan\x20slobs\x20sloes\x20slogs\x20sloid\x20slojd\x20sloom\x20sloop\x20sloot\x20slope\x20slops\x20slopy\x20slorm\x20slosh\x20sloth\x20slots\x20slove\x20slows\x20sloyd\x20slubb\x20slubs\x20slued\x20slues\x20sluff\x20slugs\x20sluit\x20slump\x20slums\x20slung\x20slunk\x20slurb\x20slurp\x20slurs\x20sluse\x20slush\x20slyer\x20slyly\x20slype\x20smaak\x20smack\x20smaik\x20small\x20smalm\x20smalt\x20smarm\x20smart\x20smash\x20smaze\x20smear\x20smeek\x20smees\x20smell\x20smelt\x20smerk\x20smews\x20smile\x20smirk\x20smirr\x20smirs\x20smite\x20smith\x20smits\x20smock\x20smogs\x20smoke\x20smoko\x20smoky\x20smolt\x20smoor\x20smoot\x20smore\x20smote\x20smout\x20smowt\x20smugs\x20smurs\x20smush\x20smuts\x20snabs\x20snack\x20snafu\x20snags\x20snail\x20snake\x20snaky\x20snaps\x20snare\x20snarf\x20snark\x20snarl\x20snars\x20snary\x20snash\x20snath\x20snaws\x20snead\x20sneak\x20sneap\x20snebs\x20sneck\x20sneds\x20sneed\x20sneer\x20snees\x20snell\x20snibs\x20snick\x20snide\x20snies\x20sniff\x20snift\x20snigs\x20snipe\x20snips\x20snipy\x20snirt\x20snits\x20snobs\x20snods\x20snoek\x20snoep\x20snogs\x20snoke\x20snood\x20snook\x20snool\x20snoop\x20snoot\x20snore\x20snort\x20snots\x20snout\x20snowk\x20snows\x20snowy\x20snubs\x20snuck\x20snuff\x20snugs\x20snush\x20snyes\x20soaks\x20soaps\x20soapy\x20soare\x20soars\x20soave\x20sobas\x20sober\x20socas\x20socko\x20socks\x20socle\x20sodas\x20soddy\x20sodic\x20sodom\x20sofar\x20sofas\x20softa\x20softs\x20softy\x20soger\x20soggy\x20soils\x20soily\x20sojas\x20sokah\x20soken\x20sokes\x20sokol\x20solah\x20solan\x20solar\x20solas\x20solde\x20soldi\x20soldo\x20solds\x20soled\x20solei\x20soler\x20soles\x20solid\x20solon\x20solos\x20solum\x20solus\x20solve\x20soman\x20somas\x20sonar\x20sonce\x20sonde\x20sones\x20songs\x20sonic\x20sonly\x20sonne\x20sonny\x20sonse\x20sonsy\x20sooey\x20sooks\x20soole\x20sools\x20sooms\x20soops\x20soote\x20sooth\x20soots\x20sooty\x20sophs\x20sophy\x20sopor\x20soppy\x20sopra\x20soral\x20soras\x20sorbo\x20sorbs\x20sorda\x20sordo\x20sords\x20sored\x20soree\x20sorel\x20sorer\x20sores\x20sorex\x20sorgo\x20sorns\x20sorra\x20sorry\x20sorta\x20sorts\x20sorus\x20soths\x20sotol\x20souce\x20souct\x20sough\x20souks\x20souls\x20soums\x20sound\x20soups\x20soupy\x20sours\x20souse\x20south\x20souts\x20sowar\x20sowce\x20sowed\x20sower\x20sowff\x20sowfs\x20sowle\x20sowls\x20sowms\x20sownd\x20sowne\x20sowps\x20sowse\x20sowth\x20soyas\x20soyle\x20soyuz\x20sozin\x20space\x20spacy\x20spade\x20spado\x20spaed\x20spaer\x20spaes\x20spags\x20spahi\x20spail\x20spain\x20spait\x20spake\x20spald\x20spale\x20spall\x20spalt\x20spams\x20spane\x20spang\x20spank\x20spans\x20spard\x20spare\x20spark\x20spars\x20spart\x20spasm\x20spate\x20spats\x20spaul\x20spawl\x20spawn\x20spaws\x20spayd\x20spays\x20spaza\x20spazz\x20speak\x20speal\x20spean\x20spear\x20speat\x20speck\x20specs\x20speed\x20speel\x20speer\x20speil\x20speir\x20speks\x20speld\x20spelk\x20spell\x20spelt\x20spend\x20spent\x20speos\x20sperm\x20spets\x20speug\x20spews\x20spewy\x20spial\x20spica\x20spice\x20spick\x20spics\x20spicy\x20spide\x20spied\x20spiel\x20spier\x20spies\x20spiff\x20spifs\x20spike\x20spiks\x20spiky\x20spile\x20spill\x20spilt\x20spims\x20spina\x20spine\x20spink\x20spins\x20spiny\x20spire\x20spirt\x20spiry\x20spite\x20spits\x20spitz\x20spivs\x20splat\x20splay\x20split\x20spode\x20spods\x20spoil\x20spoke\x20spoof\x20spook\x20spool\x20spoom\x20spoon\x20spoor\x20spoot\x20spore\x20sport\x20sposh\x20spots\x20spout\x20sprad\x20sprag\x20sprat\x20spray\x20spred\x20spree\x20sprew\x20sprig\x20sprit\x20sprod\x20sprog\x20sprue\x20sprug\x20spuds\x20spued\x20spuer\x20spues\x20spugs\x20spule\x20spume\x20spumy\x20spurn\x20spurs\x20spurt\x20sputa\x20spyal\x20spyre\x20squab\x20squad\x20squat\x20squaw\x20squeg\x20squib\x20squid\x20squit\x20squiz\x20stabs\x20stack\x20stade\x20staff\x20stage\x20stags\x20stagy\x20staid\x20staig\x20stain\x20stair\x20stake\x20stale\x20stalk\x20stall\x20stamp\x20stand\x20stane\x20stang\x20stank\x20staph\x20staps\x20stare\x20stark\x20starn\x20starr\x20stars\x20start\x20stash\x20state\x20stats\x20staun\x20stave\x20staws\x20stays\x20stead\x20steak\x20steal\x20steam\x20stean\x20stear\x20stedd\x20stede\x20steds\x20steed\x20steek\x20steel\x20steem\x20steen\x20steep\x20steer\x20steil\x20stein\x20stela\x20stele\x20stell\x20steme\x20stems\x20stend\x20steno\x20stens\x20stent\x20steps\x20stept\x20stere\x20stern\x20stets\x20stews\x20stewy\x20stich\x20stick\x20stied\x20sties\x20stiff\x20stilb\x20stile\x20still\x20stilt\x20stime\x20stims\x20stimy\x20sting\x20stink\x20stint\x20stipa\x20stipe\x20stire\x20stirk\x20stirp\x20stirs\x20stive\x20stivy\x20stoae\x20stoai\x20stoas\x20stoat\x20stobs\x20stock\x20stoep\x20stogy\x20stoic\x20stoit\x20stoke\x20stole\x20stoln\x20stoma\x20stomp\x20stond\x20stone\x20stong\x20stonk\x20stonn\x20stony\x20stood\x20stook\x20stool\x20stoop\x20stoor\x20stope\x20stops\x20stopt\x20store\x20stork\x20storm\x20story\x20stoss\x20stots\x20stott\x20stoun\x20stoup\x20stour\x20stout\x20stove\x20stown\x20stowp\x20stows\x20strad\x20strae\x20strag\x20strap\x20straw\x20stray\x20strep\x20strew\x20stria\x20strig\x20strip\x20strop\x20strow\x20stroy\x20strum\x20strut\x20stubs\x20stuck\x20studs\x20study\x20stuff\x20stull\x20stulm\x20stumm\x20stump\x20stums\x20stung\x20stunk\x20stuns\x20stunt\x20stupa\x20stupe\x20sture\x20sturt\x20styed\x20styes\x20style\x20styli\x20stylo\x20styme\x20stymy\x20styre\x20styte\x20suave\x20subah\x20subas\x20subby\x20suber\x20subha\x20succi\x20sucks\x20sucky\x20sucre\x20sudds\x20sudor\x20sudsy\x20suede\x20suent\x20suers\x20suets\x20suety\x20sugan\x20sugar\x20sughs\x20suids\x20suing\x20suint\x20suite\x20suits\x20sujee\x20sukhs\x20sulci\x20sulfa\x20sulfo\x20sulks\x20sulky\x20sully\x20sulus\x20sumac\x20summa\x20sumos\x20sumph\x20sumps\x20sunks\x20sunna\x20sunns\x20sunny\x20sunup\x20super\x20supes\x20supra\x20surah\x20sural\x20suras\x20surat\x20surds\x20sured\x20surer\x20sures\x20surfs\x20surfy\x20surge\x20surgy\x20surly\x20surra\x20suses\x20sushi\x20susus\x20sutor\x20sutra\x20sutta\x20swabs\x20swack\x20swads\x20swage\x20swags\x20swail\x20swain\x20swale\x20swaly\x20swami\x20swamp\x20swamy\x20swang\x20swank\x20swans\x20swaps\x20swapt\x20sward\x20sware\x20swarf\x20swarm\x20swart\x20swash\x20swath\x20swats\x20swayl\x20sways\x20sweal\x20swear\x20sweat\x20swede\x20sweed\x20sweel\x20sweep\x20sweer\x20swees\x20sweet\x20sweir\x20swell\x20swelt\x20swept\x20swerf\x20sweys\x20swies\x20swift\x20swigs\x20swill\x20swims\x20swine\x20swing\x20swink\x20swipe\x20swire\x20swirl\x20swish\x20swiss\x20swith\x20swits\x20swive\x20swizz\x20swobs\x20swoln\x20swone\x20swoon\x20swoop\x20swops\x20swopt\x20sword\x20swore\x20sworn\x20swots\x20swoun\x20swung\x20sybbe\x20sybil\x20syboe\x20sybow\x20sycee\x20syces\x20syens\x20syker\x20sykes\x20sylis\x20sylph\x20sylva\x20symar\x20synch\x20syncs\x20synds\x20syned\x20synes\x20synod\x20synth\x20syped\x20sypes\x20syphs\x20syrah\x20syren\x20syrup\x20sysop\x20sythe\x20syver\x20taals\x20taata\x20tabby\x20taber\x20tabes\x20tabid\x20tabis\x20tabla\x20table\x20taboo\x20tabor\x20tabun\x20tabus\x20tacan\x20taces\x20tacet\x20tache\x20tacho\x20tachs\x20tacit\x20tacks\x20tacky\x20tacos\x20tacts\x20taels\x20taffy\x20tafia\x20taggy\x20tagma\x20tahas\x20tahou\x20tahrs\x20taiga\x20taigs\x20tails\x20tains\x20taint\x20taira\x20taish\x20taits\x20tajes\x20takas\x20taken\x20taker\x20takes\x20takhi\x20takin\x20takis\x20talak\x20talaq\x20talar\x20talas\x20talcs\x20talcy\x20talea\x20taler\x20tales\x20talks\x20talky\x20talls\x20tally\x20talma\x20talon\x20talpa\x20taluk\x20talus\x20tamal\x20tamed\x20tamer\x20tames\x20tamin\x20tamis\x20tammy\x20tamps\x20tanas\x20tanga\x20tangi\x20tango\x20tangs\x20tangy\x20tanhs\x20tanka\x20tanks\x20tanky\x20tanna\x20tansy\x20tanti\x20tanto\x20tapas\x20taped\x20tapen\x20taper\x20tapes\x20tapet\x20tapir\x20tapis\x20tappa\x20tapus\x20taras\x20tardo\x20tardy\x20tared\x20tares\x20targe\x20tarns\x20taroc\x20tarok\x20taros\x20tarot\x20tarps\x20tarre\x20tarry\x20tarsi\x20tarts\x20tarty\x20tasar\x20taser\x20tasks\x20tasse\x20taste\x20tasty\x20tatar\x20tater\x20tates\x20taths\x20tatie\x20tatou\x20tatts\x20tatty\x20tatus\x20taube\x20tauld\x20taunt\x20tauon\x20taupe\x20tauts\x20tavah\x20tavas\x20taver\x20tawai\x20tawas\x20tawed\x20tawer\x20tawie\x20tawny\x20tawse\x20tawts\x20taxed\x20taxer\x20taxes\x20taxis\x20taxol\x20taxon\x20taxor\x20taxus\x20tayra\x20tazza\x20tazze\x20teach\x20teade\x20teads\x20teaed\x20teaks\x20teals\x20teams\x20tears\x20teary\x20tease\x20teats\x20teaze\x20techs\x20techy\x20tecta\x20teddy\x20teels\x20teems\x20teend\x20teene\x20teens\x20teeny\x20teers\x20teeth\x20teffs\x20teggs\x20tegua\x20tegus\x20tehrs\x20teiid\x20teils\x20teind\x20telae\x20telco\x20teles\x20telex\x20telia\x20telic\x20tells\x20telly\x20teloi\x20telos\x20temed\x20temes\x20tempi\x20tempo\x20temps\x20tempt\x20temse\x20tench\x20tends\x20tendu\x20tenes\x20tenet\x20tenge\x20tenia\x20tenne\x20tenno\x20tenny\x20tenon\x20tenor\x20tense\x20tenth\x20tents\x20tenty\x20tenue\x20tepal\x20tepas\x20tepee\x20tepid\x20tepoy\x20terai\x20teras\x20terce\x20terek\x20teres\x20terfe\x20terfs\x20terga\x20terms\x20terne\x20terns\x20terra\x20terry\x20terse\x20terts\x20tesla\x20testa\x20teste\x20tests\x20testy\x20tetes\x20teths\x20tetra\x20tetri\x20teuch\x20teugh\x20tewed\x20tewel\x20tewit\x20texas\x20texes\x20texts\x20thack\x20thagi\x20thaim\x20thali\x20thana\x20thane\x20thank\x20thans\x20tharm\x20thars\x20thaws\x20thawy\x20thebe\x20theca\x20theed\x20theek\x20thees\x20theft\x20thegn\x20theic\x20thein\x20their\x20thelf\x20thema\x20theme\x20thens\x20theow\x20there\x20therm\x20these\x20thesp\x20theta\x20thete\x20thews\x20thewy\x20thick\x20thief\x20thigh\x20thigs\x20thilk\x20thill\x20thine\x20thing\x20think\x20thins\x20thiol\x20third\x20thirl\x20thoft\x20thole\x20tholi\x20thong\x20thorn\x20thoro\x20thorp\x20those\x20thous\x20thowl\x20thrae\x20thraw\x20three\x20threw\x20thrid\x20thrip\x20throb\x20throe\x20throw\x20thrum\x20thuds\x20thugs\x20thuja\x20thumb\x20thump\x20thunk\x20thurl\x20thuya\x20thyme\x20thymi\x20thymy\x20tiara\x20tiars\x20tibia\x20tical\x20ticca\x20ticed\x20tices\x20tichy\x20ticks\x20ticky\x20tidal\x20tiddy\x20tided\x20tides\x20tiers\x20tiffs\x20tifts\x20tiger\x20tiges\x20tight\x20tigon\x20tikas\x20tikes\x20tikis\x20tikka\x20tilak\x20tilde\x20tiled\x20tiler\x20tiles\x20tills\x20tilly\x20tilth\x20tilts\x20timbo\x20timed\x20timer\x20times\x20timid\x20timon\x20timps\x20tinct\x20tinds\x20tinea\x20tined\x20tines\x20tinge\x20tings\x20tinks\x20tinny\x20tints\x20tinty\x20tipis\x20tippy\x20tipsy\x20tired\x20tires\x20tirls\x20tiros\x20tirrs\x20titan\x20titch\x20titer\x20tithe\x20titis\x20title\x20titre\x20titty\x20titup\x20tizzy\x20toads\x20toady\x20toast\x20toaze\x20tocks\x20tocky\x20tocos\x20today\x20todde\x20toddy\x20toeas\x20toffs\x20toffy\x20tofts\x20tofus\x20togae\x20togas\x20toged\x20toges\x20togue\x20tohos\x20toile\x20toils\x20toing\x20toise\x20toits\x20tokay\x20toked\x20token\x20toker\x20tokes\x20tokos\x20tolan\x20tolar\x20tolas\x20toled\x20toles\x20tolls\x20tolly\x20tolts\x20tolus\x20tolyl\x20toman\x20tombs\x20tomes\x20tomia\x20tommy\x20tomos\x20tonal\x20tondi\x20tondo\x20toned\x20toner\x20tones\x20toney\x20tonga\x20tongs\x20tonic\x20tonka\x20tonks\x20tonne\x20tonus\x20tools\x20tooms\x20toons\x20tooth\x20toots\x20topaz\x20toped\x20topee\x20topek\x20toper\x20topes\x20tophe\x20tophi\x20tophs\x20topic\x20topis\x20topoi\x20topos\x20toque\x20torah\x20toran\x20toras\x20torch\x20torcs\x20tores\x20toric\x20torii\x20toros\x20torot\x20torrs\x20torse\x20torsi\x20torsk\x20torso\x20torta\x20torte\x20torts\x20torus\x20tosas\x20tosed\x20toses\x20toshy\x20tossy\x20total\x20toted\x20totem\x20toter\x20totes\x20totty\x20touch\x20tough\x20touks\x20touns\x20tours\x20touse\x20tousy\x20touts\x20touze\x20touzy\x20towed\x20towel\x20tower\x20towie\x20towns\x20towny\x20towse\x20towsy\x20towts\x20towze\x20towzy\x20toxic\x20toxin\x20toyed\x20toyer\x20toyon\x20toyos\x20tozed\x20tozes\x20tozie\x20trabs\x20trace\x20track\x20tract\x20trade\x20trads\x20tragi\x20traik\x20trail\x20train\x20trait\x20tramp\x20trams\x20trank\x20tranq\x20trans\x20trant\x20trape\x20traps\x20trapt\x20trash\x20trass\x20trats\x20tratt\x20trave\x20trawl\x20trays\x20tread\x20treat\x20treck\x20treed\x20treen\x20trees\x20trefa\x20treif\x20treks\x20trema\x20trend\x20tress\x20trest\x20trets\x20trews\x20treys\x20triac\x20triad\x20trial\x20tribe\x20trice\x20trick\x20tride\x20tried\x20trier\x20tries\x20triff\x20trigo\x20trigs\x20trike\x20trild\x20trill\x20trims\x20trine\x20trins\x20triol\x20trior\x20trios\x20tripe\x20trips\x20tripy\x20trist\x20trite\x20troad\x20troak\x20troat\x20trock\x20trode\x20trods\x20trogs\x20trois\x20troke\x20troll\x20tromp\x20trona\x20tronc\x20trone\x20tronk\x20trons\x20troop\x20trooz\x20trope\x20troth\x20trots\x20trout\x20trove\x20trows\x20troys\x20truce\x20truck\x20trued\x20truer\x20trues\x20trugo\x20trugs\x20trull\x20truly\x20trump\x20trunk\x20truss\x20trust\x20truth\x20tryer\x20tryke\x20tryma\x20tryps\x20tryst\x20tsade\x20tsadi\x20tsars\x20tsked\x20tsuba\x20tuans\x20tuart\x20tuath\x20tubae\x20tubal\x20tubar\x20tubas\x20tubby\x20tubed\x20tuber\x20tubes\x20tucks\x20tufas\x20tuffe\x20tuffs\x20tufts\x20tufty\x20tugra\x20tuina\x20tuism\x20tuktu\x20tules\x20tulip\x20tulle\x20tulpa\x20tumid\x20tummy\x20tumor\x20tumps\x20tumpy\x20tunas\x20tunds\x20tuned\x20tuner\x20tunes\x20tungs\x20tunic\x20tunny\x20tupek\x20tupik\x20tuple\x20tuque\x20turbo\x20turds\x20turfs\x20turfy\x20turks\x20turme\x20turms\x20turns\x20turps\x20tushy\x20tusks\x20tusky\x20tutee\x20tutor\x20tutti\x20tutty\x20tutus\x20tuxes\x20tuyer\x20twaes\x20twain\x20twals\x20twang\x20twank\x20twats\x20tways\x20tweak\x20tweed\x20tweel\x20tween\x20tweer\x20tweet\x20twerp\x20twice\x20twier\x20twigs\x20twill\x20twilt\x20twine\x20twink\x20twins\x20twiny\x20twire\x20twirl\x20twirp\x20twist\x20twite\x20twits\x20twixt\x20twoer\x20twyer\x20tyees\x20tyers\x20tying\x20tyiyn\x20tykes\x20tyler\x20tymps\x20tynde\x20tyned\x20tynes\x20typal\x20typed\x20types\x20typey\x20typic\x20typos\x20typps\x20typto\x20tyran\x20tyred\x20tyres\x20tyros\x20tythe\x20tzars\x20udals\x20udder\x20udons\x20ugali\x20ugged\x20uhlan\x20uhuru\x20ukase\x20ulama\x20ulans\x20ulcer\x20ulema\x20ulmin\x20ulnad\x20ulnae\x20ulnar\x20ulnas\x20ulpan\x20ultra\x20ulvas\x20ulyie\x20ulzie\x20umami\x20umbel\x20umber\x20umble\x20umbos\x20umbra\x20umbre\x20umiac\x20umiak\x20umiaq\x20umped\x20umpie\x20umpty\x20unais\x20unapt\x20unarm\x20unary\x20unaus\x20unbag\x20unban\x20unbar\x20unbed\x20unbid\x20unbox\x20uncap\x20unces\x20uncia\x20uncle\x20uncos\x20uncoy\x20uncus\x20uncut\x20undam\x20undee\x20under\x20undid\x20undue\x20undug\x20uneth\x20unfed\x20unfit\x20unfix\x20ungag\x20unget\x20ungod\x20ungot\x20ungum\x20unhat\x20unhip\x20unify\x20union\x20unite\x20units\x20unity\x20unjam\x20unked\x20unket\x20unkid\x20unlaw\x20unlay\x20unled\x20unlet\x20unlid\x20unlit\x20unman\x20unmet\x20unmew\x20unmix\x20unpay\x20unpeg\x20unpen\x20unpin\x20unred\x20unrid\x20unrig\x20unrip\x20unsay\x20unset\x20unsew\x20unsex\x20unsod\x20untax\x20untie\x20until\x20untin\x20unwed\x20unwet\x20unwit\x20unwon\x20unzip\x20upbow\x20upbye\x20updos\x20updry\x20upend\x20upjet\x20uplay\x20upled\x20uplit\x20upped\x20upper\x20upran\x20uprun\x20upsee\x20upset\x20upsey\x20uptak\x20upter\x20uptie\x20uraei\x20urali\x20uraos\x20urare\x20urari\x20urase\x20urate\x20urban\x20urbia\x20urdee\x20ureal\x20ureas\x20uredo\x20ureic\x20urena\x20urent\x20urged\x20urger\x20urges\x20urial\x20urine\x20urite\x20urman\x20urnal\x20urned\x20urped\x20ursae\x20ursid\x20urson\x20urubu\x20urvas\x20usage\x20users\x20usher\x20using\x20usnea\x20usque\x20usual\x20usure\x20usurp\x20usury\x20uteri\x20utile\x20utter\x20uveal\x20uveas\x20uvula\x20vacua\x20vaded\x20vades\x20vagal\x20vague\x20vagus\x20vails\x20vaire\x20vairs\x20vairy\x20vakil\x20vales\x20valet\x20valid\x20valis\x20valor\x20valse\x20value\x20valve\x20vamps\x20vampy\x20vanda\x20vaned\x20vanes\x20vangs\x20vants\x20vapid\x20vapor\x20varan\x20varas\x20vardy\x20varec\x20vares\x20varia\x20varix\x20varna\x20varus\x20varve\x20vasal\x20vases\x20vasts\x20vasty\x20vatic\x20vatus\x20vauch\x20vault\x20vaunt\x20vaute\x20vauts\x20vawte\x20veale\x20veals\x20vealy\x20veena\x20veeps\x20veers\x20veery\x20vegan\x20vegas\x20veges\x20vegie\x20vegos\x20vehme\x20veils\x20veily\x20veins\x20veiny\x20velar\x20velds\x20veldt\x20veles\x20vells\x20velum\x20venae\x20venal\x20vends\x20veney\x20venge\x20venin\x20venom\x20vents\x20venue\x20venus\x20verbs\x20verge\x20verra\x20verry\x20verse\x20verso\x20verst\x20verts\x20vertu\x20verve\x20vespa\x20vesta\x20vests\x20vetch\x20vexed\x20vexer\x20vexes\x20vexil\x20vezir\x20vials\x20viand\x20vibes\x20vibex\x20vibey\x20vicar\x20viced\x20vices\x20vichy\x20video\x20viers\x20views\x20viewy\x20vifda\x20vigas\x20vigia\x20vigil\x20vigor\x20vilde\x20viler\x20villa\x20villi\x20vills\x20vimen\x20vinal\x20vinas\x20vinca\x20vined\x20viner\x20vines\x20vinew\x20vinic\x20vinos\x20vints\x20vinyl\x20viola\x20viold\x20viols\x20viper\x20viral\x20vired\x20vireo\x20vires\x20virga\x20virge\x20virid\x20virls\x20virtu\x20virus\x20visas\x20vised\x20vises\x20visie\x20visit\x20visne\x20vison\x20visor\x20vista\x20visto\x20vitae\x20vital\x20vitas\x20vitex\x20vitta\x20vivas\x20vivat\x20vivda\x20viver\x20vives\x20vivid\x20vixen\x20vizir\x20vizor\x20vleis\x20vlies\x20voars\x20vocab\x20vocal\x20voces\x20vodka\x20vodou\x20vodun\x20voema\x20vogie\x20vogue\x20voice\x20voids\x20voila\x20voile\x20volae\x20volar\x20voled\x20voles\x20volet\x20volks\x20volta\x20volte\x20volti\x20volts\x20volva\x20volve\x20vomer\x20vomit\x20voted\x20voter\x20votes\x20vouch\x20vouge\x20voulu\x20vowed\x20vowel\x20vower\x20voxel\x20vozhd\x20vraic\x20vrils\x20vroom\x20vrous\x20vrouw\x20vrows\x20vuggs\x20vuggy\x20vughs\x20vughy\x20vulgo\x20vulns\x20vutty\x20vying\x20waacs\x20wacke\x20wacko\x20wacks\x20wacky\x20wadds\x20waddy\x20waded\x20wader\x20wades\x20wadis\x20wadts\x20wafer\x20waffs\x20wafts\x20waged\x20wager\x20wages\x20wagga\x20wagon\x20wahoo\x20waide\x20waifs\x20waift\x20wails\x20wains\x20wairs\x20waist\x20waite\x20waits\x20waive\x20wakas\x20waked\x20waken\x20waker\x20wakes\x20wakfs\x20waldo\x20walds\x20waled\x20waler\x20wales\x20walis\x20walks\x20walla\x20walls\x20wally\x20walty\x20waltz\x20wamed\x20wames\x20wamus\x20wands\x20waned\x20wanes\x20waney\x20wangs\x20wanks\x20wanle\x20wanly\x20wanna\x20wants\x20wanty\x20wanze\x20waqfs\x20warbs\x20warby\x20wards\x20wared\x20wares\x20warez\x20warks\x20warms\x20warns\x20warps\x20warre\x20warst\x20warts\x20warty\x20wases\x20washy\x20wasms\x20wasps\x20waspy\x20waste\x20wasts\x20watap\x20watch\x20water\x20watts\x20wauff\x20waugh\x20wauks\x20waulk\x20wauls\x20waurs\x20waved\x20waver\x20waves\x20wavey\x20wawas\x20wawes\x20wawls\x20waxed\x20waxen\x20waxer\x20waxes\x20wayed\x20wazir\x20wazoo\x20weald\x20weals\x20weamb\x20weans\x20wears\x20weary\x20weave\x20webby\x20weber\x20wecht\x20wedel\x20wedge\x20wedgy\x20weeds\x20weedy\x20weeke\x20weeks\x20weels\x20weems\x20weens\x20weeny\x20weeps\x20weepy\x20weest\x20weete\x20weets\x20wefte\x20wefts\x20weids\x20weigh\x20weils\x20weird\x20weirs\x20weise\x20weize\x20wekas\x20welch\x20welds\x20welke\x20welks\x20welkt\x20wells\x20welly\x20welsh\x20welts\x20wembs\x20wench\x20wends\x20wenge\x20wenny\x20wents\x20weros\x20wersh\x20wests\x20wetas\x20wetly\x20wexed\x20wexes\x20whack\x20whale\x20whamo\x20whams\x20whang\x20whaps\x20whare\x20wharf\x20whata\x20whats\x20whaup\x20whaur\x20wheal\x20whear\x20wheat\x20wheel\x20wheen\x20wheep\x20wheft\x20whelk\x20whelm\x20whelp\x20whens\x20where\x20whets\x20whews\x20wheys\x20which\x20whids\x20whiff\x20whift\x20whigs\x20while\x20whilk\x20whims\x20whine\x20whins\x20whiny\x20whips\x20whipt\x20whirl\x20whirr\x20whirs\x20whish\x20whisk\x20whiss\x20whist\x20white\x20whits\x20whity\x20whizz\x20whole\x20whomp\x20whoof\x20whoop\x20whoot\x20whops\x20whorl\x20whort\x20whose\x20whoso\x20whump\x20whups\x20wicca\x20wicks\x20wicky\x20widdy\x20widen\x20wider\x20wides\x20widow\x20width\x20wield\x20wiels\x20wifed\x20wifes\x20wifey\x20wifie\x20wifty\x20wigan\x20wigga\x20wiggy\x20wight\x20wilco\x20wilds\x20wiled\x20wiles\x20wilga\x20wilis\x20wilja\x20wills\x20wilts\x20wimps\x20wimpy\x20wince\x20winch\x20winds\x20windy\x20wined\x20wines\x20winey\x20winge\x20wings\x20wingy\x20winks\x20winna\x20winns\x20winos\x20winze\x20wiped\x20wiper\x20wipes\x20wired\x20wirer\x20wires\x20wirra\x20wised\x20wiser\x20wises\x20wisha\x20wisht\x20wisps\x20wispy\x20wists\x20witan\x20witch\x20wited\x20wites\x20withe\x20withs\x20withy\x20witty\x20wived\x20wiver\x20wives\x20wizen\x20wizes\x20woads\x20woald\x20wocks\x20wodge\x20woful\x20woken\x20wokka\x20wolds\x20wolfs\x20wolly\x20wolve\x20woman\x20wombs\x20womby\x20women\x20womyn\x20wonga\x20wongi\x20wonks\x20wonky\x20wonts\x20woods\x20woody\x20wooed\x20wooer\x20woofs\x20woofy\x20woold\x20wools\x20wooly\x20woons\x20woops\x20woose\x20woosh\x20wootz\x20woozy\x20words\x20wordy\x20works\x20world\x20worms\x20wormy\x20worry\x20worse\x20worst\x20worth\x20worts\x20would\x20wound\x20woven\x20wowed\x20wowee\x20woxen\x20wrack\x20wrang\x20wraps\x20wrapt\x20wrast\x20wrate\x20wrath\x20wrawl\x20wreak\x20wreck\x20wrens\x20wrest\x20wrick\x20wried\x20wrier\x20wries\x20wring\x20wrist\x20write\x20writs\x20wroke\x20wrong\x20wroot\x20wrote\x20wroth\x20wrung\x20wryer\x20wryly\x20wudus\x20wulls\x20wurst\x20wuses\x20wushu\x20wussy\x20wuxia\x20wyled\x20wyles\x20wynds\x20wynns\x20wyted\x20wytes\x20xebec\x20xenia\x20xenic\x20xenon\x20xeric\x20xerox\x20xerus\x20xoana\x20xylan\x20xylem\x20xylic\x20xylol\x20xylyl\x20xysti\x20xysts\x20yaars\x20yabba\x20yabby\x20yacca\x20yacht\x20yacka\x20yacks\x20yaffs\x20yager\x20yagis\x20yahoo\x20yaird\x20yakka\x20yakow\x20yales\x20yamen\x20yampy\x20yamun\x20yangs\x20yanks\x20yapok\x20yapon\x20yapps\x20yappy\x20yarco\x20yards\x20yarer\x20yarfa\x20yarks\x20yarns\x20yarrs\x20yarta\x20yarto\x20yates\x20yauds\x20yauld\x20yaups\x20yawed\x20yawey\x20yawls\x20yawns\x20yawny\x20yawps\x20ybore\x20yclad\x20ycled\x20ycond\x20ydrad\x20ydred\x20yeads\x20yeahs\x20yealm\x20yeans\x20yeard\x20yearn\x20years\x20yeast\x20yecch\x20yechs\x20yechy\x20yedes\x20yeeds\x20yeggs\x20yelks\x20yells\x20yelms\x20yelps\x20yelts\x20yenta\x20yente\x20yerba\x20yerds\x20yerks\x20yeses\x20yesks\x20yests\x20yesty\x20yetis\x20yetts\x20yeuks\x20yeuky\x20yeven\x20yeves\x20yewen\x20yexed\x20yexes\x20yfere\x20yield\x20yiked\x20yikes\x20yills\x20yince\x20yipes\x20yippy\x20yirds\x20yirks\x20yirrs\x20yirth\x20yites\x20yitie\x20ylems\x20ylike\x20ylkes\x20ymolt\x20ympes\x20yobbo\x20yocks\x20yodel\x20yodhs\x20yodle\x20yogas\x20yogee\x20yoghs\x20yogic\x20yogin\x20yogis\x20yoick\x20yojan\x20yoked\x20yokel\x20yoker\x20yokes\x20yokul\x20yolks\x20yolky\x20yomim\x20yomps\x20yonic\x20yonis\x20yonks\x20yoofs\x20yoops\x20yores\x20yorks\x20yorps\x20youks\x20young\x20yourn\x20yours\x20yourt\x20youse\x20youth\x20yowed\x20yowes\x20yowie\x20yowls\x20yrapt\x20yrent\x20yrivd\x20yrneh\x20ysame\x20ytost\x20yuans\x20yucas\x20yucca\x20yucch\x20yucko\x20yucks\x20yucky\x20yufts\x20yugas\x20yuked\x20yukes\x20yukky\x20yukos\x20yulan\x20yules\x20yummo\x20yummy\x20yumps\x20yupon\x20yuppy\x20yurta\x20yurts\x20yuzus\x20zabra\x20zacks\x20zaire\x20zakat\x20zaman\x20zambo\x20zamia\x20zanja\x20zante\x20zanza\x20zanze\x20zappy\x20zarfs\x20zatis\x20zaxes\x20zayin\x20zazen\x20zeals\x20zebec\x20zebra\x20zebub\x20zebus\x20zeins\x20zerda\x20zerks\x20zeros\x20zests\x20zesty\x20zetas\x20zexes\x20zezes\x20zhomo\x20zibet\x20ziffs\x20zigan\x20zilas\x20zilch\x20zilla\x20zills\x20zimbi\x20zimbs\x20zinco\x20zincs\x20zincy\x20zineb\x20zines\x20zings\x20zingy\x20zinke\x20zinky\x20zippo\x20zippy\x20ziram\x20zitis\x20zizel\x20zizit\x20zlote\x20zloty\x20zoaea\x20zobos\x20zobus\x20zocco\x20zoeae\x20zoeal\x20zoeas\x20zoism\x20zoist\x20zombi\x20zonae\x20zonal\x20zonda\x20zoned\x20zoner\x20zones\x20zonks\x20zooea\x20zooey\x20zooid\x20zooks\x20zooms\x20zoons\x20zooty\x20zoppa\x20zoppo\x20zoril\x20zoris\x20zorro\x20zouks\x20zowie\x20zulus\x20zupan\x20zupas\x20zurfs\x20zuzim\x20zygal\x20zygon\x20zymes\x20zymic'['split']('\x20'),_SETTINGS={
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
},'TapToStartAudioUnlock':{
'Enabled':!0x1
},'Versioning':{
'Version':'1.0.0','Build':'4','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
}
};
'undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&!0x0===_SETTINGS['Versioning']['DisplayLog']&&console['log']('Release:\x20v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build']);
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
var _0x5d5f34=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x24af67=_0x5d5f34['MobileAdInGamePreroll'],_0x1512e4=_0x24af67+_0x5d5f34['MobileAdInGamePreroll2'],_0x5d5f34=_0x1512e4+_0x5d5f34['MobileAdInGamePreroll3'],_0x13db77=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x13db77),_0x13db77<=_0x24af67?this['selectedOverlayName']='MobileAdInGamePreroll':_0x13db77<=_0x1512e4?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x13db77<=_0x5d5f34&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xab66b3){
var _0x3b30bc=_0xab66b3,_0x1bb7ff=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x3b30bc+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x3b30bc--,0x0>_0x3b30bc&&(clearInterval(_0x1bb7ff),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x3c29e1=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x550982=_0x3c29e1['MobileAdInGameHeader'],_0x452adc=_0x550982+_0x3c29e1['MobileAdInGameHeader2'],_0x3c29e1=_0x452adc+_0x3c29e1['MobileAdInGameHeader3'],_0x232b94=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x232b94),_0x232b94<=_0x550982?this['selectedOverlayName']='MobileAdInGameHeader':_0x232b94<=_0x452adc?this['selectedOverlayName']='MobileAdInGameHeader2':_0x232b94<=_0x3c29e1&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3ebda3){
var _0x10befa=setInterval(function(){
_0x3ebda3--,0x0>_0x3ebda3&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x10befa));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x3ab8f5=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x375141=_0x3ab8f5['MobileAdInGameFooter'],_0x6fa969=_0x375141+_0x3ab8f5['MobileAdInGameFooter2'],_0x3ab8f5=_0x6fa969+_0x3ab8f5['MobileAdInGameFooter3'],_0x36bbc5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x36bbc5),_0x36bbc5<=_0x375141?this['selectedOverlayName']='MobileAdInGameFooter':_0x36bbc5<=_0x6fa969?this['selectedOverlayName']='MobileAdInGameFooter2':_0x36bbc5<=_0x3ab8f5&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1265b4){
var _0x2edec8=setInterval(function(){
_0x1265b4--,0x0>_0x1265b4&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x2edec8));

},0x3e8);

}
},MobileAdInGameEnd={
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
var _0x1c0e2e=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0xf80846=_0x1c0e2e['MobileAdInGameEnd'],_0x4d1554=_0xf80846+_0x1c0e2e['MobileAdInGameEnd2'],_0x1c0e2e=_0x4d1554+_0x1c0e2e['MobileAdInGameEnd3'],_0x44a462=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x44a462),_0x44a462<=_0xf80846?this['selectedOverlayName']='MobileAdInGameEnd':_0x44a462<=_0x4d1554?this['selectedOverlayName']='MobileAdInGameEnd2':_0x44a462<=_0x1c0e2e&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3b7284){
var _0x19c084=_0x3b7284,_0xf6700b=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x19c084+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x19c084--,0x0>_0x19c084&&(clearInterval(_0xf6700b),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x322f98,_0x303525){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x322f98['document']?_0x303525(_0x322f98,!0x0):function(_0x36762b){
if(!_0x36762b['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x303525(_0x36762b);

}:_0x303525(_0x322f98);

}('undefined'!=typeof window?window:this,function(_0x36fa95,_0x481680){
function _0xdd57bb(_0x5d197a,_0x320f54){
_0x320f54=_0x320f54||_0x23b071;
var _0x185fed=_0x320f54['createElement']('script');
_0x185fed['text']=_0x5d197a,_0x320f54['head']['appendChild'](_0x185fed)['parentNode']['removeChild'](_0x185fed);

}function _0x13e48e(_0x4f3338){
var _0x1e879f=!!_0x4f3338&&'length'in _0x4f3338&&_0x4f3338['length'],_0x2a0f19=_0x2c82ba['type'](_0x4f3338);
return'function'!==_0x2a0f19&&!_0x2c82ba['isWindow'](_0x4f3338)&&('array'===_0x2a0f19||0x0===_0x1e879f||'number'==typeof _0x1e879f&&0x0<_0x1e879f&&_0x1e879f-0x1 in _0x4f3338);

}function _0x209d85(_0x534444,_0x47ec29){
return _0x534444['nodeName']&&_0x534444['nodeName']['toLowerCase']()===_0x47ec29['toLowerCase']();

}function _0x59b830(_0x131efc,_0x351a43,_0xd7614c){
return _0x2c82ba['isFunction'](_0x351a43)?_0x2c82ba['grep'](_0x131efc,function(_0x5eda8e,_0x4b4485){
return!!_0x351a43['call'](_0x5eda8e,_0x4b4485,_0x5eda8e)!==_0xd7614c;

}):_0x351a43['nodeType']?_0x2c82ba['grep'](_0x131efc,function(_0x4ab45b){
return _0x4ab45b===_0x351a43!==_0xd7614c;

}):'string'!=typeof _0x351a43?_0x2c82ba['grep'](_0x131efc,function(_0xce6152){
return-0x1<_0x40b286['call'](_0x351a43,_0xce6152)!==_0xd7614c;

}):_0x2ebf89['test'](_0x351a43)?_0x2c82ba['filter'](_0x351a43,_0x131efc,_0xd7614c):(_0x351a43=_0x2c82ba['filter'](_0x351a43,_0x131efc),_0x2c82ba['grep'](_0x131efc,function(_0x1f906a){
return-0x1<_0x40b286['call'](_0x351a43,_0x1f906a)!==_0xd7614c&&0x1===_0x1f906a['nodeType'];

}));

}function _0x443d13(_0x136635,_0x10280a){
for(;
(_0x136635=_0x136635[_0x10280a])&&0x1!==_0x136635['nodeType'];
);
return _0x136635;

}function _0x1af519(_0x1feed4){
return _0x1feed4;

}function _0x1a6180(_0x544af3){
throw _0x544af3;

}function _0x34bf77(_0x174270,_0x4e698e,_0x1bfcea,_0xbfecf1){
var _0x34eaa8;
try{
_0x174270&&_0x2c82ba['isFunction'](_0x34eaa8=_0x174270['promise'])?_0x34eaa8['call'](_0x174270)['done'](_0x4e698e)['fail'](_0x1bfcea):_0x174270&&_0x2c82ba['isFunction'](_0x34eaa8=_0x174270['then'])?_0x34eaa8['call'](_0x174270,_0x4e698e,_0x1bfcea):_0x4e698e['apply'](void 0x0,[_0x174270]['slice'](_0xbfecf1));

}catch(_0x18c66d){
_0x1bfcea['apply'](void 0x0,[_0x18c66d]);

}
}function _0x1013c0(){
_0x23b071['removeEventListener']('DOMContentLoaded',_0x1013c0),_0x36fa95['removeEventListener']('load',_0x1013c0),_0x2c82ba['ready']();

}function _0x8268ae(){
this['expando']=_0x2c82ba['expando']+_0x8268ae['uid']++;

}function _0x6251ad(_0x230256,_0x21bb7a,_0x1b78dd){
var _0x428155;
if(void 0x0===_0x1b78dd&&0x1===_0x230256['nodeType']){
if(_0x428155='data-'+_0x21bb7a['replace'](_0x59ff8d,'-$&')['toLowerCase'](),_0x1b78dd=_0x230256['getAttribute'](_0x428155),'string'==typeof _0x1b78dd){
try{
_0x1b78dd='true'===_0x1b78dd||'false'!==_0x1b78dd&&('null'===_0x1b78dd?null:_0x1b78dd===+_0x1b78dd+''?+_0x1b78dd:_0x1c4903['test'](_0x1b78dd)?JSON['parse'](_0x1b78dd):_0x1b78dd);

}catch(_0x385adf){

}_0x5befa1['set'](_0x230256,_0x21bb7a,_0x1b78dd);

}else _0x1b78dd=void 0x0;

}return _0x1b78dd;

}function _0x1eb87f(_0x21f90e,_0x578803,_0x550571,_0x4b354f){
var _0x29645e,_0x1fcd06=0x1,_0x5e2af6=0x14,_0x5222c2=_0x4b354f?function(){
return _0x4b354f['cur']();

}:function(){
return _0x2c82ba['css'](_0x21f90e,_0x578803,'');

},_0xd71579=_0x5222c2(),_0x4d7495=_0x550571&&_0x550571[0x3]||(_0x2c82ba['cssNumber'][_0x578803]?'':'px'),_0x1eb75f=(_0x2c82ba['cssNumber'][_0x578803]||'px'!==_0x4d7495&&+_0xd71579)&&_0xd7a02a['exec'](_0x2c82ba['css'](_0x21f90e,_0x578803));
if(_0x1eb75f&&_0x1eb75f[0x3]!==_0x4d7495){
_0x4d7495=_0x4d7495||_0x1eb75f[0x3],_0x550571=_0x550571||[],_0x1eb75f=+_0xd71579||0x1;
do _0x1fcd06=_0x1fcd06||'.5',_0x1eb75f/=_0x1fcd06,_0x2c82ba['style'](_0x21f90e,_0x578803,_0x1eb75f+_0x4d7495);
while(_0x1fcd06!==(_0x1fcd06=_0x5222c2()/_0xd71579)&&0x1!==_0x1fcd06&&--_0x5e2af6);

}return _0x550571&&(_0x1eb75f=+_0x1eb75f||+_0xd71579||0x0,_0x29645e=_0x550571[0x1]?_0x1eb75f+(_0x550571[0x1]+0x1)*_0x550571[0x2]:+_0x550571[0x2],_0x4b354f&&(_0x4b354f['unit']=_0x4d7495,_0x4b354f['start']=_0x1eb75f,_0x4b354f['end']=_0x29645e)),_0x29645e;

}function _0xd8ba21(_0x24650d,_0x1f757c){
for(var _0x206c2a,_0x3cfc65,_0x889861=[],_0x502e8f=0x0,_0x40ea9c=_0x24650d['length'];
_0x502e8f<_0x40ea9c;
_0x502e8f++)if(_0x3cfc65=_0x24650d[_0x502e8f],_0x3cfc65['style']){
if(_0x206c2a=_0x3cfc65['style']['display'],_0x1f757c){
if('none'===_0x206c2a&&(_0x889861[_0x502e8f]=_0xf358cc['get'](_0x3cfc65,'display')||null,_0x889861[_0x502e8f]||(_0x3cfc65['style']['display']='')),''===_0x3cfc65['style']['display']&&_0x139032(_0x3cfc65)){
_0x206c2a=_0x889861;
var _0x2a994f=_0x502e8f,_0x6940f6,_0x37129d=void 0x0;
_0x6940f6=_0x3cfc65['ownerDocument'];
var _0x300e24=_0x3cfc65['nodeName'];
_0x6940f6=(_0x3cfc65=_0x35f500[_0x300e24])?_0x3cfc65:(_0x37129d=_0x6940f6['body']['appendChild'](_0x6940f6['createElement'](_0x300e24)),_0x3cfc65=_0x2c82ba['css'](_0x37129d,'display'),_0x37129d['parentNode']['removeChild'](_0x37129d),'none'===_0x3cfc65&&(_0x3cfc65='block'),_0x35f500[_0x300e24]=_0x3cfc65,_0x3cfc65),_0x206c2a[_0x2a994f]=_0x6940f6;

}
}else'none'!==_0x206c2a&&(_0x889861[_0x502e8f]='none',_0xf358cc['set'](_0x3cfc65,'display',_0x206c2a));

}for(_0x502e8f=0x0;
_0x502e8f<_0x40ea9c;
_0x502e8f++)null!=_0x889861[_0x502e8f]&&(_0x24650d[_0x502e8f]['style']['display']=_0x889861[_0x502e8f]);
return _0x24650d;

}function _0x2d9e33(_0x9e2a1b,_0x463add){
var _0x8378f8;
return _0x8378f8='undefined'!=typeof _0x9e2a1b['getElementsByTagName']?_0x9e2a1b['getElementsByTagName'](_0x463add||'*'):'undefined'!=typeof _0x9e2a1b['querySelectorAll']?_0x9e2a1b['querySelectorAll'](_0x463add||'*'):[],void 0x0===_0x463add||_0x463add&&_0x209d85(_0x9e2a1b,_0x463add)?_0x2c82ba['merge']([_0x9e2a1b],_0x8378f8):_0x8378f8;

}function _0x50a4ef(_0x202d39,_0x65f940){
for(var _0x4371be=0x0,_0x4c88ad=_0x202d39['length'];
_0x4371be<_0x4c88ad;
_0x4371be++)_0xf358cc['set'](_0x202d39[_0x4371be],'globalEval',!_0x65f940||_0xf358cc['get'](_0x65f940[_0x4371be],'globalEval'));

}function _0x550163(_0x16d1b9,_0x3cc132,_0x24f895,_0x5af481,_0x5b007d){
for(var _0x4ff305,_0x7dba4c,_0x4aa8aa,_0x36d346,_0x295555=_0x3cc132['createDocumentFragment'](),_0x11e5e1=[],_0x43b2b2=0x0,_0x5238a6=_0x16d1b9['length'];
_0x43b2b2<_0x5238a6;
_0x43b2b2++)if(_0x4ff305=_0x16d1b9[_0x43b2b2],_0x4ff305||0x0===_0x4ff305){
if('object'===_0x2c82ba['type'](_0x4ff305))_0x2c82ba['merge'](_0x11e5e1,_0x4ff305['nodeType']?[_0x4ff305]:_0x4ff305);
else{
if(_0x4accf3['test'](_0x4ff305)){
_0x7dba4c=_0x7dba4c||_0x295555['appendChild'](_0x3cc132['createElement']('div')),_0x4aa8aa=(_0x3f4de4['exec'](_0x4ff305)||['',''])[0x1]['toLowerCase'](),_0x4aa8aa=_0x41b918[_0x4aa8aa]||_0x41b918['_default'],_0x7dba4c['innerHTML']=_0x4aa8aa[0x1]+_0x2c82ba['htmlPrefilter'](_0x4ff305)+_0x4aa8aa[0x2];
for(_0x4aa8aa=_0x4aa8aa[0x0];
_0x4aa8aa--;
)_0x7dba4c=_0x7dba4c['lastChild'];
_0x2c82ba['merge'](_0x11e5e1,_0x7dba4c['childNodes']),_0x7dba4c=_0x295555['firstChild'],_0x7dba4c['textContent']='';

}else _0x11e5e1['push'](_0x3cc132['createTextNode'](_0x4ff305));

}
}_0x295555['textContent']='';
for(_0x43b2b2=0x0;
_0x4ff305=_0x11e5e1[_0x43b2b2++];
)if(_0x5af481&&-0x1<_0x2c82ba['inArray'](_0x4ff305,_0x5af481))_0x5b007d&&_0x5b007d['push'](_0x4ff305);
else{
if(_0x36d346=_0x2c82ba['contains'](_0x4ff305['ownerDocument'],_0x4ff305),_0x7dba4c=_0x2d9e33(_0x295555['appendChild'](_0x4ff305),'script'),_0x36d346&&_0x50a4ef(_0x7dba4c),_0x24f895){
for(_0x4aa8aa=0x0;
_0x4ff305=_0x7dba4c[_0x4aa8aa++];
)_0x14b71b['test'](_0x4ff305['type']||'')&&_0x24f895['push'](_0x4ff305);

}
}return _0x295555;

}function _0x14527c(){
return!0x0;

}function _0x2c27a0(){
return!0x1;

}function _0x593540(){
try{
return _0x23b071['activeElement'];

}catch(_0x1c3203){

}
}function _0x2382df(_0x54d8db,_0x869b74,_0xca1c73,_0x5d60e9,_0x57133e,_0x1d6947){
var _0x256fe2,_0x84fd2;
if('object'==typeof _0x869b74){
'string'!=typeof _0xca1c73&&(_0x5d60e9=_0x5d60e9||_0xca1c73,_0xca1c73=void 0x0);
for(_0x84fd2 in _0x869b74)_0x2382df(_0x54d8db,_0x84fd2,_0xca1c73,_0x5d60e9,_0x869b74[_0x84fd2],_0x1d6947);
return _0x54d8db;

}if(null==_0x5d60e9&&null==_0x57133e?(_0x57133e=_0xca1c73,_0x5d60e9=_0xca1c73=void 0x0):null==_0x57133e&&('string'==typeof _0xca1c73?(_0x57133e=_0x5d60e9,_0x5d60e9=void 0x0):(_0x57133e=_0x5d60e9,_0x5d60e9=_0xca1c73,_0xca1c73=void 0x0)),!0x1===_0x57133e)_0x57133e=_0x2c27a0;
else{
if(!_0x57133e)return _0x54d8db;

}return 0x1===_0x1d6947&&(_0x256fe2=_0x57133e,_0x57133e=function(_0x479173){
return _0x2c82ba()['off'](_0x479173),_0x256fe2['apply'](this,arguments);

},_0x57133e['guid']=_0x256fe2['guid']||(_0x256fe2['guid']=_0x2c82ba['guid']++)),_0x54d8db['each'](function(){
_0x2c82ba['event']['add'](this,_0x869b74,_0x57133e,_0x5d60e9,_0xca1c73);

});

}function _0x5d839d(_0x3d8f9d,_0x4c5b99){
return _0x209d85(_0x3d8f9d,'table')&&_0x209d85(0xb!==_0x4c5b99['nodeType']?_0x4c5b99:_0x4c5b99['firstChild'],'tr')?_0x2c82ba('>tbody',_0x3d8f9d)[0x0]||_0x3d8f9d:_0x3d8f9d;

}function _0x3ecbd1(_0x478078){
return _0x478078['type']=(null!==_0x478078['getAttribute']('type'))+'/'+_0x478078['type'],_0x478078;

}function _0x1e79f6(_0x568f4a){
var _0x1c0c1d=_0x1f18c4['exec'](_0x568f4a['type']);
return _0x1c0c1d?_0x568f4a['type']=_0x1c0c1d[0x1]:_0x568f4a['removeAttribute']('type'),_0x568f4a;

}function _0x1c4c73(_0x2f7fdc,_0x15012c){
var _0x27ea03,_0x310266,_0x2107f3,_0x3077d2,_0x2178c6,_0x168701;
if(0x1===_0x15012c['nodeType']){
if(_0xf358cc['hasData'](_0x2f7fdc)&&(_0x27ea03=_0xf358cc['access'](_0x2f7fdc),_0x310266=_0xf358cc['set'](_0x15012c,_0x27ea03),_0x168701=_0x27ea03['events']))for(_0x2107f3 in(delete _0x310266['handle'],_0x310266['events']={

},_0x168701)){
_0x27ea03=0x0;
for(_0x310266=_0x168701[_0x2107f3]['length'];
_0x27ea03<_0x310266;
_0x27ea03++)_0x2c82ba['event']['add'](_0x15012c,_0x2107f3,_0x168701[_0x2107f3][_0x27ea03]);

}_0x5befa1['hasData'](_0x2f7fdc)&&(_0x3077d2=_0x5befa1['access'](_0x2f7fdc),_0x2178c6=_0x2c82ba['extend']({

},_0x3077d2),_0x5befa1['set'](_0x15012c,_0x2178c6));

}
}function _0x18b838(_0x401172,_0x410346,_0x53ae26,_0x3bf42d){
_0x410346=_0x18e577['apply']([],_0x410346);
var _0xbadd8d,_0x1648a3,_0x39f60f,_0x254157,_0x2b4428=0x0,_0x4cf5c6=_0x401172['length'],_0x2d411c=_0x4cf5c6-0x1,_0x2460de=_0x410346[0x0],_0x5f0516=_0x2c82ba['isFunction'](_0x2460de);
if(_0x5f0516||0x1<_0x4cf5c6&&'string'==typeof _0x2460de&&!_0x6785f3['checkClone']&&_0x340713['test'](_0x2460de))return _0x401172['each'](function(_0x45ada5){
var _0x5b0e40=_0x401172['eq'](_0x45ada5);
_0x5f0516&&(_0x410346[0x0]=_0x2460de['call'](this,_0x45ada5,_0x5b0e40['html']())),_0x18b838(_0x5b0e40,_0x410346,_0x53ae26,_0x3bf42d);

});
if(_0x4cf5c6&&(_0xbadd8d=_0x550163(_0x410346,_0x401172[0x0]['ownerDocument'],!0x1,_0x401172,_0x3bf42d),_0x1648a3=_0xbadd8d['firstChild'],0x1===_0xbadd8d['childNodes']['length']&&(_0xbadd8d=_0x1648a3),_0x1648a3||_0x3bf42d)){
_0x1648a3=_0x2c82ba['map'](_0x2d9e33(_0xbadd8d,'script'),_0x3ecbd1);
for(_0x39f60f=_0x1648a3['length'];
_0x2b4428<_0x4cf5c6;
_0x2b4428++)_0x254157=_0xbadd8d,_0x2b4428!==_0x2d411c&&(_0x254157=_0x2c82ba['clone'](_0x254157,!0x0,!0x0),_0x39f60f&&_0x2c82ba['merge'](_0x1648a3,_0x2d9e33(_0x254157,'script'))),_0x53ae26['call'](_0x401172[_0x2b4428],_0x254157,_0x2b4428);
if(_0x39f60f){
_0xbadd8d=_0x1648a3[_0x1648a3['length']-0x1]['ownerDocument'],_0x2c82ba['map'](_0x1648a3,_0x1e79f6);
for(_0x2b4428=0x0;
_0x2b4428<_0x39f60f;
_0x2b4428++)_0x254157=_0x1648a3[_0x2b4428],_0x14b71b['test'](_0x254157['type']||'')&&!_0xf358cc['access'](_0x254157,'globalEval')&&_0x2c82ba['contains'](_0xbadd8d,_0x254157)&&(_0x254157['src']?_0x2c82ba['_evalUrl']&&_0x2c82ba['_evalUrl'](_0x254157['src']):_0xdd57bb(_0x254157['textContent']['replace'](_0x3661d1,''),_0xbadd8d));

}
}return _0x401172;

}function _0x3afc8d(_0x2529b5,_0x32126c,_0x2390b5){
for(var _0x2423d7=_0x32126c?_0x2c82ba['filter'](_0x32126c,_0x2529b5):_0x2529b5,_0x3f83df=0x0;
null!=(_0x32126c=_0x2423d7[_0x3f83df]);
_0x3f83df++)_0x2390b5||0x1!==_0x32126c['nodeType']||_0x2c82ba['cleanData'](_0x2d9e33(_0x32126c)),_0x32126c['parentNode']&&(_0x2390b5&&_0x2c82ba['contains'](_0x32126c['ownerDocument'],_0x32126c)&&_0x50a4ef(_0x2d9e33(_0x32126c,'script')),_0x32126c['parentNode']['removeChild'](_0x32126c));
return _0x2529b5;

}function _0x3406a9(_0x17d1bc,_0x4caa93,_0xfd28c7){
var _0x568bbb,_0x37bff5,_0x2fb75e,_0x1787b5,_0x5ec645=_0x17d1bc['style'];
return _0xfd28c7=_0xfd28c7||_0x151e75(_0x17d1bc),_0xfd28c7&&(_0x1787b5=_0xfd28c7['getPropertyValue'](_0x4caa93)||_0xfd28c7[_0x4caa93],''!==_0x1787b5||_0x2c82ba['contains'](_0x17d1bc['ownerDocument'],_0x17d1bc)||(_0x1787b5=_0x2c82ba['style'](_0x17d1bc,_0x4caa93)),!_0x6785f3['pixelMarginRight']()&&_0x4dd5dd['test'](_0x1787b5)&&_0x997188['test'](_0x4caa93)&&(_0x568bbb=_0x5ec645['width'],_0x37bff5=_0x5ec645['minWidth'],_0x2fb75e=_0x5ec645['maxWidth'],_0x5ec645['minWidth']=_0x5ec645['maxWidth']=_0x5ec645['width']=_0x1787b5,_0x1787b5=_0xfd28c7['width'],_0x5ec645['width']=_0x568bbb,_0x5ec645['minWidth']=_0x37bff5,_0x5ec645['maxWidth']=_0x2fb75e)),void 0x0!==_0x1787b5?_0x1787b5+'':_0x1787b5;

}function _0x3c04e2(_0x5cd744,_0x5c0309){
return{
'get':function(){
return _0x5cd744()?void delete this['get']:(this['get']=_0x5c0309)['apply'](this,arguments);

}
};

}function _0xe344b1(_0x30a0a1){
var _0x1c9377=_0x2c82ba['cssProps'][_0x30a0a1];
if(!_0x1c9377){
var _0x1c9377=_0x2c82ba['cssProps'],_0x3cb4b5;
_0x239b7d:if(_0x3cb4b5=_0x30a0a1,!(_0x3cb4b5 in _0x3aeae0)){
for(var _0x84143e=_0x3cb4b5[0x0]['toUpperCase']()+_0x3cb4b5['slice'](0x1),_0x3c0fc0=_0x4fbf19['length'];
_0x3c0fc0--;
)if(_0x3cb4b5=_0x4fbf19[_0x3c0fc0]+_0x84143e,_0x3cb4b5 in _0x3aeae0)break _0x239b7d;
_0x3cb4b5=void 0x0;

}_0x1c9377=_0x1c9377[_0x30a0a1]=_0x3cb4b5||_0x30a0a1;

}return _0x1c9377;

}function _0x3678eb(_0x3141a2,_0x19a040,_0x5e94e8){
return(_0x3141a2=_0xd7a02a['exec'](_0x19a040))?Math['max'](0x0,_0x3141a2[0x2]-(_0x5e94e8||0x0))+(_0x3141a2[0x3]||'px'):_0x19a040;

}function _0x86ee83(_0x297a52,_0x28c1cd,_0x30de3b,_0x1c85bc,_0x2bf32a){
var _0x1b0eaf=0x0;
for(_0x28c1cd=_0x30de3b===(_0x1c85bc?'border':'content')?0x4:'width'===_0x28c1cd?0x1:0x0;
0x4>_0x28c1cd;
_0x28c1cd+=0x2)'margin'===_0x30de3b&&(_0x1b0eaf+=_0x2c82ba['css'](_0x297a52,_0x30de3b+_0x4bb054[_0x28c1cd],!0x0,_0x2bf32a)),_0x1c85bc?('content'===_0x30de3b&&(_0x1b0eaf-=_0x2c82ba['css'](_0x297a52,'padding'+_0x4bb054[_0x28c1cd],!0x0,_0x2bf32a)),'margin'!==_0x30de3b&&(_0x1b0eaf-=_0x2c82ba['css'](_0x297a52,'border'+_0x4bb054[_0x28c1cd]+'Width',!0x0,_0x2bf32a))):(_0x1b0eaf+=_0x2c82ba['css'](_0x297a52,'padding'+_0x4bb054[_0x28c1cd],!0x0,_0x2bf32a),'padding'!==_0x30de3b&&(_0x1b0eaf+=_0x2c82ba['css'](_0x297a52,'border'+_0x4bb054[_0x28c1cd]+'Width',!0x0,_0x2bf32a)));
return _0x1b0eaf;

}function _0x161574(_0x3992aa,_0x29b99a,_0xac4ebd){
var _0x2ffec0,_0x79a816=_0x151e75(_0x3992aa),_0x243a2c=_0x3406a9(_0x3992aa,_0x29b99a,_0x79a816),_0x18d90b='border-box'===_0x2c82ba['css'](_0x3992aa,'boxSizing',!0x1,_0x79a816);
return _0x4dd5dd['test'](_0x243a2c)?_0x243a2c:(_0x2ffec0=_0x18d90b&&(_0x6785f3['boxSizingReliable']()||_0x243a2c===_0x3992aa['style'][_0x29b99a]),'auto'===_0x243a2c&&(_0x243a2c=_0x3992aa['offset'+_0x29b99a[0x0]['toUpperCase']()+_0x29b99a['slice'](0x1)]),_0x243a2c=parseFloat(_0x243a2c)||0x0,_0x243a2c+_0x86ee83(_0x3992aa,_0x29b99a,_0xac4ebd||(_0x18d90b?'border':'content'),_0x2ffec0,_0x79a816)+'px');

}function _0x254b3a(_0x115a2e,_0x50d433,_0x3c34c5,_0x37aaf9,_0x46fbe6){
return new _0x254b3a['prototype']['init'](_0x115a2e,_0x50d433,_0x3c34c5,_0x37aaf9,_0x46fbe6);

}function _0x1ea071(){
_0x4f45a5&&(!0x1===_0x23b071['hidden']&&_0x36fa95['requestAnimationFrame']?_0x36fa95['requestAnimationFrame'](_0x1ea071):_0x36fa95['setTimeout'](_0x1ea071,_0x2c82ba['fx']['interval']),_0x2c82ba['fx']['tick']());

}function _0x2caa5d(){
return _0x36fa95['setTimeout'](function(){
_0x3569ef=void 0x0;

}),_0x3569ef=_0x2c82ba['now']();

}function _0x5dab3a(_0x50ad6c,_0x5dbf52){
var _0x3f8c0f,_0x300de9=0x0,_0xbab718={
'height':_0x50ad6c
};
for(_0x5dbf52=_0x5dbf52?0x1:0x0;
0x4>_0x300de9;
_0x300de9+=0x2-_0x5dbf52)_0x3f8c0f=_0x4bb054[_0x300de9],_0xbab718['margin'+_0x3f8c0f]=_0xbab718['padding'+_0x3f8c0f]=_0x50ad6c;
return _0x5dbf52&&(_0xbab718['opacity']=_0xbab718['width']=_0x50ad6c),_0xbab718;

}function _0x2e6fdd(_0x45e6b9,_0x50f122,_0x2dd772){
for(var _0x4c65da,_0x38f879=(_0x1eb124['tweeners'][_0x50f122]||[])['concat'](_0x1eb124['tweeners']['*']),_0x5e0715=0x0,_0x2d56af=_0x38f879['length'];
_0x5e0715<_0x2d56af;
_0x5e0715++)if(_0x4c65da=_0x38f879[_0x5e0715]['call'](_0x2dd772,_0x50f122,_0x45e6b9))return _0x4c65da;

}function _0x1eb124(_0x1ba0a8,_0x64b4a5,_0x164a2a){
var _0x4b0514,_0x1703f2,_0x35bc73=0x0,_0x4ca76a=_0x1eb124['prefilters']['length'],_0x24abbf=_0x2c82ba['Deferred']()['always'](function(){
delete _0x1c9f4d['elem'];

}),_0x1c9f4d=function(){
if(_0x1703f2)return!0x1;
for(var _0x34b809=_0x3569ef||_0x2caa5d(),_0x34b809=Math['max'](0x0,_0x12c2c8['startTime']+_0x12c2c8['duration']-_0x34b809),_0x5a2f14=0x1-(_0x34b809/_0x12c2c8['duration']||0x0),_0x4be277=0x0,_0x22430b=_0x12c2c8['tweens']['length'];
_0x4be277<_0x22430b;
_0x4be277++)_0x12c2c8['tweens'][_0x4be277]['run'](_0x5a2f14);
return _0x24abbf['notifyWith'](_0x1ba0a8,[_0x12c2c8,_0x5a2f14,_0x34b809]),0x1>_0x5a2f14&&_0x22430b?_0x34b809:(_0x22430b||_0x24abbf['notifyWith'](_0x1ba0a8,[_0x12c2c8,0x1,0x0]),_0x24abbf['resolveWith'](_0x1ba0a8,[_0x12c2c8]),!0x1);

},_0x12c2c8=_0x24abbf['promise']({
'elem':_0x1ba0a8,'props':_0x2c82ba['extend']({

},_0x64b4a5),'opts':_0x2c82ba['extend'](!0x0,{
'specialEasing':{

},'easing':_0x2c82ba['easing']['_default']
},_0x164a2a),'originalProperties':_0x64b4a5,'originalOptions':_0x164a2a,'startTime':_0x3569ef||_0x2caa5d(),'duration':_0x164a2a['duration'],'tweens':[],'createTween':function(_0x5300b6,_0x4553df){
var _0x38e6a7=_0x2c82ba['Tween'](_0x1ba0a8,_0x12c2c8['opts'],_0x5300b6,_0x4553df,_0x12c2c8['opts']['specialEasing'][_0x5300b6]||_0x12c2c8['opts']['easing']);
return _0x12c2c8['tweens']['push'](_0x38e6a7),_0x38e6a7;

},'stop':function(_0x11aee5){
var _0x34708b=0x0,_0x129a6d=_0x11aee5?_0x12c2c8['tweens']['length']:0x0;
if(_0x1703f2)return this;
for(_0x1703f2=!0x0;
_0x34708b<_0x129a6d;
_0x34708b++)_0x12c2c8['tweens'][_0x34708b]['run'](0x1);
return _0x11aee5?(_0x24abbf['notifyWith'](_0x1ba0a8,[_0x12c2c8,0x1,0x0]),_0x24abbf['resolveWith'](_0x1ba0a8,[_0x12c2c8,_0x11aee5])):_0x24abbf['rejectWith'](_0x1ba0a8,[_0x12c2c8,_0x11aee5]),this;

}
});
_0x64b4a5=_0x12c2c8['props'],_0x164a2a=_0x12c2c8['opts']['specialEasing'];
var _0x3dc233,_0x5e6dea,_0x4f6828,_0x21b9a9;
for(_0x4b0514 in _0x64b4a5)if(_0x3dc233=_0x2c82ba['camelCase'](_0x4b0514),_0x5e6dea=_0x164a2a[_0x3dc233],_0x4f6828=_0x64b4a5[_0x4b0514],Array['isArray'](_0x4f6828)&&(_0x5e6dea=_0x4f6828[0x1],_0x4f6828=_0x64b4a5[_0x4b0514]=_0x4f6828[0x0]),_0x4b0514!==_0x3dc233&&(_0x64b4a5[_0x3dc233]=_0x4f6828,delete _0x64b4a5[_0x4b0514]),_0x21b9a9=_0x2c82ba['cssHooks'][_0x3dc233],_0x21b9a9&&'expand'in _0x21b9a9){
for(_0x4b0514 in(_0x4f6828=_0x21b9a9['expand'](_0x4f6828),delete _0x64b4a5[_0x3dc233],_0x4f6828))_0x4b0514 in _0x64b4a5||(_0x64b4a5[_0x4b0514]=_0x4f6828[_0x4b0514],_0x164a2a[_0x4b0514]=_0x5e6dea);

}else _0x164a2a[_0x3dc233]=_0x5e6dea;
for(;
_0x35bc73<_0x4ca76a;
_0x35bc73++)if(_0x4b0514=_0x1eb124['prefilters'][_0x35bc73]['call'](_0x12c2c8,_0x1ba0a8,_0x64b4a5,_0x12c2c8['opts']))return _0x2c82ba['isFunction'](_0x4b0514['stop'])&&(_0x2c82ba['_queueHooks'](_0x12c2c8['elem'],_0x12c2c8['opts']['queue'])['stop']=_0x2c82ba['proxy'](_0x4b0514['stop'],_0x4b0514)),_0x4b0514;
return _0x2c82ba['map'](_0x64b4a5,_0x2e6fdd,_0x12c2c8),_0x2c82ba['isFunction'](_0x12c2c8['opts']['start'])&&_0x12c2c8['opts']['start']['call'](_0x1ba0a8,_0x12c2c8),_0x12c2c8['progress'](_0x12c2c8['opts']['progress'])['done'](_0x12c2c8['opts']['done'],_0x12c2c8['opts']['complete'])['fail'](_0x12c2c8['opts']['fail'])['always'](_0x12c2c8['opts']['always']),_0x2c82ba['fx']['timer'](_0x2c82ba['extend'](_0x1c9f4d,{
'elem':_0x1ba0a8,'anim':_0x12c2c8,'queue':_0x12c2c8['opts']['queue']
})),_0x12c2c8;

}function _0x51227e(_0x4ae1a2){
return(_0x4ae1a2['match'](_0x3d1073)||[])['join']('\x20');

}function _0x8bfe39(_0x406b83){
return _0x406b83['getAttribute']&&_0x406b83['getAttribute']('class')||'';

}function _0x30fe25(_0x106382,_0x517937,_0x300ef7,_0x1e4cd8){
var _0xe1e958;
if(Array['isArray'](_0x517937))_0x2c82ba['each'](_0x517937,function(_0x35684c,_0x9901d1){
_0x300ef7||_0x43bed2['test'](_0x106382)?_0x1e4cd8(_0x106382,_0x9901d1):_0x30fe25(_0x106382+'['+('object'==typeof _0x9901d1&&null!=_0x9901d1?_0x35684c:'')+']',_0x9901d1,_0x300ef7,_0x1e4cd8);

});
else{
if(_0x300ef7||'object'!==_0x2c82ba['type'](_0x517937))_0x1e4cd8(_0x106382,_0x517937);
else{
for(_0xe1e958 in _0x517937)_0x30fe25(_0x106382+'['+_0xe1e958+']',_0x517937[_0xe1e958],_0x300ef7,_0x1e4cd8);

}
}
}function _0x2bb299(_0x2c6db2){
return function(_0x2135b5,_0x2578dd){
'string'!=typeof _0x2135b5&&(_0x2578dd=_0x2135b5,_0x2135b5='*');
var _0x4e0400,_0x3c0a11=0x0,_0x176924=_0x2135b5['toLowerCase']()['match'](_0x3d1073)||[];
if(_0x2c82ba['isFunction'](_0x2578dd)){
for(;
_0x4e0400=_0x176924[_0x3c0a11++];
)'+'===_0x4e0400[0x0]?(_0x4e0400=_0x4e0400['slice'](0x1)||'*',(_0x2c6db2[_0x4e0400]=_0x2c6db2[_0x4e0400]||[])['unshift'](_0x2578dd)):(_0x2c6db2[_0x4e0400]=_0x2c6db2[_0x4e0400]||[])['push'](_0x2578dd);

}
};

}function _0x65fbf7(_0x4cd1f1,_0x11cc4f,_0x47bda1,_0x37db80){
function _0x5616a2(_0x1a44b3){
var _0x24de18;
return _0x35b113[_0x1a44b3]=!0x0,_0x2c82ba['each'](_0x4cd1f1[_0x1a44b3]||[],function(_0x351ec0,_0xcf0d42){
var _0x592e86=_0xcf0d42(_0x11cc4f,_0x47bda1,_0x37db80);
return'string'!=typeof _0x592e86||_0x397fbf||_0x35b113[_0x592e86]?_0x397fbf?!(_0x24de18=_0x592e86):void 0x0:(_0x11cc4f['dataTypes']['unshift'](_0x592e86),_0x5616a2(_0x592e86),!0x1);

}),_0x24de18;

}var _0x35b113={

},_0x397fbf=_0x4cd1f1===_0x33ff52;
return _0x5616a2(_0x11cc4f['dataTypes'][0x0])||!_0x35b113['*']&&_0x5616a2('*');

}function _0x4b3ea4(_0x42e98a,_0x537f90){
var _0x43db19,_0x5d01ca,_0x60c065=_0x2c82ba['ajaxSettings']['flatOptions']||{

};
for(_0x43db19 in _0x537f90)void 0x0!==_0x537f90[_0x43db19]&&((_0x60c065[_0x43db19]?_0x42e98a:_0x5d01ca||(_0x5d01ca={

}))[_0x43db19]=_0x537f90[_0x43db19]);
return _0x5d01ca&&_0x2c82ba['extend'](!0x0,_0x42e98a,_0x5d01ca),_0x42e98a;

}var _0xb99edb=[],_0x23b071=_0x36fa95['document'],_0x304687=Object['getPrototypeOf'],_0x37085c=_0xb99edb['slice'],_0x18e577=_0xb99edb['concat'],_0x4b5806=_0xb99edb['push'],_0x40b286=_0xb99edb['indexOf'],_0x154d66={

},_0x470c78=_0x154d66['toString'],_0x4cd36a=_0x154d66['hasOwnProperty'],_0x1400f9=_0x4cd36a['toString'],_0x246907=_0x1400f9['call'](Object),_0x6785f3={

},_0x2c82ba=function(_0x1c7518,_0x214bfb){
return new _0x2c82ba['fn']['init'](_0x1c7518,_0x214bfb);

},_0x41fd9f=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x38f717=/^-ms-/,_0x48a4cb=/-([a-z])/g,_0x55a1cd=function(_0x213a99,_0x3a5623){
return _0x3a5623['toUpperCase']();

};
_0x2c82ba['fn']=_0x2c82ba['prototype']={
'jquery':'3.2.1','constructor':_0x2c82ba,'length':0x0,'toArray':function(){
return _0x37085c['call'](this);

},'get':function(_0x1144ad){
return null==_0x1144ad?_0x37085c['call'](this):0x0>_0x1144ad?this[_0x1144ad+this['length']]:this[_0x1144ad];

},'pushStack':function(_0x463c60){
return _0x463c60=_0x2c82ba['merge'](this['constructor'](),_0x463c60),(_0x463c60['prevObject']=this,_0x463c60);

},'each':function(_0x413d6c){
return _0x2c82ba['each'](this,_0x413d6c);

},'map':function(_0x297400){
return this['pushStack'](_0x2c82ba['map'](this,function(_0x314416,_0x2131ca){
return _0x297400['call'](_0x314416,_0x2131ca,_0x314416);

}));

},'slice':function(){
return this['pushStack'](_0x37085c['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x276dca){
var _0x58379d=this['length'];
return _0x276dca=+_0x276dca+(0x0>_0x276dca?_0x58379d:0x0),this['pushStack'](0x0<=_0x276dca&&_0x276dca<_0x58379d?[this[_0x276dca]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x4b5806,'sort':_0xb99edb['sort'],'splice':_0xb99edb['splice']
},_0x2c82ba['extend']=_0x2c82ba['fn']['extend']=function(){
var _0x351d07,_0x859897,_0x2a9024,_0x5306f5,_0x146eb2,_0x454704,_0x15a907=arguments[0x0]||{

},_0x5abc71=0x1,_0x305d64=arguments['length'],_0x30c15c=!0x1;
'boolean'==typeof _0x15a907&&(_0x30c15c=_0x15a907,_0x15a907=arguments[_0x5abc71]||{

},_0x5abc71++),'object'==typeof _0x15a907||_0x2c82ba['isFunction'](_0x15a907)||(_0x15a907={

});
for(_0x5abc71===_0x305d64&&(_0x15a907=this,_0x5abc71--);
_0x5abc71<_0x305d64;
_0x5abc71++)if(null!=(_0x351d07=arguments[_0x5abc71])){
for(_0x859897 in _0x351d07)_0x2a9024=_0x15a907[_0x859897],_0x5306f5=_0x351d07[_0x859897],_0x15a907!==_0x5306f5&&(_0x30c15c&&_0x5306f5&&(_0x2c82ba['isPlainObject'](_0x5306f5)||(_0x146eb2=Array['isArray'](_0x5306f5)))?(_0x146eb2?(_0x146eb2=!0x1,_0x454704=_0x2a9024&&Array['isArray'](_0x2a9024)?_0x2a9024:[]):_0x454704=_0x2a9024&&_0x2c82ba['isPlainObject'](_0x2a9024)?_0x2a9024:{

},_0x15a907[_0x859897]=_0x2c82ba['extend'](_0x30c15c,_0x454704,_0x5306f5)):void 0x0!==_0x5306f5&&(_0x15a907[_0x859897]=_0x5306f5));

}return _0x15a907;

},_0x2c82ba['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x425ba9){
throw Error(_0x425ba9);

},'noop':function(){

},'isFunction':function(_0x4e55d5){
return'function'===_0x2c82ba['type'](_0x4e55d5);

},'isWindow':function(_0x3d3f46){
return null!=_0x3d3f46&&_0x3d3f46===_0x3d3f46['window'];

},'isNumeric':function(_0x22ef09){
var _0xfa826c=_0x2c82ba['type'](_0x22ef09);
return('number'===_0xfa826c||'string'===_0xfa826c)&&!isNaN(_0x22ef09-parseFloat(_0x22ef09));

},'isPlainObject':function(_0x302e79){
var _0xcb2f78,_0x57c683;
return!(!_0x302e79||'[object\x20Object]'!==_0x470c78['call'](_0x302e79))&&(!(_0xcb2f78=_0x304687(_0x302e79))||(_0x57c683=_0x4cd36a['call'](_0xcb2f78,'constructor')&&_0xcb2f78['constructor'],'function'==typeof _0x57c683&&_0x1400f9['call'](_0x57c683)===_0x246907));

},'isEmptyObject':function(_0xcafc45){
for(var _0x5106cc in _0xcafc45)return!0x1;
return!0x0;

},'type':function(_0x23c1c0){
return null==_0x23c1c0?_0x23c1c0+'':'object'==typeof _0x23c1c0||'function'==typeof _0x23c1c0?_0x154d66[_0x470c78['call'](_0x23c1c0)]||'object':typeof _0x23c1c0;

},'globalEval':function(_0x1fffb8){
_0xdd57bb(_0x1fffb8);

},'camelCase':function(_0x22a532){
return _0x22a532['replace'](_0x38f717,'ms-')['replace'](_0x48a4cb,_0x55a1cd);

},'each':function(_0x1de18a,_0x2d710b){
var _0x4912ff,_0x48e679=0x0;
if(_0x13e48e(_0x1de18a)){
for(_0x4912ff=_0x1de18a['length'];
_0x48e679<_0x4912ff&&!0x1!==_0x2d710b['call'](_0x1de18a[_0x48e679],_0x48e679,_0x1de18a[_0x48e679]);
_0x48e679++);

}else{
for(_0x48e679 in _0x1de18a)if(!0x1===_0x2d710b['call'](_0x1de18a[_0x48e679],_0x48e679,_0x1de18a[_0x48e679]))break;

}return _0x1de18a;

},'trim':function(_0x5c636f){
return null==_0x5c636f?'':(_0x5c636f+'')['replace'](_0x41fd9f,'');

},'makeArray':function(_0x5e4644,_0x1a7287){
var _0x21609a=_0x1a7287||[];
return null!=_0x5e4644&&(_0x13e48e(Object(_0x5e4644))?_0x2c82ba['merge'](_0x21609a,'string'==typeof _0x5e4644?[_0x5e4644]:_0x5e4644):_0x4b5806['call'](_0x21609a,_0x5e4644)),_0x21609a;

},'inArray':function(_0x50bbcb,_0x43486d,_0x35a7bb){
return null==_0x43486d?-0x1:_0x40b286['call'](_0x43486d,_0x50bbcb,_0x35a7bb);

},'merge':function(_0x3530d0,_0x43626c){
for(var _0x430810=+_0x43626c['length'],_0x545df6=0x0,_0x5e41df=_0x3530d0['length'];
_0x545df6<_0x430810;
_0x545df6++)_0x3530d0[_0x5e41df++]=_0x43626c[_0x545df6];
return _0x3530d0['length']=_0x5e41df,_0x3530d0;

},'grep':function(_0xb3a0fb,_0x15ad06,_0xfea0b6){
for(var _0x2837ba=[],_0x967623=0x0,_0xc4782f=_0xb3a0fb['length'],_0x4b054f=!_0xfea0b6;
_0x967623<_0xc4782f;
_0x967623++)_0xfea0b6=!_0x15ad06(_0xb3a0fb[_0x967623],_0x967623),_0xfea0b6!==_0x4b054f&&_0x2837ba['push'](_0xb3a0fb[_0x967623]);
return _0x2837ba;

},'map':function(_0x20ebbe,_0xbc5e30,_0x2dc663){
var _0x2973c2,_0x2f962c,_0x128057=0x0,_0x38b547=[];
if(_0x13e48e(_0x20ebbe)){
for(_0x2973c2=_0x20ebbe['length'];
_0x128057<_0x2973c2;
_0x128057++)_0x2f962c=_0xbc5e30(_0x20ebbe[_0x128057],_0x128057,_0x2dc663),null!=_0x2f962c&&_0x38b547['push'](_0x2f962c);

}else{
for(_0x128057 in _0x20ebbe)_0x2f962c=_0xbc5e30(_0x20ebbe[_0x128057],_0x128057,_0x2dc663),null!=_0x2f962c&&_0x38b547['push'](_0x2f962c);

}return _0x18e577['apply']([],_0x38b547);

},'guid':0x1,'proxy':function(_0x5e1321,_0x26a62d){
var _0x17a000,_0x321059,_0x5baafa;
if('string'==typeof _0x26a62d&&(_0x17a000=_0x5e1321[_0x26a62d],_0x26a62d=_0x5e1321,_0x5e1321=_0x17a000),_0x2c82ba['isFunction'](_0x5e1321))return _0x321059=_0x37085c['call'](arguments,0x2),_0x5baafa=function(){
return _0x5e1321['apply'](_0x26a62d||this,_0x321059['concat'](_0x37085c['call'](arguments)));

},_0x5baafa['guid']=_0x5e1321['guid']=_0x5e1321['guid']||_0x2c82ba['guid']++,_0x5baafa;

},'now':Date['now'],'support':_0x6785f3
}),'function'==typeof Symbol&&(_0x2c82ba['fn'][Symbol['iterator']]=_0xb99edb[Symbol['iterator']]),_0x2c82ba['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x34a907,_0x2836a9){
_0x154d66['[object\x20'+_0x2836a9+']']=_0x2836a9['toLowerCase']();

});
var _0x47ee3b,_0x4b9bdd=_0x36fa95,_0x22d1ec=function(_0x113234,_0xda00f5,_0x1acc5a,_0x271453){
var _0x41afa0,_0x38fc83,_0x10906d,_0x194fd5,_0x3f7821,_0x36ebfe=_0xda00f5&&_0xda00f5['ownerDocument'],_0x13689f=_0xda00f5?_0xda00f5['nodeType']:0x9;
if(_0x1acc5a=_0x1acc5a||[],'string'!=typeof _0x113234||!_0x113234||0x1!==_0x13689f&&0x9!==_0x13689f&&0xb!==_0x13689f)return _0x1acc5a;
if(!_0x271453&&((_0xda00f5?_0xda00f5['ownerDocument']||_0xda00f5:_0x11616a)!==_0x1328ee&&_0x1889df(_0xda00f5),_0xda00f5=_0xda00f5||_0x1328ee,_0x4605a8)){
if(0xb!==_0x13689f&&(_0x194fd5=_0x5d1a47['exec'](_0x113234))){
if(_0x41afa0=_0x194fd5[0x1]){
if(0x9===_0x13689f){
if(!(_0x38fc83=_0xda00f5['getElementById'](_0x41afa0)))return _0x1acc5a;
if(_0x38fc83['id']===_0x41afa0)return _0x1acc5a['push'](_0x38fc83),_0x1acc5a;

}else{
if(_0x36ebfe&&(_0x38fc83=_0x36ebfe['getElementById'](_0x41afa0))&&_0x105c36(_0xda00f5,_0x38fc83)&&_0x38fc83['id']===_0x41afa0)return _0x1acc5a['push'](_0x38fc83),_0x1acc5a;

}
}else{
if(_0x194fd5[0x2])return _0x1bd993['apply'](_0x1acc5a,_0xda00f5['getElementsByTagName'](_0x113234)),_0x1acc5a;
if((_0x41afa0=_0x194fd5[0x3])&&_0x450683['getElementsByClassName']&&_0xda00f5['getElementsByClassName'])return _0x1bd993['apply'](_0x1acc5a,_0xda00f5['getElementsByClassName'](_0x41afa0)),_0x1acc5a;

}
}if(_0x450683['qsa']&&!_0x10333c[_0x113234+'\x20']&&(!_0x49f32d||!_0x49f32d['test'](_0x113234))){
if(0x1!==_0x13689f)_0x36ebfe=_0xda00f5,_0x3f7821=_0x113234;
else{
if('object'!==_0xda00f5['nodeName']['toLowerCase']()){
(_0x10906d=_0xda00f5['getAttribute']('id'))?_0x10906d=_0x10906d['replace'](_0x289bbc,_0x170429):_0xda00f5['setAttribute']('id',_0x10906d=_0x322664),_0x38fc83=_0x462a49(_0x113234);
for(_0x41afa0=_0x38fc83['length'];
_0x41afa0--;
)_0x38fc83[_0x41afa0]='#'+_0x10906d+'\x20'+_0x10fd3e(_0x38fc83[_0x41afa0]);
_0x3f7821=_0x38fc83['join'](','),_0x36ebfe=_0x461d79['test'](_0x113234)&&_0x3e6c99(_0xda00f5['parentNode'])||_0xda00f5;

}
}if(_0x3f7821)try{
return _0x1bd993['apply'](_0x1acc5a,_0x36ebfe['querySelectorAll'](_0x3f7821)),_0x1acc5a;

}catch(_0x1e17bb){

}finally{
_0x10906d===_0x322664&&_0xda00f5['removeAttribute']('id');

}
}
}return _0x399277(_0x113234['replace'](_0x1a0f63,'$1'),_0xda00f5,_0x1acc5a,_0x271453);

},_0x51a9ca=function(){
function _0x215d38(_0xdcb796,_0x546257){
return _0x5cc49e['push'](_0xdcb796+'\x20')>_0x3bf4fb['cacheLength']&&delete _0x215d38[_0x5cc49e['shift']()],_0x215d38[_0xdcb796+'\x20']=_0x546257;

}var _0x5cc49e=[];
return _0x215d38;

},_0x5718ea=function(_0x4f6233){
return _0x4f6233[_0x322664]=!0x0,_0x4f6233;

},_0x1a0cf7=function(_0x2b8d1c){
var _0x223788=_0x1328ee['createElement']('fieldset');
try{
return!!_0x2b8d1c(_0x223788);

}catch(_0x3ddeb5){
return!0x1;

}finally{
_0x223788['parentNode']&&_0x223788['parentNode']['removeChild'](_0x223788);

}
},_0x255030=function(_0xf7622c,_0x5c504e){
for(var _0xa97528=_0xf7622c['split']('|'),_0x40c9f9=_0xa97528['length'];
_0x40c9f9--;
)_0x3bf4fb['attrHandle'][_0xa97528[_0x40c9f9]]=_0x5c504e;

},_0x2e87c5=function(_0x45963b,_0x51d208){
var _0x3c34d3=_0x51d208&&_0x45963b,_0x3b0df2=_0x3c34d3&&0x1===_0x45963b['nodeType']&&0x1===_0x51d208['nodeType']&&_0x45963b['sourceIndex']-_0x51d208['sourceIndex'];
if(_0x3b0df2)return _0x3b0df2;
if(_0x3c34d3){
for(;
_0x3c34d3=_0x3c34d3['nextSibling'];
)if(_0x3c34d3===_0x51d208)return-0x1;

}return _0x45963b?0x1:-0x1;

},_0x50c501=function(_0x43216b){
return function(_0x42fef5){
return'input'===_0x42fef5['nodeName']['toLowerCase']()&&_0x42fef5['type']===_0x43216b;

};

},_0x14570c=function(_0x2fce68){
return function(_0x349316){
var _0xef4b38=_0x349316['nodeName']['toLowerCase']();
return('input'===_0xef4b38||'button'===_0xef4b38)&&_0x349316['type']===_0x2fce68;

};

},_0x59430e=function(_0x24bfcd){
return function(_0x170580){
return'form'in _0x170580?_0x170580['parentNode']&&!0x1===_0x170580['disabled']?'label'in _0x170580?'label'in _0x170580['parentNode']?_0x170580['parentNode']['disabled']===_0x24bfcd:_0x170580['disabled']===_0x24bfcd:_0x170580['isDisabled']===_0x24bfcd||_0x170580['isDisabled']!==!_0x24bfcd&&_0x32dffc(_0x170580)===_0x24bfcd:_0x170580['disabled']===_0x24bfcd:'label'in _0x170580&&_0x170580['disabled']===_0x24bfcd;

};

},_0x281b0a=function(_0x67134d){
return _0x5718ea(function(_0x18d53f){
return _0x18d53f=+_0x18d53f,_0x5718ea(function(_0x5e2d11,_0x13666f){
for(var _0x2e492a,_0x5825fa=_0x67134d([],_0x5e2d11['length'],_0x18d53f),_0x5b0c7d=_0x5825fa['length'];
_0x5b0c7d--;
)_0x5e2d11[_0x2e492a=_0x5825fa[_0x5b0c7d]]&&(_0x5e2d11[_0x2e492a]=!(_0x13666f[_0x2e492a]=_0x5e2d11[_0x2e492a]));

});

});

},_0x3e6c99=function(_0x59a6fe){
return _0x59a6fe&&'undefined'!=typeof _0x59a6fe['getElementsByTagName']&&_0x59a6fe;

},_0x4301fd=function(){

},_0x10fd3e=function(_0x3f1db4){
for(var _0x344479=0x0,_0x15e4e2=_0x3f1db4['length'],_0x5f0139='';
_0x344479<_0x15e4e2;
_0x344479++)_0x5f0139+=_0x3f1db4[_0x344479]['value'];
return _0x5f0139;

},_0x18d5f6=function(_0x43e20f,_0x566d34,_0x36388f){
var _0x4d1306=_0x566d34['dir'],_0x569252=_0x566d34['next'],_0x174109=_0x569252||_0x4d1306,_0x4b8092=_0x36388f&&'parentNode'===_0x174109,_0x4c1c4f=_0x1a5c76++;
return _0x566d34['first']?function(_0x51fb19,_0x166720,_0x11e5f1){
for(;
_0x51fb19=_0x51fb19[_0x4d1306];
)if(0x1===_0x51fb19['nodeType']||_0x4b8092)return _0x43e20f(_0x51fb19,_0x166720,_0x11e5f1);
return!0x1;

}:function(_0x202a02,_0x32a093,_0x3d2b3c){
var _0x2351d2,_0x1eef75,_0x4ad94c,_0x14fa69=[_0x2142f1,_0x4c1c4f];
if(_0x3d2b3c)for(;
_0x202a02=_0x202a02[_0x4d1306];
){
if((0x1===_0x202a02['nodeType']||_0x4b8092)&&_0x43e20f(_0x202a02,_0x32a093,_0x3d2b3c))return!0x0;

}else{
for(;
_0x202a02=_0x202a02[_0x4d1306];
)if(0x1===_0x202a02['nodeType']||_0x4b8092){
if(_0x4ad94c=_0x202a02[_0x322664]||(_0x202a02[_0x322664]={

}),_0x1eef75=_0x4ad94c[_0x202a02['uniqueID']]||(_0x4ad94c[_0x202a02['uniqueID']]={

}),_0x569252&&_0x569252===_0x202a02['nodeName']['toLowerCase']())_0x202a02=_0x202a02[_0x4d1306]||_0x202a02;
else{
if((_0x2351d2=_0x1eef75[_0x174109])&&_0x2351d2[0x0]===_0x2142f1&&_0x2351d2[0x1]===_0x4c1c4f)return _0x14fa69[0x2]=_0x2351d2[0x2];
if(_0x1eef75[_0x174109]=_0x14fa69,_0x14fa69[0x2]=_0x43e20f(_0x202a02,_0x32a093,_0x3d2b3c))return!0x0;

}
}
}return!0x1;

};

},_0x5118d4=function(_0x1d07cb){
return 0x1<_0x1d07cb['length']?function(_0x189642,_0x511de9,_0x417193){
for(var _0x4969f5=_0x1d07cb['length'];
_0x4969f5--;
)if(!_0x1d07cb[_0x4969f5](_0x189642,_0x511de9,_0x417193))return!0x1;
return!0x0;

}:_0x1d07cb[0x0];

},_0x56ee9c=function(_0x4845cf,_0x3a043b,_0x2f74e0,_0x228457,_0x45866f){
for(var _0x35e809,_0x2c4354=[],_0x4aca1c=0x0,_0x166a76=_0x4845cf['length'],_0x13a2ba=null!=_0x3a043b;
_0x4aca1c<_0x166a76;
_0x4aca1c++)(_0x35e809=_0x4845cf[_0x4aca1c])&&(_0x2f74e0&&!_0x2f74e0(_0x35e809,_0x228457,_0x45866f)||(_0x2c4354['push'](_0x35e809),_0x13a2ba&&_0x3a043b['push'](_0x4aca1c)));
return _0x2c4354;

},_0x2a4e17=function(_0x3d007f,_0x314347,_0x5406cd,_0x10d9e7,_0x32415e,_0xe9af9){
return _0x10d9e7&&!_0x10d9e7[_0x322664]&&(_0x10d9e7=_0x2a4e17(_0x10d9e7)),_0x32415e&&!_0x32415e[_0x322664]&&(_0x32415e=_0x2a4e17(_0x32415e,_0xe9af9)),_0x5718ea(function(_0x4dacc7,_0x146a84,_0xa8e644,_0x249bf0){
var _0x482dcf,_0x2fea99,_0x120b3d=[],_0x322635=[],_0x4c930f=_0x146a84['length'],_0x38b63f;
if(!(_0x38b63f=_0x4dacc7)){
_0x38b63f=_0x314347||'*';
for(var _0x127809=_0xa8e644['nodeType']?[_0xa8e644]:_0xa8e644,_0x50acf1=[],_0x49ff7d=0x0,_0xef29b1=_0x127809['length'];
_0x49ff7d<_0xef29b1;
_0x49ff7d++)_0x22d1ec(_0x38b63f,_0x127809[_0x49ff7d],_0x50acf1);
_0x38b63f=_0x50acf1;

}_0x38b63f=!_0x3d007f||!_0x4dacc7&&_0x314347?_0x38b63f:_0x56ee9c(_0x38b63f,_0x120b3d,_0x3d007f,_0xa8e644,_0x249bf0),_0x127809=_0x5406cd?_0x32415e||(_0x4dacc7?_0x3d007f:_0x4c930f||_0x10d9e7)?[]:_0x146a84:_0x38b63f;
if(_0x5406cd&&_0x5406cd(_0x38b63f,_0x127809,_0xa8e644,_0x249bf0),_0x10d9e7){
_0x482dcf=_0x56ee9c(_0x127809,_0x322635),_0x10d9e7(_0x482dcf,[],_0xa8e644,_0x249bf0);
for(_0xa8e644=_0x482dcf['length'];
_0xa8e644--;
)(_0x2fea99=_0x482dcf[_0xa8e644])&&(_0x127809[_0x322635[_0xa8e644]]=!(_0x38b63f[_0x322635[_0xa8e644]]=_0x2fea99));

}if(_0x4dacc7){
if(_0x32415e||_0x3d007f){
if(_0x32415e){
_0x482dcf=[];
for(_0xa8e644=_0x127809['length'];
_0xa8e644--;
)(_0x2fea99=_0x127809[_0xa8e644])&&_0x482dcf['push'](_0x38b63f[_0xa8e644]=_0x2fea99);
_0x32415e(null,_0x127809=[],_0x482dcf,_0x249bf0);

}for(_0xa8e644=_0x127809['length'];
_0xa8e644--;
)(_0x2fea99=_0x127809[_0xa8e644])&&-0x1<(_0x482dcf=_0x32415e?_0x5ccbb2(_0x4dacc7,_0x2fea99):_0x120b3d[_0xa8e644])&&(_0x4dacc7[_0x482dcf]=!(_0x146a84[_0x482dcf]=_0x2fea99));

}
}else _0x127809=_0x56ee9c(_0x127809===_0x146a84?_0x127809['splice'](_0x4c930f,_0x127809['length']):_0x127809),_0x32415e?_0x32415e(null,_0x146a84,_0x127809,_0x249bf0):_0x1bd993['apply'](_0x146a84,_0x127809);

});

},_0x35e24d=function(_0x5b81fc){
var _0x520ee4,_0x25221d,_0x34dbdf,_0x5cdd31=_0x5b81fc['length'],_0x908e1a=_0x3bf4fb['relative'][_0x5b81fc[0x0]['type']];
_0x25221d=_0x908e1a||_0x3bf4fb['relative']['\x20'];
for(var _0x2a1921=_0x908e1a?0x1:0x0,_0x399361=_0x18d5f6(function(_0x1f5ee1){
return _0x1f5ee1===_0x520ee4;

},_0x25221d,!0x0),_0x2ddda6=_0x18d5f6(function(_0x42c3a4){
return-0x1<_0x5ccbb2(_0x520ee4,_0x42c3a4);

},_0x25221d,!0x0),_0x50ec68=[function(_0x491409,_0x35c777,_0x509ee5){
return _0x491409=!_0x908e1a&&(_0x509ee5||_0x35c777!==_0x287938)||((_0x520ee4=_0x35c777)['nodeType']?_0x399361(_0x491409,_0x35c777,_0x509ee5):_0x2ddda6(_0x491409,_0x35c777,_0x509ee5)),(_0x520ee4=null,_0x491409);

}];
_0x2a1921<_0x5cdd31;
_0x2a1921++)if(_0x25221d=_0x3bf4fb['relative'][_0x5b81fc[_0x2a1921]['type']])_0x50ec68=[_0x18d5f6(_0x5118d4(_0x50ec68),_0x25221d)];
else{
if(_0x25221d=_0x3bf4fb['filter'][_0x5b81fc[_0x2a1921]['type']]['apply'](null,_0x5b81fc[_0x2a1921]['matches']),_0x25221d[_0x322664]){
for(_0x34dbdf=++_0x2a1921;
_0x34dbdf<_0x5cdd31&&!_0x3bf4fb['relative'][_0x5b81fc[_0x34dbdf]['type']];
_0x34dbdf++);
return _0x2a4e17(0x1<_0x2a1921&&_0x5118d4(_0x50ec68),0x1<_0x2a1921&&_0x10fd3e(_0x5b81fc['slice'](0x0,_0x2a1921-0x1)['concat']({
'value':'\x20'===_0x5b81fc[_0x2a1921-0x2]['type']?'*':''
}))['replace'](_0x1a0f63,'$1'),_0x25221d,_0x2a1921<_0x34dbdf&&_0x35e24d(_0x5b81fc['slice'](_0x2a1921,_0x34dbdf)),_0x34dbdf<_0x5cdd31&&_0x35e24d(_0x5b81fc=_0x5b81fc['slice'](_0x34dbdf)),_0x34dbdf<_0x5cdd31&&_0x10fd3e(_0x5b81fc));

}_0x50ec68['push'](_0x25221d);

}return _0x5118d4(_0x50ec68);

},_0x195f89,_0x450683,_0x3bf4fb,_0x4529ee,_0x29cf96,_0x462a49,_0x53de41,_0x399277,_0x287938,_0x10f4d6,_0x4891b9,_0x1889df,_0x1328ee,_0x163477,_0x4605a8,_0x49f32d,_0x3a5edb,_0x2d8d34,_0x105c36,_0x322664='sizzle'+0x1*new Date(),_0x11616a=_0x4b9bdd['document'],_0x2142f1=0x0,_0x1a5c76=0x0,_0x2b7f31=_0x51a9ca(),_0x30a77f=_0x51a9ca(),_0x10333c=_0x51a9ca(),_0x49137e=function(_0x3d0365,_0x50a924){
return _0x3d0365===_0x50a924&&(_0x4891b9=!0x0),0x0;

},_0x68fa19={

}['hasOwnProperty'],_0x33b56e=[],_0x331106=_0x33b56e['pop'],_0x5442ac=_0x33b56e['push'],_0x1bd993=_0x33b56e['push'],_0xd35f70=_0x33b56e['slice'],_0x5ccbb2=function(_0x518a2e,_0x97d8ba){
for(var _0x173f74=0x0,_0x3defce=_0x518a2e['length'];
_0x173f74<_0x3defce;
_0x173f74++)if(_0x518a2e[_0x173f74]===_0x97d8ba)return _0x173f74;
return-0x1;

},_0x49990c=/[\x20\t\r\n\f]+/g,_0x1a0f63=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x5efae4=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x1399c5=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0xcd29ba=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x47ea31=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x29d283=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x3e7852={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x27cacf=/^(?:input|select|textarea|button)$/i,_0x4c2b17=/^h\d$/i,_0x2aa137=/^[^{
]+\{
\s*\[native \w/,_0x5d1a47=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x461d79=/[+~]/,_0x27ac34=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0xeff215=function(_0x455593,_0x431a7f,_0x439323){
return _0x455593='0x'+_0x431a7f-0x10000,_0x455593!==_0x455593||_0x439323?_0x431a7f:0x0>_0x455593?String['fromCharCode'](_0x455593+0x10000):String['fromCharCode'](_0x455593>>0xa|0xd800,0x3ff&_0x455593|0xdc00);

},_0x289bbc=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x170429=function(_0x17ae0e,_0x458255){
return _0x458255?'\x00'===_0x17ae0e?'�':_0x17ae0e['slice'](0x0,-0x1)+'\x5c'+_0x17ae0e['charCodeAt'](_0x17ae0e['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x17ae0e;

},_0x2bccba=function(){
_0x1889df();

},_0x32dffc=_0x18d5f6(function(_0x41d5d2){
return!0x0===_0x41d5d2['disabled']&&('form'in _0x41d5d2||'label'in _0x41d5d2);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x1bd993['apply'](_0x33b56e=_0xd35f70['call'](_0x11616a['childNodes']),_0x11616a['childNodes']),_0x33b56e[_0x11616a['childNodes']['length']]['nodeType'];

}catch(_0x853d23){
_0x1bd993={
'apply':_0x33b56e['length']?function(_0x588839,_0x5d399a){
_0x5442ac['apply'](_0x588839,_0xd35f70['call'](_0x5d399a));

}:function(_0x383746,_0x165848){
for(var _0x519e8b=_0x383746['length'],_0x4671c6=0x0;
_0x383746[_0x519e8b++]=_0x165848[_0x4671c6++];
);
_0x383746['length']=_0x519e8b-0x1;

}
};

}_0x450683=_0x22d1ec['support']={

},_0x29cf96=_0x22d1ec['isXML']=function(_0x2bbdd7){
return _0x2bbdd7=_0x2bbdd7&&(_0x2bbdd7['ownerDocument']||_0x2bbdd7)['documentElement'],!!_0x2bbdd7&&'HTML'!==_0x2bbdd7['nodeName'];

},_0x1889df=_0x22d1ec['setDocument']=function(_0x115ff3){
var _0x3e74cf,_0x39bf8e;
return _0x115ff3=_0x115ff3?_0x115ff3['ownerDocument']||_0x115ff3:_0x11616a,_0x115ff3!==_0x1328ee&&0x9===_0x115ff3['nodeType']&&_0x115ff3['documentElement']?(_0x1328ee=_0x115ff3,_0x163477=_0x1328ee['documentElement'],_0x4605a8=!_0x29cf96(_0x1328ee),_0x11616a!==_0x1328ee&&(_0x39bf8e=_0x1328ee['defaultView'])&&_0x39bf8e['top']!==_0x39bf8e&&(_0x39bf8e['addEventListener']?_0x39bf8e['addEventListener']('unload',_0x2bccba,!0x1):_0x39bf8e['attachEvent']&&_0x39bf8e['attachEvent']('onunload',_0x2bccba)),_0x450683['attributes']=_0x1a0cf7(function(_0x2f2127){
return _0x2f2127['className']='i',!_0x2f2127['getAttribute']('className');

}),_0x450683['getElementsByTagName']=_0x1a0cf7(function(_0x1abc44){
return _0x1abc44['appendChild'](_0x1328ee['createComment']('')),!_0x1abc44['getElementsByTagName']('*')['length'];

}),_0x450683['getElementsByClassName']=_0x2aa137['test'](_0x1328ee['getElementsByClassName']),_0x450683['getById']=_0x1a0cf7(function(_0x5afcb1){
return _0x163477['appendChild'](_0x5afcb1)['id']=_0x322664,!_0x1328ee['getElementsByName']||!_0x1328ee['getElementsByName'](_0x322664)['length'];

}),_0x450683['getById']?(_0x3bf4fb['filter']['ID']=function(_0x1586ed){
var _0xc43ede=_0x1586ed['replace'](_0x27ac34,_0xeff215);
return function(_0x322d4d){
return _0x322d4d['getAttribute']('id')===_0xc43ede;

};

},_0x3bf4fb['find']['ID']=function(_0x18c368,_0x74784a){
if('undefined'!=typeof _0x74784a['getElementById']&&_0x4605a8){
var _0x558a01=_0x74784a['getElementById'](_0x18c368);
return _0x558a01?[_0x558a01]:[];

}
}):(_0x3bf4fb['filter']['ID']=function(_0x2e9377){
var _0x3a7dc4=_0x2e9377['replace'](_0x27ac34,_0xeff215);
return function(_0x10d6a9){
return(_0x10d6a9='undefined'!=typeof _0x10d6a9['getAttributeNode']&&_0x10d6a9['getAttributeNode']('id'))&&_0x10d6a9['value']===_0x3a7dc4;

};

},_0x3bf4fb['find']['ID']=function(_0x4aca1d,_0xad6eba){
if('undefined'!=typeof _0xad6eba['getElementById']&&_0x4605a8){
var _0x315488,_0x19074f,_0x3ce49a,_0x3a933b=_0xad6eba['getElementById'](_0x4aca1d);
if(_0x3a933b){
if(_0x315488=_0x3a933b['getAttributeNode']('id'),_0x315488&&_0x315488['value']===_0x4aca1d)return[_0x3a933b];
_0x3ce49a=_0xad6eba['getElementsByName'](_0x4aca1d);
for(_0x19074f=0x0;
_0x3a933b=_0x3ce49a[_0x19074f++];
)if(_0x315488=_0x3a933b['getAttributeNode']('id'),_0x315488&&_0x315488['value']===_0x4aca1d)return[_0x3a933b];

}return[];

}
}),_0x3bf4fb['find']['TAG']=_0x450683['getElementsByTagName']?function(_0x4c0038,_0x5afa23){
return'undefined'!=typeof _0x5afa23['getElementsByTagName']?_0x5afa23['getElementsByTagName'](_0x4c0038):_0x450683['qsa']?_0x5afa23['querySelectorAll'](_0x4c0038):void 0x0;

}:function(_0x910dc,_0x4edb70){
var _0x3e7afb,_0x31e2bb=[],_0x328688=0x0,_0x27518b=_0x4edb70['getElementsByTagName'](_0x910dc);
if('*'===_0x910dc){
for(;
_0x3e7afb=_0x27518b[_0x328688++];
)0x1===_0x3e7afb['nodeType']&&_0x31e2bb['push'](_0x3e7afb);
return _0x31e2bb;

}return _0x27518b;

},_0x3bf4fb['find']['CLASS']=_0x450683['getElementsByClassName']&&function(_0x3f0548,_0x265dca){
if('undefined'!=typeof _0x265dca['getElementsByClassName']&&_0x4605a8)return _0x265dca['getElementsByClassName'](_0x3f0548);

},_0x3a5edb=[],_0x49f32d=[],(_0x450683['qsa']=_0x2aa137['test'](_0x1328ee['querySelectorAll']))&&(_0x1a0cf7(function(_0x304306){
_0x163477['appendChild'](_0x304306)['innerHTML']='<a\x20id=\x27'+_0x322664+'\x27></a><select\x20id=\x27'+_0x322664+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x304306['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x49f32d['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x304306['querySelectorAll']('[selected]')['length']||_0x49f32d['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x304306['querySelectorAll']('[id~='+_0x322664+'-]')['length']||_0x49f32d['push']('~='),_0x304306['querySelectorAll'](':checked')['length']||_0x49f32d['push'](':checked'),_0x304306['querySelectorAll']('a#'+_0x322664+'+*')['length']||_0x49f32d['push']('.#.+[+~]');

}),_0x1a0cf7(function(_0x353a6c){
_0x353a6c['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x2b1b95=_0x1328ee['createElement']('input');
_0x2b1b95['setAttribute']('type','hidden'),_0x353a6c['appendChild'](_0x2b1b95)['setAttribute']('name','D'),_0x353a6c['querySelectorAll']('[name=d]')['length']&&_0x49f32d['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x353a6c['querySelectorAll'](':enabled')['length']&&_0x49f32d['push'](':enabled',':disabled'),_0x163477['appendChild'](_0x353a6c)['disabled']=!0x0,0x2!==_0x353a6c['querySelectorAll'](':disabled')['length']&&_0x49f32d['push'](':enabled',':disabled'),_0x353a6c['querySelectorAll']('*,:x'),_0x49f32d['push'](',.*:');

})),(_0x450683['matchesSelector']=_0x2aa137['test'](_0x2d8d34=_0x163477['matches']||_0x163477['webkitMatchesSelector']||_0x163477['mozMatchesSelector']||_0x163477['oMatchesSelector']||_0x163477['msMatchesSelector']))&&_0x1a0cf7(function(_0xdb5b4c){
_0x450683['disconnectedMatch']=_0x2d8d34['call'](_0xdb5b4c,'*'),_0x2d8d34['call'](_0xdb5b4c,'[s!=\x27\x27]:x'),_0x3a5edb['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x49f32d=_0x49f32d['length']&&RegExp(_0x49f32d['join']('|')),_0x3a5edb=_0x3a5edb['length']&&RegExp(_0x3a5edb['join']('|')),_0x3e74cf=_0x2aa137['test'](_0x163477['compareDocumentPosition']),_0x105c36=_0x3e74cf||_0x2aa137['test'](_0x163477['contains'])?function(_0x1ffb44,_0x3864a0){
var _0x4ce598=0x9===_0x1ffb44['nodeType']?_0x1ffb44['documentElement']:_0x1ffb44,_0x39c152=_0x3864a0&&_0x3864a0['parentNode'];
return _0x1ffb44===_0x39c152||!(!_0x39c152||0x1!==_0x39c152['nodeType']||!(_0x4ce598['contains']?_0x4ce598['contains'](_0x39c152):_0x1ffb44['compareDocumentPosition']&&0x10&_0x1ffb44['compareDocumentPosition'](_0x39c152)));

}:function(_0x22aa9e,_0x3b500d){
if(_0x3b500d){
for(;
_0x3b500d=_0x3b500d['parentNode'];
)if(_0x3b500d===_0x22aa9e)return!0x0;

}return!0x1;

},_0x49137e=_0x3e74cf?function(_0x1a638a,_0x15c499){
if(_0x1a638a===_0x15c499)return _0x4891b9=!0x0,0x0;
var _0x1f9af7=!_0x1a638a['compareDocumentPosition']-!_0x15c499['compareDocumentPosition'];
return _0x1f9af7?_0x1f9af7:(_0x1f9af7=(_0x1a638a['ownerDocument']||_0x1a638a)===(_0x15c499['ownerDocument']||_0x15c499)?_0x1a638a['compareDocumentPosition'](_0x15c499):0x1,0x1&_0x1f9af7||!_0x450683['sortDetached']&&_0x15c499['compareDocumentPosition'](_0x1a638a)===_0x1f9af7?_0x1a638a===_0x1328ee||_0x1a638a['ownerDocument']===_0x11616a&&_0x105c36(_0x11616a,_0x1a638a)?-0x1:_0x15c499===_0x1328ee||_0x15c499['ownerDocument']===_0x11616a&&_0x105c36(_0x11616a,_0x15c499)?0x1:_0x10f4d6?_0x5ccbb2(_0x10f4d6,_0x1a638a)-_0x5ccbb2(_0x10f4d6,_0x15c499):0x0:0x4&_0x1f9af7?-0x1:0x1);

}:function(_0x4e47e3,_0x3b04a0){
if(_0x4e47e3===_0x3b04a0)return _0x4891b9=!0x0,0x0;
var _0xb5f529,_0x2c657a=0x0;
_0xb5f529=_0x4e47e3['parentNode'];
var _0xc92a55=_0x3b04a0['parentNode'],_0x1c1e1e=[_0x4e47e3],_0xf6b7e5=[_0x3b04a0];
if(!_0xb5f529||!_0xc92a55)return _0x4e47e3===_0x1328ee?-0x1:_0x3b04a0===_0x1328ee?0x1:_0xb5f529?-0x1:_0xc92a55?0x1:_0x10f4d6?_0x5ccbb2(_0x10f4d6,_0x4e47e3)-_0x5ccbb2(_0x10f4d6,_0x3b04a0):0x0;
if(_0xb5f529===_0xc92a55)return _0x2e87c5(_0x4e47e3,_0x3b04a0);
for(_0xb5f529=_0x4e47e3;
_0xb5f529=_0xb5f529['parentNode'];
)_0x1c1e1e['unshift'](_0xb5f529);
for(_0xb5f529=_0x3b04a0;
_0xb5f529=_0xb5f529['parentNode'];
)_0xf6b7e5['unshift'](_0xb5f529);
for(;
_0x1c1e1e[_0x2c657a]===_0xf6b7e5[_0x2c657a];
)_0x2c657a++;
return _0x2c657a?_0x2e87c5(_0x1c1e1e[_0x2c657a],_0xf6b7e5[_0x2c657a]):_0x1c1e1e[_0x2c657a]===_0x11616a?-0x1:_0xf6b7e5[_0x2c657a]===_0x11616a?0x1:0x0;

},_0x1328ee):_0x1328ee;

},_0x22d1ec['matches']=function(_0x456738,_0x246987){
return _0x22d1ec(_0x456738,null,null,_0x246987);

},_0x22d1ec['matchesSelector']=function(_0x546714,_0x25e7a5){
if((_0x546714['ownerDocument']||_0x546714)!==_0x1328ee&&_0x1889df(_0x546714),_0x25e7a5=_0x25e7a5['replace'](_0xcd29ba,'=\x27$1\x27]'),_0x450683['matchesSelector']&&_0x4605a8&&!_0x10333c[_0x25e7a5+'\x20']&&(!_0x3a5edb||!_0x3a5edb['test'](_0x25e7a5))&&(!_0x49f32d||!_0x49f32d['test'](_0x25e7a5)))try{
var _0x1dcdd2=_0x2d8d34['call'](_0x546714,_0x25e7a5);
if(_0x1dcdd2||_0x450683['disconnectedMatch']||_0x546714['document']&&0xb!==_0x546714['document']['nodeType'])return _0x1dcdd2;

}catch(_0x24891c){

}return 0x0<_0x22d1ec(_0x25e7a5,_0x1328ee,null,[_0x546714])['length'];

},_0x22d1ec['contains']=function(_0x4371fa,_0x208515){
return(_0x4371fa['ownerDocument']||_0x4371fa)!==_0x1328ee&&_0x1889df(_0x4371fa),_0x105c36(_0x4371fa,_0x208515);

},_0x22d1ec['attr']=function(_0x4ffe10,_0x2096b9){
(_0x4ffe10['ownerDocument']||_0x4ffe10)!==_0x1328ee&&_0x1889df(_0x4ffe10);
var _0x489413=_0x3bf4fb['attrHandle'][_0x2096b9['toLowerCase']()],_0x489413=_0x489413&&_0x68fa19['call'](_0x3bf4fb['attrHandle'],_0x2096b9['toLowerCase']())?_0x489413(_0x4ffe10,_0x2096b9,!_0x4605a8):void 0x0;
return void 0x0!==_0x489413?_0x489413:_0x450683['attributes']||!_0x4605a8?_0x4ffe10['getAttribute'](_0x2096b9):(_0x489413=_0x4ffe10['getAttributeNode'](_0x2096b9))&&_0x489413['specified']?_0x489413['value']:null;

},_0x22d1ec['escape']=function(_0x17bc5e){
return(_0x17bc5e+'')['replace'](_0x289bbc,_0x170429);

},_0x22d1ec['error']=function(_0x4e9116){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4e9116);

},_0x22d1ec['uniqueSort']=function(_0x17ebbc){
var _0x3e1426,_0x213c2d=[],_0x4329ab=0x0,_0xf9fe2=0x0;
if(_0x4891b9=!_0x450683['detectDuplicates'],_0x10f4d6=!_0x450683['sortStable']&&_0x17ebbc['slice'](0x0),_0x17ebbc['sort'](_0x49137e),_0x4891b9){
for(;
_0x3e1426=_0x17ebbc[_0xf9fe2++];
)_0x3e1426===_0x17ebbc[_0xf9fe2]&&(_0x4329ab=_0x213c2d['push'](_0xf9fe2));
for(;
_0x4329ab--;
)_0x17ebbc['splice'](_0x213c2d[_0x4329ab],0x1);

}return _0x10f4d6=null,_0x17ebbc;

},_0x4529ee=_0x22d1ec['getText']=function(_0x2e8466){
var _0x2b064c,_0x450bba='',_0x545e6d=0x0;
if(_0x2b064c=_0x2e8466['nodeType']){
if(0x1===_0x2b064c||0x9===_0x2b064c||0xb===_0x2b064c){
if('string'==typeof _0x2e8466['textContent'])return _0x2e8466['textContent'];
for(_0x2e8466=_0x2e8466['firstChild'];
_0x2e8466;
_0x2e8466=_0x2e8466['nextSibling'])_0x450bba+=_0x4529ee(_0x2e8466);

}else{
if(0x3===_0x2b064c||0x4===_0x2b064c)return _0x2e8466['nodeValue'];

}
}else{
for(;
_0x2b064c=_0x2e8466[_0x545e6d++];
)_0x450bba+=_0x4529ee(_0x2b064c);

}return _0x450bba;

},_0x3bf4fb=_0x22d1ec['selectors']={
'cacheLength':0x32,'createPseudo':_0x5718ea,'match':_0x3e7852,'attrHandle':{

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
'ATTR':function(_0x21c6bc){
return _0x21c6bc[0x1]=_0x21c6bc[0x1]['replace'](_0x27ac34,_0xeff215),_0x21c6bc[0x3]=(_0x21c6bc[0x3]||_0x21c6bc[0x4]||_0x21c6bc[0x5]||'')['replace'](_0x27ac34,_0xeff215),'~='===_0x21c6bc[0x2]&&(_0x21c6bc[0x3]='\x20'+_0x21c6bc[0x3]+'\x20'),_0x21c6bc['slice'](0x0,0x4);

},'CHILD':function(_0x500e1e){
return _0x500e1e[0x1]=_0x500e1e[0x1]['toLowerCase'](),'nth'===_0x500e1e[0x1]['slice'](0x0,0x3)?(_0x500e1e[0x3]||_0x22d1ec['error'](_0x500e1e[0x0]),_0x500e1e[0x4]=+(_0x500e1e[0x4]?_0x500e1e[0x5]+(_0x500e1e[0x6]||0x1):0x2*('even'===_0x500e1e[0x3]||'odd'===_0x500e1e[0x3])),_0x500e1e[0x5]=+(_0x500e1e[0x7]+_0x500e1e[0x8]||'odd'===_0x500e1e[0x3])):_0x500e1e[0x3]&&_0x22d1ec['error'](_0x500e1e[0x0]),_0x500e1e;

},'PSEUDO':function(_0x3b7058){
var _0x5e512d,_0x1b2c88=!_0x3b7058[0x6]&&_0x3b7058[0x2];
return _0x3e7852['CHILD']['test'](_0x3b7058[0x0])?null:(_0x3b7058[0x3]?_0x3b7058[0x2]=_0x3b7058[0x4]||_0x3b7058[0x5]||'':_0x1b2c88&&_0x47ea31['test'](_0x1b2c88)&&(_0x5e512d=_0x462a49(_0x1b2c88,!0x0))&&(_0x5e512d=_0x1b2c88['indexOf'](')',_0x1b2c88['length']-_0x5e512d)-_0x1b2c88['length'])&&(_0x3b7058[0x0]=_0x3b7058[0x0]['slice'](0x0,_0x5e512d),_0x3b7058[0x2]=_0x1b2c88['slice'](0x0,_0x5e512d)),_0x3b7058['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x3c85ed){
var _0x39808d=_0x3c85ed['replace'](_0x27ac34,_0xeff215)['toLowerCase']();
return'*'===_0x3c85ed?function(){
return!0x0;

}:function(_0x366047){
return _0x366047['nodeName']&&_0x366047['nodeName']['toLowerCase']()===_0x39808d;

};

},'CLASS':function(_0x2a33e2){
var _0x41e02b=_0x2b7f31[_0x2a33e2+'\x20'];
return _0x41e02b||(_0x41e02b=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x2a33e2+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x2b7f31(_0x2a33e2,function(_0xe342df){
return _0x41e02b['test']('string'==typeof _0xe342df['className']&&_0xe342df['className']||'undefined'!=typeof _0xe342df['getAttribute']&&_0xe342df['getAttribute']('class')||'');

});

},'ATTR':function(_0xcbcb1c,_0x4d81a9,_0x17a98a){
return function(_0x349120){
return _0x349120=_0x22d1ec['attr'](_0x349120,_0xcbcb1c),null==_0x349120?'!='===_0x4d81a9:!_0x4d81a9||(_0x349120+='','='===_0x4d81a9?_0x349120===_0x17a98a:'!='===_0x4d81a9?_0x349120!==_0x17a98a:'^='===_0x4d81a9?_0x17a98a&&0x0===_0x349120['indexOf'](_0x17a98a):'*='===_0x4d81a9?_0x17a98a&&-0x1<_0x349120['indexOf'](_0x17a98a):'$='===_0x4d81a9?_0x17a98a&&_0x349120['slice'](-_0x17a98a['length'])===_0x17a98a:'~='===_0x4d81a9?-0x1<('\x20'+_0x349120['replace'](_0x49990c,'\x20')+'\x20')['indexOf'](_0x17a98a):'|='===_0x4d81a9&&(_0x349120===_0x17a98a||_0x349120['slice'](0x0,_0x17a98a['length']+0x1)===_0x17a98a+'-'));

};

},'CHILD':function(_0x2c194d,_0x4b14c0,_0x3cef95,_0x4f3b25,_0x25083d){
var _0x1874e4='nth'!==_0x2c194d['slice'](0x0,0x3),_0x3b8f73='last'!==_0x2c194d['slice'](-0x4),_0x159736='of-type'===_0x4b14c0;
return 0x1===_0x4f3b25&&0x0===_0x25083d?function(_0xe134e2){
return!!_0xe134e2['parentNode'];

}:function(_0x5afc6b,_0x105162,_0x3f5412){
var _0x13d3f0,_0x25e85f,_0x51958c,_0x30766a,_0x458b16,_0x239793;
_0x105162=_0x1874e4!==_0x3b8f73?'nextSibling':'previousSibling';
var _0x1c557a=_0x5afc6b['parentNode'],_0x41486b=_0x159736&&_0x5afc6b['nodeName']['toLowerCase']();
_0x3f5412=!_0x3f5412&&!_0x159736;
var _0x38562d=!0x1;
if(_0x1c557a){
if(_0x1874e4){
for(;
_0x105162;
){
for(_0x30766a=_0x5afc6b;
_0x30766a=_0x30766a[_0x105162];
)if(_0x159736?_0x30766a['nodeName']['toLowerCase']()===_0x41486b:0x1===_0x30766a['nodeType'])return!0x1;
_0x239793=_0x105162='only'===_0x2c194d&&!_0x239793&&'nextSibling';

}return!0x0;

}if(_0x239793=[_0x3b8f73?_0x1c557a['firstChild']:_0x1c557a['lastChild']],_0x3b8f73&&_0x3f5412){
_0x30766a=_0x1c557a,_0x51958c=_0x30766a[_0x322664]||(_0x30766a[_0x322664]={

}),_0x25e85f=_0x51958c[_0x30766a['uniqueID']]||(_0x51958c[_0x30766a['uniqueID']]={

}),_0x13d3f0=_0x25e85f[_0x2c194d]||[],_0x38562d=(_0x458b16=_0x13d3f0[0x0]===_0x2142f1&&_0x13d3f0[0x1])&&_0x13d3f0[0x2];
for(_0x30766a=_0x458b16&&_0x1c557a['childNodes'][_0x458b16];
_0x30766a=++_0x458b16&&_0x30766a&&_0x30766a[_0x105162]||(_0x38562d=_0x458b16=0x0)||_0x239793['pop']();
)if(0x1===_0x30766a['nodeType']&&++_0x38562d&&_0x30766a===_0x5afc6b){
_0x25e85f[_0x2c194d]=[_0x2142f1,_0x458b16,_0x38562d];
break;

}
}else{
if(_0x3f5412&&(_0x30766a=_0x5afc6b,_0x51958c=_0x30766a[_0x322664]||(_0x30766a[_0x322664]={

}),_0x25e85f=_0x51958c[_0x30766a['uniqueID']]||(_0x51958c[_0x30766a['uniqueID']]={

}),_0x13d3f0=_0x25e85f[_0x2c194d]||[],_0x458b16=_0x13d3f0[0x0]===_0x2142f1&&_0x13d3f0[0x1],_0x38562d=_0x458b16),!0x1===_0x38562d){
for(;
(_0x30766a=++_0x458b16&&_0x30766a&&_0x30766a[_0x105162]||(_0x38562d=_0x458b16=0x0)||_0x239793['pop']())&&(!(_0x159736?_0x30766a['nodeName']['toLowerCase']()===_0x41486b:0x1===_0x30766a['nodeType'])||!++_0x38562d||!(_0x3f5412&&(_0x51958c=_0x30766a[_0x322664]||(_0x30766a[_0x322664]={

}),_0x25e85f=_0x51958c[_0x30766a['uniqueID']]||(_0x51958c[_0x30766a['uniqueID']]={

}),_0x25e85f[_0x2c194d]=[_0x2142f1,_0x38562d]),_0x30766a===_0x5afc6b));
);

}
}return _0x38562d-=_0x25083d,_0x38562d===_0x4f3b25||0x0===_0x38562d%_0x4f3b25&&0x0<=_0x38562d/_0x4f3b25;

}
};

},'PSEUDO':function(_0x41e7ba,_0x30b3a7){
var _0x205913,_0xd9b626=_0x3bf4fb['pseudos'][_0x41e7ba]||_0x3bf4fb['setFilters'][_0x41e7ba['toLowerCase']()]||_0x22d1ec['error']('unsupported\x20pseudo:\x20'+_0x41e7ba);
return _0xd9b626[_0x322664]?_0xd9b626(_0x30b3a7):0x1<_0xd9b626['length']?(_0x205913=[_0x41e7ba,_0x41e7ba,'',_0x30b3a7],_0x3bf4fb['setFilters']['hasOwnProperty'](_0x41e7ba['toLowerCase']())?_0x5718ea(function(_0x4100e0,_0x50535e){
for(var _0x4c1993,_0x28471e=_0xd9b626(_0x4100e0,_0x30b3a7),_0x9945f4=_0x28471e['length'];
_0x9945f4--;
)_0x4c1993=_0x5ccbb2(_0x4100e0,_0x28471e[_0x9945f4]),_0x4100e0[_0x4c1993]=!(_0x50535e[_0x4c1993]=_0x28471e[_0x9945f4]);

}):function(_0x42d5e6){
return _0xd9b626(_0x42d5e6,0x0,_0x205913);

}):_0xd9b626;

}
},'pseudos':{
'not':_0x5718ea(function(_0x51074a){
var _0x1e4429=[],_0x276e84=[],_0x2434ee=_0x53de41(_0x51074a['replace'](_0x1a0f63,'$1'));
return _0x2434ee[_0x322664]?_0x5718ea(function(_0x1532c1,_0x5ba934,_0x47ce20,_0x2b8f51){
var _0x1f431d;
_0x47ce20=_0x2434ee(_0x1532c1,null,_0x2b8f51,[]);
for(_0x2b8f51=_0x1532c1['length'];
_0x2b8f51--;
)(_0x1f431d=_0x47ce20[_0x2b8f51])&&(_0x1532c1[_0x2b8f51]=!(_0x5ba934[_0x2b8f51]=_0x1f431d));

}):function(_0xdbd927,_0x4b77cb,_0x82c3ef){
return _0x1e4429[0x0]=_0xdbd927,_0x2434ee(_0x1e4429,null,_0x82c3ef,_0x276e84),_0x1e4429[0x0]=null,!_0x276e84['pop']();

};

}),'has':_0x5718ea(function(_0x358239){
return function(_0xab347c){
return 0x0<_0x22d1ec(_0x358239,_0xab347c)['length'];

};

}),'contains':_0x5718ea(function(_0x3e92ba){
return _0x3e92ba=_0x3e92ba['replace'](_0x27ac34,_0xeff215),function(_0x3e3e00){
return-0x1<(_0x3e3e00['textContent']||_0x3e3e00['innerText']||_0x4529ee(_0x3e3e00))['indexOf'](_0x3e92ba);

};

}),'lang':_0x5718ea(function(_0x483c3f){
return _0x29d283['test'](_0x483c3f||'')||_0x22d1ec['error']('unsupported\x20lang:\x20'+_0x483c3f),_0x483c3f=_0x483c3f['replace'](_0x27ac34,_0xeff215)['toLowerCase'](),function(_0x3e2251){
var _0xef6464;
do if(_0xef6464=_0x4605a8?_0x3e2251['lang']:_0x3e2251['getAttribute']('xml:lang')||_0x3e2251['getAttribute']('lang'))return _0xef6464=_0xef6464['toLowerCase'](),_0xef6464===_0x483c3f||0x0===_0xef6464['indexOf'](_0x483c3f+'-');
while((_0x3e2251=_0x3e2251['parentNode'])&&0x1===_0x3e2251['nodeType']);
return!0x1;

};

}),'target':function(_0x31c696){
var _0x39ce0f=_0x4b9bdd['location']&&_0x4b9bdd['location']['hash'];
return _0x39ce0f&&_0x39ce0f['slice'](0x1)===_0x31c696['id'];

},'root':function(_0x6ab123){
return _0x6ab123===_0x163477;

},'focus':function(_0x3faa51){
return _0x3faa51===_0x1328ee['activeElement']&&(!_0x1328ee['hasFocus']||_0x1328ee['hasFocus']())&&!(!_0x3faa51['type']&&!_0x3faa51['href']&&!~_0x3faa51['tabIndex']);

},'enabled':_0x59430e(!0x1),'disabled':_0x59430e(!0x0),'checked':function(_0x574689){
var _0x150d8f=_0x574689['nodeName']['toLowerCase']();
return'input'===_0x150d8f&&!!_0x574689['checked']||'option'===_0x150d8f&&!!_0x574689['selected'];

},'selected':function(_0x12a247){
return _0x12a247['parentNode']&&_0x12a247['parentNode']['selectedIndex'],!0x0===_0x12a247['selected'];

},'empty':function(_0x3108f1){
for(_0x3108f1=_0x3108f1['firstChild'];
_0x3108f1;
_0x3108f1=_0x3108f1['nextSibling'])if(0x6>_0x3108f1['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0xd8344c){
return!_0x3bf4fb['pseudos']['empty'](_0xd8344c);

},'header':function(_0x23b500){
return _0x4c2b17['test'](_0x23b500['nodeName']);

},'input':function(_0x5c24e6){
return _0x27cacf['test'](_0x5c24e6['nodeName']);

},'button':function(_0x20d54f){
var _0x2198e2=_0x20d54f['nodeName']['toLowerCase']();
return'input'===_0x2198e2&&'button'===_0x20d54f['type']||'button'===_0x2198e2;

},'text':function(_0x253894){
var _0x46379c;
return'input'===_0x253894['nodeName']['toLowerCase']()&&'text'===_0x253894['type']&&(null==(_0x46379c=_0x253894['getAttribute']('type'))||'text'===_0x46379c['toLowerCase']());

},'first':_0x281b0a(function(){
return[0x0];

}),'last':_0x281b0a(function(_0x526c5f,_0x257ad0){
return[_0x257ad0-0x1];

}),'eq':_0x281b0a(function(_0x423372,_0x1f3701,_0x102ab5){
return[0x0>_0x102ab5?_0x102ab5+_0x1f3701:_0x102ab5];

}),'even':_0x281b0a(function(_0x578071,_0x294328){
for(var _0x434daa=0x0;
_0x434daa<_0x294328;
_0x434daa+=0x2)_0x578071['push'](_0x434daa);
return _0x578071;

}),'odd':_0x281b0a(function(_0x2d3cd8,_0x4c6e41){
for(var _0x53b824=0x1;
_0x53b824<_0x4c6e41;
_0x53b824+=0x2)_0x2d3cd8['push'](_0x53b824);
return _0x2d3cd8;

}),'lt':_0x281b0a(function(_0x16ac7d,_0x4b5a18,_0x66cf2a){
for(_0x4b5a18=0x0>_0x66cf2a?_0x66cf2a+_0x4b5a18:_0x66cf2a;
0x0<=--_0x4b5a18;
)_0x16ac7d['push'](_0x4b5a18);
return _0x16ac7d;

}),'gt':_0x281b0a(function(_0x12ecf3,_0x41c57d,_0x4946e5){
for(_0x4946e5=0x0>_0x4946e5?_0x4946e5+_0x41c57d:_0x4946e5;
++_0x4946e5<_0x41c57d;
)_0x12ecf3['push'](_0x4946e5);
return _0x12ecf3;

})
}
},_0x3bf4fb['pseudos']['nth']=_0x3bf4fb['pseudos']['eq'];
for(_0x195f89 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x3bf4fb['pseudos'][_0x195f89]=_0x50c501(_0x195f89);
for(_0x195f89 in{
'submit':!0x0,'reset':!0x0
})_0x3bf4fb['pseudos'][_0x195f89]=_0x14570c(_0x195f89);
_0x4301fd['prototype']=_0x3bf4fb['filters']=_0x3bf4fb['pseudos'],_0x3bf4fb['setFilters']=new _0x4301fd(),_0x462a49=_0x22d1ec['tokenize']=function(_0x1c37c0,_0x135f14){
var _0x1091c9,_0x441609,_0xaedafa,_0x3a7608,_0x1c29c4,_0x456535,_0x45984b;
if(_0x1c29c4=_0x30a77f[_0x1c37c0+'\x20'])return _0x135f14?0x0:_0x1c29c4['slice'](0x0);
_0x1c29c4=_0x1c37c0,_0x456535=[];
for(_0x45984b=_0x3bf4fb['preFilter'];
_0x1c29c4;
){
_0x1091c9&&!(_0x441609=_0x5efae4['exec'](_0x1c29c4))||(_0x441609&&(_0x1c29c4=_0x1c29c4['slice'](_0x441609[0x0]['length'])||_0x1c29c4),_0x456535['push'](_0xaedafa=[])),_0x1091c9=!0x1,(_0x441609=_0x1399c5['exec'](_0x1c29c4))&&(_0x1091c9=_0x441609['shift'](),_0xaedafa['push']({
'value':_0x1091c9,'type':_0x441609[0x0]['replace'](_0x1a0f63,'\x20')
}),_0x1c29c4=_0x1c29c4['slice'](_0x1091c9['length']));
for(_0x3a7608 in _0x3bf4fb['filter'])!(_0x441609=_0x3e7852[_0x3a7608]['exec'](_0x1c29c4))||_0x45984b[_0x3a7608]&&!(_0x441609=_0x45984b[_0x3a7608](_0x441609))||(_0x1091c9=_0x441609['shift'](),_0xaedafa['push']({
'value':_0x1091c9,'type':_0x3a7608,'matches':_0x441609
}),_0x1c29c4=_0x1c29c4['slice'](_0x1091c9['length']));
if(!_0x1091c9)break;

}return _0x135f14?_0x1c29c4['length']:_0x1c29c4?_0x22d1ec['error'](_0x1c37c0):_0x30a77f(_0x1c37c0,_0x456535)['slice'](0x0);

},_0x47ee3b=(_0x53de41=_0x22d1ec['compile']=function(_0x3a0bf7,_0x38ab42){
var _0x5536b8,_0x2bffa2=[],_0x2dec50=[],_0x5c2db5=_0x10333c[_0x3a0bf7+'\x20'];
if(!_0x5c2db5){
_0x38ab42||(_0x38ab42=_0x462a49(_0x3a0bf7));
for(_0x5536b8=_0x38ab42['length'];
_0x5536b8--;
)_0x5c2db5=_0x35e24d(_0x38ab42[_0x5536b8]),_0x5c2db5[_0x322664]?_0x2bffa2['push'](_0x5c2db5):_0x2dec50['push'](_0x5c2db5);
_0x5536b8=_0x10333c;
var _0xdc1100=0x0<_0x2bffa2['length'],_0x4bf859=0x0<_0x2dec50['length'],_0x5c2db5=function(_0x64aa64,_0x3a15ca,_0x5e3ca7,_0x46a1aa,_0x5af2dc){
var _0x56462f,_0x3bf4f7,_0x3a3356,_0x5ade43=0x0,_0x24c657='0',_0xf8c1ae=_0x64aa64&&[],_0x53fe03=[],_0x2bc5cf=_0x287938,_0x4dca1b=_0x64aa64||_0x4bf859&&_0x3bf4fb['find']['TAG']('*',_0x5af2dc),_0x3a4946=_0x2142f1+=null==_0x2bc5cf?0x1:Math['random']()||0.1,_0x1d6041=_0x4dca1b['length'];
for(_0x5af2dc&&(_0x287938=_0x3a15ca===_0x1328ee||_0x3a15ca||_0x5af2dc);
_0x24c657!==_0x1d6041&&null!=(_0x56462f=_0x4dca1b[_0x24c657]);
_0x24c657++){
if(_0x4bf859&&_0x56462f){
_0x3bf4f7=0x0;
for(_0x3a15ca||_0x56462f['ownerDocument']===_0x1328ee||(_0x1889df(_0x56462f),_0x5e3ca7=!_0x4605a8);
_0x3a3356=_0x2dec50[_0x3bf4f7++];
)if(_0x3a3356(_0x56462f,_0x3a15ca||_0x1328ee,_0x5e3ca7)){
_0x46a1aa['push'](_0x56462f);
break;

}_0x5af2dc&&(_0x2142f1=_0x3a4946);

}_0xdc1100&&((_0x56462f=!_0x3a3356&&_0x56462f)&&_0x5ade43--,_0x64aa64&&_0xf8c1ae['push'](_0x56462f));

}if(_0x5ade43+=_0x24c657,_0xdc1100&&_0x24c657!==_0x5ade43){
for(_0x3bf4f7=0x0;
_0x3a3356=_0x2bffa2[_0x3bf4f7++];
)_0x3a3356(_0xf8c1ae,_0x53fe03,_0x3a15ca,_0x5e3ca7);
if(_0x64aa64){
if(0x0<_0x5ade43){
for(;
_0x24c657--;
)_0xf8c1ae[_0x24c657]||_0x53fe03[_0x24c657]||(_0x53fe03[_0x24c657]=_0x331106['call'](_0x46a1aa));

}_0x53fe03=_0x56ee9c(_0x53fe03);

}_0x1bd993['apply'](_0x46a1aa,_0x53fe03),_0x5af2dc&&!_0x64aa64&&0x0<_0x53fe03['length']&&0x1<_0x5ade43+_0x2bffa2['length']&&_0x22d1ec['uniqueSort'](_0x46a1aa);

}return _0x5af2dc&&(_0x2142f1=_0x3a4946,_0x287938=_0x2bc5cf),_0xf8c1ae;

},_0x5c2db5=_0xdc1100?_0x5718ea(_0x5c2db5):_0x5c2db5,_0x5c2db5=_0x5536b8(_0x3a0bf7,_0x5c2db5);
_0x5c2db5['selector']=_0x3a0bf7;

}return _0x5c2db5;

},_0x399277=_0x22d1ec['select']=function(_0x3c7357,_0x3a232a,_0x5b28f0,_0x5d7b87){
var _0x592ffb,_0x31b83a,_0x35d5f7,_0x4dd4bc,_0xffcf77,_0x51fe1c='function'==typeof _0x3c7357&&_0x3c7357,_0x5ae3d6=!_0x5d7b87&&_0x462a49(_0x3c7357=_0x51fe1c['selector']||_0x3c7357);
if(_0x5b28f0=_0x5b28f0||[],0x1===_0x5ae3d6['length']){
if(_0x31b83a=_0x5ae3d6[0x0]=_0x5ae3d6[0x0]['slice'](0x0),0x2<_0x31b83a['length']&&'ID'===(_0x35d5f7=_0x31b83a[0x0])['type']&&0x9===_0x3a232a['nodeType']&&_0x4605a8&&_0x3bf4fb['relative'][_0x31b83a[0x1]['type']]){
if(_0x3a232a=(_0x3bf4fb['find']['ID'](_0x35d5f7['matches'][0x0]['replace'](_0x27ac34,_0xeff215),_0x3a232a)||[])[0x0],!_0x3a232a)return _0x5b28f0;
_0x51fe1c&&(_0x3a232a=_0x3a232a['parentNode']),_0x3c7357=_0x3c7357['slice'](_0x31b83a['shift']()['value']['length']);

}for(_0x592ffb=_0x3e7852['needsContext']['test'](_0x3c7357)?0x0:_0x31b83a['length'];
_0x592ffb--&&!(_0x35d5f7=_0x31b83a[_0x592ffb],_0x3bf4fb['relative'][_0x4dd4bc=_0x35d5f7['type']]);
)if((_0xffcf77=_0x3bf4fb['find'][_0x4dd4bc])&&(_0x5d7b87=_0xffcf77(_0x35d5f7['matches'][0x0]['replace'](_0x27ac34,_0xeff215),_0x461d79['test'](_0x31b83a[0x0]['type'])&&_0x3e6c99(_0x3a232a['parentNode'])||_0x3a232a))){
if(_0x31b83a['splice'](_0x592ffb,0x1),_0x3c7357=_0x5d7b87['length']&&_0x10fd3e(_0x31b83a),!_0x3c7357)return _0x1bd993['apply'](_0x5b28f0,_0x5d7b87),_0x5b28f0;
break;

}
}return(_0x51fe1c||_0x53de41(_0x3c7357,_0x5ae3d6))(_0x5d7b87,_0x3a232a,!_0x4605a8,_0x5b28f0,!_0x3a232a||_0x461d79['test'](_0x3c7357)&&_0x3e6c99(_0x3a232a['parentNode'])||_0x3a232a),_0x5b28f0;

},_0x450683['sortStable']=_0x322664['split']('')['sort'](_0x49137e)['join']('')===_0x322664,_0x450683['detectDuplicates']=!!_0x4891b9,_0x1889df(),_0x450683['sortDetached']=_0x1a0cf7(function(_0x186386){
return 0x1&_0x186386['compareDocumentPosition'](_0x1328ee['createElement']('fieldset'));

}),_0x1a0cf7(function(_0x3e5c7f){
return _0x3e5c7f['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x3e5c7f['firstChild']['getAttribute']('href');

})||_0x255030('type|href|height|width',function(_0xf43b90,_0x4417a9,_0x1e4c24){
if(!_0x1e4c24)return _0xf43b90['getAttribute'](_0x4417a9,'type'===_0x4417a9['toLowerCase']()?0x1:0x2);

}),_0x450683['attributes']&&_0x1a0cf7(function(_0x488098){
return _0x488098['innerHTML']='<input/>',_0x488098['firstChild']['setAttribute']('value',''),''===_0x488098['firstChild']['getAttribute']('value');

})||_0x255030('value',function(_0x18f504,_0x59c1d9,_0x10ab0a){
if(!_0x10ab0a&&'input'===_0x18f504['nodeName']['toLowerCase']())return _0x18f504['defaultValue'];

}),_0x1a0cf7(function(_0x421cb9){
return null==_0x421cb9['getAttribute']('disabled');

})||_0x255030('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x4ea5cb,_0x58ec47,_0x544093){
var _0x9a26a7;
if(!_0x544093)return!0x0===_0x4ea5cb[_0x58ec47]?_0x58ec47['toLowerCase']():(_0x9a26a7=_0x4ea5cb['getAttributeNode'](_0x58ec47))&&_0x9a26a7['specified']?_0x9a26a7['value']:null;

}),_0x22d1ec),_0x2c82ba['find']=_0x47ee3b,_0x2c82ba['expr']=_0x47ee3b['selectors'],_0x2c82ba['expr'][':']=_0x2c82ba['expr']['pseudos'],_0x2c82ba['uniqueSort']=_0x2c82ba['unique']=_0x47ee3b['uniqueSort'],_0x2c82ba['text']=_0x47ee3b['getText'],_0x2c82ba['isXMLDoc']=_0x47ee3b['isXML'],_0x2c82ba['contains']=_0x47ee3b['contains'],_0x2c82ba['escapeSelector']=_0x47ee3b['escape'];
var _0x34cf56=function(_0x184c1b,_0x4d5374,_0x484aa2){
for(var _0x31e533=[],_0x51fb61=void 0x0!==_0x484aa2;
(_0x184c1b=_0x184c1b[_0x4d5374])&&0x9!==_0x184c1b['nodeType'];
)if(0x1===_0x184c1b['nodeType']){
if(_0x51fb61&&_0x2c82ba(_0x184c1b)['is'](_0x484aa2))break;
_0x31e533['push'](_0x184c1b);

}return _0x31e533;

},_0x133d5a=function(_0x711f52,_0x20784c){
for(var _0x55fe35=[];
_0x711f52;
_0x711f52=_0x711f52['nextSibling'])0x1===_0x711f52['nodeType']&&_0x711f52!==_0x20784c&&_0x55fe35['push'](_0x711f52);
return _0x55fe35;

},_0x5f05bc=_0x2c82ba['expr']['match']['needsContext'],_0x173c14=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2ebf89=/^.[^:#\[\.,]*$/;
_0x2c82ba['filter']=function(_0x208472,_0x4cea8a,_0x1fbf38){
var _0x1d1645=_0x4cea8a[0x0];
return _0x1fbf38&&(_0x208472=':not('+_0x208472+')'),0x1===_0x4cea8a['length']&&0x1===_0x1d1645['nodeType']?_0x2c82ba['find']['matchesSelector'](_0x1d1645,_0x208472)?[_0x1d1645]:[]:_0x2c82ba['find']['matches'](_0x208472,_0x2c82ba['grep'](_0x4cea8a,function(_0x5817eb){
return 0x1===_0x5817eb['nodeType'];

}));

},_0x2c82ba['fn']['extend']({
'find':function(_0x3bdb6a){
var _0x3fa88e,_0x807aa3,_0x1aed4e=this['length'],_0x57d87b=this;
if('string'!=typeof _0x3bdb6a)return this['pushStack'](_0x2c82ba(_0x3bdb6a)['filter'](function(){
for(_0x3fa88e=0x0;
_0x3fa88e<_0x1aed4e;
_0x3fa88e++)if(_0x2c82ba['contains'](_0x57d87b[_0x3fa88e],this))return!0x0;

}));
_0x807aa3=this['pushStack']([]);
for(_0x3fa88e=0x0;
_0x3fa88e<_0x1aed4e;
_0x3fa88e++)_0x2c82ba['find'](_0x3bdb6a,_0x57d87b[_0x3fa88e],_0x807aa3);
return 0x1<_0x1aed4e?_0x2c82ba['uniqueSort'](_0x807aa3):_0x807aa3;

},'filter':function(_0x46b3fc){
return this['pushStack'](_0x59b830(this,_0x46b3fc||[],!0x1));

},'not':function(_0x38698e){
return this['pushStack'](_0x59b830(this,_0x38698e||[],!0x0));

},'is':function(_0x2e6a3f){
return!!_0x59b830(this,'string'==typeof _0x2e6a3f&&_0x5f05bc['test'](_0x2e6a3f)?_0x2c82ba(_0x2e6a3f):_0x2e6a3f||[],!0x1)['length'];

}
});
var _0x182940,_0x99c133=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x2c82ba['fn']['init']=function(_0x5f3dac,_0x34d210,_0x5ab799){
var _0x54f42f,_0x152de1;
if(!_0x5f3dac)return this;
if(_0x5ab799=_0x5ab799||_0x182940,'string'==typeof _0x5f3dac){
if(_0x54f42f='<'===_0x5f3dac[0x0]&&'>'===_0x5f3dac[_0x5f3dac['length']-0x1]&&0x3<=_0x5f3dac['length']?[null,_0x5f3dac,null]:_0x99c133['exec'](_0x5f3dac),!_0x54f42f||!_0x54f42f[0x1]&&_0x34d210)return!_0x34d210||_0x34d210['jquery']?(_0x34d210||_0x5ab799)['find'](_0x5f3dac):this['constructor'](_0x34d210)['find'](_0x5f3dac);
if(_0x54f42f[0x1]){
if(_0x34d210=_0x34d210 instanceof _0x2c82ba?_0x34d210[0x0]:_0x34d210,_0x2c82ba['merge'](this,_0x2c82ba['parseHTML'](_0x54f42f[0x1],_0x34d210&&_0x34d210['nodeType']?_0x34d210['ownerDocument']||_0x34d210:_0x23b071,!0x0)),_0x173c14['test'](_0x54f42f[0x1])&&_0x2c82ba['isPlainObject'](_0x34d210)){
for(_0x54f42f in _0x34d210)_0x2c82ba['isFunction'](this[_0x54f42f])?this[_0x54f42f](_0x34d210[_0x54f42f]):this['attr'](_0x54f42f,_0x34d210[_0x54f42f]);

}return this;

}return _0x152de1=_0x23b071['getElementById'](_0x54f42f[0x2]),_0x152de1&&(this[0x0]=_0x152de1,this['length']=0x1),this;

}return _0x5f3dac['nodeType']?(this[0x0]=_0x5f3dac,this['length']=0x1,this):_0x2c82ba['isFunction'](_0x5f3dac)?void 0x0!==_0x5ab799['ready']?_0x5ab799['ready'](_0x5f3dac):_0x5f3dac(_0x2c82ba):_0x2c82ba['makeArray'](_0x5f3dac,this);

})['prototype']=_0x2c82ba['fn'],_0x182940=_0x2c82ba(_0x23b071);
var _0x32b851=/^(?:parents|prev(?:Until|All))/,_0x5a80b2={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x2c82ba['fn']['extend']({
'has':function(_0x582d1c){
var _0x18c744=_0x2c82ba(_0x582d1c,this),_0x30b40b=_0x18c744['length'];
return this['filter'](function(){
for(var _0x5406ae=0x0;
_0x5406ae<_0x30b40b;
_0x5406ae++)if(_0x2c82ba['contains'](this,_0x18c744[_0x5406ae]))return!0x0;

});

},'closest':function(_0xf6286,_0x386c47){
var _0x99cb4b,_0x1873e7=0x0,_0x4662cb=this['length'],_0x5ed23c=[],_0x21b5be='string'!=typeof _0xf6286&&_0x2c82ba(_0xf6286);
if(!_0x5f05bc['test'](_0xf6286)){
for(;
_0x1873e7<_0x4662cb;
_0x1873e7++)for(_0x99cb4b=this[_0x1873e7];
_0x99cb4b&&_0x99cb4b!==_0x386c47;
_0x99cb4b=_0x99cb4b['parentNode'])if(0xb>_0x99cb4b['nodeType']&&(_0x21b5be?-0x1<_0x21b5be['index'](_0x99cb4b):0x1===_0x99cb4b['nodeType']&&_0x2c82ba['find']['matchesSelector'](_0x99cb4b,_0xf6286))){
_0x5ed23c['push'](_0x99cb4b);
break;

}
}return this['pushStack'](0x1<_0x5ed23c['length']?_0x2c82ba['uniqueSort'](_0x5ed23c):_0x5ed23c);

},'index':function(_0x53a363){
return _0x53a363?'string'==typeof _0x53a363?_0x40b286['call'](_0x2c82ba(_0x53a363),this[0x0]):_0x40b286['call'](this,_0x53a363['jquery']?_0x53a363[0x0]:_0x53a363):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x404a76,_0x5092a2){
return this['pushStack'](_0x2c82ba['uniqueSort'](_0x2c82ba['merge'](this['get'](),_0x2c82ba(_0x404a76,_0x5092a2))));

},'addBack':function(_0x4b2a2a){
return this['add'](null==_0x4b2a2a?this['prevObject']:this['prevObject']['filter'](_0x4b2a2a));

}
}),_0x2c82ba['each']({
'parent':function(_0x55556d){
return(_0x55556d=_0x55556d['parentNode'])&&0xb!==_0x55556d['nodeType']?_0x55556d:null;

},'parents':function(_0x45de0d){
return _0x34cf56(_0x45de0d,'parentNode');

},'parentsUntil':function(_0x41f6ed,_0x4d565f,_0xd3e7c6){
return _0x34cf56(_0x41f6ed,'parentNode',_0xd3e7c6);

},'next':function(_0x4bff01){
return _0x443d13(_0x4bff01,'nextSibling');

},'prev':function(_0x17def7){
return _0x443d13(_0x17def7,'previousSibling');

},'nextAll':function(_0x1ace24){
return _0x34cf56(_0x1ace24,'nextSibling');

},'prevAll':function(_0x524a7d){
return _0x34cf56(_0x524a7d,'previousSibling');

},'nextUntil':function(_0x424564,_0x2d1af1,_0x19a1c7){
return _0x34cf56(_0x424564,'nextSibling',_0x19a1c7);

},'prevUntil':function(_0x15c007,_0x121224,_0x43391e){
return _0x34cf56(_0x15c007,'previousSibling',_0x43391e);

},'siblings':function(_0x19b1e5){
return _0x133d5a((_0x19b1e5['parentNode']||{

})['firstChild'],_0x19b1e5);

},'children':function(_0x2e033c){
return _0x133d5a(_0x2e033c['firstChild']);

},'contents':function(_0x4efb90){
return _0x209d85(_0x4efb90,'iframe')?_0x4efb90['contentDocument']:(_0x209d85(_0x4efb90,'template')&&(_0x4efb90=_0x4efb90['content']||_0x4efb90),_0x2c82ba['merge']([],_0x4efb90['childNodes']));

}
},function(_0x8baf78,_0x22048b){
_0x2c82ba['fn'][_0x8baf78]=function(_0x6ebd34,_0x2c573a){
var _0x118cef=_0x2c82ba['map'](this,_0x22048b,_0x6ebd34);
return'Until'!==_0x8baf78['slice'](-0x5)&&(_0x2c573a=_0x6ebd34),_0x2c573a&&'string'==typeof _0x2c573a&&(_0x118cef=_0x2c82ba['filter'](_0x2c573a,_0x118cef)),0x1<this['length']&&(_0x5a80b2[_0x8baf78]||_0x2c82ba['uniqueSort'](_0x118cef),_0x32b851['test'](_0x8baf78)&&_0x118cef['reverse']()),this['pushStack'](_0x118cef);

};

});
var _0x3d1073=/[^\x20\t\r\n\f]+/g;
_0x2c82ba['Callbacks']=function(_0x114391){
var _0x3151db;
if('string'==typeof _0x114391){
var _0xeba53c={

};
_0x3151db=(_0x2c82ba['each'](_0x114391['match'](_0x3d1073)||[],function(_0x55ad59,_0x57d6af){
_0xeba53c[_0x57d6af]=!0x0;

}),_0xeba53c);

}else _0x3151db=_0x2c82ba['extend']({

},_0x114391);
_0x114391=_0x3151db;
var _0x2c2e5c,_0x2ed57c,_0xb04a6a,_0x1317cc,_0x51aacb=[],_0x2ec19b=[],_0x3bf62b=-0x1,_0x1ec9dd=function(){
_0x1317cc=_0x1317cc||_0x114391['once'];
for(_0xb04a6a=_0x2c2e5c=!0x0;
_0x2ec19b['length'];
_0x3bf62b=-0x1)for(_0x2ed57c=_0x2ec19b['shift']();
++_0x3bf62b<_0x51aacb['length'];
)!0x1===_0x51aacb[_0x3bf62b]['apply'](_0x2ed57c[0x0],_0x2ed57c[0x1])&&_0x114391['stopOnFalse']&&(_0x3bf62b=_0x51aacb['length'],_0x2ed57c=!0x1);
_0x114391['memory']||(_0x2ed57c=!0x1),_0x2c2e5c=!0x1,_0x1317cc&&(_0x51aacb=_0x2ed57c?[]:'');

},_0x7461dd={
'add':function(){
return _0x51aacb&&(_0x2ed57c&&!_0x2c2e5c&&(_0x3bf62b=_0x51aacb['length']-0x1,_0x2ec19b['push'](_0x2ed57c)),function _0x9adb74(_0x3068c8){
_0x2c82ba['each'](_0x3068c8,function(_0x3b6cf8,_0x356d22){
_0x2c82ba['isFunction'](_0x356d22)?_0x114391['unique']&&_0x7461dd['has'](_0x356d22)||_0x51aacb['push'](_0x356d22):_0x356d22&&_0x356d22['length']&&'string'!==_0x2c82ba['type'](_0x356d22)&&_0x9adb74(_0x356d22);

});

}(arguments),_0x2ed57c&&!_0x2c2e5c&&_0x1ec9dd()),this;

},'remove':function(){
return _0x2c82ba['each'](arguments,function(_0x548925,_0x1a1c8e){
for(var _0x539a36;
-0x1<(_0x539a36=_0x2c82ba['inArray'](_0x1a1c8e,_0x51aacb,_0x539a36));
)_0x51aacb['splice'](_0x539a36,0x1),_0x539a36<=_0x3bf62b&&_0x3bf62b--;

}),this;

},'has':function(_0x1f69a5){
return _0x1f69a5?-0x1<_0x2c82ba['inArray'](_0x1f69a5,_0x51aacb):0x0<_0x51aacb['length'];

},'empty':function(){
return _0x51aacb&&(_0x51aacb=[]),this;

},'disable':function(){
return _0x1317cc=_0x2ec19b=[],_0x51aacb=_0x2ed57c='',this;

},'disabled':function(){
return!_0x51aacb;

},'lock':function(){
return _0x1317cc=_0x2ec19b=[],_0x2ed57c||_0x2c2e5c||(_0x51aacb=_0x2ed57c=''),this;

},'locked':function(){
return!!_0x1317cc;

},'fireWith':function(_0x3955e4,_0x4af307){
return _0x1317cc||(_0x4af307=_0x4af307||[],_0x4af307=[_0x3955e4,_0x4af307['slice']?_0x4af307['slice']():_0x4af307],_0x2ec19b['push'](_0x4af307),_0x2c2e5c||_0x1ec9dd()),this;

},'fire':function(){
return _0x7461dd['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0xb04a6a;

}
};
return _0x7461dd;

},_0x2c82ba['extend']({
'Deferred':function(_0x1950a0){
var _0x5b6ce6=[['notify','progress',_0x2c82ba['Callbacks']('memory'),_0x2c82ba['Callbacks']('memory'),0x2],['resolve','done',_0x2c82ba['Callbacks']('once\x20memory'),_0x2c82ba['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x2c82ba['Callbacks']('once\x20memory'),_0x2c82ba['Callbacks']('once\x20memory'),0x1,'rejected']],_0xeffef4='pending',_0x462911={
'state':function(){
return _0xeffef4;

},'always':function(){
return _0x3c7a66['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x563c6b){
return _0x462911['then'](null,_0x563c6b);

},'pipe':function(){
var _0x23c060=arguments;
return _0x2c82ba['Deferred'](function(_0x447cf8){
_0x2c82ba['each'](_0x5b6ce6,function(_0x179aef,_0x47ffea){
var _0x13e93b=_0x2c82ba['isFunction'](_0x23c060[_0x47ffea[0x4]])&&_0x23c060[_0x47ffea[0x4]];
_0x3c7a66[_0x47ffea[0x1]](function(){
var _0x115798=_0x13e93b&&_0x13e93b['apply'](this,arguments);
_0x115798&&_0x2c82ba['isFunction'](_0x115798['promise'])?_0x115798['promise']()['progress'](_0x447cf8['notify'])['done'](_0x447cf8['resolve'])['fail'](_0x447cf8['reject']):_0x447cf8[_0x47ffea[0x0]+'With'](this,_0x13e93b?[_0x115798]:arguments);

});

}),_0x23c060=null;

})['promise']();

},'then':function(_0x327d3f,_0xb61cfa,_0x2ee08e){
function _0x20fd9b(_0x525a3c,_0x55dee7,_0x302ebc,_0x43d242){
return function(){
var _0x257792=this,_0x3a1bdc=arguments,_0x11abdf=function(){
var _0x153e59,_0x4592f1;
if(!(_0x525a3c<_0x28758f)){
if(_0x153e59=_0x302ebc['apply'](_0x257792,_0x3a1bdc),_0x153e59===_0x55dee7['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x4592f1=_0x153e59&&('object'==typeof _0x153e59||'function'==typeof _0x153e59)&&_0x153e59['then'],_0x2c82ba['isFunction'](_0x4592f1)?_0x43d242?_0x4592f1['call'](_0x153e59,_0x20fd9b(_0x28758f,_0x55dee7,_0x1af519,_0x43d242),_0x20fd9b(_0x28758f,_0x55dee7,_0x1a6180,_0x43d242)):(_0x28758f++,_0x4592f1['call'](_0x153e59,_0x20fd9b(_0x28758f,_0x55dee7,_0x1af519,_0x43d242),_0x20fd9b(_0x28758f,_0x55dee7,_0x1a6180,_0x43d242),_0x20fd9b(_0x28758f,_0x55dee7,_0x1af519,_0x55dee7['notifyWith']))):(_0x302ebc!==_0x1af519&&(_0x257792=void 0x0,_0x3a1bdc=[_0x153e59]),(_0x43d242||_0x55dee7['resolveWith'])(_0x257792,_0x3a1bdc));

}
},_0xea77ce=_0x43d242?_0x11abdf:function(){
try{
_0x11abdf();

}catch(_0x115150){
_0x2c82ba['Deferred']['exceptionHook']&&_0x2c82ba['Deferred']['exceptionHook'](_0x115150,_0xea77ce['stackTrace']),_0x525a3c+0x1>=_0x28758f&&(_0x302ebc!==_0x1a6180&&(_0x257792=void 0x0,_0x3a1bdc=[_0x115150]),_0x55dee7['rejectWith'](_0x257792,_0x3a1bdc));

}
};
_0x525a3c?_0xea77ce():(_0x2c82ba['Deferred']['getStackHook']&&(_0xea77ce['stackTrace']=_0x2c82ba['Deferred']['getStackHook']()),_0x36fa95['setTimeout'](_0xea77ce));

};

}var _0x28758f=0x0;
return _0x2c82ba['Deferred'](function(_0x10360a){
_0x5b6ce6[0x0][0x3]['add'](_0x20fd9b(0x0,_0x10360a,_0x2c82ba['isFunction'](_0x2ee08e)?_0x2ee08e:_0x1af519,_0x10360a['notifyWith'])),_0x5b6ce6[0x1][0x3]['add'](_0x20fd9b(0x0,_0x10360a,_0x2c82ba['isFunction'](_0x327d3f)?_0x327d3f:_0x1af519)),_0x5b6ce6[0x2][0x3]['add'](_0x20fd9b(0x0,_0x10360a,_0x2c82ba['isFunction'](_0xb61cfa)?_0xb61cfa:_0x1a6180));

})['promise']();

},'promise':function(_0xa6e182){
return null!=_0xa6e182?_0x2c82ba['extend'](_0xa6e182,_0x462911):_0x462911;

}
},_0x3c7a66={

};
return _0x2c82ba['each'](_0x5b6ce6,function(_0x253e7e,_0xbc1b69){
var _0x11d100=_0xbc1b69[0x2],_0x3ec8be=_0xbc1b69[0x5];
_0x462911[_0xbc1b69[0x1]]=_0x11d100['add'],_0x3ec8be&&_0x11d100['add'](function(){
_0xeffef4=_0x3ec8be;

},_0x5b6ce6[0x3-_0x253e7e][0x2]['disable'],_0x5b6ce6[0x0][0x2]['lock']),_0x11d100['add'](_0xbc1b69[0x3]['fire']),_0x3c7a66[_0xbc1b69[0x0]]=function(){
return _0x3c7a66[_0xbc1b69[0x0]+'With'](this===_0x3c7a66?void 0x0:this,arguments),this;

},_0x3c7a66[_0xbc1b69[0x0]+'With']=_0x11d100['fireWith'];

}),_0x462911['promise'](_0x3c7a66),_0x1950a0&&_0x1950a0['call'](_0x3c7a66,_0x3c7a66),_0x3c7a66;

},'when':function(_0x10515b){
var _0x3717d6=arguments['length'],_0x1768b3=_0x3717d6,_0x2e6ae5=Array(_0x1768b3),_0x2e7bb0=_0x37085c['call'](arguments),_0x5f1b8d=_0x2c82ba['Deferred'](),_0x4c8b49=function(_0x4f0340){
return function(_0x4d8e61){
_0x2e6ae5[_0x4f0340]=this,_0x2e7bb0[_0x4f0340]=0x1<arguments['length']?_0x37085c['call'](arguments):_0x4d8e61,--_0x3717d6||_0x5f1b8d['resolveWith'](_0x2e6ae5,_0x2e7bb0);

};

};
if(0x1>=_0x3717d6&&(_0x34bf77(_0x10515b,_0x5f1b8d['done'](_0x4c8b49(_0x1768b3))['resolve'],_0x5f1b8d['reject'],!_0x3717d6),'pending'===_0x5f1b8d['state']()||_0x2c82ba['isFunction'](_0x2e7bb0[_0x1768b3]&&_0x2e7bb0[_0x1768b3]['then'])))return _0x5f1b8d['then']();
for(;
_0x1768b3--;
)_0x34bf77(_0x2e7bb0[_0x1768b3],_0x4c8b49(_0x1768b3),_0x5f1b8d['reject']);
return _0x5f1b8d['promise']();

}
});
var _0x37f83b=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x2c82ba['Deferred']['exceptionHook']=function(_0x51effb,_0x5a97eb){
_0x36fa95['console']&&_0x36fa95['console']['warn']&&_0x51effb&&_0x37f83b['test'](_0x51effb['name'])&&_0x36fa95['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x51effb['message'],_0x51effb['stack'],_0x5a97eb);

},_0x2c82ba['readyException']=function(_0x569389){
_0x36fa95['setTimeout'](function(){
throw _0x569389;

});

};
var _0x3364c2=_0x2c82ba['Deferred']();
_0x2c82ba['fn']['ready']=function(_0x5e1c86){
return _0x3364c2['then'](_0x5e1c86)['catch'](function(_0x355c21){
_0x2c82ba['readyException'](_0x355c21);

}),this;

},_0x2c82ba['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1836df){
(!0x0===_0x1836df?--_0x2c82ba['readyWait']:_0x2c82ba['isReady'])||(_0x2c82ba['isReady']=!0x0,!0x0!==_0x1836df&&0x0<--_0x2c82ba['readyWait']||_0x3364c2['resolveWith'](_0x23b071,[_0x2c82ba]));

}
}),_0x2c82ba['ready']['then']=_0x3364c2['then'],'complete'===_0x23b071['readyState']||'loading'!==_0x23b071['readyState']&&!_0x23b071['documentElement']['doScroll']?_0x36fa95['setTimeout'](_0x2c82ba['ready']):(_0x23b071['addEventListener']('DOMContentLoaded',_0x1013c0),_0x36fa95['addEventListener']('load',_0x1013c0));
var _0x53fb87=function(_0x1c5a7f,_0x8c9b81,_0x2d2452,_0x499dd7,_0x47ef74,_0x20e185,_0x33913f){
var _0x2cd844=0x0,_0x4e6d64=_0x1c5a7f['length'],_0x3a69ff=null==_0x2d2452;
if('object'===_0x2c82ba['type'](_0x2d2452)){
for(_0x2cd844 in(_0x47ef74=!0x0,_0x2d2452))_0x53fb87(_0x1c5a7f,_0x8c9b81,_0x2cd844,_0x2d2452[_0x2cd844],!0x0,_0x20e185,_0x33913f);

}else{
if(void 0x0!==_0x499dd7&&(_0x47ef74=!0x0,_0x2c82ba['isFunction'](_0x499dd7)||(_0x33913f=!0x0),_0x3a69ff&&(_0x33913f?(_0x8c9b81['call'](_0x1c5a7f,_0x499dd7),_0x8c9b81=null):(_0x3a69ff=_0x8c9b81,_0x8c9b81=function(_0x3cf004,_0x262609,_0x392ca6){
return _0x3a69ff['call'](_0x2c82ba(_0x3cf004),_0x392ca6);

})),_0x8c9b81)){
for(;
_0x2cd844<_0x4e6d64;
_0x2cd844++)_0x8c9b81(_0x1c5a7f[_0x2cd844],_0x2d2452,_0x33913f?_0x499dd7:_0x499dd7['call'](_0x1c5a7f[_0x2cd844],_0x2cd844,_0x8c9b81(_0x1c5a7f[_0x2cd844],_0x2d2452)));

}
}return _0x47ef74?_0x1c5a7f:_0x3a69ff?_0x8c9b81['call'](_0x1c5a7f):_0x4e6d64?_0x8c9b81(_0x1c5a7f[0x0],_0x2d2452):_0x20e185;

},_0x4ede7e=function(_0x49f50a){
return 0x1===_0x49f50a['nodeType']||0x9===_0x49f50a['nodeType']||!+_0x49f50a['nodeType'];

};
_0x8268ae['uid']=0x1,_0x8268ae['prototype']={
'cache':function(_0x31fcbd){
var _0x2376e8=_0x31fcbd[this['expando']];
return _0x2376e8||(_0x2376e8={

},_0x4ede7e(_0x31fcbd)&&(_0x31fcbd['nodeType']?_0x31fcbd[this['expando']]=_0x2376e8:Object['defineProperty'](_0x31fcbd,this['expando'],{
'value':_0x2376e8,'configurable':!0x0
}))),_0x2376e8;

},'set':function(_0x11d565,_0x5cac55,_0x42ee32){
var _0x2f0bf3;
_0x11d565=this['cache'](_0x11d565);
if('string'==typeof _0x5cac55)_0x11d565[_0x2c82ba['camelCase'](_0x5cac55)]=_0x42ee32;
else{
for(_0x2f0bf3 in _0x5cac55)_0x11d565[_0x2c82ba['camelCase'](_0x2f0bf3)]=_0x5cac55[_0x2f0bf3];

}return _0x11d565;

},'get':function(_0x490616,_0x1df8a5){
return void 0x0===_0x1df8a5?this['cache'](_0x490616):_0x490616[this['expando']]&&_0x490616[this['expando']][_0x2c82ba['camelCase'](_0x1df8a5)];

},'access':function(_0x20010d,_0x56b117,_0x32b727){
return void 0x0===_0x56b117||_0x56b117&&'string'==typeof _0x56b117&&void 0x0===_0x32b727?this['get'](_0x20010d,_0x56b117):(this['set'](_0x20010d,_0x56b117,_0x32b727),void 0x0!==_0x32b727?_0x32b727:_0x56b117);

},'remove':function(_0x45d832,_0x3ae1b8){
var _0x412e93,_0x27d28e=_0x45d832[this['expando']];
if(void 0x0!==_0x27d28e){
if(void 0x0!==_0x3ae1b8){
Array['isArray'](_0x3ae1b8)?_0x3ae1b8=_0x3ae1b8['map'](_0x2c82ba['camelCase']):(_0x3ae1b8=_0x2c82ba['camelCase'](_0x3ae1b8),_0x3ae1b8=_0x3ae1b8 in _0x27d28e?[_0x3ae1b8]:_0x3ae1b8['match'](_0x3d1073)||[]);
for(_0x412e93=_0x3ae1b8['length'];
_0x412e93--;
)delete _0x27d28e[_0x3ae1b8[_0x412e93]];

}(void 0x0===_0x3ae1b8||_0x2c82ba['isEmptyObject'](_0x27d28e))&&(_0x45d832['nodeType']?_0x45d832[this['expando']]=void 0x0:delete _0x45d832[this['expando']]);

}
},'hasData':function(_0xcc92a1){
return _0xcc92a1=_0xcc92a1[this['expando']],void 0x0!==_0xcc92a1&&!_0x2c82ba['isEmptyObject'](_0xcc92a1);

}
};
var _0xf358cc=new _0x8268ae(),_0x5befa1=new _0x8268ae(),_0x1c4903=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x59ff8d=/[A-Z]/g;
_0x2c82ba['extend']({
'hasData':function(_0x5cc693){
return _0x5befa1['hasData'](_0x5cc693)||_0xf358cc['hasData'](_0x5cc693);

},'data':function(_0x17d0f3,_0x5218be,_0x70e776){
return _0x5befa1['access'](_0x17d0f3,_0x5218be,_0x70e776);

},'removeData':function(_0x561f97,_0x37408e){
_0x5befa1['remove'](_0x561f97,_0x37408e);

},'_data':function(_0x384f36,_0x191bfb,_0x26de9b){
return _0xf358cc['access'](_0x384f36,_0x191bfb,_0x26de9b);

},'_removeData':function(_0x190766,_0x2a2fa4){
_0xf358cc['remove'](_0x190766,_0x2a2fa4);

}
}),_0x2c82ba['fn']['extend']({
'data':function(_0x1c97c8,_0x257bc4){
var _0xf648cf,_0x2b1ede,_0x4f0483,_0x255167=this[0x0],_0x21dc03=_0x255167&&_0x255167['attributes'];
if(void 0x0===_0x1c97c8){
if(this['length']&&(_0x4f0483=_0x5befa1['get'](_0x255167),0x1===_0x255167['nodeType']&&!_0xf358cc['get'](_0x255167,'hasDataAttrs'))){
for(_0xf648cf=_0x21dc03['length'];
_0xf648cf--;
)_0x21dc03[_0xf648cf]&&(_0x2b1ede=_0x21dc03[_0xf648cf]['name'],0x0===_0x2b1ede['indexOf']('data-')&&(_0x2b1ede=_0x2c82ba['camelCase'](_0x2b1ede['slice'](0x5)),_0x6251ad(_0x255167,_0x2b1ede,_0x4f0483[_0x2b1ede])));
_0xf358cc['set'](_0x255167,'hasDataAttrs',!0x0);

}return _0x4f0483;

}return'object'==typeof _0x1c97c8?this['each'](function(){
_0x5befa1['set'](this,_0x1c97c8);

}):_0x53fb87(this,function(_0x330f79){
var _0x201b5b;
if(_0x255167&&void 0x0===_0x330f79){
if((_0x201b5b=_0x5befa1['get'](_0x255167,_0x1c97c8),void 0x0!==_0x201b5b)||(_0x201b5b=_0x6251ad(_0x255167,_0x1c97c8),void 0x0!==_0x201b5b))return _0x201b5b;

}else this['each'](function(){
_0x5befa1['set'](this,_0x1c97c8,_0x330f79);

});

},null,_0x257bc4,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x39b21d){
return this['each'](function(){
_0x5befa1['remove'](this,_0x39b21d);

});

}
}),_0x2c82ba['extend']({
'queue':function(_0x31abc6,_0x1f54d5,_0x5b72f8){
var _0x3ee6c5;
if(_0x31abc6)return _0x1f54d5=(_0x1f54d5||'fx')+'queue',_0x3ee6c5=_0xf358cc['get'](_0x31abc6,_0x1f54d5),_0x5b72f8&&(!_0x3ee6c5||Array['isArray'](_0x5b72f8)?_0x3ee6c5=_0xf358cc['access'](_0x31abc6,_0x1f54d5,_0x2c82ba['makeArray'](_0x5b72f8)):_0x3ee6c5['push'](_0x5b72f8)),_0x3ee6c5||[];

},'dequeue':function(_0x24feb6,_0x107fc8){
_0x107fc8=_0x107fc8||'fx';
var _0x45497d=_0x2c82ba['queue'](_0x24feb6,_0x107fc8),_0x38c9a2=_0x45497d['length'],_0x2dd35f=_0x45497d['shift'](),_0x34da21=_0x2c82ba['_queueHooks'](_0x24feb6,_0x107fc8),_0x108582=function(){
_0x2c82ba['dequeue'](_0x24feb6,_0x107fc8);

};
'inprogress'===_0x2dd35f&&(_0x2dd35f=_0x45497d['shift'](),_0x38c9a2--),_0x2dd35f&&('fx'===_0x107fc8&&_0x45497d['unshift']('inprogress'),delete _0x34da21['stop'],_0x2dd35f['call'](_0x24feb6,_0x108582,_0x34da21)),!_0x38c9a2&&_0x34da21&&_0x34da21['empty']['fire']();

},'_queueHooks':function(_0xcdadd4,_0x110157){
var _0xe892dc=_0x110157+'queueHooks';
return _0xf358cc['get'](_0xcdadd4,_0xe892dc)||_0xf358cc['access'](_0xcdadd4,_0xe892dc,{
'empty':_0x2c82ba['Callbacks']('once\x20memory')['add'](function(){
_0xf358cc['remove'](_0xcdadd4,[_0x110157+'queue',_0xe892dc]);

})
});

}
}),_0x2c82ba['fn']['extend']({
'queue':function(_0x5bd525,_0x1bd667){
var _0xa08505=0x2;
return'string'!=typeof _0x5bd525&&(_0x1bd667=_0x5bd525,_0x5bd525='fx',_0xa08505--),arguments['length']<_0xa08505?_0x2c82ba['queue'](this[0x0],_0x5bd525):void 0x0===_0x1bd667?this:this['each'](function(){
var _0x535cf6=_0x2c82ba['queue'](this,_0x5bd525,_0x1bd667);
_0x2c82ba['_queueHooks'](this,_0x5bd525),'fx'===_0x5bd525&&'inprogress'!==_0x535cf6[0x0]&&_0x2c82ba['dequeue'](this,_0x5bd525);

});

},'dequeue':function(_0x32014b){
return this['each'](function(){
_0x2c82ba['dequeue'](this,_0x32014b);

});

},'clearQueue':function(_0x3506a9){
return this['queue'](_0x3506a9||'fx',[]);

},'promise':function(_0x659a83,_0x4b1099){
var _0x502e34,_0x5de3c4=0x1,_0x30b209=_0x2c82ba['Deferred'](),_0x12015f=this,_0x154c55=this['length'],_0x3b49f9=function(){
--_0x5de3c4||_0x30b209['resolveWith'](_0x12015f,[_0x12015f]);

};
'string'!=typeof _0x659a83&&(_0x4b1099=_0x659a83,_0x659a83=void 0x0);
for(_0x659a83=_0x659a83||'fx';
_0x154c55--;
)(_0x502e34=_0xf358cc['get'](_0x12015f[_0x154c55],_0x659a83+'queueHooks'))&&_0x502e34['empty']&&(_0x5de3c4++,_0x502e34['empty']['add'](_0x3b49f9));
return _0x3b49f9(),_0x30b209['promise'](_0x4b1099);

}
});
var _0x5f07a8=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0xd7a02a=RegExp('^(?:([+-])=|)('+_0x5f07a8+')([a-z%]*)$','i'),_0x4bb054=['Top','Right','Bottom','Left'],_0x139032=function(_0x36be78,_0x25cefe){
return _0x36be78=_0x25cefe||_0x36be78,'none'===_0x36be78['style']['display']||''===_0x36be78['style']['display']&&_0x2c82ba['contains'](_0x36be78['ownerDocument'],_0x36be78)&&'none'===_0x2c82ba['css'](_0x36be78,'display');

},_0x2345ae=function(_0x55e1b3,_0x4e3039,_0x3e5b1f,_0x57b54e){
var _0x6cfb48,_0x4c3c40={

};
for(_0x6cfb48 in _0x4e3039)_0x4c3c40[_0x6cfb48]=_0x55e1b3['style'][_0x6cfb48],_0x55e1b3['style'][_0x6cfb48]=_0x4e3039[_0x6cfb48];
_0x3e5b1f=_0x3e5b1f['apply'](_0x55e1b3,_0x57b54e||[]);
for(_0x6cfb48 in _0x4e3039)_0x55e1b3['style'][_0x6cfb48]=_0x4c3c40[_0x6cfb48];
return _0x3e5b1f;

},_0x35f500={

};
_0x2c82ba['fn']['extend']({
'show':function(){
return _0xd8ba21(this,!0x0);

},'hide':function(){
return _0xd8ba21(this);

},'toggle':function(_0x4307f1){
return'boolean'==typeof _0x4307f1?_0x4307f1?this['show']():this['hide']():this['each'](function(){
_0x139032(this)?_0x2c82ba(this)['show']():_0x2c82ba(this)['hide']();

});

}
});
var _0xdbc873=/^(?:checkbox|radio)$/i,_0x3f4de4=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x14b71b=/^$|\/(?:java|ecma)script/i,_0x41b918={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x41b918['optgroup']=_0x41b918['option'],_0x41b918['tbody']=_0x41b918['tfoot']=_0x41b918['colgroup']=_0x41b918['caption']=_0x41b918['thead'],_0x41b918['th']=_0x41b918['td'];
var _0x4accf3=/<|&#?\w+;
/,_0x10aa64=_0x23b071['createDocumentFragment']()['appendChild'](_0x23b071['createElement']('div')),_0x44f304=_0x23b071['createElement']('input');
_0x44f304['setAttribute']('type','radio'),_0x44f304['setAttribute']('checked','checked'),_0x44f304['setAttribute']('name','t'),_0x10aa64['appendChild'](_0x44f304),_0x6785f3['checkClone']=_0x10aa64['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x10aa64['innerHTML']='<textarea>x</textarea>',_0x6785f3['noCloneChecked']=!!_0x10aa64['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x2c0dda=_0x23b071['documentElement'],_0x5a8ade=/^key/,_0x27ded1=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x3288ac=/^([^.]*)(?:\.(.+)|)/;
_0x2c82ba['event']={
'global':{

},'add':function(_0xcdd4b,_0x48fcaa,_0x4e9240,_0xe5d86c,_0x4c7e9c){
var _0x3e2f6b,_0x5aeca0,_0x386e33,_0x350c64,_0x1ec5ea,_0x43ce68,_0x3a1747,_0x16d8b1,_0x4fc770,_0x402b98;
if(_0x1ec5ea=_0xf358cc['get'](_0xcdd4b)){
_0x4e9240['handler']&&(_0x3e2f6b=_0x4e9240,_0x4e9240=_0x3e2f6b['handler'],_0x4c7e9c=_0x3e2f6b['selector']),_0x4c7e9c&&_0x2c82ba['find']['matchesSelector'](_0x2c0dda,_0x4c7e9c),_0x4e9240['guid']||(_0x4e9240['guid']=_0x2c82ba['guid']++),(_0x350c64=_0x1ec5ea['events'])||(_0x350c64=_0x1ec5ea['events']={

}),(_0x5aeca0=_0x1ec5ea['handle'])||(_0x5aeca0=_0x1ec5ea['handle']=function(_0x44a4f0){
return'undefined'!=typeof _0x2c82ba&&_0x2c82ba['event']['triggered']!==_0x44a4f0['type']?_0x2c82ba['event']['dispatch']['apply'](_0xcdd4b,arguments):void 0x0;

}),_0x48fcaa=(_0x48fcaa||'')['match'](_0x3d1073)||[''];
for(_0x1ec5ea=_0x48fcaa['length'];
_0x1ec5ea--;
)_0x386e33=_0x3288ac['exec'](_0x48fcaa[_0x1ec5ea])||[],_0x4fc770=_0x402b98=_0x386e33[0x1],_0x386e33=(_0x386e33[0x2]||'')['split']('.')['sort'](),_0x4fc770&&(_0x3a1747=_0x2c82ba['event']['special'][_0x4fc770]||{

},_0x4fc770=(_0x4c7e9c?_0x3a1747['delegateType']:_0x3a1747['bindType'])||_0x4fc770,_0x3a1747=_0x2c82ba['event']['special'][_0x4fc770]||{

},_0x43ce68=_0x2c82ba['extend']({
'type':_0x4fc770,'origType':_0x402b98,'data':_0xe5d86c,'handler':_0x4e9240,'guid':_0x4e9240['guid'],'selector':_0x4c7e9c,'needsContext':_0x4c7e9c&&_0x2c82ba['expr']['match']['needsContext']['test'](_0x4c7e9c),'namespace':_0x386e33['join']('.')
},_0x3e2f6b),(_0x16d8b1=_0x350c64[_0x4fc770])||(_0x16d8b1=_0x350c64[_0x4fc770]=[],_0x16d8b1['delegateCount']=0x0,_0x3a1747['setup']&&!0x1!==_0x3a1747['setup']['call'](_0xcdd4b,_0xe5d86c,_0x386e33,_0x5aeca0)||_0xcdd4b['addEventListener']&&_0xcdd4b['addEventListener'](_0x4fc770,_0x5aeca0)),_0x3a1747['add']&&(_0x3a1747['add']['call'](_0xcdd4b,_0x43ce68),_0x43ce68['handler']['guid']||(_0x43ce68['handler']['guid']=_0x4e9240['guid'])),_0x4c7e9c?_0x16d8b1['splice'](_0x16d8b1['delegateCount']++,0x0,_0x43ce68):_0x16d8b1['push'](_0x43ce68),_0x2c82ba['event']['global'][_0x4fc770]=!0x0);

}
},'remove':function(_0x118736,_0x48f1fd,_0x1a09a7,_0x1c1fbd,_0x2c2dc0){
var _0x18bced,_0x2ec719,_0x329076,_0x2611cc,_0x5a4e71,_0x130d31,_0x4768fa,_0x331686,_0x2df5d8,_0x43542a,_0x26fbf0,_0x2c39ac=_0xf358cc['hasData'](_0x118736)&&_0xf358cc['get'](_0x118736);
if(_0x2c39ac&&(_0x2611cc=_0x2c39ac['events'])){
_0x48f1fd=(_0x48f1fd||'')['match'](_0x3d1073)||[''];
for(_0x5a4e71=_0x48f1fd['length'];
_0x5a4e71--;
)if(_0x329076=_0x3288ac['exec'](_0x48f1fd[_0x5a4e71])||[],_0x2df5d8=_0x26fbf0=_0x329076[0x1],_0x43542a=(_0x329076[0x2]||'')['split']('.')['sort'](),_0x2df5d8){
_0x4768fa=_0x2c82ba['event']['special'][_0x2df5d8]||{

},_0x2df5d8=(_0x1c1fbd?_0x4768fa['delegateType']:_0x4768fa['bindType'])||_0x2df5d8,_0x331686=_0x2611cc[_0x2df5d8]||[],_0x329076=_0x329076[0x2]&&RegExp('(^|\x5c.)'+_0x43542a['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x2ec719=_0x18bced=_0x331686['length'];
_0x18bced--;
)_0x130d31=_0x331686[_0x18bced],!_0x2c2dc0&&_0x26fbf0!==_0x130d31['origType']||_0x1a09a7&&_0x1a09a7['guid']!==_0x130d31['guid']||_0x329076&&!_0x329076['test'](_0x130d31['namespace'])||_0x1c1fbd&&_0x1c1fbd!==_0x130d31['selector']&&('**'!==_0x1c1fbd||!_0x130d31['selector'])||(_0x331686['splice'](_0x18bced,0x1),_0x130d31['selector']&&_0x331686['delegateCount']--,_0x4768fa['remove']&&_0x4768fa['remove']['call'](_0x118736,_0x130d31));
_0x2ec719&&!_0x331686['length']&&(_0x4768fa['teardown']&&!0x1!==_0x4768fa['teardown']['call'](_0x118736,_0x43542a,_0x2c39ac['handle'])||_0x2c82ba['removeEvent'](_0x118736,_0x2df5d8,_0x2c39ac['handle']),delete _0x2611cc[_0x2df5d8]);

}else{
for(_0x2df5d8 in _0x2611cc)_0x2c82ba['event']['remove'](_0x118736,_0x2df5d8+_0x48f1fd[_0x5a4e71],_0x1a09a7,_0x1c1fbd,!0x0);

}_0x2c82ba['isEmptyObject'](_0x2611cc)&&_0xf358cc['remove'](_0x118736,'handle\x20events');

}
},'dispatch':function(_0x828a34){
var _0x26fd7c=_0x2c82ba['event']['fix'](_0x828a34),_0x3bbe85,_0x30a5fa,_0xef1533,_0x2a96c1,_0x26c53d,_0x5cd2a9,_0x29f641=Array(arguments['length']);
_0x30a5fa=(_0xf358cc['get'](this,'events')||{

})[_0x26fd7c['type']]||[];
var _0x932024=_0x2c82ba['event']['special'][_0x26fd7c['type']]||{

};
_0x29f641[0x0]=_0x26fd7c;
for(_0x3bbe85=0x1;
_0x3bbe85<arguments['length'];
_0x3bbe85++)_0x29f641[_0x3bbe85]=arguments[_0x3bbe85];
if(_0x26fd7c['delegateTarget']=this,!_0x932024['preDispatch']||!0x1!==_0x932024['preDispatch']['call'](this,_0x26fd7c)){
_0x5cd2a9=_0x2c82ba['event']['handlers']['call'](this,_0x26fd7c,_0x30a5fa);
for(_0x3bbe85=0x0;
(_0x2a96c1=_0x5cd2a9[_0x3bbe85++])&&!_0x26fd7c['isPropagationStopped']();
){
_0x26fd7c['currentTarget']=_0x2a96c1['elem'];
for(_0x30a5fa=0x0;
(_0x26c53d=_0x2a96c1['handlers'][_0x30a5fa++])&&!_0x26fd7c['isImmediatePropagationStopped']();
)_0x26fd7c['rnamespace']&&!_0x26fd7c['rnamespace']['test'](_0x26c53d['namespace'])||(_0x26fd7c['handleObj']=_0x26c53d,_0x26fd7c['data']=_0x26c53d['data'],_0xef1533=((_0x2c82ba['event']['special'][_0x26c53d['origType']]||{

})['handle']||_0x26c53d['handler'])['apply'](_0x2a96c1['elem'],_0x29f641),void 0x0!==_0xef1533&&!0x1===(_0x26fd7c['result']=_0xef1533)&&(_0x26fd7c['preventDefault'](),_0x26fd7c['stopPropagation']()));

}return _0x932024['postDispatch']&&_0x932024['postDispatch']['call'](this,_0x26fd7c),_0x26fd7c['result'];

}
},'handlers':function(_0x5d69fa,_0x293f62){
var _0x5416bf,_0x36b6f8,_0x5f28c0,_0x1991eb,_0x779548,_0x49fd81=[],_0x2ef315=_0x293f62['delegateCount'],_0x313c93=_0x5d69fa['target'];
if(_0x2ef315&&_0x313c93['nodeType']&&!('click'===_0x5d69fa['type']&&0x1<=_0x5d69fa['button'])){
for(;
_0x313c93!==this;
_0x313c93=_0x313c93['parentNode']||this)if(0x1===_0x313c93['nodeType']&&('click'!==_0x5d69fa['type']||!0x0!==_0x313c93['disabled'])){
_0x1991eb=[],_0x779548={

};
for(_0x5416bf=0x0;
_0x5416bf<_0x2ef315;
_0x5416bf++)_0x36b6f8=_0x293f62[_0x5416bf],_0x5f28c0=_0x36b6f8['selector']+'\x20',void 0x0===_0x779548[_0x5f28c0]&&(_0x779548[_0x5f28c0]=_0x36b6f8['needsContext']?-0x1<_0x2c82ba(_0x5f28c0,this)['index'](_0x313c93):_0x2c82ba['find'](_0x5f28c0,this,null,[_0x313c93])['length']),_0x779548[_0x5f28c0]&&_0x1991eb['push'](_0x36b6f8);
_0x1991eb['length']&&_0x49fd81['push']({
'elem':_0x313c93,'handlers':_0x1991eb
});

}
}return _0x313c93=this,_0x2ef315<_0x293f62['length']&&_0x49fd81['push']({
'elem':_0x313c93,'handlers':_0x293f62['slice'](_0x2ef315)
}),_0x49fd81;

},'addProp':function(_0x7d7d2a,_0x1fb45b){
Object['defineProperty'](_0x2c82ba['Event']['prototype'],_0x7d7d2a,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x2c82ba['isFunction'](_0x1fb45b)?function(){
if(this['originalEvent'])return _0x1fb45b(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x7d7d2a];

},'set':function(_0x112938){
Object['defineProperty'](this,_0x7d7d2a,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x112938
});

}
});

},'fix':function(_0x9a7ca2){
return _0x9a7ca2[_0x2c82ba['expando']]?_0x9a7ca2:new _0x2c82ba['Event'](_0x9a7ca2);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x593540()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x593540()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x209d85(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x30a40e){
return _0x209d85(_0x30a40e['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x3f25a1){
void 0x0!==_0x3f25a1['result']&&_0x3f25a1['originalEvent']&&(_0x3f25a1['originalEvent']['returnValue']=_0x3f25a1['result']);

}
}
}
},_0x2c82ba['removeEvent']=function(_0x529c01,_0x322497,_0x389dfe){
_0x529c01['removeEventListener']&&_0x529c01['removeEventListener'](_0x322497,_0x389dfe);

},_0x2c82ba['Event']=function(_0x12e58a,_0x5ec270){
return this instanceof _0x2c82ba['Event']?(_0x12e58a&&_0x12e58a['type']?(this['originalEvent']=_0x12e58a,this['type']=_0x12e58a['type'],this['isDefaultPrevented']=_0x12e58a['defaultPrevented']||void 0x0===_0x12e58a['defaultPrevented']&&!0x1===_0x12e58a['returnValue']?_0x14527c:_0x2c27a0,this['target']=_0x12e58a['target']&&0x3===_0x12e58a['target']['nodeType']?_0x12e58a['target']['parentNode']:_0x12e58a['target'],this['currentTarget']=_0x12e58a['currentTarget'],this['relatedTarget']=_0x12e58a['relatedTarget']):this['type']=_0x12e58a,_0x5ec270&&_0x2c82ba['extend'](this,_0x5ec270),this['timeStamp']=_0x12e58a&&_0x12e58a['timeStamp']||_0x2c82ba['now'](),void(this[_0x2c82ba['expando']]=!0x0)):new _0x2c82ba['Event'](_0x12e58a,_0x5ec270);

},_0x2c82ba['Event']['prototype']={
'constructor':_0x2c82ba['Event'],'isDefaultPrevented':_0x2c27a0,'isPropagationStopped':_0x2c27a0,'isImmediatePropagationStopped':_0x2c27a0,'isSimulated':!0x1,'preventDefault':function(){
var _0x56c5f8=this['originalEvent'];
this['isDefaultPrevented']=_0x14527c,_0x56c5f8&&!this['isSimulated']&&_0x56c5f8['preventDefault']();

},'stopPropagation':function(){
var _0x18b2d1=this['originalEvent'];
this['isPropagationStopped']=_0x14527c,_0x18b2d1&&!this['isSimulated']&&_0x18b2d1['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x2fce1e=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x14527c,_0x2fce1e&&!this['isSimulated']&&_0x2fce1e['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x2c82ba['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1e0036){
var _0xf49b7b=_0x1e0036['button'];
return null==_0x1e0036['which']&&_0x5a8ade['test'](_0x1e0036['type'])?null!=_0x1e0036['charCode']?_0x1e0036['charCode']:_0x1e0036['keyCode']:!_0x1e0036['which']&&void 0x0!==_0xf49b7b&&_0x27ded1['test'](_0x1e0036['type'])?0x1&_0xf49b7b?0x1:0x2&_0xf49b7b?0x3:0x4&_0xf49b7b?0x2:0x0:_0x1e0036['which'];

}
},_0x2c82ba['event']['addProp']),_0x2c82ba['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0xf9d7d3,_0x3e3460){
_0x2c82ba['event']['special'][_0xf9d7d3]={
'delegateType':_0x3e3460,'bindType':_0x3e3460,'handle':function(_0x3b26ad){
var _0x34553c,_0x12aabe=_0x3b26ad['relatedTarget'],_0x441f15=_0x3b26ad['handleObj'];
return _0x12aabe&&(_0x12aabe===this||_0x2c82ba['contains'](this,_0x12aabe))||(_0x3b26ad['type']=_0x441f15['origType'],_0x34553c=_0x441f15['handler']['apply'](this,arguments),_0x3b26ad['type']=_0x3e3460),_0x34553c;

}
};

}),_0x2c82ba['fn']['extend']({
'on':function(_0x5896c1,_0x244caa,_0x42488a,_0x33fd6){
return _0x2382df(this,_0x5896c1,_0x244caa,_0x42488a,_0x33fd6);

},'one':function(_0x6c9c43,_0x49d26d,_0x15dce6,_0x49c588){
return _0x2382df(this,_0x6c9c43,_0x49d26d,_0x15dce6,_0x49c588,0x1);

},'off':function(_0x4ddf09,_0x58fd4b,_0x5da4dc){
var _0x8bb78,_0x323ec9;
if(_0x4ddf09&&_0x4ddf09['preventDefault']&&_0x4ddf09['handleObj'])return _0x8bb78=_0x4ddf09['handleObj'],_0x2c82ba(_0x4ddf09['delegateTarget'])['off'](_0x8bb78['namespace']?_0x8bb78['origType']+'.'+_0x8bb78['namespace']:_0x8bb78['origType'],_0x8bb78['selector'],_0x8bb78['handler']),this;
if('object'==typeof _0x4ddf09){
for(_0x323ec9 in _0x4ddf09)this['off'](_0x323ec9,_0x58fd4b,_0x4ddf09[_0x323ec9]);
return this;

}return!0x1!==_0x58fd4b&&'function'!=typeof _0x58fd4b||(_0x5da4dc=_0x58fd4b,_0x58fd4b=void 0x0),!0x1===_0x5da4dc&&(_0x5da4dc=_0x2c27a0),this['each'](function(){
_0x2c82ba['event']['remove'](this,_0x4ddf09,_0x5da4dc,_0x58fd4b);

});

}
});
var _0x2c405e=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x455ea0=/<script|<style|<link/i,_0x340713=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x1f18c4=/^true\/(.*)/,_0x3661d1=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x2c82ba['extend']({
'htmlPrefilter':function(_0x56a866){
return _0x56a866['replace'](_0x2c405e,'<$1></$2>');

},'clone':function(_0x3c57f8,_0x2ee329,_0x221ae8){
var _0x48dc77,_0x2105b2,_0x974c2d,_0x43557d,_0x1f00d2=_0x3c57f8['cloneNode'](!0x0),_0x4a21d9=_0x2c82ba['contains'](_0x3c57f8['ownerDocument'],_0x3c57f8);
if(!_0x6785f3['noCloneChecked']&&!(0x1!==_0x3c57f8['nodeType']&&0xb!==_0x3c57f8['nodeType']||_0x2c82ba['isXMLDoc'](_0x3c57f8))){
_0x43557d=_0x2d9e33(_0x1f00d2),_0x974c2d=_0x2d9e33(_0x3c57f8),_0x48dc77=0x0;
for(_0x2105b2=_0x974c2d['length'];
_0x48dc77<_0x2105b2;
_0x48dc77++){
var _0x415bb2=_0x974c2d[_0x48dc77],_0x5546e1=_0x43557d[_0x48dc77],_0x612d47=_0x5546e1['nodeName']['toLowerCase']();
'input'===_0x612d47&&_0xdbc873['test'](_0x415bb2['type'])?_0x5546e1['checked']=_0x415bb2['checked']:'input'!==_0x612d47&&'textarea'!==_0x612d47||(_0x5546e1['defaultValue']=_0x415bb2['defaultValue']);

}
}if(_0x2ee329){
if(_0x221ae8){
_0x974c2d=_0x974c2d||_0x2d9e33(_0x3c57f8),_0x43557d=_0x43557d||_0x2d9e33(_0x1f00d2),_0x48dc77=0x0;
for(_0x2105b2=_0x974c2d['length'];
_0x48dc77<_0x2105b2;
_0x48dc77++)_0x1c4c73(_0x974c2d[_0x48dc77],_0x43557d[_0x48dc77]);

}else _0x1c4c73(_0x3c57f8,_0x1f00d2);

}return _0x43557d=_0x2d9e33(_0x1f00d2,'script'),0x0<_0x43557d['length']&&_0x50a4ef(_0x43557d,!_0x4a21d9&&_0x2d9e33(_0x3c57f8,'script')),_0x1f00d2;

},'cleanData':function(_0x1eb022){
for(var _0x12e05d,_0x7fdbca,_0x2029ed,_0x54eea9=_0x2c82ba['event']['special'],_0x5c05be=0x0;
void 0x0!==(_0x7fdbca=_0x1eb022[_0x5c05be]);
_0x5c05be++)if(_0x4ede7e(_0x7fdbca)){
if(_0x12e05d=_0x7fdbca[_0xf358cc['expando']]){
if(_0x12e05d['events']){
for(_0x2029ed in _0x12e05d['events'])_0x54eea9[_0x2029ed]?_0x2c82ba['event']['remove'](_0x7fdbca,_0x2029ed):_0x2c82ba['removeEvent'](_0x7fdbca,_0x2029ed,_0x12e05d['handle']);

}_0x7fdbca[_0xf358cc['expando']]=void 0x0;

}_0x7fdbca[_0x5befa1['expando']]&&(_0x7fdbca[_0x5befa1['expando']]=void 0x0);

}
}
}),_0x2c82ba['fn']['extend']({
'detach':function(_0x4e62fd){
return _0x3afc8d(this,_0x4e62fd,!0x0);

},'remove':function(_0x268c3d){
return _0x3afc8d(this,_0x268c3d);

},'text':function(_0x24b936){
return _0x53fb87(this,function(_0x318523){
return void 0x0===_0x318523?_0x2c82ba['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x318523);

});

},null,_0x24b936,arguments['length']);

},'append':function(){
return _0x18b838(this,arguments,function(_0x163151){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x5d839d(this,_0x163151)['appendChild'](_0x163151);

});

},'prepend':function(){
return _0x18b838(this,arguments,function(_0x391729){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2b404c=_0x5d839d(this,_0x391729);
_0x2b404c['insertBefore'](_0x391729,_0x2b404c['firstChild']);

}
});

},'before':function(){
return _0x18b838(this,arguments,function(_0xd6cbf5){
this['parentNode']&&this['parentNode']['insertBefore'](_0xd6cbf5,this);

});

},'after':function(){
return _0x18b838(this,arguments,function(_0x4df43e){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4df43e,this['nextSibling']);

});

},'empty':function(){
for(var _0xe7129e,_0x545ff8=0x0;
null!=(_0xe7129e=this[_0x545ff8]);
_0x545ff8++)0x1===_0xe7129e['nodeType']&&(_0x2c82ba['cleanData'](_0x2d9e33(_0xe7129e,!0x1)),_0xe7129e['textContent']='');
return this;

},'clone':function(_0x1d8467,_0x35bc2){
return _0x1d8467=null!=_0x1d8467&&_0x1d8467,_0x35bc2=null==_0x35bc2?_0x1d8467:_0x35bc2,this['map'](function(){
return _0x2c82ba['clone'](this,_0x1d8467,_0x35bc2);

});

},'html':function(_0x5b14bc){
return _0x53fb87(this,function(_0x44e92f){
var _0x115248=this[0x0]||{

},_0x1f1ab1=0x0,_0x198961=this['length'];
if(void 0x0===_0x44e92f&&0x1===_0x115248['nodeType'])return _0x115248['innerHTML'];
if('string'==typeof _0x44e92f&&!_0x455ea0['test'](_0x44e92f)&&!_0x41b918[(_0x3f4de4['exec'](_0x44e92f)||['',''])[0x1]['toLowerCase']()]){
_0x44e92f=_0x2c82ba['htmlPrefilter'](_0x44e92f);
try{
for(;
_0x1f1ab1<_0x198961;
_0x1f1ab1++)_0x115248=this[_0x1f1ab1]||{

},0x1===_0x115248['nodeType']&&(_0x2c82ba['cleanData'](_0x2d9e33(_0x115248,!0x1)),_0x115248['innerHTML']=_0x44e92f);
_0x115248=0x0;

}catch(_0x1447ca){

}
}_0x115248&&this['empty']()['append'](_0x44e92f);

},null,_0x5b14bc,arguments['length']);

},'replaceWith':function(){
var _0x48fac0=[];
return _0x18b838(this,arguments,function(_0xe51c14){
var _0x3f7bb0=this['parentNode'];
0x0>_0x2c82ba['inArray'](this,_0x48fac0)&&(_0x2c82ba['cleanData'](_0x2d9e33(this)),_0x3f7bb0&&_0x3f7bb0['replaceChild'](_0xe51c14,this));

},_0x48fac0);

}
}),_0x2c82ba['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x196951,_0x928c74){
_0x2c82ba['fn'][_0x196951]=function(_0x3e2857){
for(var _0x4f87b8=[],_0x5509ed=_0x2c82ba(_0x3e2857),_0xf9130a=_0x5509ed['length']-0x1,_0x427328=0x0;
_0x427328<=_0xf9130a;
_0x427328++)_0x3e2857=_0x427328===_0xf9130a?this:this['clone'](!0x0),_0x2c82ba(_0x5509ed[_0x427328])[_0x928c74](_0x3e2857),_0x4b5806['apply'](_0x4f87b8,_0x3e2857['get']());
return this['pushStack'](_0x4f87b8);

};

});
var _0x997188=/^margin/,_0x4dd5dd=RegExp('^('+_0x5f07a8+')(?!px)[a-z%]+$','i'),_0x151e75=function(_0x167bd4){
var _0x5c4585=_0x167bd4['ownerDocument']['defaultView'];
return _0x5c4585&&_0x5c4585['opener']||(_0x5c4585=_0x36fa95),_0x5c4585['getComputedStyle'](_0x167bd4);

},_0x34f35e=function(){
if(_0x12c236){
_0x12c236['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x12c236['innerHTML']='',_0x2c0dda['appendChild'](_0x32ca90);
var _0x34e57b=_0x36fa95['getComputedStyle'](_0x12c236);
_0x46eae6='1%'!==_0x34e57b['top'],_0xae3691='2px'===_0x34e57b['marginLeft'],_0x457e5d='4px'===_0x34e57b['width'],_0x12c236['style']['marginRight']='50%',_0x406ed3='4px'===_0x34e57b['marginRight'],_0x2c0dda['removeChild'](_0x32ca90),_0x12c236=null;

}
},_0x46eae6,_0x457e5d,_0x406ed3,_0xae3691,_0x32ca90=_0x23b071['createElement']('div'),_0x12c236=_0x23b071['createElement']('div');
_0x12c236['style']&&(_0x12c236['style']['backgroundClip']='content-box',_0x12c236['cloneNode'](!0x0)['style']['backgroundClip']='',_0x6785f3['clearCloneStyle']='content-box'===_0x12c236['style']['backgroundClip'],_0x32ca90['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x32ca90['appendChild'](_0x12c236),_0x2c82ba['extend'](_0x6785f3,{
'pixelPosition':function(){
return _0x34f35e(),_0x46eae6;

},'boxSizingReliable':function(){
return _0x34f35e(),_0x457e5d;

},'pixelMarginRight':function(){
return _0x34f35e(),_0x406ed3;

},'reliableMarginLeft':function(){
return _0x34f35e(),_0xae3691;

}
})),!0x0;
var _0x40724f=/^(none|table(?!-c[ea]).+)/,_0x268db7=/^--/,_0x15f937={
'position':'absolute','visibility':'hidden','display':'block'
},_0x3e6e55={
'letterSpacing':'0','fontWeight':'400'
},_0x4fbf19=['Webkit','Moz','ms'],_0x3aeae0=_0x23b071['createElement']('div')['style'];
_0x2c82ba['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x31d0c4,_0x4b23a6){
if(_0x4b23a6){
var _0x321a4e=_0x3406a9(_0x31d0c4,'opacity');
return''===_0x321a4e?'1':_0x321a4e;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x4e16d8,_0x22313d,_0x11e6bd,_0x445f8a){
if(_0x4e16d8&&0x3!==_0x4e16d8['nodeType']&&0x8!==_0x4e16d8['nodeType']&&_0x4e16d8['style']){
var _0x220fdd,_0x2d3747,_0x2f7be2,_0x3898a7=_0x2c82ba['camelCase'](_0x22313d),_0x5725ff=_0x268db7['test'](_0x22313d),_0x4e73d2=_0x4e16d8['style'];
return _0x5725ff||(_0x22313d=_0xe344b1(_0x3898a7)),_0x2f7be2=_0x2c82ba['cssHooks'][_0x22313d]||_0x2c82ba['cssHooks'][_0x3898a7],void 0x0===_0x11e6bd?_0x2f7be2&&'get'in _0x2f7be2&&void 0x0!==(_0x220fdd=_0x2f7be2['get'](_0x4e16d8,!0x1,_0x445f8a))?_0x220fdd:_0x4e73d2[_0x22313d]:(_0x2d3747=typeof _0x11e6bd,'string'===_0x2d3747&&(_0x220fdd=_0xd7a02a['exec'](_0x11e6bd))&&_0x220fdd[0x1]&&(_0x11e6bd=_0x1eb87f(_0x4e16d8,_0x22313d,_0x220fdd),_0x2d3747='number'),null!=_0x11e6bd&&_0x11e6bd===_0x11e6bd&&('number'===_0x2d3747&&(_0x11e6bd+=_0x220fdd&&_0x220fdd[0x3]||(_0x2c82ba['cssNumber'][_0x3898a7]?'':'px')),_0x6785f3['clearCloneStyle']||''!==_0x11e6bd||0x0!==_0x22313d['indexOf']('background')||(_0x4e73d2[_0x22313d]='inherit'),_0x2f7be2&&'set'in _0x2f7be2&&void 0x0===(_0x11e6bd=_0x2f7be2['set'](_0x4e16d8,_0x11e6bd,_0x445f8a))||(_0x5725ff?_0x4e73d2['setProperty'](_0x22313d,_0x11e6bd):_0x4e73d2[_0x22313d]=_0x11e6bd)),void 0x0);

}
},'css':function(_0x35f8e0,_0x479802,_0x598872,_0xb29c73){
var _0x20431e,_0x45a191,_0x3d59e6,_0x37e17d=_0x2c82ba['camelCase'](_0x479802);
return _0x268db7['test'](_0x479802)||(_0x479802=_0xe344b1(_0x37e17d)),_0x3d59e6=_0x2c82ba['cssHooks'][_0x479802]||_0x2c82ba['cssHooks'][_0x37e17d],_0x3d59e6&&'get'in _0x3d59e6&&(_0x20431e=_0x3d59e6['get'](_0x35f8e0,!0x0,_0x598872)),void 0x0===_0x20431e&&(_0x20431e=_0x3406a9(_0x35f8e0,_0x479802,_0xb29c73)),'normal'===_0x20431e&&_0x479802 in _0x3e6e55&&(_0x20431e=_0x3e6e55[_0x479802]),''===_0x598872||_0x598872?(_0x45a191=parseFloat(_0x20431e),!0x0===_0x598872||isFinite(_0x45a191)?_0x45a191||0x0:_0x20431e):_0x20431e;

}
}),_0x2c82ba['each'](['height','width'],function(_0x3b6291,_0x446c78){
_0x2c82ba['cssHooks'][_0x446c78]={
'get':function(_0x947c5d,_0x8f72b8,_0x2fd9bf){
if(_0x8f72b8)return!_0x40724f['test'](_0x2c82ba['css'](_0x947c5d,'display'))||_0x947c5d['getClientRects']()['length']&&_0x947c5d['getBoundingClientRect']()['width']?_0x161574(_0x947c5d,_0x446c78,_0x2fd9bf):_0x2345ae(_0x947c5d,_0x15f937,function(){
return _0x161574(_0x947c5d,_0x446c78,_0x2fd9bf);

});

},'set':function(_0x4900f9,_0x2c0d76,_0x5196e4){
var _0x46785d,_0x268eea=_0x5196e4&&_0x151e75(_0x4900f9);
return _0x5196e4=_0x5196e4&&_0x86ee83(_0x4900f9,_0x446c78,_0x5196e4,'border-box'===_0x2c82ba['css'](_0x4900f9,'boxSizing',!0x1,_0x268eea),_0x268eea),(_0x5196e4&&(_0x46785d=_0xd7a02a['exec'](_0x2c0d76))&&'px'!==(_0x46785d[0x3]||'px')&&(_0x4900f9['style'][_0x446c78]=_0x2c0d76,_0x2c0d76=_0x2c82ba['css'](_0x4900f9,_0x446c78)),_0x3678eb(_0x4900f9,_0x2c0d76,_0x5196e4));

}
};

}),_0x2c82ba['cssHooks']['marginLeft']=_0x3c04e2(_0x6785f3['reliableMarginLeft'],function(_0x246898,_0x4fc68d){
if(_0x4fc68d)return(parseFloat(_0x3406a9(_0x246898,'marginLeft'))||_0x246898['getBoundingClientRect']()['left']-_0x2345ae(_0x246898,{
'marginLeft':0x0
},function(){
return _0x246898['getBoundingClientRect']()['left'];

}))+'px';

}),_0x2c82ba['each']({
'margin':'','padding':'','border':'Width'
},function(_0xf72653,_0x19050e){
_0x2c82ba['cssHooks'][_0xf72653+_0x19050e]={
'expand':function(_0x23e211){
var _0x2d4241=0x0,_0x2dd83b={

};
for(_0x23e211='string'==typeof _0x23e211?_0x23e211['split']('\x20'):[_0x23e211];
0x4>_0x2d4241;
_0x2d4241++)_0x2dd83b[_0xf72653+_0x4bb054[_0x2d4241]+_0x19050e]=_0x23e211[_0x2d4241]||_0x23e211[_0x2d4241-0x2]||_0x23e211[0x0];
return _0x2dd83b;

}
},_0x997188['test'](_0xf72653)||(_0x2c82ba['cssHooks'][_0xf72653+_0x19050e]['set']=_0x3678eb);

}),_0x2c82ba['fn']['extend']({
'css':function(_0x4ebfa7,_0x3bb56e){
return _0x53fb87(this,function(_0x372da2,_0x12da7c,_0x1b5450){
var _0x2ea38b,_0x4ee00d={

},_0x1d956b=0x0;
if(Array['isArray'](_0x12da7c)){
_0x1b5450=_0x151e75(_0x372da2);
for(_0x2ea38b=_0x12da7c['length'];
_0x1d956b<_0x2ea38b;
_0x1d956b++)_0x4ee00d[_0x12da7c[_0x1d956b]]=_0x2c82ba['css'](_0x372da2,_0x12da7c[_0x1d956b],!0x1,_0x1b5450);
return _0x4ee00d;

}return void 0x0!==_0x1b5450?_0x2c82ba['style'](_0x372da2,_0x12da7c,_0x1b5450):_0x2c82ba['css'](_0x372da2,_0x12da7c);

},_0x4ebfa7,_0x3bb56e,0x1<arguments['length']);

}
}),_0x2c82ba['Tween']=_0x254b3a,_0x254b3a['prototype']={
'constructor':_0x254b3a,'init':function(_0x457465,_0x13cdab,_0x5ba9b2,_0x13a090,_0x6f003,_0x828f3d){
this['elem']=_0x457465,this['prop']=_0x5ba9b2,this['easing']=_0x6f003||_0x2c82ba['easing']['_default'],this['options']=_0x13cdab,this['start']=this['now']=this['cur'](),this['end']=_0x13a090,this['unit']=_0x828f3d||(_0x2c82ba['cssNumber'][_0x5ba9b2]?'':'px');

},'cur':function(){
var _0x34eb3f=_0x254b3a['propHooks'][this['prop']];
return _0x34eb3f&&_0x34eb3f['get']?_0x34eb3f['get'](this):_0x254b3a['propHooks']['_default']['get'](this);

},'run':function(_0x1c9dcd){
var _0x37ecd8,_0xa12d8d=_0x254b3a['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x37ecd8=_0x2c82ba['easing'][this['easing']](_0x1c9dcd,this['options']['duration']*_0x1c9dcd,0x0,0x1,this['options']['duration']):this['pos']=_0x37ecd8=_0x1c9dcd,this['now']=(this['end']-this['start'])*_0x37ecd8+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0xa12d8d&&_0xa12d8d['set']?_0xa12d8d['set'](this):_0x254b3a['propHooks']['_default']['set'](this),this;

}
},_0x254b3a['prototype']['init']['prototype']=_0x254b3a['prototype'],_0x254b3a['propHooks']={
'_default':{
'get':function(_0x30ccd9){
var _0x24e498;
return 0x1!==_0x30ccd9['elem']['nodeType']||null!=_0x30ccd9['elem'][_0x30ccd9['prop']]&&null==_0x30ccd9['elem']['style'][_0x30ccd9['prop']]?_0x30ccd9['elem'][_0x30ccd9['prop']]:(_0x24e498=_0x2c82ba['css'](_0x30ccd9['elem'],_0x30ccd9['prop'],''),_0x24e498&&'auto'!==_0x24e498?_0x24e498:0x0);

},'set':function(_0x3a3a2a){
_0x2c82ba['fx']['step'][_0x3a3a2a['prop']]?_0x2c82ba['fx']['step'][_0x3a3a2a['prop']](_0x3a3a2a):0x1!==_0x3a3a2a['elem']['nodeType']||null==_0x3a3a2a['elem']['style'][_0x2c82ba['cssProps'][_0x3a3a2a['prop']]]&&!_0x2c82ba['cssHooks'][_0x3a3a2a['prop']]?_0x3a3a2a['elem'][_0x3a3a2a['prop']]=_0x3a3a2a['now']:_0x2c82ba['style'](_0x3a3a2a['elem'],_0x3a3a2a['prop'],_0x3a3a2a['now']+_0x3a3a2a['unit']);

}
}
},_0x254b3a['propHooks']['scrollTop']=_0x254b3a['propHooks']['scrollLeft']={
'set':function(_0x3795c3){
_0x3795c3['elem']['nodeType']&&_0x3795c3['elem']['parentNode']&&(_0x3795c3['elem'][_0x3795c3['prop']]=_0x3795c3['now']);

}
},_0x2c82ba['easing']={
'linear':function(_0x4c2356){
return _0x4c2356;

},'swing':function(_0x3632fd){
return 0.5-Math['cos'](_0x3632fd*Math['PI'])/0x2;

},'_default':'swing'
},_0x2c82ba['fx']=_0x254b3a['prototype']['init'],_0x2c82ba['fx']['step']={

};
var _0x3569ef,_0x4f45a5,_0x526336=/^(?:toggle|show|hide)$/,_0x46d203=/queueHooks$/;
_0x2c82ba['Animation']=_0x2c82ba['extend'](_0x1eb124,{
'tweeners':{
'*':[function(_0x55d3b4,_0x449bb3){
var _0x222856=this['createTween'](_0x55d3b4,_0x449bb3);
return _0x1eb87f(_0x222856['elem'],_0x55d3b4,_0xd7a02a['exec'](_0x449bb3),_0x222856),_0x222856;

}]
},'tweener':function(_0x15e441,_0x11d45a){
_0x2c82ba['isFunction'](_0x15e441)?(_0x11d45a=_0x15e441,_0x15e441=['*']):_0x15e441=_0x15e441['match'](_0x3d1073);
for(var _0x3df647,_0x373420=0x0,_0x183afb=_0x15e441['length'];
_0x373420<_0x183afb;
_0x373420++)_0x3df647=_0x15e441[_0x373420],_0x1eb124['tweeners'][_0x3df647]=_0x1eb124['tweeners'][_0x3df647]||[],_0x1eb124['tweeners'][_0x3df647]['unshift'](_0x11d45a);

},'prefilters':[function(_0x3c52a1,_0x5f4798,_0x58890a){
var _0x4c2b33,_0x5600cd,_0x38e97d,_0x98e9ec,_0x14339a,_0xaec19c,_0x508080,_0x2c32ce,_0x3208e1='width'in _0x5f4798||'height'in _0x5f4798,_0x367b5d=this,_0x17cb75={

},_0x48d012=_0x3c52a1['style'],_0x11cfb9=_0x3c52a1['nodeType']&&_0x139032(_0x3c52a1),_0xce9444=_0xf358cc['get'](_0x3c52a1,'fxshow');
_0x58890a['queue']||(_0x98e9ec=_0x2c82ba['_queueHooks'](_0x3c52a1,'fx'),null==_0x98e9ec['unqueued']&&(_0x98e9ec['unqueued']=0x0,_0x14339a=_0x98e9ec['empty']['fire'],_0x98e9ec['empty']['fire']=function(){
_0x98e9ec['unqueued']||_0x14339a();

}),_0x98e9ec['unqueued']++,_0x367b5d['always'](function(){
_0x367b5d['always'](function(){
_0x98e9ec['unqueued']--,_0x2c82ba['queue'](_0x3c52a1,'fx')['length']||_0x98e9ec['empty']['fire']();

});

}));
for(_0x4c2b33 in _0x5f4798)if(_0x5600cd=_0x5f4798[_0x4c2b33],_0x526336['test'](_0x5600cd)){
if(delete _0x5f4798[_0x4c2b33],_0x38e97d=_0x38e97d||'toggle'===_0x5600cd,_0x5600cd===(_0x11cfb9?'hide':'show')){
if('show'!==_0x5600cd||!_0xce9444||void 0x0===_0xce9444[_0x4c2b33])continue;
_0x11cfb9=!0x0;

}_0x17cb75[_0x4c2b33]=_0xce9444&&_0xce9444[_0x4c2b33]||_0x2c82ba['style'](_0x3c52a1,_0x4c2b33);

}if(_0xaec19c=!_0x2c82ba['isEmptyObject'](_0x5f4798),_0xaec19c||!_0x2c82ba['isEmptyObject'](_0x17cb75)){
for(_0x4c2b33 in(_0x3208e1&&0x1===_0x3c52a1['nodeType']&&(_0x58890a['overflow']=[_0x48d012['overflow'],_0x48d012['overflowX'],_0x48d012['overflowY']],_0x508080=_0xce9444&&_0xce9444['display'],null==_0x508080&&(_0x508080=_0xf358cc['get'](_0x3c52a1,'display')),_0x2c32ce=_0x2c82ba['css'](_0x3c52a1,'display'),'none'===_0x2c32ce&&(_0x508080?_0x2c32ce=_0x508080:(_0xd8ba21([_0x3c52a1],!0x0),_0x508080=_0x3c52a1['style']['display']||_0x508080,_0x2c32ce=_0x2c82ba['css'](_0x3c52a1,'display'),_0xd8ba21([_0x3c52a1]))),('inline'===_0x2c32ce||'inline-block'===_0x2c32ce&&null!=_0x508080)&&'none'===_0x2c82ba['css'](_0x3c52a1,'float')&&(_0xaec19c||(_0x367b5d['done'](function(){
_0x48d012['display']=_0x508080;

}),null==_0x508080&&(_0x2c32ce=_0x48d012['display'],_0x508080='none'===_0x2c32ce?'':_0x2c32ce)),_0x48d012['display']='inline-block')),_0x58890a['overflow']&&(_0x48d012['overflow']='hidden',_0x367b5d['always'](function(){
_0x48d012['overflow']=_0x58890a['overflow'][0x0],_0x48d012['overflowX']=_0x58890a['overflow'][0x1],_0x48d012['overflowY']=_0x58890a['overflow'][0x2];

})),_0xaec19c=!0x1,_0x17cb75))_0xaec19c||(_0xce9444?'hidden'in _0xce9444&&(_0x11cfb9=_0xce9444['hidden']):_0xce9444=_0xf358cc['access'](_0x3c52a1,'fxshow',{
'display':_0x508080
}),_0x38e97d&&(_0xce9444['hidden']=!_0x11cfb9),_0x11cfb9&&_0xd8ba21([_0x3c52a1],!0x0),_0x367b5d['done'](function(){
_0x11cfb9||_0xd8ba21([_0x3c52a1]),_0xf358cc['remove'](_0x3c52a1,'fxshow');
for(_0x4c2b33 in _0x17cb75)_0x2c82ba['style'](_0x3c52a1,_0x4c2b33,_0x17cb75[_0x4c2b33]);

})),_0xaec19c=_0x2e6fdd(_0x11cfb9?_0xce9444[_0x4c2b33]:0x0,_0x4c2b33,_0x367b5d),_0x4c2b33 in _0xce9444||(_0xce9444[_0x4c2b33]=_0xaec19c['start'],_0x11cfb9&&(_0xaec19c['end']=_0xaec19c['start'],_0xaec19c['start']=0x0));

}
}],'prefilter':function(_0x5cc916,_0x3be1bb){
_0x3be1bb?_0x1eb124['prefilters']['unshift'](_0x5cc916):_0x1eb124['prefilters']['push'](_0x5cc916);

}
}),_0x2c82ba['speed']=function(_0x2e0930,_0x1d656f,_0x8db496){
var _0x36f28b=_0x2e0930&&'object'==typeof _0x2e0930?_0x2c82ba['extend']({

},_0x2e0930):{
'complete':_0x8db496||!_0x8db496&&_0x1d656f||_0x2c82ba['isFunction'](_0x2e0930)&&_0x2e0930,'duration':_0x2e0930,'easing':_0x8db496&&_0x1d656f||_0x1d656f&&!_0x2c82ba['isFunction'](_0x1d656f)&&_0x1d656f
};
return _0x2c82ba['fx']['off']?_0x36f28b['duration']=0x0:'number'!=typeof _0x36f28b['duration']&&(_0x36f28b['duration']in _0x2c82ba['fx']['speeds']?_0x36f28b['duration']=_0x2c82ba['fx']['speeds'][_0x36f28b['duration']]:_0x36f28b['duration']=_0x2c82ba['fx']['speeds']['_default']),null!=_0x36f28b['queue']&&!0x0!==_0x36f28b['queue']||(_0x36f28b['queue']='fx'),_0x36f28b['old']=_0x36f28b['complete'],_0x36f28b['complete']=function(){
_0x2c82ba['isFunction'](_0x36f28b['old'])&&_0x36f28b['old']['call'](this),_0x36f28b['queue']&&_0x2c82ba['dequeue'](this,_0x36f28b['queue']);

},_0x36f28b;

},_0x2c82ba['fn']['extend']({
'fadeTo':function(_0x399cd3,_0x375cd3,_0x4c937c,_0x285b4a){
return this['filter'](_0x139032)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x375cd3
},_0x399cd3,_0x4c937c,_0x285b4a);

},'animate':function(_0x24584a,_0x5ebb61,_0x295c2b,_0x440a39){
var _0x39b472=_0x2c82ba['isEmptyObject'](_0x24584a),_0xcd4647=_0x2c82ba['speed'](_0x5ebb61,_0x295c2b,_0x440a39);
return _0x5ebb61=function(){
var _0x1b3e98=_0x1eb124(this,_0x2c82ba['extend']({

},_0x24584a),_0xcd4647);
(_0x39b472||_0xf358cc['get'](this,'finish'))&&_0x1b3e98['stop'](!0x0);

},(_0x5ebb61['finish']=_0x5ebb61,_0x39b472||!0x1===_0xcd4647['queue']?this['each'](_0x5ebb61):this['queue'](_0xcd4647['queue'],_0x5ebb61));

},'stop':function(_0x247908,_0x47e0eb,_0x278dce){
var _0x1a4bfe=function(_0xf87764){
var _0x520cca=_0xf87764['stop'];
delete _0xf87764['stop'],_0x520cca(_0x278dce);

};
return'string'!=typeof _0x247908&&(_0x278dce=_0x47e0eb,_0x47e0eb=_0x247908,_0x247908=void 0x0),_0x47e0eb&&!0x1!==_0x247908&&this['queue'](_0x247908||'fx',[]),this['each'](function(){
var _0x1ed08c=!0x0,_0x4350aa=null!=_0x247908&&_0x247908+'queueHooks',_0x12fea9=_0x2c82ba['timers'],_0xd97214=_0xf358cc['get'](this);
if(_0x4350aa)_0xd97214[_0x4350aa]&&_0xd97214[_0x4350aa]['stop']&&_0x1a4bfe(_0xd97214[_0x4350aa]);
else{
for(_0x4350aa in _0xd97214)_0xd97214[_0x4350aa]&&_0xd97214[_0x4350aa]['stop']&&_0x46d203['test'](_0x4350aa)&&_0x1a4bfe(_0xd97214[_0x4350aa]);

}for(_0x4350aa=_0x12fea9['length'];
_0x4350aa--;
)_0x12fea9[_0x4350aa]['elem']!==this||null!=_0x247908&&_0x12fea9[_0x4350aa]['queue']!==_0x247908||(_0x12fea9[_0x4350aa]['anim']['stop'](_0x278dce),_0x1ed08c=!0x1,_0x12fea9['splice'](_0x4350aa,0x1));
!_0x1ed08c&&_0x278dce||_0x2c82ba['dequeue'](this,_0x247908);

});

},'finish':function(_0x4f5c85){
return!0x1!==_0x4f5c85&&(_0x4f5c85=_0x4f5c85||'fx'),this['each'](function(){
var _0x5d9ff5,_0x4ef79d=_0xf358cc['get'](this),_0x5bc963=_0x4ef79d[_0x4f5c85+'queue'];
_0x5d9ff5=_0x4ef79d[_0x4f5c85+'queueHooks'];
var _0x123230=_0x2c82ba['timers'],_0x499423=_0x5bc963?_0x5bc963['length']:0x0;
_0x4ef79d['finish']=!0x0,_0x2c82ba['queue'](this,_0x4f5c85,[]),_0x5d9ff5&&_0x5d9ff5['stop']&&_0x5d9ff5['stop']['call'](this,!0x0);
for(_0x5d9ff5=_0x123230['length'];
_0x5d9ff5--;
)_0x123230[_0x5d9ff5]['elem']===this&&_0x123230[_0x5d9ff5]['queue']===_0x4f5c85&&(_0x123230[_0x5d9ff5]['anim']['stop'](!0x0),_0x123230['splice'](_0x5d9ff5,0x1));
for(_0x5d9ff5=0x0;
_0x5d9ff5<_0x499423;
_0x5d9ff5++)_0x5bc963[_0x5d9ff5]&&_0x5bc963[_0x5d9ff5]['finish']&&_0x5bc963[_0x5d9ff5]['finish']['call'](this);
delete _0x4ef79d['finish'];

});

}
}),_0x2c82ba['each'](['toggle','show','hide'],function(_0x41ca09,_0x5c1252){
var _0x5a4280=_0x2c82ba['fn'][_0x5c1252];
_0x2c82ba['fn'][_0x5c1252]=function(_0xafd38,_0x1a5da8,_0x4c4593){
return null==_0xafd38||'boolean'==typeof _0xafd38?_0x5a4280['apply'](this,arguments):this['animate'](_0x5dab3a(_0x5c1252,!0x0),_0xafd38,_0x1a5da8,_0x4c4593);

};

}),_0x2c82ba['each']({
'slideDown':_0x5dab3a('show'),'slideUp':_0x5dab3a('hide'),'slideToggle':_0x5dab3a('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x4e8b5e,_0x208c07){
_0x2c82ba['fn'][_0x4e8b5e]=function(_0xde0ab5,_0x6ba9f7,_0x4929f7){
return this['animate'](_0x208c07,_0xde0ab5,_0x6ba9f7,_0x4929f7);

};

}),_0x2c82ba['timers']=[],_0x2c82ba['fx']['tick']=function(){
var _0x43aa86,_0x4e3aa7=0x0,_0x34460d=_0x2c82ba['timers'];
for(_0x3569ef=_0x2c82ba['now']();
_0x4e3aa7<_0x34460d['length'];
_0x4e3aa7++)_0x43aa86=_0x34460d[_0x4e3aa7],_0x43aa86()||_0x34460d[_0x4e3aa7]!==_0x43aa86||_0x34460d['splice'](_0x4e3aa7--,0x1);
_0x34460d['length']||_0x2c82ba['fx']['stop'](),_0x3569ef=void 0x0;

},_0x2c82ba['fx']['timer']=function(_0x4c8664){
_0x2c82ba['timers']['push'](_0x4c8664),_0x2c82ba['fx']['start']();

},_0x2c82ba['fx']['interval']=0xd,_0x2c82ba['fx']['start']=function(){
_0x4f45a5||(_0x4f45a5=!0x0,_0x1ea071());

},_0x2c82ba['fx']['stop']=function(){
_0x4f45a5=null;

},_0x2c82ba['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x2c82ba['fn']['delay']=function(_0x65dbe9,_0x187dec){
return _0x65dbe9=_0x2c82ba['fx']?_0x2c82ba['fx']['speeds'][_0x65dbe9]||_0x65dbe9:_0x65dbe9,_0x187dec=_0x187dec||'fx',this['queue'](_0x187dec,function(_0x4ce770,_0x272797){
var _0x6255a1=_0x36fa95['setTimeout'](_0x4ce770,_0x65dbe9);
_0x272797['stop']=function(){
_0x36fa95['clearTimeout'](_0x6255a1);

};

});

};
var _0x7c8ad1=_0x23b071['createElement']('input'),_0x3a1f5d=_0x23b071['createElement']('select')['appendChild'](_0x23b071['createElement']('option'));
_0x7c8ad1['type']='checkbox',_0x6785f3['checkOn']=''!==_0x7c8ad1['value'],_0x6785f3['optSelected']=_0x3a1f5d['selected'],_0x7c8ad1=_0x23b071['createElement']('input'),_0x7c8ad1['value']='t',_0x7c8ad1['type']='radio',_0x6785f3['radioValue']='t'===_0x7c8ad1['value'];
var _0x453fd5,_0xf8be93=_0x2c82ba['expr']['attrHandle'];
_0x2c82ba['fn']['extend']({
'attr':function(_0xe8bee5,_0x107f6e){
return _0x53fb87(this,_0x2c82ba['attr'],_0xe8bee5,_0x107f6e,0x1<arguments['length']);

},'removeAttr':function(_0x4c01b1){
return this['each'](function(){
_0x2c82ba['removeAttr'](this,_0x4c01b1);

});

}
}),_0x2c82ba['extend']({
'attr':function(_0x1f748e,_0x1aad26,_0x5df3a7){
var _0x1fbee4,_0xd918ce,_0x352516=_0x1f748e['nodeType'];
if(0x3!==_0x352516&&0x8!==_0x352516&&0x2!==_0x352516)return'undefined'==typeof _0x1f748e['getAttribute']?_0x2c82ba['prop'](_0x1f748e,_0x1aad26,_0x5df3a7):(0x1===_0x352516&&_0x2c82ba['isXMLDoc'](_0x1f748e)||(_0xd918ce=_0x2c82ba['attrHooks'][_0x1aad26['toLowerCase']()]||(_0x2c82ba['expr']['match']['bool']['test'](_0x1aad26)?_0x453fd5:void 0x0)),void 0x0!==_0x5df3a7?null===_0x5df3a7?void _0x2c82ba['removeAttr'](_0x1f748e,_0x1aad26):_0xd918ce&&'set'in _0xd918ce&&void 0x0!==(_0x1fbee4=_0xd918ce['set'](_0x1f748e,_0x5df3a7,_0x1aad26))?_0x1fbee4:(_0x1f748e['setAttribute'](_0x1aad26,_0x5df3a7+''),_0x5df3a7):_0xd918ce&&'get'in _0xd918ce&&null!==(_0x1fbee4=_0xd918ce['get'](_0x1f748e,_0x1aad26))?_0x1fbee4:(_0x1fbee4=_0x2c82ba['find']['attr'](_0x1f748e,_0x1aad26),null==_0x1fbee4?void 0x0:_0x1fbee4));

},'attrHooks':{
'type':{
'set':function(_0x7e339a,_0x28b253){
if(!_0x6785f3['radioValue']&&'radio'===_0x28b253&&_0x209d85(_0x7e339a,'input')){
var _0x478f62=_0x7e339a['value'];
return _0x7e339a['setAttribute']('type',_0x28b253),_0x478f62&&(_0x7e339a['value']=_0x478f62),_0x28b253;

}
}
}
},'removeAttr':function(_0x1131b5,_0x51e816){
var _0xbea31,_0x445431=0x0,_0x5d734c=_0x51e816&&_0x51e816['match'](_0x3d1073);
if(_0x5d734c&&0x1===_0x1131b5['nodeType']){
for(;
_0xbea31=_0x5d734c[_0x445431++];
)_0x1131b5['removeAttribute'](_0xbea31);

}
}
}),_0x453fd5={
'set':function(_0x392056,_0x35f858,_0x5b00c1){
return!0x1===_0x35f858?_0x2c82ba['removeAttr'](_0x392056,_0x5b00c1):_0x392056['setAttribute'](_0x5b00c1,_0x5b00c1),_0x5b00c1;

}
},_0x2c82ba['each'](_0x2c82ba['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2220be,_0xe0659e){
var _0x4105e9=_0xf8be93[_0xe0659e]||_0x2c82ba['find']['attr'];
_0xf8be93[_0xe0659e]=function(_0x1bdd19,_0x31f7cf,_0x3b25ec){
var _0x1ae906,_0x195454,_0x474537=_0x31f7cf['toLowerCase']();
return _0x3b25ec||(_0x195454=_0xf8be93[_0x474537],_0xf8be93[_0x474537]=_0x1ae906,_0x1ae906=null!=_0x4105e9(_0x1bdd19,_0x31f7cf,_0x3b25ec)?_0x474537:null,_0xf8be93[_0x474537]=_0x195454),_0x1ae906;

};

});
var _0x2ae48d=/^(?:input|select|textarea|button)$/i,_0x3d70f3=/^(?:a|area)$/i;
_0x2c82ba['fn']['extend']({
'prop':function(_0x556d83,_0x211278){
return _0x53fb87(this,_0x2c82ba['prop'],_0x556d83,_0x211278,0x1<arguments['length']);

},'removeProp':function(_0x270ad1){
return this['each'](function(){
delete this[_0x2c82ba['propFix'][_0x270ad1]||_0x270ad1];

});

}
}),_0x2c82ba['extend']({
'prop':function(_0x5223d8,_0x277f2b,_0x2273b8){
var _0xa87a76,_0x430be9,_0x2c43f1=_0x5223d8['nodeType'];
if(0x3!==_0x2c43f1&&0x8!==_0x2c43f1&&0x2!==_0x2c43f1)return 0x1===_0x2c43f1&&_0x2c82ba['isXMLDoc'](_0x5223d8)||(_0x277f2b=_0x2c82ba['propFix'][_0x277f2b]||_0x277f2b,_0x430be9=_0x2c82ba['propHooks'][_0x277f2b]),void 0x0!==_0x2273b8?_0x430be9&&'set'in _0x430be9&&void 0x0!==(_0xa87a76=_0x430be9['set'](_0x5223d8,_0x2273b8,_0x277f2b))?_0xa87a76:_0x5223d8[_0x277f2b]=_0x2273b8:_0x430be9&&'get'in _0x430be9&&null!==(_0xa87a76=_0x430be9['get'](_0x5223d8,_0x277f2b))?_0xa87a76:_0x5223d8[_0x277f2b];

},'propHooks':{
'tabIndex':{
'get':function(_0x59c4cb){
var _0x23014f=_0x2c82ba['find']['attr'](_0x59c4cb,'tabindex');
return _0x23014f?parseInt(_0x23014f,0xa):_0x2ae48d['test'](_0x59c4cb['nodeName'])||_0x3d70f3['test'](_0x59c4cb['nodeName'])&&_0x59c4cb['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x6785f3['optSelected']||(_0x2c82ba['propHooks']['selected']={
'get':function(_0x379b22){
return _0x379b22=_0x379b22['parentNode'],(_0x379b22&&_0x379b22['parentNode']&&_0x379b22['parentNode']['selectedIndex'],null);

},'set':function(_0x58e4eb){
_0x58e4eb=_0x58e4eb['parentNode'],_0x58e4eb&&(_0x58e4eb['selectedIndex'],_0x58e4eb['parentNode']&&_0x58e4eb['parentNode']['selectedIndex']);

}
}),_0x2c82ba['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x2c82ba['propFix'][this['toLowerCase']()]=this;

}),_0x2c82ba['fn']['extend']({
'addClass':function(_0x19b7a3){
var _0xbd2af1,_0x1994f1,_0x5d9627,_0x5a3c9c,_0x16dba1,_0x43356a,_0xab0549=0x0;
if(_0x2c82ba['isFunction'](_0x19b7a3))return this['each'](function(_0x522bd9){
_0x2c82ba(this)['addClass'](_0x19b7a3['call'](this,_0x522bd9,_0x8bfe39(this)));

});
if('string'==typeof _0x19b7a3&&_0x19b7a3){
for(_0xbd2af1=_0x19b7a3['match'](_0x3d1073)||[];
_0x1994f1=this[_0xab0549++];
)if(_0x5a3c9c=_0x8bfe39(_0x1994f1),_0x5d9627=0x1===_0x1994f1['nodeType']&&'\x20'+_0x51227e(_0x5a3c9c)+'\x20'){
for(_0x43356a=0x0;
_0x16dba1=_0xbd2af1[_0x43356a++];
)0x0>_0x5d9627['indexOf']('\x20'+_0x16dba1+'\x20')&&(_0x5d9627+=_0x16dba1+'\x20');
_0x5d9627=_0x51227e(_0x5d9627),_0x5a3c9c!==_0x5d9627&&_0x1994f1['setAttribute']('class',_0x5d9627);

}
}return this;

},'removeClass':function(_0x30edff){
var _0x298ba3,_0x422c0d,_0x34c994,_0x1b573f,_0x2d553e,_0x29bb40,_0x4012c0=0x0;
if(_0x2c82ba['isFunction'](_0x30edff))return this['each'](function(_0x3fa974){
_0x2c82ba(this)['removeClass'](_0x30edff['call'](this,_0x3fa974,_0x8bfe39(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x30edff&&_0x30edff){
for(_0x298ba3=_0x30edff['match'](_0x3d1073)||[];
_0x422c0d=this[_0x4012c0++];
)if(_0x1b573f=_0x8bfe39(_0x422c0d),_0x34c994=0x1===_0x422c0d['nodeType']&&'\x20'+_0x51227e(_0x1b573f)+'\x20'){
for(_0x29bb40=0x0;
_0x2d553e=_0x298ba3[_0x29bb40++];
)for(;
-0x1<_0x34c994['indexOf']('\x20'+_0x2d553e+'\x20');
)_0x34c994=_0x34c994['replace']('\x20'+_0x2d553e+'\x20','\x20');
_0x34c994=_0x51227e(_0x34c994),_0x1b573f!==_0x34c994&&_0x422c0d['setAttribute']('class',_0x34c994);

}
}return this;

},'toggleClass':function(_0x5f015a,_0x56aa75){
var _0x341079=typeof _0x5f015a;
return'boolean'==typeof _0x56aa75&&'string'===_0x341079?_0x56aa75?this['addClass'](_0x5f015a):this['removeClass'](_0x5f015a):_0x2c82ba['isFunction'](_0x5f015a)?this['each'](function(_0x3fcd75){
_0x2c82ba(this)['toggleClass'](_0x5f015a['call'](this,_0x3fcd75,_0x8bfe39(this),_0x56aa75),_0x56aa75);

}):this['each'](function(){
var _0x2e52c1,_0x412ec6,_0x3ebcf5,_0x1ea219;
if('string'===_0x341079){
_0x412ec6=0x0,_0x3ebcf5=_0x2c82ba(this);
for(_0x1ea219=_0x5f015a['match'](_0x3d1073)||[];
_0x2e52c1=_0x1ea219[_0x412ec6++];
)_0x3ebcf5['hasClass'](_0x2e52c1)?_0x3ebcf5['removeClass'](_0x2e52c1):_0x3ebcf5['addClass'](_0x2e52c1);

}else void 0x0!==_0x5f015a&&'boolean'!==_0x341079||(_0x2e52c1=_0x8bfe39(this),_0x2e52c1&&_0xf358cc['set'](this,'__className__',_0x2e52c1),this['setAttribute']&&this['setAttribute']('class',_0x2e52c1||!0x1===_0x5f015a?'':_0xf358cc['get'](this,'__className__')||''));

});

},'hasClass':function(_0x30f73d){
var _0x3f5937,_0x51af76=0x0;
for(_0x30f73d='\x20'+_0x30f73d+'\x20';
_0x3f5937=this[_0x51af76++];
)if(0x1===_0x3f5937['nodeType']&&-0x1<('\x20'+_0x51227e(_0x8bfe39(_0x3f5937))+'\x20')['indexOf'](_0x30f73d))return!0x0;
return!0x1;

}
});
var _0x5f1185=/\r/g;
_0x2c82ba['fn']['extend']({
'val':function(_0x43307d){
var _0x556719,_0x41aedf,_0x6f37f4,_0x3df216=this[0x0];
if(arguments['length'])return _0x6f37f4=_0x2c82ba['isFunction'](_0x43307d),this['each'](function(_0x2adeb9){
var _0x2e1b85;
0x1===this['nodeType']&&(_0x2e1b85=_0x6f37f4?_0x43307d['call'](this,_0x2adeb9,_0x2c82ba(this)['val']()):_0x43307d,null==_0x2e1b85?_0x2e1b85='':'number'==typeof _0x2e1b85?_0x2e1b85+='':Array['isArray'](_0x2e1b85)&&(_0x2e1b85=_0x2c82ba['map'](_0x2e1b85,function(_0x317758){
return null==_0x317758?'':_0x317758+'';

})),_0x556719=_0x2c82ba['valHooks'][this['type']]||_0x2c82ba['valHooks'][this['nodeName']['toLowerCase']()],_0x556719&&'set'in _0x556719&&void 0x0!==_0x556719['set'](this,_0x2e1b85,'value')||(this['value']=_0x2e1b85));

});
if(_0x3df216)return _0x556719=_0x2c82ba['valHooks'][_0x3df216['type']]||_0x2c82ba['valHooks'][_0x3df216['nodeName']['toLowerCase']()],_0x556719&&'get'in _0x556719&&void 0x0!==(_0x41aedf=_0x556719['get'](_0x3df216,'value'))?_0x41aedf:(_0x41aedf=_0x3df216['value'],'string'==typeof _0x41aedf?_0x41aedf['replace'](_0x5f1185,''):null==_0x41aedf?'':_0x41aedf);

}
}),_0x2c82ba['extend']({
'valHooks':{
'option':{
'get':function(_0x4ee423){
var _0x1fd887=_0x2c82ba['find']['attr'](_0x4ee423,'value');
return null!=_0x1fd887?_0x1fd887:_0x51227e(_0x2c82ba['text'](_0x4ee423));

}
},'select':{
'get':function(_0x58d0fe){
var _0x5d3144,_0x2506f8,_0x37f207=_0x58d0fe['options'],_0x1f0435=_0x58d0fe['selectedIndex'],_0x5ac376='select-one'===_0x58d0fe['type'],_0x15f269=_0x5ac376?null:[],_0x2c2d0c=_0x5ac376?_0x1f0435+0x1:_0x37f207['length'];
for(_0x2506f8=0x0>_0x1f0435?_0x2c2d0c:_0x5ac376?_0x1f0435:0x0;
_0x2506f8<_0x2c2d0c;
_0x2506f8++)if(_0x5d3144=_0x37f207[_0x2506f8],(_0x5d3144['selected']||_0x2506f8===_0x1f0435)&&!_0x5d3144['disabled']&&(!_0x5d3144['parentNode']['disabled']||!_0x209d85(_0x5d3144['parentNode'],'optgroup'))){
if(_0x58d0fe=_0x2c82ba(_0x5d3144)['val'](),_0x5ac376)return _0x58d0fe;
_0x15f269['push'](_0x58d0fe);

}return _0x15f269;

},'set':function(_0x1089b3,_0xe87cd4){
for(var _0x4bb8d4,_0x603c23,_0x24a244=_0x1089b3['options'],_0x573363=_0x2c82ba['makeArray'](_0xe87cd4),_0x796266=_0x24a244['length'];
_0x796266--;
)_0x603c23=_0x24a244[_0x796266],(_0x603c23['selected']=-0x1<_0x2c82ba['inArray'](_0x2c82ba['valHooks']['option']['get'](_0x603c23),_0x573363))&&(_0x4bb8d4=!0x0);
return _0x4bb8d4||(_0x1089b3['selectedIndex']=-0x1),_0x573363;

}
}
}
}),_0x2c82ba['each'](['radio','checkbox'],function(){
_0x2c82ba['valHooks'][this]={
'set':function(_0x239a43,_0x4bcfac){
if(Array['isArray'](_0x4bcfac))return _0x239a43['checked']=-0x1<_0x2c82ba['inArray'](_0x2c82ba(_0x239a43)['val'](),_0x4bcfac);

}
},_0x6785f3['checkOn']||(_0x2c82ba['valHooks'][this]['get']=function(_0x364b30){
return null===_0x364b30['getAttribute']('value')?'on':_0x364b30['value'];

});

});
var _0x433605=/^(?:focusinfocus|focusoutblur)$/;
_0x2c82ba['extend'](_0x2c82ba['event'],{
'trigger':function(_0x40a91a,_0x12aeb3,_0x2d4763,_0x335384){
var _0x1e0734,_0x228900,_0xa5429b,_0x1fba37,_0x33e4be,_0x3d11a7,_0x3adff2,_0x1c0ff9=[_0x2d4763||_0x23b071],_0x1a13b7=_0x4cd36a['call'](_0x40a91a,'type')?_0x40a91a['type']:_0x40a91a;
_0x1e0734=_0x4cd36a['call'](_0x40a91a,'namespace')?_0x40a91a['namespace']['split']('.'):[];
if(_0x228900=_0xa5429b=_0x2d4763=_0x2d4763||_0x23b071,0x3!==_0x2d4763['nodeType']&&0x8!==_0x2d4763['nodeType']&&!_0x433605['test'](_0x1a13b7+_0x2c82ba['event']['triggered'])&&(-0x1<_0x1a13b7['indexOf']('.')&&(_0x1e0734=_0x1a13b7['split']('.'),_0x1a13b7=_0x1e0734['shift'](),_0x1e0734['sort']()),_0x33e4be=0x0>_0x1a13b7['indexOf'](':')&&'on'+_0x1a13b7,_0x40a91a=_0x40a91a[_0x2c82ba['expando']]?_0x40a91a:new _0x2c82ba['Event'](_0x1a13b7,'object'==typeof _0x40a91a&&_0x40a91a),_0x40a91a['isTrigger']=_0x335384?0x2:0x3,_0x40a91a['namespace']=_0x1e0734['join']('.'),_0x40a91a['rnamespace']=_0x40a91a['namespace']?RegExp('(^|\x5c.)'+_0x1e0734['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x40a91a['result']=void 0x0,_0x40a91a['target']||(_0x40a91a['target']=_0x2d4763),_0x12aeb3=null==_0x12aeb3?[_0x40a91a]:_0x2c82ba['makeArray'](_0x12aeb3,[_0x40a91a]),_0x3adff2=_0x2c82ba['event']['special'][_0x1a13b7]||{

},_0x335384||!_0x3adff2['trigger']||!0x1!==_0x3adff2['trigger']['apply'](_0x2d4763,_0x12aeb3))){
if(!_0x335384&&!_0x3adff2['noBubble']&&!_0x2c82ba['isWindow'](_0x2d4763)){
_0x1fba37=_0x3adff2['delegateType']||_0x1a13b7;
for(_0x433605['test'](_0x1fba37+_0x1a13b7)||(_0x228900=_0x228900['parentNode']);
_0x228900;
_0x228900=_0x228900['parentNode'])_0x1c0ff9['push'](_0x228900),_0xa5429b=_0x228900;
_0xa5429b===(_0x2d4763['ownerDocument']||_0x23b071)&&_0x1c0ff9['push'](_0xa5429b['defaultView']||_0xa5429b['parentWindow']||_0x36fa95);

}for(_0x1e0734=0x0;
(_0x228900=_0x1c0ff9[_0x1e0734++])&&!_0x40a91a['isPropagationStopped']();
)_0x40a91a['type']=0x1<_0x1e0734?_0x1fba37:_0x3adff2['bindType']||_0x1a13b7,(_0x3d11a7=(_0xf358cc['get'](_0x228900,'events')||{

})[_0x40a91a['type']]&&_0xf358cc['get'](_0x228900,'handle'))&&_0x3d11a7['apply'](_0x228900,_0x12aeb3),(_0x3d11a7=_0x33e4be&&_0x228900[_0x33e4be])&&_0x3d11a7['apply']&&_0x4ede7e(_0x228900)&&(_0x40a91a['result']=_0x3d11a7['apply'](_0x228900,_0x12aeb3),!0x1===_0x40a91a['result']&&_0x40a91a['preventDefault']());
return _0x40a91a['type']=_0x1a13b7,_0x335384||_0x40a91a['isDefaultPrevented']()||_0x3adff2['_default']&&!0x1!==_0x3adff2['_default']['apply'](_0x1c0ff9['pop'](),_0x12aeb3)||!_0x4ede7e(_0x2d4763)||_0x33e4be&&_0x2c82ba['isFunction'](_0x2d4763[_0x1a13b7])&&!_0x2c82ba['isWindow'](_0x2d4763)&&(_0xa5429b=_0x2d4763[_0x33e4be],_0xa5429b&&(_0x2d4763[_0x33e4be]=null),_0x2c82ba['event']['triggered']=_0x1a13b7,_0x2d4763[_0x1a13b7](),_0x2c82ba['event']['triggered']=void 0x0,_0xa5429b&&(_0x2d4763[_0x33e4be]=_0xa5429b)),_0x40a91a['result'];

}
},'simulate':function(_0x4c9688,_0x1eb0ab,_0x35670e){
_0x4c9688=_0x2c82ba['extend'](new _0x2c82ba['Event'](),_0x35670e,{
'type':_0x4c9688,'isSimulated':!0x0
}),_0x2c82ba['event']['trigger'](_0x4c9688,null,_0x1eb0ab);

}
}),_0x2c82ba['fn']['extend']({
'trigger':function(_0x482a4f,_0x54d7d8){
return this['each'](function(){
_0x2c82ba['event']['trigger'](_0x482a4f,_0x54d7d8,this);

});

},'triggerHandler':function(_0x4ae2a2,_0x54fb60){
var _0x4295ef=this[0x0];
if(_0x4295ef)return _0x2c82ba['event']['trigger'](_0x4ae2a2,_0x54fb60,_0x4295ef,!0x0);

}
}),_0x2c82ba['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x4abf6e,_0x3cc906){
_0x2c82ba['fn'][_0x3cc906]=function(_0x2787d7,_0x461548){
return 0x0<arguments['length']?this['on'](_0x3cc906,null,_0x2787d7,_0x461548):this['trigger'](_0x3cc906);

};

}),_0x2c82ba['fn']['extend']({
'hover':function(_0x406ccd,_0x488f84){
return this['mouseenter'](_0x406ccd)['mouseleave'](_0x488f84||_0x406ccd);

}
}),_0x6785f3['focusin']='onfocusin'in _0x36fa95,_0x6785f3['focusin']||_0x2c82ba['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1bb09f,_0x3cf19d){
var _0x1b0264=function(_0x4b9eeb){
_0x2c82ba['event']['simulate'](_0x3cf19d,_0x4b9eeb['target'],_0x2c82ba['event']['fix'](_0x4b9eeb));

};
_0x2c82ba['event']['special'][_0x3cf19d]={
'setup':function(){
var _0x858012=this['ownerDocument']||this,_0x45701c=_0xf358cc['access'](_0x858012,_0x3cf19d);
_0x45701c||_0x858012['addEventListener'](_0x1bb09f,_0x1b0264,!0x0),_0xf358cc['access'](_0x858012,_0x3cf19d,(_0x45701c||0x0)+0x1);

},'teardown':function(){
var _0x2187cb=this['ownerDocument']||this,_0x3a6370=_0xf358cc['access'](_0x2187cb,_0x3cf19d)-0x1;
_0x3a6370?_0xf358cc['access'](_0x2187cb,_0x3cf19d,_0x3a6370):(_0x2187cb['removeEventListener'](_0x1bb09f,_0x1b0264,!0x0),_0xf358cc['remove'](_0x2187cb,_0x3cf19d));

}
};

});
var _0x560a05=_0x36fa95['location'],_0x40be2c=_0x2c82ba['now'](),_0x328b09=/\?/;
_0x2c82ba['parseXML']=function(_0x35be4e){
var _0x29d2d6;
if(!_0x35be4e||'string'!=typeof _0x35be4e)return null;
try{
_0x29d2d6=new _0x36fa95['DOMParser']()['parseFromString'](_0x35be4e,'text/xml');

}catch(_0x47fdc7){
_0x29d2d6=void 0x0;

}return _0x29d2d6&&!_0x29d2d6['getElementsByTagName']('parsererror')['length']||_0x2c82ba['error']('Invalid\x20XML:\x20'+_0x35be4e),_0x29d2d6;

};
var _0x43bed2=/\[\]$/,_0x4f6239=/\r?\n/g,_0x465c4d=/^(?:submit|button|image|reset|file)$/i,_0xe89a2d=/^(?:input|select|textarea|keygen)/i;
_0x2c82ba['param']=function(_0x64c52f,_0x1db058){
var _0x24bd59,_0x18aa93=[],_0x153e9d=function(_0xd1cbc1,_0x13ea85){
var _0xd100e4=_0x2c82ba['isFunction'](_0x13ea85)?_0x13ea85():_0x13ea85;
_0x18aa93[_0x18aa93['length']]=encodeURIComponent(_0xd1cbc1)+'='+encodeURIComponent(null==_0xd100e4?'':_0xd100e4);

};
if(Array['isArray'](_0x64c52f)||_0x64c52f['jquery']&&!_0x2c82ba['isPlainObject'](_0x64c52f))_0x2c82ba['each'](_0x64c52f,function(){
_0x153e9d(this['name'],this['value']);

});
else{
for(_0x24bd59 in _0x64c52f)_0x30fe25(_0x24bd59,_0x64c52f[_0x24bd59],_0x1db058,_0x153e9d);

}return _0x18aa93['join']('&');

},_0x2c82ba['fn']['extend']({
'serialize':function(){
return _0x2c82ba['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x5d04b3=_0x2c82ba['prop'](this,'elements');
return _0x5d04b3?_0x2c82ba['makeArray'](_0x5d04b3):this;

})['filter'](function(){
var _0x55317b=this['type'];
return this['name']&&!_0x2c82ba(this)['is'](':disabled')&&_0xe89a2d['test'](this['nodeName'])&&!_0x465c4d['test'](_0x55317b)&&(this['checked']||!_0xdbc873['test'](_0x55317b));

})['map'](function(_0x299799,_0x4aeddf){
var _0x2bf8cd=_0x2c82ba(this)['val']();
return null==_0x2bf8cd?null:Array['isArray'](_0x2bf8cd)?_0x2c82ba['map'](_0x2bf8cd,function(_0xd9f6a7){
return{
'name':_0x4aeddf['name'],'value':_0xd9f6a7['replace'](_0x4f6239,'\x0d\x0a')
};

}):{
'name':_0x4aeddf['name'],'value':_0x2bf8cd['replace'](_0x4f6239,'\x0d\x0a')
};

})['get']();

}
});
var _0x574c3a=/%20/g,_0x33f596=/#.*$/,_0x18df6f=/([?&])_=[^&]*/,_0x47a136=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4d5620=/^(?:GET|HEAD)$/,_0x31f1a5=/^\/\//,_0x974df6={

},_0x33ff52={

},_0x5c9a5b='*/'['concat']('*'),_0x4bf4dd=_0x23b071['createElement']('a');
_0x4bf4dd['href']=_0x560a05['href'],_0x2c82ba['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x560a05['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x560a05['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5c9a5b,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x2c82ba['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x459c4a,_0x2e55a4){
return _0x2e55a4?_0x4b3ea4(_0x4b3ea4(_0x459c4a,_0x2c82ba['ajaxSettings']),_0x2e55a4):_0x4b3ea4(_0x2c82ba['ajaxSettings'],_0x459c4a);

},'ajaxPrefilter':_0x2bb299(_0x974df6),'ajaxTransport':_0x2bb299(_0x33ff52),'ajax':function(_0xb2d714,_0x2a6ab7){
function _0x5bddc6(_0x1284d1,_0xeed301,_0x423863,_0x2dab7b){
var _0x362cff,_0x391c4b,_0x415d5a,_0x4989e8,_0x46c477=_0xeed301;
if(!_0x43256f){
_0x43256f=!0x0,_0x1e9699&&_0x36fa95['clearTimeout'](_0x1e9699),_0x183d6a=void 0x0,_0xa5bccc=_0x2dab7b||'',_0x46bd99['readyState']=0x0<_0x1284d1?0x4:0x0,_0x2dab7b=0xc8<=_0x1284d1&&0x12c>_0x1284d1||0x130===_0x1284d1;
if(_0x423863){
_0x415d5a=_0x19c083;
for(var _0x2b7d08=_0x46bd99,_0x1fe4d1,_0x7f0d1,_0x4dc1f0,_0xdf2561,_0x1fbb16=_0x415d5a['contents'],_0x538ab0=_0x415d5a['dataTypes'];
'*'===_0x538ab0[0x0];
)_0x538ab0['shift'](),void 0x0===_0x1fe4d1&&(_0x1fe4d1=_0x415d5a['mimeType']||_0x2b7d08['getResponseHeader']('Content-Type'));
if(_0x1fe4d1){
for(_0x7f0d1 in _0x1fbb16)if(_0x1fbb16[_0x7f0d1]&&_0x1fbb16[_0x7f0d1]['test'](_0x1fe4d1)){
_0x538ab0['unshift'](_0x7f0d1);
break;

}
}if(_0x538ab0[0x0]in _0x423863)_0x4dc1f0=_0x538ab0[0x0];
else{
for(_0x7f0d1 in _0x423863){
if(!_0x538ab0[0x0]||_0x415d5a['converters'][_0x7f0d1+'\x20'+_0x538ab0[0x0]]){
_0x4dc1f0=_0x7f0d1;
break;

}_0xdf2561||(_0xdf2561=_0x7f0d1);

}_0x4dc1f0=_0x4dc1f0||_0xdf2561;

}_0x415d5a=_0x423863=_0x4dc1f0?(_0x4dc1f0!==_0x538ab0[0x0]&&_0x538ab0['unshift'](_0x4dc1f0),_0x423863[_0x4dc1f0]):void 0x0;

}var _0x52a23e;
_0x374a37:{
_0x423863=_0x19c083,_0x1fe4d1=_0x415d5a,_0x7f0d1=_0x46bd99,_0x4dc1f0=_0x2dab7b;
var _0x2f2c0c,_0x122767,_0x558df5;
_0x415d5a={

},_0x2b7d08=_0x423863['dataTypes']['slice']();
if(_0x2b7d08[0x1]){
for(_0x2f2c0c in _0x423863['converters'])_0x415d5a[_0x2f2c0c['toLowerCase']()]=_0x423863['converters'][_0x2f2c0c];

}for(_0xdf2561=_0x2b7d08['shift']();
_0xdf2561;
)if(_0x423863['responseFields'][_0xdf2561]&&(_0x7f0d1[_0x423863['responseFields'][_0xdf2561]]=_0x1fe4d1),!_0x558df5&&_0x4dc1f0&&_0x423863['dataFilter']&&(_0x1fe4d1=_0x423863['dataFilter'](_0x1fe4d1,_0x423863['dataType'])),_0x558df5=_0xdf2561,_0xdf2561=_0x2b7d08['shift']()){
if('*'===_0xdf2561)_0xdf2561=_0x558df5;
else{
if('*'!==_0x558df5&&_0x558df5!==_0xdf2561){
if(_0x2f2c0c=_0x415d5a[_0x558df5+'\x20'+_0xdf2561]||_0x415d5a['*\x20'+_0xdf2561],!_0x2f2c0c){
for(_0x52a23e in _0x415d5a)if(_0x122767=_0x52a23e['split']('\x20'),_0x122767[0x1]===_0xdf2561&&(_0x2f2c0c=_0x415d5a[_0x558df5+'\x20'+_0x122767[0x0]]||_0x415d5a['*\x20'+_0x122767[0x0]])){
!0x0===_0x2f2c0c?_0x2f2c0c=_0x415d5a[_0x52a23e]:!0x0!==_0x415d5a[_0x52a23e]&&(_0xdf2561=_0x122767[0x0],_0x2b7d08['unshift'](_0x122767[0x1]));
break;

}
}if(!0x0!==_0x2f2c0c){
if(_0x2f2c0c&&_0x423863['throws'])_0x1fe4d1=_0x2f2c0c(_0x1fe4d1);
else try{
_0x1fe4d1=_0x2f2c0c(_0x1fe4d1);

}catch(_0x55078e){
_0x52a23e={
'state':'parsererror','error':_0x2f2c0c?_0x55078e:'No\x20conversion\x20from\x20'+_0x558df5+'\x20to\x20'+_0xdf2561
};
break _0x374a37;

}
}
}
}
}_0x52a23e={
'state':'success','data':_0x1fe4d1
};

}_0x415d5a=_0x52a23e,_0x2dab7b?(_0x19c083['ifModified']&&(_0x4989e8=_0x46bd99['getResponseHeader']('Last-Modified'),_0x4989e8&&(_0x2c82ba['lastModified'][_0x4126c4]=_0x4989e8),_0x4989e8=_0x46bd99['getResponseHeader']('etag'),_0x4989e8&&(_0x2c82ba['etag'][_0x4126c4]=_0x4989e8)),0xcc===_0x1284d1||'HEAD'===_0x19c083['type']?_0x46c477='nocontent':0x130===_0x1284d1?_0x46c477='notmodified':(_0x46c477=_0x415d5a['state'],_0x362cff=_0x415d5a['data'],_0x391c4b=_0x415d5a['error'],_0x2dab7b=!_0x391c4b)):(_0x391c4b=_0x46c477,!_0x1284d1&&_0x46c477||(_0x46c477='error',0x0>_0x1284d1&&(_0x1284d1=0x0))),_0x46bd99['status']=_0x1284d1,_0x46bd99['statusText']=(_0xeed301||_0x46c477)+'',_0x2dab7b?_0x2679d8['resolveWith'](_0x20b369,[_0x362cff,_0x46c477,_0x46bd99]):_0x2679d8['rejectWith'](_0x20b369,[_0x46bd99,_0x46c477,_0x391c4b]),_0x46bd99['statusCode'](_0x40739),_0x40739=void 0x0,_0x441239&&_0x2c67e3['trigger'](_0x2dab7b?'ajaxSuccess':'ajaxError',[_0x46bd99,_0x19c083,_0x2dab7b?_0x362cff:_0x391c4b]),_0x4d2cc7['fireWith'](_0x20b369,[_0x46bd99,_0x46c477]),_0x441239&&(_0x2c67e3['trigger']('ajaxComplete',[_0x46bd99,_0x19c083]),--_0x2c82ba['active']||_0x2c82ba['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0xb2d714&&(_0x2a6ab7=_0xb2d714,_0xb2d714=void 0x0),_0x2a6ab7=_0x2a6ab7||{

};
var _0x183d6a,_0x4126c4,_0xa5bccc,_0xcf5c74,_0x1e9699,_0x2d0885,_0x43256f,_0x441239,_0x11078c,_0x4edb22,_0x19c083=_0x2c82ba['ajaxSetup']({

},_0x2a6ab7),_0x20b369=_0x19c083['context']||_0x19c083,_0x2c67e3=_0x19c083['context']&&(_0x20b369['nodeType']||_0x20b369['jquery'])?_0x2c82ba(_0x20b369):_0x2c82ba['event'],_0x2679d8=_0x2c82ba['Deferred'](),_0x4d2cc7=_0x2c82ba['Callbacks']('once\x20memory'),_0x40739=_0x19c083['statusCode']||{

},_0x27a3fe={

},_0x5ac7d3={

},_0xefebd3='canceled',_0x46bd99={
'readyState':0x0,'getResponseHeader':function(_0x41b641){
var _0x18d901;
if(_0x43256f){
if(!_0xcf5c74){
for(_0xcf5c74={

};
_0x18d901=_0x47a136['exec'](_0xa5bccc);
)_0xcf5c74[_0x18d901[0x1]['toLowerCase']()]=_0x18d901[0x2];

}_0x18d901=_0xcf5c74[_0x41b641['toLowerCase']()];

}return null==_0x18d901?null:_0x18d901;

},'getAllResponseHeaders':function(){
return _0x43256f?_0xa5bccc:null;

},'setRequestHeader':function(_0x285c28,_0x431d18){
return null==_0x43256f&&(_0x285c28=_0x5ac7d3[_0x285c28['toLowerCase']()]=_0x5ac7d3[_0x285c28['toLowerCase']()]||_0x285c28,_0x27a3fe[_0x285c28]=_0x431d18),this;

},'overrideMimeType':function(_0x18cc48){
return null==_0x43256f&&(_0x19c083['mimeType']=_0x18cc48),this;

},'statusCode':function(_0x37476a){
var _0x2bc6eb;
if(_0x37476a){
if(_0x43256f)_0x46bd99['always'](_0x37476a[_0x46bd99['status']]);
else{
for(_0x2bc6eb in _0x37476a)_0x40739[_0x2bc6eb]=[_0x40739[_0x2bc6eb],_0x37476a[_0x2bc6eb]];

}
}return this;

},'abort':function(_0x309505){
return _0x309505=_0x309505||_0xefebd3,(_0x183d6a&&_0x183d6a['abort'](_0x309505),_0x5bddc6(0x0,_0x309505),this);

}
};
if(_0x2679d8['promise'](_0x46bd99),_0x19c083['url']=((_0xb2d714||_0x19c083['url']||_0x560a05['href'])+'')['replace'](_0x31f1a5,_0x560a05['protocol']+'//'),_0x19c083['type']=_0x2a6ab7['method']||_0x2a6ab7['type']||_0x19c083['method']||_0x19c083['type'],_0x19c083['dataTypes']=(_0x19c083['dataType']||'*')['toLowerCase']()['match'](_0x3d1073)||[''],null==_0x19c083['crossDomain']){
_0x2d0885=_0x23b071['createElement']('a');
try{
_0x2d0885['href']=_0x19c083['url'],_0x2d0885['href']=_0x2d0885['href'],_0x19c083['crossDomain']=_0x4bf4dd['protocol']+'//'+_0x4bf4dd['host']!=_0x2d0885['protocol']+'//'+_0x2d0885['host'];

}catch(_0x28a6a1){
_0x19c083['crossDomain']=!0x0;

}
}if(_0x19c083['data']&&_0x19c083['processData']&&'string'!=typeof _0x19c083['data']&&(_0x19c083['data']=_0x2c82ba['param'](_0x19c083['data'],_0x19c083['traditional'])),_0x65fbf7(_0x974df6,_0x19c083,_0x2a6ab7,_0x46bd99),_0x43256f)return _0x46bd99;
(_0x441239=_0x2c82ba['event']&&_0x19c083['global'])&&0x0===_0x2c82ba['active']++&&_0x2c82ba['event']['trigger']('ajaxStart'),_0x19c083['type']=_0x19c083['type']['toUpperCase'](),_0x19c083['hasContent']=!_0x4d5620['test'](_0x19c083['type']),_0x4126c4=_0x19c083['url']['replace'](_0x33f596,''),_0x19c083['hasContent']?_0x19c083['data']&&_0x19c083['processData']&&0x0===(_0x19c083['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x19c083['data']=_0x19c083['data']['replace'](_0x574c3a,'+')):(_0x4edb22=_0x19c083['url']['slice'](_0x4126c4['length']),_0x19c083['data']&&(_0x4126c4+=(_0x328b09['test'](_0x4126c4)?'&':'?')+_0x19c083['data'],delete _0x19c083['data']),!0x1===_0x19c083['cache']&&(_0x4126c4=_0x4126c4['replace'](_0x18df6f,'$1'),_0x4edb22=(_0x328b09['test'](_0x4126c4)?'&':'?')+'_='+_0x40be2c++ +_0x4edb22),_0x19c083['url']=_0x4126c4+_0x4edb22),_0x19c083['ifModified']&&(_0x2c82ba['lastModified'][_0x4126c4]&&_0x46bd99['setRequestHeader']('If-Modified-Since',_0x2c82ba['lastModified'][_0x4126c4]),_0x2c82ba['etag'][_0x4126c4]&&_0x46bd99['setRequestHeader']('If-None-Match',_0x2c82ba['etag'][_0x4126c4])),(_0x19c083['data']&&_0x19c083['hasContent']&&!0x1!==_0x19c083['contentType']||_0x2a6ab7['contentType'])&&_0x46bd99['setRequestHeader']('Content-Type',_0x19c083['contentType']),_0x46bd99['setRequestHeader']('Accept',_0x19c083['dataTypes'][0x0]&&_0x19c083['accepts'][_0x19c083['dataTypes'][0x0]]?_0x19c083['accepts'][_0x19c083['dataTypes'][0x0]]+('*'!==_0x19c083['dataTypes'][0x0]?',\x20'+_0x5c9a5b+';
\x20q=0.01':''):_0x19c083['accepts']['*']);
for(_0x11078c in _0x19c083['headers'])_0x46bd99['setRequestHeader'](_0x11078c,_0x19c083['headers'][_0x11078c]);
if(_0x19c083['beforeSend']&&(!0x1===_0x19c083['beforeSend']['call'](_0x20b369,_0x46bd99,_0x19c083)||_0x43256f))return _0x46bd99['abort']();
if(_0xefebd3='abort',_0x4d2cc7['add'](_0x19c083['complete']),_0x46bd99['done'](_0x19c083['success']),_0x46bd99['fail'](_0x19c083['error']),_0x183d6a=_0x65fbf7(_0x33ff52,_0x19c083,_0x2a6ab7,_0x46bd99)){
if(_0x46bd99['readyState']=0x1,_0x441239&&_0x2c67e3['trigger']('ajaxSend',[_0x46bd99,_0x19c083]),_0x43256f)return _0x46bd99;
_0x19c083['async']&&0x0<_0x19c083['timeout']&&(_0x1e9699=_0x36fa95['setTimeout'](function(){
_0x46bd99['abort']('timeout');

},_0x19c083['timeout']));
try{
_0x43256f=!0x1,_0x183d6a['send'](_0x27a3fe,_0x5bddc6);

}catch(_0x840454){
if(_0x43256f)throw _0x840454;
_0x5bddc6(-0x1,_0x840454);

}
}else _0x5bddc6(-0x1,'No\x20Transport');
return _0x46bd99;

},'getJSON':function(_0x365ff8,_0x2f7443,_0x1dc2b2){
return _0x2c82ba['get'](_0x365ff8,_0x2f7443,_0x1dc2b2,'json');

},'getScript':function(_0x2ce00d,_0x1a0ef6){
return _0x2c82ba['get'](_0x2ce00d,void 0x0,_0x1a0ef6,'script');

}
}),_0x2c82ba['each'](['get','post'],function(_0x5c7d5d,_0x129bcf){
_0x2c82ba[_0x129bcf]=function(_0xbf7dce,_0xd6e24d,_0x44c257,_0x5ed54d){
return _0x2c82ba['isFunction'](_0xd6e24d)&&(_0x5ed54d=_0x5ed54d||_0x44c257,_0x44c257=_0xd6e24d,_0xd6e24d=void 0x0),_0x2c82ba['ajax'](_0x2c82ba['extend']({
'url':_0xbf7dce,'type':_0x129bcf,'dataType':_0x5ed54d,'data':_0xd6e24d,'success':_0x44c257
},_0x2c82ba['isPlainObject'](_0xbf7dce)&&_0xbf7dce));

};

}),_0x2c82ba['_evalUrl']=function(_0x1a6fe8){
return _0x2c82ba['ajax']({
'url':_0x1a6fe8,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x2c82ba['fn']['extend']({
'wrapAll':function(_0x258111){
var _0x1f6958;
return this[0x0]&&(_0x2c82ba['isFunction'](_0x258111)&&(_0x258111=_0x258111['call'](this[0x0])),_0x1f6958=_0x2c82ba(_0x258111,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1f6958['insertBefore'](this[0x0]),_0x1f6958['map'](function(){
for(var _0x563614=this;
_0x563614['firstElementChild'];
)_0x563614=_0x563614['firstElementChild'];
return _0x563614;

})['append'](this)),this;

},'wrapInner':function(_0x26748e){
return _0x2c82ba['isFunction'](_0x26748e)?this['each'](function(_0x272f79){
_0x2c82ba(this)['wrapInner'](_0x26748e['call'](this,_0x272f79));

}):this['each'](function(){
var _0x680f4f=_0x2c82ba(this),_0xb2296a=_0x680f4f['contents']();
_0xb2296a['length']?_0xb2296a['wrapAll'](_0x26748e):_0x680f4f['append'](_0x26748e);

});

},'wrap':function(_0x1ac269){
var _0x4bfa09=_0x2c82ba['isFunction'](_0x1ac269);
return this['each'](function(_0x55b4f5){
_0x2c82ba(this)['wrapAll'](_0x4bfa09?_0x1ac269['call'](this,_0x55b4f5):_0x1ac269);

});

},'unwrap':function(_0x1fbaeb){
return this['parent'](_0x1fbaeb)['not']('body')['each'](function(){
_0x2c82ba(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x2c82ba['expr']['pseudos']['hidden']=function(_0x47cd90){
return!_0x2c82ba['expr']['pseudos']['visible'](_0x47cd90);

},_0x2c82ba['expr']['pseudos']['visible']=function(_0x454f88){
return!(!_0x454f88['offsetWidth']&&!_0x454f88['offsetHeight']&&!_0x454f88['getClientRects']()['length']);

},_0x2c82ba['ajaxSettings']['xhr']=function(){
try{
return new _0x36fa95['XMLHttpRequest']();

}catch(_0x3437f4){

}
};
var _0x47bd7d={
'0':0xc8,0x4c7:0xcc
},_0x12e3f2=_0x2c82ba['ajaxSettings']['xhr']();
_0x6785f3['cors']=!!_0x12e3f2&&'withCredentials'in _0x12e3f2,_0x6785f3['ajax']=_0x12e3f2=!!_0x12e3f2,_0x2c82ba['ajaxTransport'](function(_0x3f1b19){
var _0x5a4160,_0x1b2a1f;
if(_0x6785f3['cors']||_0x12e3f2&&!_0x3f1b19['crossDomain'])return{
'send':function(_0x2a2649,_0x10eaa0){
var _0x3ed814,_0x449de9=_0x3f1b19['xhr']();
if(_0x449de9['open'](_0x3f1b19['type'],_0x3f1b19['url'],_0x3f1b19['async'],_0x3f1b19['username'],_0x3f1b19['password']),_0x3f1b19['xhrFields']){
for(_0x3ed814 in _0x3f1b19['xhrFields'])_0x449de9[_0x3ed814]=_0x3f1b19['xhrFields'][_0x3ed814];

}_0x3f1b19['mimeType']&&_0x449de9['overrideMimeType']&&_0x449de9['overrideMimeType'](_0x3f1b19['mimeType']),_0x3f1b19['crossDomain']||_0x2a2649['X-Requested-With']||(_0x2a2649['X-Requested-With']='XMLHttpRequest');
for(_0x3ed814 in _0x2a2649)_0x449de9['setRequestHeader'](_0x3ed814,_0x2a2649[_0x3ed814]);
_0x5a4160=function(_0x2fe18f){
return function(){
_0x5a4160&&(_0x5a4160=_0x1b2a1f=_0x449de9['onload']=_0x449de9['onerror']=_0x449de9['onabort']=_0x449de9['onreadystatechange']=null,'abort'===_0x2fe18f?_0x449de9['abort']():'error'===_0x2fe18f?'number'!=typeof _0x449de9['status']?_0x10eaa0(0x0,'error'):_0x10eaa0(_0x449de9['status'],_0x449de9['statusText']):_0x10eaa0(_0x47bd7d[_0x449de9['status']]||_0x449de9['status'],_0x449de9['statusText'],'text'!==(_0x449de9['responseType']||'text')||'string'!=typeof _0x449de9['responseText']?{
'binary':_0x449de9['response']
}:{
'text':_0x449de9['responseText']
},_0x449de9['getAllResponseHeaders']()));

};

},_0x449de9['onload']=_0x5a4160(),_0x1b2a1f=_0x449de9['onerror']=_0x5a4160('error'),void 0x0!==_0x449de9['onabort']?_0x449de9['onabort']=_0x1b2a1f:_0x449de9['onreadystatechange']=function(){
0x4===_0x449de9['readyState']&&_0x36fa95['setTimeout'](function(){
_0x5a4160&&_0x1b2a1f();

});

},_0x5a4160=_0x5a4160('abort');
try{
_0x449de9['send'](_0x3f1b19['hasContent']&&_0x3f1b19['data']||null);

}catch(_0xb81559){
if(_0x5a4160)throw _0xb81559;

}
},'abort':function(){
_0x5a4160&&_0x5a4160();

}
};

}),_0x2c82ba['ajaxPrefilter'](function(_0x9dd428){
_0x9dd428['crossDomain']&&(_0x9dd428['contents']['script']=!0x1);

}),_0x2c82ba['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x491045){
return _0x2c82ba['globalEval'](_0x491045),_0x491045;

}
}
}),_0x2c82ba['ajaxPrefilter']('script',function(_0x233d5c){
void 0x0===_0x233d5c['cache']&&(_0x233d5c['cache']=!0x1),_0x233d5c['crossDomain']&&(_0x233d5c['type']='GET');

}),_0x2c82ba['ajaxTransport']('script',function(_0x59eb06){
if(_0x59eb06['crossDomain']){
var _0x451928,_0x43d0ac;
return{
'send':function(_0x405e30,_0x941de5){
_0x451928=_0x2c82ba('<script>')['prop']({
'charset':_0x59eb06['scriptCharset'],'src':_0x59eb06['url']
})['on']('load\x20error',_0x43d0ac=function(_0x23bf05){
_0x451928['remove'](),_0x43d0ac=null,_0x23bf05&&_0x941de5('error'===_0x23bf05['type']?0x194:0xc8,_0x23bf05['type']);

}),_0x23b071['head']['appendChild'](_0x451928[0x0]);

},'abort':function(){
_0x43d0ac&&_0x43d0ac();

}
};

}
});
var _0x5e09e7=[],_0x5bc706=/(=)\?(?=&|$)|\?\?/;
_0x2c82ba['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x35976c=_0x5e09e7['pop']()||_0x2c82ba['expando']+'_'+_0x40be2c++;
return this[_0x35976c]=!0x0,_0x35976c;

}
}),_0x2c82ba['ajaxPrefilter']('json\x20jsonp',function(_0x3c50dc,_0x3e595f,_0x4867a3){
var _0x5e1170,_0x4e9820,_0x4ddffd,_0x36baa3=!0x1!==_0x3c50dc['jsonp']&&(_0x5bc706['test'](_0x3c50dc['url'])?'url':'string'==typeof _0x3c50dc['data']&&0x0===(_0x3c50dc['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x5bc706['test'](_0x3c50dc['data'])&&'data');
if(_0x36baa3||'jsonp'===_0x3c50dc['dataTypes'][0x0])return _0x5e1170=_0x3c50dc['jsonpCallback']=_0x2c82ba['isFunction'](_0x3c50dc['jsonpCallback'])?_0x3c50dc['jsonpCallback']():_0x3c50dc['jsonpCallback'],_0x36baa3?_0x3c50dc[_0x36baa3]=_0x3c50dc[_0x36baa3]['replace'](_0x5bc706,'$1'+_0x5e1170):!0x1!==_0x3c50dc['jsonp']&&(_0x3c50dc['url']+=(_0x328b09['test'](_0x3c50dc['url'])?'&':'?')+_0x3c50dc['jsonp']+'='+_0x5e1170),_0x3c50dc['converters']['script\x20json']=function(){
return _0x4ddffd||_0x2c82ba['error'](_0x5e1170+'\x20was\x20not\x20called'),_0x4ddffd[0x0];

},_0x3c50dc['dataTypes'][0x0]='json',_0x4e9820=_0x36fa95[_0x5e1170],_0x36fa95[_0x5e1170]=function(){
_0x4ddffd=arguments;

},_0x4867a3['always'](function(){
void 0x0===_0x4e9820?_0x2c82ba(_0x36fa95)['removeProp'](_0x5e1170):_0x36fa95[_0x5e1170]=_0x4e9820,_0x3c50dc[_0x5e1170]&&(_0x3c50dc['jsonpCallback']=_0x3e595f['jsonpCallback'],_0x5e09e7['push'](_0x5e1170)),_0x4ddffd&&_0x2c82ba['isFunction'](_0x4e9820)&&_0x4e9820(_0x4ddffd[0x0]),_0x4ddffd=_0x4e9820=void 0x0;

}),'script';

});
var _0x29eb93=_0x6785f3,_0x10131a,_0xe647c0=_0x23b071['implementation']['createHTMLDocument']('')['body'];
_0x10131a=(_0xe647c0['innerHTML']='<form></form><form></form>',0x2===_0xe647c0['childNodes']['length']),_0x29eb93['createHTMLDocument']=_0x10131a,_0x2c82ba['parseHTML']=function(_0x49fc5e,_0x1bf6ba,_0x235861){
if('string'!=typeof _0x49fc5e)return[];
'boolean'==typeof _0x1bf6ba&&(_0x235861=_0x1bf6ba,_0x1bf6ba=!0x1);
var _0x3792ae,_0x595b80,_0x5503e4;
return _0x1bf6ba||(_0x6785f3['createHTMLDocument']?(_0x1bf6ba=_0x23b071['implementation']['createHTMLDocument'](''),_0x3792ae=_0x1bf6ba['createElement']('base'),_0x3792ae['href']=_0x23b071['location']['href'],_0x1bf6ba['head']['appendChild'](_0x3792ae)):_0x1bf6ba=_0x23b071),_0x595b80=_0x173c14['exec'](_0x49fc5e),_0x5503e4=!_0x235861&&[],_0x595b80?[_0x1bf6ba['createElement'](_0x595b80[0x1])]:(_0x595b80=_0x550163([_0x49fc5e],_0x1bf6ba,_0x5503e4),_0x5503e4&&_0x5503e4['length']&&_0x2c82ba(_0x5503e4)['remove'](),_0x2c82ba['merge']([],_0x595b80['childNodes']));

},_0x2c82ba['fn']['load']=function(_0xfeeff3,_0x9a2f13,_0x35b975){
var _0x50ff11,_0x30dba2,_0x414a6a,_0x4ada45=this,_0x116a2c=_0xfeeff3['indexOf']('\x20');
return-0x1<_0x116a2c&&(_0x50ff11=_0x51227e(_0xfeeff3['slice'](_0x116a2c)),_0xfeeff3=_0xfeeff3['slice'](0x0,_0x116a2c)),_0x2c82ba['isFunction'](_0x9a2f13)?(_0x35b975=_0x9a2f13,_0x9a2f13=void 0x0):_0x9a2f13&&'object'==typeof _0x9a2f13&&(_0x30dba2='POST'),0x0<_0x4ada45['length']&&_0x2c82ba['ajax']({
'url':_0xfeeff3,'type':_0x30dba2||'GET','dataType':'html','data':_0x9a2f13
})['done'](function(_0x4d7537){
_0x414a6a=arguments,_0x4ada45['html'](_0x50ff11?_0x2c82ba('<div>')['append'](_0x2c82ba['parseHTML'](_0x4d7537))['find'](_0x50ff11):_0x4d7537);

})['always'](_0x35b975&&function(_0x3e1bf4,_0x36d149){
_0x4ada45['each'](function(){
_0x35b975['apply'](this,_0x414a6a||[_0x3e1bf4['responseText'],_0x36d149,_0x3e1bf4]);

});

}),this;

},_0x2c82ba['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x5aa2b7,_0x22cfe1){
_0x2c82ba['fn'][_0x22cfe1]=function(_0x4a4764){
return this['on'](_0x22cfe1,_0x4a4764);

};

}),_0x2c82ba['expr']['pseudos']['animated']=function(_0x53a06e){
return _0x2c82ba['grep'](_0x2c82ba['timers'],function(_0x507608){
return _0x53a06e===_0x507608['elem'];

})['length'];

},_0x2c82ba['offset']={
'setOffset':function(_0x600eaa,_0x10ff0d,_0x4d1fd1){
var _0x41adb3,_0x26a172,_0x521845,_0x4f0898,_0x58b369,_0x247330,_0x1dd0e1=_0x2c82ba['css'](_0x600eaa,'position'),_0x32fe81=_0x2c82ba(_0x600eaa),_0x4b0a6a={

};
'static'===_0x1dd0e1&&(_0x600eaa['style']['position']='relative'),_0x58b369=_0x32fe81['offset'](),_0x521845=_0x2c82ba['css'](_0x600eaa,'top'),_0x247330=_0x2c82ba['css'](_0x600eaa,'left'),('absolute'===_0x1dd0e1||'fixed'===_0x1dd0e1)&&-0x1<(_0x521845+_0x247330)['indexOf']('auto')?(_0x41adb3=_0x32fe81['position'](),_0x4f0898=_0x41adb3['top'],_0x26a172=_0x41adb3['left']):(_0x4f0898=parseFloat(_0x521845)||0x0,_0x26a172=parseFloat(_0x247330)||0x0),_0x2c82ba['isFunction'](_0x10ff0d)&&(_0x10ff0d=_0x10ff0d['call'](_0x600eaa,_0x4d1fd1,_0x2c82ba['extend']({

},_0x58b369))),null!=_0x10ff0d['top']&&(_0x4b0a6a['top']=_0x10ff0d['top']-_0x58b369['top']+_0x4f0898),null!=_0x10ff0d['left']&&(_0x4b0a6a['left']=_0x10ff0d['left']-_0x58b369['left']+_0x26a172),'using'in _0x10ff0d?_0x10ff0d['using']['call'](_0x600eaa,_0x4b0a6a):_0x32fe81['css'](_0x4b0a6a);

}
},_0x2c82ba['fn']['extend']({
'offset':function(_0x1da7fe){
if(arguments['length'])return void 0x0===_0x1da7fe?this:this['each'](function(_0x37a81c){
_0x2c82ba['offset']['setOffset'](this,_0x1da7fe,_0x37a81c);

});
var _0x86a170,_0x1c75b6,_0x93f175,_0x31b5b4,_0x5cda42=this[0x0];
if(_0x5cda42)return _0x5cda42['getClientRects']()['length']?(_0x93f175=_0x5cda42['getBoundingClientRect'](),_0x86a170=_0x5cda42['ownerDocument'],_0x1c75b6=_0x86a170['documentElement'],_0x31b5b4=_0x86a170['defaultView'],{
'top':_0x93f175['top']+_0x31b5b4['pageYOffset']-_0x1c75b6['clientTop'],'left':_0x93f175['left']+_0x31b5b4['pageXOffset']-_0x1c75b6['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x45d14f,_0x3d8cad,_0x246613=this[0x0],_0x32f269={
'top':0x0,'left':0x0
};
return'fixed'===_0x2c82ba['css'](_0x246613,'position')?_0x3d8cad=_0x246613['getBoundingClientRect']():(_0x45d14f=this['offsetParent'](),_0x3d8cad=this['offset'](),_0x209d85(_0x45d14f[0x0],'html')||(_0x32f269=_0x45d14f['offset']()),_0x32f269={
'top':_0x32f269['top']+_0x2c82ba['css'](_0x45d14f[0x0],'borderTopWidth',!0x0),'left':_0x32f269['left']+_0x2c82ba['css'](_0x45d14f[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x3d8cad['top']-_0x32f269['top']-_0x2c82ba['css'](_0x246613,'marginTop',!0x0),'left':_0x3d8cad['left']-_0x32f269['left']-_0x2c82ba['css'](_0x246613,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x11e018=this['offsetParent'];
_0x11e018&&'static'===_0x2c82ba['css'](_0x11e018,'position');
)_0x11e018=_0x11e018['offsetParent'];
return _0x11e018||_0x2c0dda;

});

}
}),_0x2c82ba['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x5399e0,_0x5c5e45){
var _0x3ecad5='pageYOffset'===_0x5c5e45;
_0x2c82ba['fn'][_0x5399e0]=function(_0x129833){
return _0x53fb87(this,function(_0xe1ba87,_0x301b5e,_0x12b72d){
var _0x3ab769;
return _0x2c82ba['isWindow'](_0xe1ba87)?_0x3ab769=_0xe1ba87:0x9===_0xe1ba87['nodeType']&&(_0x3ab769=_0xe1ba87['defaultView']),void 0x0===_0x12b72d?_0x3ab769?_0x3ab769[_0x5c5e45]:_0xe1ba87[_0x301b5e]:void(_0x3ab769?_0x3ab769['scrollTo'](_0x3ecad5?_0x3ab769['pageXOffset']:_0x12b72d,_0x3ecad5?_0x12b72d:_0x3ab769['pageYOffset']):_0xe1ba87[_0x301b5e]=_0x12b72d);

},_0x5399e0,_0x129833,arguments['length']);

};

}),_0x2c82ba['each'](['top','left'],function(_0xec1db0,_0x36e882){
_0x2c82ba['cssHooks'][_0x36e882]=_0x3c04e2(_0x6785f3['pixelPosition'],function(_0x2f0fb7,_0x36aa01){
if(_0x36aa01)return _0x36aa01=_0x3406a9(_0x2f0fb7,_0x36e882),_0x4dd5dd['test'](_0x36aa01)?_0x2c82ba(_0x2f0fb7)['position']()[_0x36e882]+'px':_0x36aa01;

});

}),_0x2c82ba['each']({
'Height':'height','Width':'width'
},function(_0x536f93,_0x1244e5){
_0x2c82ba['each']({
'padding':'inner'+_0x536f93,'content':_0x1244e5,'':'outer'+_0x536f93
},function(_0x213cd8,_0x10aa9e){
_0x2c82ba['fn'][_0x10aa9e]=function(_0x31555e,_0x4a6c81){
var _0x16fc42=arguments['length']&&(_0x213cd8||'boolean'!=typeof _0x31555e),_0xe468b=_0x213cd8||(!0x0===_0x31555e||!0x0===_0x4a6c81?'margin':'border');
return _0x53fb87(this,function(_0x83b73d,_0x4718af,_0xca9eca){
var _0x5e0e9f;
return _0x2c82ba['isWindow'](_0x83b73d)?0x0===_0x10aa9e['indexOf']('outer')?_0x83b73d['inner'+_0x536f93]:_0x83b73d['document']['documentElement']['client'+_0x536f93]:0x9===_0x83b73d['nodeType']?(_0x5e0e9f=_0x83b73d['documentElement'],Math['max'](_0x83b73d['body']['scroll'+_0x536f93],_0x5e0e9f['scroll'+_0x536f93],_0x83b73d['body']['offset'+_0x536f93],_0x5e0e9f['offset'+_0x536f93],_0x5e0e9f['client'+_0x536f93])):void 0x0===_0xca9eca?_0x2c82ba['css'](_0x83b73d,_0x4718af,_0xe468b):_0x2c82ba['style'](_0x83b73d,_0x4718af,_0xca9eca,_0xe468b);

},_0x1244e5,_0x16fc42?_0x31555e:void 0x0,_0x16fc42);

};

});

}),_0x2c82ba['fn']['extend']({
'bind':function(_0x4bfb51,_0x32291c,_0x15dedb){
return this['on'](_0x4bfb51,null,_0x32291c,_0x15dedb);

},'unbind':function(_0x432e07,_0x142b25){
return this['off'](_0x432e07,null,_0x142b25);

},'delegate':function(_0x1fe5ce,_0x46d80f,_0x589645,_0x55209b){
return this['on'](_0x46d80f,_0x1fe5ce,_0x589645,_0x55209b);

},'undelegate':function(_0x9fe37a,_0x2a1919,_0x43d630){
return 0x1===arguments['length']?this['off'](_0x9fe37a,'**'):this['off'](_0x2a1919,_0x9fe37a||'**',_0x43d630);

}
}),_0x2c82ba['holdReady']=function(_0x27733d){
_0x27733d?_0x2c82ba['readyWait']++:_0x2c82ba['ready'](!0x0);

},_0x2c82ba['isArray']=Array['isArray'],_0x2c82ba['parseJSON']=JSON['parse'],_0x2c82ba['nodeName']=_0x209d85,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x2c82ba;

});
var _0x281c32=_0x36fa95['jQuery'],_0x2d1f52=_0x36fa95['$'];
return _0x2c82ba['noConflict']=function(_0x2637c0){
return _0x36fa95['$']===_0x2c82ba&&(_0x36fa95['$']=_0x2d1f52),_0x2637c0&&_0x36fa95['jQuery']===_0x2c82ba&&(_0x36fa95['jQuery']=_0x281c32),_0x2c82ba;

},_0x481680||(_0x36fa95['jQuery']=_0x36fa95['$']=_0x2c82ba),_0x2c82ba;

});
function getInternetExplorerVersion(){
var _0x18cbf8=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x18cbf8=parseFloat(RegExp['$1'])),_0x18cbf8;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3bc78e){
for(var _0x1bfe3b=window['location']['search']['substring'](0x1)['split']('&'),_0x1e6654=0x0;
_0x1e6654<_0x1bfe3b['length'];
_0x1e6654++){
var _0x3ca07b=_0x1bfe3b[_0x1e6654]['match'](/([^=]+?)=(.+)/);
if(_0x3ca07b&&decodeURIComponent(_0x3ca07b[0x1])==_0x3bc78e)return decodeURIComponent(_0x3ca07b[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x1d0020,_0x362d9f){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x362d9f||null,this['settings']={

};
for(var _0x6a4a4e in this['defaults'])this['settings'][_0x6a4a4e]=this['defaults'][_0x6a4a4e];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1d0020)){
for(var _0x3a612e in _0x1d0020)this['settings'][_0x3a612e]=_0x1d0020[_0x3a612e];

}'[object\x20Function]'===Object['prototype']['toString']['call'](jukebox['Manager'])&&(jukebox['Manager']=new jukebox['Manager']()),this['resource']=this['isPlaying']=null,this['resource']='[object\x20Object]'===Object['prototype']['toString']['call'](jukebox['Manager'])?jukebox['Manager']['getPlayableResource'](this['settings']['resources']):this['settings']['resources'][0x0]||null;
if(null===this['resource'])throw'Your\x20browser\x20can\x27t\x20playback\x20the\x20given\x20resources\x20-\x20or\x20you\x20have\x20missed\x20to\x20include\x20jukebox.Manager';
return this['__init'](),this;

},jukebox['__jukeboxId']=0x0,jukebox['Player']['prototype']={
'defaults':{
'resources':[],'autoplay':!0x1,'spritemap':{

},'flashMediaElement':'./swf/FlashMediaElement.swf','timeout':0x3e8
},'__addToManager':function(){
!0x0!==this['__wasAddedToManager']&&(jukebox['Manager']['add'](this),this['__wasAddedToManager']=!0x0);

},'__init':function(){
var _0x40e5cc=this,_0x467b76=this['settings'],_0x2266e1={

},_0x25b921;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x2266e1=jukebox['Manager']['features']);
if(!0x0===_0x2266e1['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x5c10fc=function(_0x573e82){
_0x40e5cc['__addToManager'](_0x573e82);

};
this['context']['addEventListener']('canplaythrough',_0x5c10fc,!0x0),window['setTimeout'](function(){
_0x40e5cc['context']['removeEventListener']('canplaythrough',_0x5c10fc,!0x0),_0x5c10fc('timeout');

},_0x467b76['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x25b921 in this['HTML5API'])this[_0x25b921]=this['HTML5API'][_0x25b921];
0x1<_0x2266e1['channels']?!0x0===_0x467b76['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x467b76['spritemap'][_0x467b76['autoplay']]&&this['play'](_0x467b76['autoplay']):0x1===_0x2266e1['channels']&&void 0x0!==_0x467b76['spritemap'][_0x467b76['autoplay']]&&(this['backgroundMusic']=_0x467b76['spritemap'][_0x467b76['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x467b76['autoplay'])),0x1==_0x2266e1['channels']&&!0x0!==_0x467b76['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x40e5cc['isPlaying']&&(_0x40e5cc['pause'](),_0x40e5cc['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x40e5cc['__wasAutoPaused']&&(_0x40e5cc['resume'](),delete _0x40e5cc['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x2266e1['flashaudio']){
for(_0x25b921 in this['FLASHAPI'])this[_0x25b921]=this['FLASHAPI'][_0x25b921];
_0x2266e1=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x467b76['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x2266e1),!0x0===_0x467b76['autoplay']?this['play'](0x0):_0x467b76['spritemap'][_0x467b76['autoplay']]&&this['play'](_0x467b76['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x3ede8b){
var _0x4e7b53,_0x17f181=this['settings']['flashMediaElement'],_0xdbc7de,_0x211abf={
'flashvars':_0x3ede8b['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x4e7b53=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4e7b53);
var _0x51d5b6=document['createElement']('object');
_0x51d5b6['id']='jukebox-flashstream-'+this['id'],_0x51d5b6['setAttribute']('type','application/x-shockwave-flash'),_0x51d5b6['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x51d5b6['setAttribute']('width','0'),_0x51d5b6['setAttribute']('height','0'),_0x211abf['movie']=_0x17f181+'?x='+(Date['now']?Date['now']():+new Date()),_0x211abf['flashvars']=_0x3ede8b['join']('&amp;
');
for(_0xdbc7de in _0x211abf)_0x3ede8b=document['createElement']('param'),_0x3ede8b['setAttribute']('name',_0xdbc7de),_0x3ede8b['setAttribute']('value',_0x211abf[_0xdbc7de]),_0x51d5b6['appendChild'](_0x3ede8b);
_0x4e7b53['outerHTML']=_0x51d5b6['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x4e7b53=document['createElement']('embed'),_0x4e7b53['id']='jukebox-flashstream-'+this['id'],_0x4e7b53['setAttribute']('type','application/x-shockwave-flash'),_0x4e7b53['setAttribute']('width','100'),_0x4e7b53['setAttribute']('height','100'),_0x211abf['play']=!0x1,_0x211abf['loop']=!0x1,_0x211abf['src']=_0x17f181+'?x='+(Date['now']?Date['now']():+new Date());
for(_0xdbc7de in _0x211abf)_0x4e7b53['setAttribute'](_0xdbc7de,_0x211abf[_0xdbc7de]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4e7b53),this['context']=_0x4e7b53;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x3acb95=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x3acb95,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x3acb95-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x4848ec,_0x3b1060){
if(null!==this['isPlaying']&&!0x0!==_0x3b1060)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x4848ec,this['id']);
else{
var _0x511944=this['settings']['spritemap'],_0x3678ac;
if(void 0x0!==_0x511944[_0x4848ec])_0x3678ac=_0x511944[_0x4848ec]['start'];
else{
if('number'===typeof _0x4848ec){
_0x3678ac=_0x4848ec;
for(var _0x870c8f in _0x511944)if(_0x3678ac>=_0x511944[_0x870c8f]['start']&&_0x3678ac<=_0x511944[_0x870c8f]['end']){
_0x4848ec=_0x870c8f;
break;

}
}
}void 0x0!==_0x3678ac&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x511944[_0x4848ec])&&(this['isPlaying']=this['settings']['spritemap'][_0x4848ec],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x3678ac));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x4eb3ca){
_0x4eb3ca='number'===typeof _0x4eb3ca?_0x4eb3ca:this['__lastPosition'];
if(null!==_0x4eb3ca)return this['play'](_0x4eb3ca),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0xcd50a7){
return this['context']['volume']=_0xcd50a7,0.0001>Math['abs'](this['context']['volume']-_0xcd50a7)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x1facf3){
try{
return this['context']['currentTime']=_0x1facf3,!0x0;

}catch(_0x1e860d){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x28bf85){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x28bf85),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0xe25dd0){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0xe25dd0):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x35ac4d){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x42efa4 in this['defaults'])this['settings'][_0x42efa4]=this['defaults'][_0x42efa4];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x35ac4d)){
for(var _0x9d0cc7 in _0x35ac4d)this['settings'][_0x9d0cc7]=_0x35ac4d[_0x9d0cc7];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x14b9d4=window['Audio']&&new Audio();
if(_0x14b9d4&&_0x14b9d4['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x569300=[{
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
}],_0x5060cd,_0xadf982,_0x240b23=0x0,_0x3a8789=_0x569300['length'];
_0x240b23<_0x3a8789;
_0x240b23++)if(_0xadf982=_0x569300[_0x240b23]['e'],_0x569300[_0x240b23]['m']['length']&&'object'===typeof _0x569300[_0x240b23]['m']){
for(var _0xd88c61=0x0,_0xc4090c=_0x569300[_0x240b23]['m']['length'];
_0xd88c61<_0xc4090c;
_0xd88c61++)if(_0x5060cd=_0x569300[_0x240b23]['m'][_0xd88c61],''!==_0x14b9d4['canPlayType'](_0x5060cd)){
this['codecs'][_0xadf982]=_0x5060cd;
break;

}else this['codecs'][_0xadf982]||(this['codecs'][_0xadf982]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x14b9d4['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x14b9d4['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x28d019){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x35d54e){
return this['__players']&&void 0x0!==this['__players'][_0x35d54e]?this['__players'][_0x35d54e]:null;

},'__getClone':function(_0x384c6a,_0x322763){
for(var _0x260b02 in this['__clones']){
var _0x4e264c=this['__clones'][_0x260b02];
if(null===_0x4e264c['isPlaying']&&_0x4e264c['origin']===_0x384c6a)return _0x4e264c;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x322763)){
_0x260b02={

};
for(var _0x1f55f6 in _0x322763)_0x260b02[_0x1f55f6]=_0x322763[_0x1f55f6];
return _0x260b02['autoplay']=!0x1,_0x1f55f6=new jukebox['Player'](_0x260b02,_0x384c6a),_0x1f55f6['isClone']=!0x0,_0x1f55f6['wasReady']=!0x1,this['__clones'][_0x1f55f6['id']]=_0x1f55f6;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x34e553=this['__queue'][0x0],_0x138588=this['__getPlayerById'](_0x34e553['origin']);
if(null!==_0x138588){
var _0x2aea84=this['__getClone'](_0x34e553['origin'],_0x138588['settings']);
null!==_0x2aea84&&(!0x0===this['features']['volume']&&(_0x138588=this['__players'][_0x34e553['origin']])&&_0x2aea84['setVolume'](_0x138588['getVolume']()),this['add'](_0x2aea84),_0x2aea84['play'](_0x34e553['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x2aea84 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x34e553=this['__queue'][0x0],_0x138588=this['__getPlayerById'](_0x34e553['origin']),null!==_0x138588&&_0x138588['play'](_0x34e553['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x34e553=this['__players'][_0x2aea84],_0x138588=_0x34e553['getCurrentTime']()||0x0,_0x34e553['isPlaying']&&!0x1===_0x34e553['wasReady']?_0x34e553['wasReady']=_0x34e553['setCurrentTime'](_0x34e553['isPlaying']['start']):_0x34e553['isPlaying']&&!0x0===_0x34e553['wasReady']?_0x138588>_0x34e553['isPlaying']['end']&&(!0x0===_0x34e553['isPlaying']['loop']?_0x34e553['play'](_0x34e553['isPlaying']['start'],!0x0):_0x34e553['stop']()):_0x34e553['isClone']&&null===_0x34e553['isPlaying']?this['remove'](_0x34e553):void 0x0!==_0x34e553['backgroundMusic']&&null===_0x34e553['isPlaying']&&_0x138588>_0x34e553['backgroundMusic']['end']&&_0x34e553['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x5b2dfb){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x5b2dfb)&&(_0x5b2dfb=[_0x5b2dfb]);
for(var _0x4e930d=0x0,_0x5333c6=_0x5b2dfb['length'];
_0x4e930d<_0x5333c6;
_0x4e930d++){
var _0x4dc2de=_0x5b2dfb[_0x4e930d],_0x26edd6=_0x4dc2de['match'](/\.([^\.]*)$/)[0x1];
if(_0x26edd6&&this['codecs'][_0x26edd6])return _0x4dc2de;

}return null;

},'add':function(_0x1c1f9e){
return _0x1c1f9e instanceof jukebox['Player']&&void 0x0===this['__players'][_0x1c1f9e['id']]?(this['__playersLength']++,this['__players'][_0x1c1f9e['id']]=_0x1c1f9e,!0x0):!0x1;

},'remove':function(_0xbe6746){
return _0xbe6746 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0xbe6746['id']]?(this['__playersLength']--,delete this['__players'][_0xbe6746['id']],!0x0):!0x1;

},'addToQueue':function(_0x2f6d3d,_0x5cacd5){
return('string'===typeof _0x2f6d3d||'number'===typeof _0x2f6d3d)&&void 0x0!==this['__players'][_0x5cacd5]?(this['__queue']['push']({
'pointer':_0x2f6d3d,'origin':_0x5cacd5
}),!0x0):!0x1;

}
},(function(){
var _0x25e6bd=function(){
this['init']();

};
_0x25e6bd['prototype']={
'init':function(){
var _0x247a54=this||_0x2079c0;
return _0x247a54['_counter']=0x3e8,_0x247a54['_html5AudioPool']=[],_0x247a54['html5PoolSize']=0xa,_0x247a54['_codecs']={

},_0x247a54['_howls']=[],_0x247a54['_muted']=!0x1,_0x247a54['_volume']=0x1,_0x247a54['_canPlayEvent']='canplaythrough',_0x247a54['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x247a54['masterGain']=null,_0x247a54['noAudio']=!0x1,_0x247a54['usingWebAudio']=!0x0,_0x247a54['autoSuspend']=!0x1,_0x247a54['ctx']=null,_0x247a54['autoUnlock']=!0x0,_0x247a54['_setup'](),_0x247a54;

},'volume':function(_0x6fddc8){
var _0x40cb24=this||_0x2079c0;
_0x6fddc8=parseFloat(_0x6fddc8),_0x40cb24['ctx']||_0x18b483();
if('undefined'!==typeof _0x6fddc8&&0x0<=_0x6fddc8&&0x1>=_0x6fddc8){
_0x40cb24['_volume']=_0x6fddc8;
if(_0x40cb24['_muted'])return _0x40cb24;
_0x40cb24['usingWebAudio']&&_0x40cb24['masterGain']['gain']['setValueAtTime'](_0x6fddc8,_0x2079c0['ctx']['currentTime']);
for(var _0x878e60=0x0;
_0x878e60<_0x40cb24['_howls']['length'];
_0x878e60++)if(!_0x40cb24['_howls'][_0x878e60]['_webAudio'])for(var _0x225595=_0x40cb24['_howls'][_0x878e60]['_getSoundIds'](),_0x5e9f0a=0x0;
_0x5e9f0a<_0x225595['length'];
_0x5e9f0a++){
var _0x1be3b1=_0x40cb24['_howls'][_0x878e60]['_soundById'](_0x225595[_0x5e9f0a]);
_0x1be3b1&&_0x1be3b1['_node']&&(_0x1be3b1['_node']['volume']=_0x1be3b1['_volume']*_0x6fddc8);

}return _0x40cb24;

}return _0x40cb24['_volume'];

},'mute':function(_0x30f564){
var _0x1a185b=this||_0x2079c0;
_0x1a185b['ctx']||_0x18b483(),_0x1a185b['_muted']=_0x30f564,_0x1a185b['usingWebAudio']&&_0x1a185b['masterGain']['gain']['setValueAtTime'](_0x30f564?0x0:_0x1a185b['_volume'],_0x2079c0['ctx']['currentTime']);
for(var _0x47d445=0x0;
_0x47d445<_0x1a185b['_howls']['length'];
_0x47d445++)if(!_0x1a185b['_howls'][_0x47d445]['_webAudio'])for(var _0x565857=_0x1a185b['_howls'][_0x47d445]['_getSoundIds'](),_0x2aa03a=0x0;
_0x2aa03a<_0x565857['length'];
_0x2aa03a++){
var _0x5b71c2=_0x1a185b['_howls'][_0x47d445]['_soundById'](_0x565857[_0x2aa03a]);
_0x5b71c2&&_0x5b71c2['_node']&&(_0x5b71c2['_node']['muted']=_0x30f564?!0x0:_0x5b71c2['_muted']);

}return _0x1a185b;

},'stop':function(){
for(var _0x6ba27b=this||_0x2079c0,_0x345eee=0x0;
_0x345eee<_0x6ba27b['_howls']['length'];
_0x345eee++)_0x6ba27b['_howls'][_0x345eee]['stop']();
return _0x6ba27b;

},'unload':function(){
for(var _0x354ed5=this||_0x2079c0,_0x3dcf2b=_0x354ed5['_howls']['length']-0x1;
0x0<=_0x3dcf2b;
_0x3dcf2b--)_0x354ed5['_howls'][_0x3dcf2b]['unload']();
return _0x354ed5['usingWebAudio']&&_0x354ed5['ctx']&&'undefined'!==typeof _0x354ed5['ctx']['close']&&(_0x354ed5['ctx']['close'](),_0x354ed5['ctx']=null,_0x18b483()),_0x354ed5;

},'codecs':function(_0x3fe471){
return(this||_0x2079c0)['_codecs'][_0x3fe471['replace'](/^x-/,'')];

},'_setup':function(){
var _0x24888c=this||_0x2079c0;
_0x24888c['state']=_0x24888c['ctx']?_0x24888c['ctx']['state']||'suspended':'suspended',_0x24888c['_autoSuspend']();
if(!_0x24888c['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x228dfe=new Audio();
'undefined'===typeof _0x228dfe['oncanplaythrough']&&(_0x24888c['_canPlayEvent']='canplay');

}catch(_0x4e7480){
_0x24888c['noAudio']=!0x0;

}else _0x24888c['noAudio']=!0x0;

}try{
_0x228dfe=new Audio(),_0x228dfe['muted']&&(_0x24888c['noAudio']=!0x0);

}catch(_0x3e70de){

}return _0x24888c['noAudio']||_0x24888c['_setupCodecs'](),_0x24888c;

},'_setupCodecs':function(){
var _0x487510=this||_0x2079c0,_0x526d02=null;
try{
_0x526d02='undefined'!==typeof Audio?new Audio():null;

}catch(_0x178904){
return _0x487510;

}if(!_0x526d02||'function'!==typeof _0x526d02['canPlayType'])return _0x487510;
var _0x247d01=_0x526d02['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2007f8=_0x487510['_navigator']&&_0x487510['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2007f8=_0x2007f8&&0x21>parseInt(_0x2007f8[0x0]['split']('/')[0x1],0xa);
return _0x487510['_codecs']={
'mp3':!(_0x2007f8||!_0x247d01&&!_0x526d02['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x247d01,'opus':!!_0x526d02['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x526d02['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x526d02['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x526d02['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x526d02['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x526d02['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x526d02['canPlayType']('audio/x-m4a;
')||_0x526d02['canPlayType']('audio/m4a;
')||_0x526d02['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x526d02['canPlayType']('audio/x-m4b;
')||_0x526d02['canPlayType']('audio/m4b;
')||_0x526d02['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x526d02['canPlayType']('audio/x-mp4;
')||_0x526d02['canPlayType']('audio/mp4;
')||_0x526d02['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x526d02['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x526d02['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x526d02['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x526d02['canPlayType']('audio/x-flac;
')||_0x526d02['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x487510;

},'_unlockAudio':function(){
var _0x5b5847=this||_0x2079c0;
if(!_0x5b5847['_audioUnlocked']&&_0x5b5847['ctx']){
_0x5b5847['_audioUnlocked']=!0x1,_0x5b5847['autoUnlock']=!0x1,!_0x5b5847['_mobileUnloaded']&&0xac44!==_0x5b5847['ctx']['sampleRate']&&(_0x5b5847['_mobileUnloaded']=!0x0,_0x5b5847['unload']()),_0x5b5847['_scratchBuffer']=_0x5b5847['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x4bf60b=function(){
for(;
_0x5b5847['_html5AudioPool']['length']<_0x5b5847['html5PoolSize'];
)try{
var _0x466018=new Audio();
_0x466018['_unlocked']=!0x0,_0x5b5847['_releaseHtml5Audio'](_0x466018);

}catch(_0x458941){
_0x5b5847['noAudio']=!0x0;
break;

}for(_0x466018=0x0;
_0x466018<_0x5b5847['_howls']['length'];
_0x466018++)if(!_0x5b5847['_howls'][_0x466018]['_webAudio'])for(var _0x3bdc58=_0x5b5847['_howls'][_0x466018]['_getSoundIds'](),_0x5661cb=0x0;
_0x5661cb<_0x3bdc58['length'];
_0x5661cb++){
var _0x21eb93=_0x5b5847['_howls'][_0x466018]['_soundById'](_0x3bdc58[_0x5661cb]);
_0x21eb93&&_0x21eb93['_node']&&!_0x21eb93['_node']['_unlocked']&&(_0x21eb93['_node']['_unlocked']=!0x0,_0x21eb93['_node']['load']());

}_0x5b5847['_autoResume']();
var _0x434e0d=_0x5b5847['ctx']['createBufferSource']();
_0x434e0d['buffer']=_0x5b5847['_scratchBuffer'],_0x434e0d['connect'](_0x5b5847['ctx']['destination']),'undefined'===typeof _0x434e0d['start']?_0x434e0d['noteOn'](0x0):_0x434e0d['start'](0x0),'function'===typeof _0x5b5847['ctx']['resume']&&_0x5b5847['ctx']['resume'](),_0x434e0d['onended']=function(){
_0x434e0d['disconnect'](0x0),_0x5b5847['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x4bf60b,!0x0),document['removeEventListener']('touchend',_0x4bf60b,!0x0),document['removeEventListener']('click',_0x4bf60b,!0x0);
for(var _0x512340=0x0;
_0x512340<_0x5b5847['_howls']['length'];
_0x512340++)_0x5b5847['_howls'][_0x512340]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x4bf60b,!0x0),document['addEventListener']('touchend',_0x4bf60b,!0x0),document['addEventListener']('click',_0x4bf60b,!0x0),_0x5b5847;

}
},'_obtainHtml5Audio':function(){
var _0xb48e3f=this||_0x2079c0;
if(_0xb48e3f['_html5AudioPool']['length'])return _0xb48e3f['_html5AudioPool']['pop']();
return(_0xb48e3f=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0xb48e3f instanceof Promise||'function'===typeof _0xb48e3f['then'])&&_0xb48e3f['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x5170a0){
var _0x11c77d=this||_0x2079c0;
return _0x5170a0['_unlocked']&&_0x11c77d['_html5AudioPool']['push'](_0x5170a0),_0x11c77d;

},'_autoSuspend':function(){
var _0x476074=this;
if(_0x476074['autoSuspend']&&_0x476074['ctx']&&'undefined'!==typeof _0x476074['ctx']['suspend']&&_0x2079c0['usingWebAudio']){
for(var _0x3a636b=0x0;
_0x3a636b<_0x476074['_howls']['length'];
_0x3a636b++)if(_0x476074['_howls'][_0x3a636b]['_webAudio']){
for(var _0x36bb20=0x0;
_0x36bb20<_0x476074['_howls'][_0x3a636b]['_sounds']['length'];
_0x36bb20++)if(!_0x476074['_howls'][_0x3a636b]['_sounds'][_0x36bb20]['_paused'])return _0x476074;

}return _0x476074['_suspendTimer']&&clearTimeout(_0x476074['_suspendTimer']),_0x476074['_suspendTimer']=setTimeout(function(){
if(_0x476074['autoSuspend']){
_0x476074['_suspendTimer']=null,_0x476074['state']='suspending';
var _0x4ead49=function(){
_0x476074['state']='suspended',_0x476074['_resumeAfterSuspend']&&(delete _0x476074['_resumeAfterSuspend'],_0x476074['_autoResume']());

};
_0x476074['ctx']['suspend']()['then'](_0x4ead49,_0x4ead49);

}
},0x7530),_0x476074;

}
},'_autoResume':function(){
var _0x29074d=this;
if(_0x29074d['ctx']&&'undefined'!==typeof _0x29074d['ctx']['resume']&&_0x2079c0['usingWebAudio'])return'running'===_0x29074d['state']&&'interrupted'!==_0x29074d['ctx']['state']&&_0x29074d['_suspendTimer']?(clearTimeout(_0x29074d['_suspendTimer']),_0x29074d['_suspendTimer']=null):'suspended'===_0x29074d['state']||'running'===_0x29074d['state']&&'interrupted'===_0x29074d['ctx']['state']?(_0x29074d['ctx']['resume']()['then'](function(){
_0x29074d['state']='running';
for(var _0xe6db8=0x0;
_0xe6db8<_0x29074d['_howls']['length'];
_0xe6db8++)_0x29074d['_howls'][_0xe6db8]['_emit']('resume');

}),_0x29074d['_suspendTimer']&&(clearTimeout(_0x29074d['_suspendTimer']),_0x29074d['_suspendTimer']=null)):'suspending'===_0x29074d['state']&&(_0x29074d['_resumeAfterSuspend']=!0x0),_0x29074d;

}
};
var _0x2079c0=new _0x25e6bd(),_0xaef0a2=function(_0x16026f){
!_0x16026f['src']||0x0===_0x16026f['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x16026f);

};
_0xaef0a2['prototype']={
'init':function(_0xa8aaf2){
var _0x1d7146=this;
return _0x2079c0['ctx']||_0x18b483(),_0x1d7146['_autoplay']=_0xa8aaf2['autoplay']||!0x1,_0x1d7146['_format']='string'!==typeof _0xa8aaf2['format']?_0xa8aaf2['format']:[_0xa8aaf2['format']],_0x1d7146['_html5']=_0xa8aaf2['html5']||!0x1,_0x1d7146['_muted']=_0xa8aaf2['mute']||!0x1,_0x1d7146['_loop']=_0xa8aaf2['loop']||!0x1,_0x1d7146['_pool']=_0xa8aaf2['pool']||0x5,_0x1d7146['_preload']='boolean'===typeof _0xa8aaf2['preload']||'metadata'===_0xa8aaf2['preload']?_0xa8aaf2['preload']:!0x0,_0x1d7146['_rate']=_0xa8aaf2['rate']||0x1,_0x1d7146['_sprite']=_0xa8aaf2['sprite']||{

},_0x1d7146['_src']='string'!==typeof _0xa8aaf2['src']?_0xa8aaf2['src']:[_0xa8aaf2['src']],_0x1d7146['_volume']=void 0x0!==_0xa8aaf2['volume']?_0xa8aaf2['volume']:0x1,_0x1d7146['_xhr']={
'method':_0xa8aaf2['xhr']&&_0xa8aaf2['xhr']['method']?_0xa8aaf2['xhr']['method']:'GET','headers':_0xa8aaf2['xhr']&&_0xa8aaf2['xhr']['headers']?_0xa8aaf2['xhr']['headers']:null,'withCredentials':_0xa8aaf2['xhr']&&_0xa8aaf2['xhr']['withCredentials']?_0xa8aaf2['xhr']['withCredentials']:!0x1
},_0x1d7146['_duration']=0x0,_0x1d7146['_state']='unloaded',_0x1d7146['_sounds']=[],_0x1d7146['_endTimers']={

},_0x1d7146['_queue']=[],_0x1d7146['_playLock']=!0x1,_0x1d7146['_onend']=_0xa8aaf2['onend']?[{
'fn':_0xa8aaf2['onend']
}]:[],_0x1d7146['_onfade']=_0xa8aaf2['onfade']?[{
'fn':_0xa8aaf2['onfade']
}]:[],_0x1d7146['_onload']=_0xa8aaf2['onload']?[{
'fn':_0xa8aaf2['onload']
}]:[],_0x1d7146['_onloaderror']=_0xa8aaf2['onloaderror']?[{
'fn':_0xa8aaf2['onloaderror']
}]:[],_0x1d7146['_onplayerror']=_0xa8aaf2['onplayerror']?[{
'fn':_0xa8aaf2['onplayerror']
}]:[],_0x1d7146['_onpause']=_0xa8aaf2['onpause']?[{
'fn':_0xa8aaf2['onpause']
}]:[],_0x1d7146['_onplay']=_0xa8aaf2['onplay']?[{
'fn':_0xa8aaf2['onplay']
}]:[],_0x1d7146['_onstop']=_0xa8aaf2['onstop']?[{
'fn':_0xa8aaf2['onstop']
}]:[],_0x1d7146['_onmute']=_0xa8aaf2['onmute']?[{
'fn':_0xa8aaf2['onmute']
}]:[],_0x1d7146['_onvolume']=_0xa8aaf2['onvolume']?[{
'fn':_0xa8aaf2['onvolume']
}]:[],_0x1d7146['_onrate']=_0xa8aaf2['onrate']?[{
'fn':_0xa8aaf2['onrate']
}]:[],_0x1d7146['_onseek']=_0xa8aaf2['onseek']?[{
'fn':_0xa8aaf2['onseek']
}]:[],_0x1d7146['_onunlock']=_0xa8aaf2['onunlock']?[{
'fn':_0xa8aaf2['onunlock']
}]:[],_0x1d7146['_onresume']=[],_0x1d7146['_webAudio']=_0x2079c0['usingWebAudio']&&!_0x1d7146['_html5'],'undefined'!==typeof _0x2079c0['ctx']&&_0x2079c0['ctx']&&_0x2079c0['autoUnlock']&&_0x2079c0['_unlockAudio'](),_0x2079c0['_howls']['push'](_0x1d7146),_0x1d7146['_autoplay']&&_0x1d7146['_queue']['push']({
'event':'play','action':function(){
_0x1d7146['play']();

}
}),_0x1d7146['_preload']&&'none'!==_0x1d7146['_preload']&&_0x1d7146['load'](),_0x1d7146;

},'load':function(){
var _0x4ddc74=null;
if(_0x2079c0['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x5ba994=0x0;
_0x5ba994<this['_src']['length'];
_0x5ba994++){
var _0x5d7de0,_0x2ab285;
if(this['_format']&&this['_format'][_0x5ba994])_0x5d7de0=this['_format'][_0x5ba994];
else{
_0x2ab285=this['_src'][_0x5ba994];
if('string'!==typeof _0x2ab285){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x5d7de0=/^data:audio\/([^;
,]+);
/i['exec'](_0x2ab285))||(_0x5d7de0=/\.([^.]+)$/['exec'](_0x2ab285['split']('?',0x1)[0x0])),_0x5d7de0&&(_0x5d7de0=_0x5d7de0[0x1]['toLowerCase']());

}_0x5d7de0||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x5d7de0&&_0x2079c0['codecs'](_0x5d7de0)){
_0x4ddc74=this['_src'][_0x5ba994];
break;

}
}if(_0x4ddc74){
this['_src']=_0x4ddc74,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x4ddc74['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x3e64d9(this);
if(this['_webAudio']){
var _0x5030f3=this,_0x1636d9=_0x5030f3['_src'];
if(_0x3de648[_0x1636d9])_0x5030f3['_duration']=_0x3de648[_0x1636d9]['duration'],_0x1e3c9e(_0x5030f3);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x1636d9)){
_0x4ddc74=atob(_0x1636d9['split'](',')[0x1]),_0x5ba994=new Uint8Array(_0x4ddc74['length']);
for(_0x5d7de0=0x0;
_0x5d7de0<_0x4ddc74['length'];
++_0x5d7de0)_0x5ba994[_0x5d7de0]=_0x4ddc74['charCodeAt'](_0x5d7de0);
_0x526cf3(_0x5ba994['buffer'],_0x5030f3);

}else{
var _0x218ea7=new XMLHttpRequest();
_0x218ea7['open'](_0x5030f3['_xhr']['method'],_0x1636d9,!0x0),_0x218ea7['withCredentials']=_0x5030f3['_xhr']['withCredentials'],_0x218ea7['responseType']='arraybuffer',_0x5030f3['_xhr']['headers']&&Object['keys'](_0x5030f3['_xhr']['headers'])['forEach'](function(_0x579f8e){
_0x218ea7['setRequestHeader'](_0x579f8e,_0x5030f3['_xhr']['headers'][_0x579f8e]);

}),_0x218ea7['onload']=function(){
var _0x56135b=(_0x218ea7['status']+'')[0x0];
'0'!==_0x56135b&&'2'!==_0x56135b&&'3'!==_0x56135b?_0x5030f3['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x218ea7['status']+'.'):_0x526cf3(_0x218ea7['response'],_0x5030f3);

},_0x218ea7['onerror']=function(){
_0x5030f3['_webAudio']&&(_0x5030f3['_html5']=!0x0,_0x5030f3['_webAudio']=!0x1,_0x5030f3['_sounds']=[],delete _0x3de648[_0x1636d9],_0x5030f3['load']());

};
try{
_0x218ea7['send']();

}catch(_0x3e8619){
_0x218ea7['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1fce09,_0x2823c9){
var _0x194e08=this,_0x44fbe0=null;
if('number'===typeof _0x1fce09)_0x44fbe0=_0x1fce09,_0x1fce09=null;
else{
if('string'===typeof _0x1fce09&&'loaded'===_0x194e08['_state']&&!_0x194e08['_sprite'][_0x1fce09])return null;
if('undefined'===typeof _0x1fce09&&(_0x1fce09='__default',!_0x194e08['_playLock'])){
for(var _0x23439b=0x0,_0x29c56f=0x0;
_0x29c56f<_0x194e08['_sounds']['length'];
_0x29c56f++)_0x194e08['_sounds'][_0x29c56f]['_paused']&&!_0x194e08['_sounds'][_0x29c56f]['_ended']&&(_0x23439b++,_0x44fbe0=_0x194e08['_sounds'][_0x29c56f]['_id']);
0x1===_0x23439b?_0x1fce09=null:_0x44fbe0=null;

}
}var _0x2e59a9=_0x44fbe0?_0x194e08['_soundById'](_0x44fbe0):_0x194e08['_inactiveSound']();
if(!_0x2e59a9)return null;
_0x44fbe0&&!_0x1fce09&&(_0x1fce09=_0x2e59a9['_sprite']||'__default');
if('loaded'!==_0x194e08['_state']){
_0x2e59a9['_sprite']=_0x1fce09,_0x2e59a9['_ended']=!0x1;
var _0x14188f=_0x2e59a9['_id'];
return _0x194e08['_queue']['push']({
'event':'play','action':function(){
_0x194e08['play'](_0x14188f);

}
}),_0x14188f;

}if(_0x44fbe0&&!_0x2e59a9['_paused'])return _0x2823c9||_0x194e08['_loadQueue']('play'),_0x2e59a9['_id'];
_0x194e08['_webAudio']&&_0x2079c0['_autoResume']();
var _0x6dab19=Math['max'](0x0,0x0<_0x2e59a9['_seek']?_0x2e59a9['_seek']:_0x194e08['_sprite'][_0x1fce09][0x0]/0x3e8),_0x2061f6=Math['max'](0x0,(_0x194e08['_sprite'][_0x1fce09][0x0]+_0x194e08['_sprite'][_0x1fce09][0x1])/0x3e8-_0x6dab19),_0x484e9e=0x3e8*_0x2061f6/Math['abs'](_0x2e59a9['_rate']),_0x17523c=_0x194e08['_sprite'][_0x1fce09][0x0]/0x3e8,_0x48c3db=(_0x194e08['_sprite'][_0x1fce09][0x0]+_0x194e08['_sprite'][_0x1fce09][0x1])/0x3e8;
_0x2e59a9['_sprite']=_0x1fce09,_0x2e59a9['_ended']=!0x1;
var _0x477ac9=function(){
_0x2e59a9['_paused']=!0x1,_0x2e59a9['_seek']=_0x6dab19,_0x2e59a9['_start']=_0x17523c,_0x2e59a9['_stop']=_0x48c3db,_0x2e59a9['_loop']=!(!_0x2e59a9['_loop']&&!_0x194e08['_sprite'][_0x1fce09][0x2]);

};
if(_0x6dab19>=_0x48c3db)_0x194e08['_ended'](_0x2e59a9);
else{
var _0xd94926=_0x2e59a9['_node'];
if(_0x194e08['_webAudio'])_0x44fbe0=function(){
_0x194e08['_playLock']=!0x1,_0x477ac9(),_0x194e08['_refreshBuffer'](_0x2e59a9),_0xd94926['gain']['setValueAtTime'](_0x2e59a9['_muted']||_0x194e08['_muted']?0x0:_0x2e59a9['_volume'],_0x2079c0['ctx']['currentTime']),_0x2e59a9['_playStart']=_0x2079c0['ctx']['currentTime'],'undefined'===typeof _0xd94926['bufferSource']['start']?_0x2e59a9['_loop']?_0xd94926['bufferSource']['noteGrainOn'](0x0,_0x6dab19,0x15180):_0xd94926['bufferSource']['noteGrainOn'](0x0,_0x6dab19,_0x2061f6):_0x2e59a9['_loop']?_0xd94926['bufferSource']['start'](0x0,_0x6dab19,0x15180):_0xd94926['bufferSource']['start'](0x0,_0x6dab19,_0x2061f6),Infinity!==_0x484e9e&&(_0x194e08['_endTimers'][_0x2e59a9['_id']]=setTimeout(_0x194e08['_ended']['bind'](_0x194e08,_0x2e59a9),_0x484e9e)),_0x2823c9||setTimeout(function(){
_0x194e08['_emit']('play',_0x2e59a9['_id']),_0x194e08['_loadQueue']();

},0x0);

},'running'===_0x2079c0['state']&&'interrupted'!==_0x2079c0['ctx']['state']?_0x44fbe0():(_0x194e08['_playLock']=!0x0,_0x194e08['once']('resume',_0x44fbe0),_0x194e08['_clearTimer'](_0x2e59a9['_id']));
else{
var _0x407d6f=function(){
_0xd94926['currentTime']=_0x6dab19,_0xd94926['muted']=_0x2e59a9['_muted']||_0x194e08['_muted']||_0x2079c0['_muted']||_0xd94926['muted'],_0xd94926['volume']=_0x2e59a9['_volume']*_0x2079c0['volume'](),_0xd94926['playbackRate']=_0x2e59a9['_rate'];
try{
var _0xf2431d=_0xd94926['play']();
_0xf2431d&&'undefined'!==typeof Promise&&(_0xf2431d instanceof Promise||'function'===typeof _0xf2431d['then'])?(_0x194e08['_playLock']=!0x0,_0x477ac9(),_0xf2431d['then'](function(){
_0x194e08['_playLock']=!0x1,_0xd94926['_unlocked']=!0x0,_0x2823c9||(_0x194e08['_emit']('play',_0x2e59a9['_id']),_0x194e08['_loadQueue']());

})['catch'](function(){
_0x194e08['_playLock']=!0x1,_0x194e08['_emit']('playerror',_0x2e59a9['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x2e59a9['_ended']=!0x0,_0x2e59a9['_paused']=!0x0;

})):_0x2823c9||(_0x194e08['_playLock']=!0x1,_0x477ac9(),_0x194e08['_emit']('play',_0x2e59a9['_id']),_0x194e08['_loadQueue']()),_0xd94926['playbackRate']=_0x2e59a9['_rate'],_0xd94926['paused']?_0x194e08['_emit']('playerror',_0x2e59a9['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1fce09||_0x2e59a9['_loop']?_0x194e08['_endTimers'][_0x2e59a9['_id']]=setTimeout(_0x194e08['_ended']['bind'](_0x194e08,_0x2e59a9),_0x484e9e):(_0x194e08['_endTimers'][_0x2e59a9['_id']]=function(){
_0x194e08['_ended'](_0x2e59a9),_0xd94926['removeEventListener']('ended',_0x194e08['_endTimers'][_0x2e59a9['_id']],!0x1);

},_0xd94926['addEventListener']('ended',_0x194e08['_endTimers'][_0x2e59a9['_id']],!0x1));

}catch(_0x2d96d6){
_0x194e08['_emit']('playerror',_0x2e59a9['_id'],_0x2d96d6);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0xd94926['src']&&(_0xd94926['src']=_0x194e08['_src'],_0xd94926['load']()),_0x44fbe0=window&&window['ejecta']||!_0xd94926['readyState']&&_0x2079c0['_navigator']['isCocoonJS'];
if(0x3<=_0xd94926['readyState']||_0x44fbe0)_0x407d6f();
else{
_0x194e08['_playLock']=!0x0;
var _0x3dbc99=function(){
_0x407d6f(),_0xd94926['removeEventListener'](_0x2079c0['_canPlayEvent'],_0x3dbc99,!0x1);

};
_0xd94926['addEventListener'](_0x2079c0['_canPlayEvent'],_0x3dbc99,!0x1),_0x194e08['_clearTimer'](_0x2e59a9['_id']);

}
}return _0x2e59a9['_id'];

}
},'pause':function(_0x1b174e,_0x14b07d){
var _0x3a540c=this;
if('loaded'!==_0x3a540c['_state']||_0x3a540c['_playLock'])return _0x3a540c['_queue']['push']({
'event':'pause','action':function(){
_0x3a540c['pause'](_0x1b174e);

}
}),_0x3a540c;
for(var _0x139971=_0x3a540c['_getSoundIds'](_0x1b174e),_0xa1be27=0x0;
_0xa1be27<_0x139971['length'];
_0xa1be27++){
_0x3a540c['_clearTimer'](_0x139971[_0xa1be27]);
var _0x2bb238=_0x3a540c['_soundById'](_0x139971[_0xa1be27]);
if(_0x2bb238&&!_0x2bb238['_paused']&&(_0x2bb238['_seek']=_0x3a540c['seek'](_0x139971[_0xa1be27]),_0x2bb238['_rateSeek']=0x0,_0x2bb238['_paused']=!0x0,_0x3a540c['_stopFade'](_0x139971[_0xa1be27]),_0x2bb238['_node'])){
if(_0x3a540c['_webAudio']){
if(!_0x2bb238['_node']['bufferSource'])continue;
'undefined'===typeof _0x2bb238['_node']['bufferSource']['stop']?_0x2bb238['_node']['bufferSource']['noteOff'](0x0):_0x2bb238['_node']['bufferSource']['stop'](0x0),_0x3a540c['_cleanBuffer'](_0x2bb238['_node']);

}else(!isNaN(_0x2bb238['_node']['duration'])||Infinity===_0x2bb238['_node']['duration'])&&_0x2bb238['_node']['pause']();

}_0x14b07d||_0x3a540c['_emit']('pause',_0x2bb238?_0x2bb238['_id']:null);

}return _0x3a540c;

},'stop':function(_0x3c757c,_0xd03f10){
var _0x2b6e94=this;
if('loaded'!==_0x2b6e94['_state']||_0x2b6e94['_playLock'])return _0x2b6e94['_queue']['push']({
'event':'stop','action':function(){
_0x2b6e94['stop'](_0x3c757c);

}
}),_0x2b6e94;
for(var _0x43733d=_0x2b6e94['_getSoundIds'](_0x3c757c),_0x312978=0x0;
_0x312978<_0x43733d['length'];
_0x312978++){
_0x2b6e94['_clearTimer'](_0x43733d[_0x312978]);
var _0x2f691f=_0x2b6e94['_soundById'](_0x43733d[_0x312978]);
if(_0x2f691f){
_0x2f691f['_seek']=_0x2f691f['_start']||0x0,_0x2f691f['_rateSeek']=0x0,_0x2f691f['_paused']=!0x0,_0x2f691f['_ended']=!0x0,_0x2b6e94['_stopFade'](_0x43733d[_0x312978]);
if(_0x2f691f['_node']){
if(_0x2b6e94['_webAudio'])_0x2f691f['_node']['bufferSource']&&('undefined'===typeof _0x2f691f['_node']['bufferSource']['stop']?_0x2f691f['_node']['bufferSource']['noteOff'](0x0):_0x2f691f['_node']['bufferSource']['stop'](0x0),_0x2b6e94['_cleanBuffer'](_0x2f691f['_node']));
else{
if(!isNaN(_0x2f691f['_node']['duration'])||Infinity===_0x2f691f['_node']['duration'])_0x2f691f['_node']['currentTime']=_0x2f691f['_start']||0x0,_0x2f691f['_node']['pause'](),Infinity===_0x2f691f['_node']['duration']&&_0x2b6e94['_clearSound'](_0x2f691f['_node']);

}
}_0xd03f10||_0x2b6e94['_emit']('stop',_0x2f691f['_id']);

}
}return _0x2b6e94;

},'mute':function(_0x26547b,_0x445b65){
var _0x3cddce=this;
if('loaded'!==_0x3cddce['_state']||_0x3cddce['_playLock'])return _0x3cddce['_queue']['push']({
'event':'mute','action':function(){
_0x3cddce['mute'](_0x26547b,_0x445b65);

}
}),_0x3cddce;
if('undefined'===typeof _0x445b65){
if('boolean'===typeof _0x26547b)_0x3cddce['_muted']=_0x26547b;
else return _0x3cddce['_muted'];

}for(var _0x184c85=_0x3cddce['_getSoundIds'](_0x445b65),_0x49c57d=0x0;
_0x49c57d<_0x184c85['length'];
_0x49c57d++){
var _0x3a81df=_0x3cddce['_soundById'](_0x184c85[_0x49c57d]);
_0x3a81df&&(_0x3a81df['_muted']=_0x26547b,_0x3a81df['_interval']&&_0x3cddce['_stopFade'](_0x3a81df['_id']),_0x3cddce['_webAudio']&&_0x3a81df['_node']?_0x3a81df['_node']['gain']['setValueAtTime'](_0x26547b?0x0:_0x3a81df['_volume'],_0x2079c0['ctx']['currentTime']):_0x3a81df['_node']&&(_0x3a81df['_node']['muted']=_0x2079c0['_muted']?!0x0:_0x26547b),_0x3cddce['_emit']('mute',_0x3a81df['_id']));

}return _0x3cddce;

},'volume':function(){
var _0x1688da=this,_0x5d3d1a=arguments,_0x322c50,_0x356064;
if(0x0===_0x5d3d1a['length'])return _0x1688da['_volume'];
0x1===_0x5d3d1a['length']||0x2===_0x5d3d1a['length']&&'undefined'===typeof _0x5d3d1a[0x1]?0x0<=_0x1688da['_getSoundIds']()['indexOf'](_0x5d3d1a[0x0])?_0x356064=parseInt(_0x5d3d1a[0x0],0xa):_0x322c50=parseFloat(_0x5d3d1a[0x0]):0x2<=_0x5d3d1a['length']&&(_0x322c50=parseFloat(_0x5d3d1a[0x0]),_0x356064=parseInt(_0x5d3d1a[0x1],0xa));
var _0x13b9eb;
if('undefined'!==typeof _0x322c50&&0x0<=_0x322c50&&0x1>=_0x322c50){
if('loaded'!==_0x1688da['_state']||_0x1688da['_playLock'])return _0x1688da['_queue']['push']({
'event':'volume','action':function(){
_0x1688da['volume']['apply'](_0x1688da,_0x5d3d1a);

}
}),_0x1688da;
'undefined'===typeof _0x356064&&(_0x1688da['_volume']=_0x322c50),_0x356064=_0x1688da['_getSoundIds'](_0x356064);
for(var _0x4d027d=0x0;
_0x4d027d<_0x356064['length'];
_0x4d027d++)if(_0x13b9eb=_0x1688da['_soundById'](_0x356064[_0x4d027d]))_0x13b9eb['_volume']=_0x322c50,_0x5d3d1a[0x2]||_0x1688da['_stopFade'](_0x356064[_0x4d027d]),_0x1688da['_webAudio']&&_0x13b9eb['_node']&&!_0x13b9eb['_muted']?_0x13b9eb['_node']['gain']['setValueAtTime'](_0x322c50,_0x2079c0['ctx']['currentTime']):_0x13b9eb['_node']&&!_0x13b9eb['_muted']&&(_0x13b9eb['_node']['volume']=_0x322c50*_0x2079c0['volume']()),_0x1688da['_emit']('volume',_0x13b9eb['_id']);

}else return(_0x13b9eb=_0x356064?_0x1688da['_soundById'](_0x356064):_0x1688da['_sounds'][0x0])?_0x13b9eb['_volume']:0x0;
return _0x1688da;

},'fade':function(_0x133d81,_0x5425ec,_0x244d87,_0x21018b){
var _0x10e18b=this;
if('loaded'!==_0x10e18b['_state']||_0x10e18b['_playLock'])return _0x10e18b['_queue']['push']({
'event':'fade','action':function(){
_0x10e18b['fade'](_0x133d81,_0x5425ec,_0x244d87,_0x21018b);

}
}),_0x10e18b;
_0x133d81=Math['min'](Math['max'](0x0,parseFloat(_0x133d81)),0x1),_0x5425ec=Math['min'](Math['max'](0x0,parseFloat(_0x5425ec)),0x1),_0x244d87=parseFloat(_0x244d87),_0x10e18b['volume'](_0x133d81,_0x21018b);
for(var _0x1abd58=_0x10e18b['_getSoundIds'](_0x21018b),_0x519172=0x0;
_0x519172<_0x1abd58['length'];
_0x519172++){
var _0x47c8a4=_0x10e18b['_soundById'](_0x1abd58[_0x519172]);
if(_0x47c8a4){
_0x21018b||_0x10e18b['_stopFade'](_0x1abd58[_0x519172]);
if(_0x10e18b['_webAudio']&&!_0x47c8a4['_muted']){
var _0x7c6e08=_0x2079c0['ctx']['currentTime'],_0x4a5ada=_0x7c6e08+_0x244d87/0x3e8;
_0x47c8a4['_volume']=_0x133d81,_0x47c8a4['_node']['gain']['setValueAtTime'](_0x133d81,_0x7c6e08),_0x47c8a4['_node']['gain']['linearRampToValueAtTime'](_0x5425ec,_0x4a5ada);

}_0x10e18b['_startFadeInterval'](_0x47c8a4,_0x133d81,_0x5425ec,_0x244d87,_0x1abd58[_0x519172],'undefined'===typeof _0x21018b);

}
}return _0x10e18b;

},'_startFadeInterval':function(_0x243cd5,_0x44bb3c,_0x40731e,_0x2d5ec9,_0x110a6a,_0x2bc015){
var _0x56e613=this,_0x3266e7=_0x44bb3c,_0x484c08=_0x40731e-_0x44bb3c;
_0x110a6a=Math['abs'](_0x484c08/0.01),_0x110a6a=Math['max'](0x4,0x0<_0x110a6a?_0x2d5ec9/_0x110a6a:_0x2d5ec9);
var _0x39d7c5=Date['now']();
_0x243cd5['_fadeTo']=_0x40731e,_0x243cd5['_interval']=setInterval(function(){
var _0x5c7fbf=(Date['now']()-_0x39d7c5)/_0x2d5ec9;
_0x39d7c5=Date['now'](),_0x3266e7+=_0x484c08*_0x5c7fbf,_0x3266e7=0x0>_0x484c08?Math['max'](_0x40731e,_0x3266e7):Math['min'](_0x40731e,_0x3266e7),_0x3266e7=Math['round'](0x64*_0x3266e7)/0x64,_0x56e613['_webAudio']?_0x243cd5['_volume']=_0x3266e7:_0x56e613['volume'](_0x3266e7,_0x243cd5['_id'],!0x0),_0x2bc015&&(_0x56e613['_volume']=_0x3266e7);
if(_0x40731e<_0x44bb3c&&_0x3266e7<=_0x40731e||_0x40731e>_0x44bb3c&&_0x3266e7>=_0x40731e)clearInterval(_0x243cd5['_interval']),_0x243cd5['_interval']=null,_0x243cd5['_fadeTo']=null,_0x56e613['volume'](_0x40731e,_0x243cd5['_id']),_0x56e613['_emit']('fade',_0x243cd5['_id']);

},_0x110a6a);

},'_stopFade':function(_0x4da62d){
var _0x49de7c=this['_soundById'](_0x4da62d);
return _0x49de7c&&_0x49de7c['_interval']&&(this['_webAudio']&&_0x49de7c['_node']['gain']['cancelScheduledValues'](_0x2079c0['ctx']['currentTime']),clearInterval(_0x49de7c['_interval']),_0x49de7c['_interval']=null,this['volume'](_0x49de7c['_fadeTo'],_0x4da62d),_0x49de7c['_fadeTo']=null,this['_emit']('fade',_0x4da62d)),this;

},'loop':function(){
var _0x18ef89=arguments,_0x2ac4f4,_0x478b36;
if(0x0===_0x18ef89['length'])return this['_loop'];
if(0x1===_0x18ef89['length']){
if('boolean'===typeof _0x18ef89[0x0])this['_loop']=_0x2ac4f4=_0x18ef89[0x0];
else return(_0x18ef89=this['_soundById'](parseInt(_0x18ef89[0x0],0xa)))?_0x18ef89['_loop']:!0x1;

}else 0x2===_0x18ef89['length']&&(_0x2ac4f4=_0x18ef89[0x0],_0x478b36=parseInt(_0x18ef89[0x1],0xa));
_0x478b36=this['_getSoundIds'](_0x478b36);
for(var _0x3f1f00=0x0;
_0x3f1f00<_0x478b36['length'];
_0x3f1f00++)if(_0x18ef89=this['_soundById'](_0x478b36[_0x3f1f00])){
if(_0x18ef89['_loop']=_0x2ac4f4,this['_webAudio']&&_0x18ef89['_node']&&_0x18ef89['_node']['bufferSource']&&(_0x18ef89['_node']['bufferSource']['loop']=_0x2ac4f4))_0x18ef89['_node']['bufferSource']['loopStart']=_0x18ef89['_start']||0x0,_0x18ef89['_node']['bufferSource']['loopEnd']=_0x18ef89['_stop'];

}return this;

},'rate':function(){
var _0x550153=this,_0xa042b5=arguments,_0x3dcc96,_0x48122c;
0x0===_0xa042b5['length']?_0x48122c=_0x550153['_sounds'][0x0]['_id']:0x1===_0xa042b5['length']?0x0<=_0x550153['_getSoundIds']()['indexOf'](_0xa042b5[0x0])?_0x48122c=parseInt(_0xa042b5[0x0],0xa):_0x3dcc96=parseFloat(_0xa042b5[0x0]):0x2===_0xa042b5['length']&&(_0x3dcc96=parseFloat(_0xa042b5[0x0]),_0x48122c=parseInt(_0xa042b5[0x1],0xa));
var _0x28b7dd;
if('number'===typeof _0x3dcc96){
if('loaded'!==_0x550153['_state']||_0x550153['_playLock'])return _0x550153['_queue']['push']({
'event':'rate','action':function(){
_0x550153['rate']['apply'](_0x550153,_0xa042b5);

}
}),_0x550153;
'undefined'===typeof _0x48122c&&(_0x550153['_rate']=_0x3dcc96),_0x48122c=_0x550153['_getSoundIds'](_0x48122c);
for(var _0x27d0f2=0x0;
_0x27d0f2<_0x48122c['length'];
_0x27d0f2++)if(_0x28b7dd=_0x550153['_soundById'](_0x48122c[_0x27d0f2])){
_0x550153['playing'](_0x48122c[_0x27d0f2])&&(_0x28b7dd['_rateSeek']=_0x550153['seek'](_0x48122c[_0x27d0f2]),_0x28b7dd['_playStart']=_0x550153['_webAudio']?_0x2079c0['ctx']['currentTime']:_0x28b7dd['_playStart']),_0x28b7dd['_rate']=_0x3dcc96,_0x550153['_webAudio']&&_0x28b7dd['_node']&&_0x28b7dd['_node']['bufferSource']?_0x28b7dd['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3dcc96,_0x2079c0['ctx']['currentTime']):_0x28b7dd['_node']&&(_0x28b7dd['_node']['playbackRate']=_0x3dcc96);
var _0x4fc0a1=_0x550153['seek'](_0x48122c[_0x27d0f2]),_0x4fc0a1=0x3e8*((_0x550153['_sprite'][_0x28b7dd['_sprite']][0x0]+_0x550153['_sprite'][_0x28b7dd['_sprite']][0x1])/0x3e8-_0x4fc0a1)/Math['abs'](_0x28b7dd['_rate']);
if(_0x550153['_endTimers'][_0x48122c[_0x27d0f2]]||!_0x28b7dd['_paused'])_0x550153['_clearTimer'](_0x48122c[_0x27d0f2]),_0x550153['_endTimers'][_0x48122c[_0x27d0f2]]=setTimeout(_0x550153['_ended']['bind'](_0x550153,_0x28b7dd),_0x4fc0a1);
_0x550153['_emit']('rate',_0x28b7dd['_id']);

}
}else return(_0x28b7dd=_0x550153['_soundById'](_0x48122c))?_0x28b7dd['_rate']:_0x550153['_rate'];
return _0x550153;

},'seek':function(){
var _0x57907f=this,_0x3bbaf6=arguments,_0x571224,_0x518a92;
0x0===_0x3bbaf6['length']?_0x518a92=_0x57907f['_sounds'][0x0]['_id']:0x1===_0x3bbaf6['length']?0x0<=_0x57907f['_getSoundIds']()['indexOf'](_0x3bbaf6[0x0])?_0x518a92=parseInt(_0x3bbaf6[0x0],0xa):_0x57907f['_sounds']['length']&&(_0x518a92=_0x57907f['_sounds'][0x0]['_id'],_0x571224=parseFloat(_0x3bbaf6[0x0])):0x2===_0x3bbaf6['length']&&(_0x571224=parseFloat(_0x3bbaf6[0x0]),_0x518a92=parseInt(_0x3bbaf6[0x1],0xa));
if('undefined'===typeof _0x518a92)return _0x57907f;
if('loaded'!==_0x57907f['_state']||_0x57907f['_playLock'])return _0x57907f['_queue']['push']({
'event':'seek','action':function(){
_0x57907f['seek']['apply'](_0x57907f,_0x3bbaf6);

}
}),_0x57907f;
var _0x84d5d3=_0x57907f['_soundById'](_0x518a92);
if(_0x84d5d3){
if('number'===typeof _0x571224&&0x0<=_0x571224){
var _0x23e105=_0x57907f['playing'](_0x518a92);
_0x23e105&&_0x57907f['pause'](_0x518a92,!0x0),_0x84d5d3['_seek']=_0x571224,_0x84d5d3['_ended']=!0x1,_0x57907f['_clearTimer'](_0x518a92),!_0x57907f['_webAudio']&&_0x84d5d3['_node']&&!isNaN(_0x84d5d3['_node']['duration'])&&(_0x84d5d3['_node']['currentTime']=_0x571224);
var _0x10f792=function(){
_0x57907f['_emit']('seek',_0x518a92),_0x23e105&&_0x57907f['play'](_0x518a92,!0x0);

};
if(_0x23e105&&!_0x57907f['_webAudio']){
var _0x19c408=function(){
_0x57907f['_playLock']?setTimeout(_0x19c408,0x0):_0x10f792();

};
setTimeout(_0x19c408,0x0);

}else _0x10f792();

}else return _0x57907f['_webAudio']?(_0x571224=_0x57907f['playing'](_0x518a92)?_0x2079c0['ctx']['currentTime']-_0x84d5d3['_playStart']:0x0,_0x84d5d3['_seek']+((_0x84d5d3['_rateSeek']?_0x84d5d3['_rateSeek']-_0x84d5d3['_seek']:0x0)+_0x571224*Math['abs'](_0x84d5d3['_rate']))):_0x84d5d3['_node']['currentTime'];

}return _0x57907f;

},'playing':function(_0x31341b){
if('number'===typeof _0x31341b)return(_0x31341b=this['_soundById'](_0x31341b))?!_0x31341b['_paused']:!0x1;
for(_0x31341b=0x0;
_0x31341b<this['_sounds']['length'];
_0x31341b++)if(!this['_sounds'][_0x31341b]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0xf6a541){
var _0x3d4cb8=this['_duration'];
return(_0xf6a541=this['_soundById'](_0xf6a541))&&(_0x3d4cb8=this['_sprite'][_0xf6a541['_sprite']][0x1]/0x3e8),_0x3d4cb8;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xe4e957=this['_sounds'],_0x31481b=0x0;
_0x31481b<_0xe4e957['length'];
_0x31481b++)_0xe4e957[_0x31481b]['_paused']||this['stop'](_0xe4e957[_0x31481b]['_id']),this['_webAudio']||(this['_clearSound'](_0xe4e957[_0x31481b]['_node']),_0xe4e957[_0x31481b]['_node']['removeEventListener']('error',_0xe4e957[_0x31481b]['_errorFn'],!0x1),_0xe4e957[_0x31481b]['_node']['removeEventListener'](_0x2079c0['_canPlayEvent'],_0xe4e957[_0x31481b]['_loadFn'],!0x1),_0x2079c0['_releaseHtml5Audio'](_0xe4e957[_0x31481b]['_node'])),delete _0xe4e957[_0x31481b]['_node'],this['_clearTimer'](_0xe4e957[_0x31481b]['_id']);
_0x31481b=_0x2079c0['_howls']['indexOf'](this),0x0<=_0x31481b&&_0x2079c0['_howls']['splice'](_0x31481b,0x1),_0xe4e957=!0x0;
for(_0x31481b=0x0;
_0x31481b<_0x2079c0['_howls']['length'];
_0x31481b++)if(_0x2079c0['_howls'][_0x31481b]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x2079c0['_howls'][_0x31481b]['_src'])){
_0xe4e957=!0x1;
break;

}return _0x3de648&&_0xe4e957&&delete _0x3de648[this['_src']],_0x2079c0['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x1631f1,_0x14f8b3,_0xc8c566,_0x4777a7){
return _0x1631f1=this['_on'+_0x1631f1],'function'===typeof _0x14f8b3&&_0x1631f1['push'](_0x4777a7?{
'id':_0xc8c566,'fn':_0x14f8b3,'once':_0x4777a7
}:{
'id':_0xc8c566,'fn':_0x14f8b3
}),this;

},'off':function(_0x7c8d0b,_0x2cf89b,_0x51a60e){
var _0x40a71b=this['_on'+_0x7c8d0b],_0xec6934=0x0;
'number'===typeof _0x2cf89b&&(_0x51a60e=_0x2cf89b,_0x2cf89b=null);
if(_0x2cf89b||_0x51a60e)for(_0xec6934=0x0;
_0xec6934<_0x40a71b['length'];
_0xec6934++){
if(_0x7c8d0b=_0x51a60e===_0x40a71b[_0xec6934]['id'],_0x2cf89b===_0x40a71b[_0xec6934]['fn']&&_0x7c8d0b||!_0x2cf89b&&_0x7c8d0b){
_0x40a71b['splice'](_0xec6934,0x1);
break;

}
}else{
if(_0x7c8d0b)this['_on'+_0x7c8d0b]=[];
else{
_0x2cf89b=Object['keys'](this);
for(_0xec6934=0x0;
_0xec6934<_0x2cf89b['length'];
_0xec6934++)0x0===_0x2cf89b[_0xec6934]['indexOf']('_on')&&Array['isArray'](this[_0x2cf89b[_0xec6934]])&&(this[_0x2cf89b[_0xec6934]]=[]);

}
}return this;

},'once':function(_0x23a8f2,_0x1591af,_0x5314ab){
return this['on'](_0x23a8f2,_0x1591af,_0x5314ab,0x1),this;

},'_emit':function(_0x4a8026,_0x480276,_0x30a595){
for(var _0x372619=this['_on'+_0x4a8026],_0x370ac8=_0x372619['length']-0x1;
0x0<=_0x370ac8;
_0x370ac8--)if(!_0x372619[_0x370ac8]['id']||_0x372619[_0x370ac8]['id']===_0x480276||'load'===_0x4a8026)setTimeout(function(_0x48410e){
_0x48410e['call'](this,_0x480276,_0x30a595);

}['bind'](this,_0x372619[_0x370ac8]['fn']),0x0),_0x372619[_0x370ac8]['once']&&this['off'](_0x4a8026,_0x372619[_0x370ac8]['fn'],_0x372619[_0x370ac8]['id']);
return this['_loadQueue'](_0x4a8026),this;

},'_loadQueue':function(_0x3d0769){
if(0x0<this['_queue']['length']){
var _0x1a69d8=this['_queue'][0x0];
_0x1a69d8['event']===_0x3d0769&&(this['_queue']['shift'](),this['_loadQueue']()),_0x3d0769||_0x1a69d8['action']();

}return this;

},'_ended':function(_0x419d9a){
var _0x49bdd5=_0x419d9a['_sprite'];
if(!this['_webAudio']&&_0x419d9a['_node']&&!_0x419d9a['_node']['paused']&&!_0x419d9a['_node']['ended']&&_0x419d9a['_node']['currentTime']<_0x419d9a['_stop'])return setTimeout(this['_ended']['bind'](this,_0x419d9a),0x64),this;
_0x49bdd5=!(!_0x419d9a['_loop']&&!this['_sprite'][_0x49bdd5][0x2]),this['_emit']('end',_0x419d9a['_id']),!this['_webAudio']&&_0x49bdd5&&this['stop'](_0x419d9a['_id'],!0x0)['play'](_0x419d9a['_id']);
if(this['_webAudio']&&_0x49bdd5){
this['_emit']('play',_0x419d9a['_id']),_0x419d9a['_seek']=_0x419d9a['_start']||0x0,_0x419d9a['_rateSeek']=0x0,_0x419d9a['_playStart']=_0x2079c0['ctx']['currentTime'];
var _0x352d0b=0x3e8*(_0x419d9a['_stop']-_0x419d9a['_start'])/Math['abs'](_0x419d9a['_rate']);
this['_endTimers'][_0x419d9a['_id']]=setTimeout(this['_ended']['bind'](this,_0x419d9a),_0x352d0b);

}return this['_webAudio']&&!_0x49bdd5&&(_0x419d9a['_paused']=!0x0,_0x419d9a['_ended']=!0x0,_0x419d9a['_seek']=_0x419d9a['_start']||0x0,_0x419d9a['_rateSeek']=0x0,this['_clearTimer'](_0x419d9a['_id']),this['_cleanBuffer'](_0x419d9a['_node']),_0x2079c0['_autoSuspend']()),!this['_webAudio']&&!_0x49bdd5&&this['stop'](_0x419d9a['_id'],!0x0),this;

},'_clearTimer':function(_0x5c0249){
if(this['_endTimers'][_0x5c0249]){
if('function'!==typeof this['_endTimers'][_0x5c0249])clearTimeout(this['_endTimers'][_0x5c0249]);
else{
var _0x328346=this['_soundById'](_0x5c0249);
_0x328346&&_0x328346['_node']&&_0x328346['_node']['removeEventListener']('ended',this['_endTimers'][_0x5c0249],!0x1);

}delete this['_endTimers'][_0x5c0249];

}return this;

},'_soundById':function(_0x3b8076){
for(var _0x1be651=0x0;
_0x1be651<this['_sounds']['length'];
_0x1be651++)if(_0x3b8076===this['_sounds'][_0x1be651]['_id'])return this['_sounds'][_0x1be651];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2d2b17=0x0;
_0x2d2b17<this['_sounds']['length'];
_0x2d2b17++)if(this['_sounds'][_0x2d2b17]['_ended'])return this['_sounds'][_0x2d2b17]['reset']();
return new _0x3e64d9(this);

},'_drain':function(){
var _0x565e99=this['_pool'],_0x27e77f=0x0,_0x560382=0x0;
if(!(this['_sounds']['length']<_0x565e99)){
for(_0x560382=0x0;
_0x560382<this['_sounds']['length'];
_0x560382++)this['_sounds'][_0x560382]['_ended']&&_0x27e77f++;
for(_0x560382=this['_sounds']['length']-0x1;
0x0<=_0x560382&&!(_0x27e77f<=_0x565e99);
_0x560382--)this['_sounds'][_0x560382]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x560382]['_node']&&this['_sounds'][_0x560382]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x560382,0x1),_0x27e77f--);

}
},'_getSoundIds':function(_0x22a019){
if('undefined'===typeof _0x22a019){
_0x22a019=[];
for(var _0x4f581c=0x0;
_0x4f581c<this['_sounds']['length'];
_0x4f581c++)_0x22a019['push'](this['_sounds'][_0x4f581c]['_id']);
return _0x22a019;

}return[_0x22a019];

},'_refreshBuffer':function(_0x1448b6){
_0x1448b6['_node']['bufferSource']=_0x2079c0['ctx']['createBufferSource'](),_0x1448b6['_node']['bufferSource']['buffer']=_0x3de648[this['_src']],_0x1448b6['_panner']?_0x1448b6['_node']['bufferSource']['connect'](_0x1448b6['_panner']):_0x1448b6['_node']['bufferSource']['connect'](_0x1448b6['_node']);
if(_0x1448b6['_node']['bufferSource']['loop']=_0x1448b6['_loop'])_0x1448b6['_node']['bufferSource']['loopStart']=_0x1448b6['_start']||0x0,_0x1448b6['_node']['bufferSource']['loopEnd']=_0x1448b6['_stop']||0x0;
return _0x1448b6['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1448b6['_rate'],_0x2079c0['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x26cc74){
var _0x2c8ba8=_0x2079c0['_navigator']&&0x0<=_0x2079c0['_navigator']['vendor']['indexOf']('Apple');
if(_0x2079c0['_scratchBuffer']&&_0x26cc74['bufferSource']&&(_0x26cc74['bufferSource']['onended']=null,_0x26cc74['bufferSource']['disconnect'](0x0),_0x2c8ba8))try{
_0x26cc74['bufferSource']['buffer']=_0x2079c0['_scratchBuffer'];

}catch(_0x48bb68){

}return _0x26cc74['bufferSource']=null,this;

},'_clearSound':function(_0x40da9c){
/MSIE |Trident\//['test'](_0x2079c0['_navigator']&&_0x2079c0['_navigator']['userAgent'])||(_0x40da9c['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x3e64d9=function(_0x10dc82){
this['_parent']=_0x10dc82,this['init']();

};
_0x3e64d9['prototype']={
'init':function(){
var _0x1d14c1=this['_parent'];
return this['_muted']=_0x1d14c1['_muted'],this['_loop']=_0x1d14c1['_loop'],this['_volume']=_0x1d14c1['_volume'],this['_rate']=_0x1d14c1['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2079c0['_counter'],_0x1d14c1['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x4d73e6=this['_parent'],_0xa0d0b2=_0x2079c0['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x4d73e6['_webAudio']?(this['_node']='undefined'===typeof _0x2079c0['ctx']['createGain']?_0x2079c0['ctx']['createGainNode']():_0x2079c0['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0xa0d0b2,_0x2079c0['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x2079c0['masterGain'])):_0x2079c0['noAudio']||(this['_node']=_0x2079c0['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x2079c0['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x4d73e6['_src'],this['_node']['preload']=!0x0===_0x4d73e6['_preload']?'auto':_0x4d73e6['_preload'],this['_node']['volume']=_0xa0d0b2*_0x2079c0['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x1c0bed=this['_parent'];
return this['_muted']=_0x1c0bed['_muted'],this['_loop']=_0x1c0bed['_loop'],this['_volume']=_0x1c0bed['_volume'],this['_rate']=_0x1c0bed['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x2079c0['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x22c536=this['_parent'];
_0x22c536['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x22c536['_sprite'])['length']&&(_0x22c536['_sprite']={
'__default':[0x0,0x3e8*_0x22c536['_duration']]
}),'loaded'!==_0x22c536['_state']&&(_0x22c536['_state']='loaded',_0x22c536['_emit']('load'),_0x22c536['_loadQueue']()),this['_node']['removeEventListener'](_0x2079c0['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x3de648={

},_0x526cf3=function(_0x39bfdb,_0x3d7955){
var _0x28c31f=function(){
_0x3d7955['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x5aefb3=function(_0x4b722e){
_0x4b722e&&0x0<_0x3d7955['_sounds']['length']?(_0x3de648[_0x3d7955['_src']]=_0x4b722e,_0x1e3c9e(_0x3d7955,_0x4b722e)):_0x28c31f();

};
'undefined'!==typeof Promise&&0x1===_0x2079c0['ctx']['decodeAudioData']['length']?_0x2079c0['ctx']['decodeAudioData'](_0x39bfdb)['then'](_0x5aefb3)['catch'](_0x28c31f):_0x2079c0['ctx']['decodeAudioData'](_0x39bfdb,_0x5aefb3,_0x28c31f);

},_0x1e3c9e=function(_0x3a718c,_0x16662b){
_0x16662b&&!_0x3a718c['_duration']&&(_0x3a718c['_duration']=_0x16662b['duration']),0x0===Object['keys'](_0x3a718c['_sprite'])['length']&&(_0x3a718c['_sprite']={
'__default':[0x0,0x3e8*_0x3a718c['_duration']]
}),'loaded'!==_0x3a718c['_state']&&(_0x3a718c['_state']='loaded',_0x3a718c['_emit']('load'),_0x3a718c['_loadQueue']());

},_0x18b483=function(){
if(_0x2079c0['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x2079c0['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x2079c0['ctx']=new webkitAudioContext():_0x2079c0['usingWebAudio']=!0x1;

}catch(_0x4ac146){
_0x2079c0['usingWebAudio']=!0x1;

}_0x2079c0['ctx']||(_0x2079c0['usingWebAudio']=!0x1);
var _0x4a2184=/iP(hone|od|ad)/['test'](_0x2079c0['_navigator']&&_0x2079c0['_navigator']['platform']),_0xbaf5d0=_0x2079c0['_navigator']&&_0x2079c0['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0xbaf5d0=_0xbaf5d0?parseInt(_0xbaf5d0[0x1],0xa):null;
_0x4a2184&&_0xbaf5d0&&0x9>_0xbaf5d0&&(_0x4a2184=/safari/['test'](_0x2079c0['_navigator']&&_0x2079c0['_navigator']['userAgent']['toLowerCase']()),_0x2079c0['_navigator']&&!_0x4a2184&&(_0x2079c0['usingWebAudio']=!0x1)),_0x2079c0['usingWebAudio']&&(_0x2079c0['masterGain']='undefined'===typeof _0x2079c0['ctx']['createGain']?_0x2079c0['ctx']['createGainNode']():_0x2079c0['ctx']['createGain'](),_0x2079c0['masterGain']['gain']['setValueAtTime'](_0x2079c0['_muted']?0x0:_0x2079c0['_volume'],_0x2079c0['ctx']['currentTime']),_0x2079c0['masterGain']['connect'](_0x2079c0['ctx']['destination'])),_0x2079c0['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x2079c0,'Howl':_0xaef0a2
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x2079c0,exports['Howl']=_0xaef0a2),'undefined'!==typeof global?(global['HowlerGlobal']=_0x25e6bd,global['Howler']=_0x2079c0,global['Howl']=_0xaef0a2,global['Sound']=_0x3e64d9):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x25e6bd,window['Howler']=_0x2079c0,window['Howl']=_0xaef0a2,window['Sound']=_0x3e64d9);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x48f7a){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0xae9c17=this['_howls']['length']-0x1;
0x0<=_0xae9c17;
_0xae9c17--)this['_howls'][_0xae9c17]['stereo'](_0x48f7a);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x4d8229,_0x351a32,_0x2c6c0b){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x351a32='number'!==typeof _0x351a32?this['_pos'][0x1]:_0x351a32,_0x2c6c0b='number'!==typeof _0x2c6c0b?this['_pos'][0x2]:_0x2c6c0b;
if('number'===typeof _0x4d8229)this['_pos']=[_0x4d8229,_0x351a32,_0x2c6c0b],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0xced8f0,_0x3fc868,_0x245ce0,_0x1b6acf,_0x2288da,_0x2bbdbf){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x47bd8f=this['_orientation'];
_0x3fc868='number'!==typeof _0x3fc868?_0x47bd8f[0x1]:_0x3fc868,_0x245ce0='number'!==typeof _0x245ce0?_0x47bd8f[0x2]:_0x245ce0,_0x1b6acf='number'!==typeof _0x1b6acf?_0x47bd8f[0x3]:_0x1b6acf,_0x2288da='number'!==typeof _0x2288da?_0x47bd8f[0x4]:_0x2288da,_0x2bbdbf='number'!==typeof _0x2bbdbf?_0x47bd8f[0x5]:_0x2bbdbf;
if('number'===typeof _0xced8f0)this['_orientation']=[_0xced8f0,_0x3fc868,_0x245ce0,_0x1b6acf,_0x2288da,_0x2bbdbf],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0xced8f0,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x3fc868,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x245ce0,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1b6acf,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x2288da,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2bbdbf,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0xced8f0,_0x3fc868,_0x245ce0,_0x1b6acf,_0x2288da,_0x2bbdbf);
else return _0x47bd8f;
return this;

};
var _0x5e05e9=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4293d6){
return this['_orientation']=_0x4293d6['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x4293d6['stereo']||null,this['_pos']=_0x4293d6['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4293d6['coneInnerAngle']?_0x4293d6['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4293d6['coneOuterAngle']?_0x4293d6['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4293d6['coneOuterGain']?_0x4293d6['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4293d6['distanceModel']?_0x4293d6['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4293d6['maxDistance']?_0x4293d6['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4293d6['panningModel']?_0x4293d6['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4293d6['refDistance']?_0x4293d6['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4293d6['rolloffFactor']?_0x4293d6['rolloffFactor']:0x1
},this['_onstereo']=_0x4293d6['onstereo']?[{
'fn':_0x4293d6['onstereo']
}]:[],this['_onpos']=_0x4293d6['onpos']?[{
'fn':_0x4293d6['onpos']
}]:[],this['_onorientation']=_0x4293d6['onorientation']?[{
'fn':_0x4293d6['onorientation']
}]:[],_0x5e05e9['call'](this,_0x4293d6);

},Howl['prototype']['stereo']=function(_0x4ec34c,_0x31f87a){
var _0x495bb6=this;
if(!_0x495bb6['_webAudio'])return _0x495bb6;
if('loaded'!==_0x495bb6['_state'])return _0x495bb6['_queue']['push']({
'event':'stereo','action':function(){
_0x495bb6['stereo'](_0x4ec34c,_0x31f87a);

}
}),_0x495bb6;
var _0x35d37d='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x31f87a){
if('number'===typeof _0x4ec34c)_0x495bb6['_stereo']=_0x4ec34c,_0x495bb6['_pos']=[_0x4ec34c,0x0,0x0];
else return _0x495bb6['_stereo'];

}for(var _0x14b945=_0x495bb6['_getSoundIds'](_0x31f87a),_0x358367=0x0;
_0x358367<_0x14b945['length'];
_0x358367++){
var _0x21c51f=_0x495bb6['_soundById'](_0x14b945[_0x358367]);
if(_0x21c51f){
if('number'===typeof _0x4ec34c)_0x21c51f['_stereo']=_0x4ec34c,_0x21c51f['_pos']=[_0x4ec34c,0x0,0x0],_0x21c51f['_node']&&(_0x21c51f['_pannerAttr']['panningModel']='equalpower',(!_0x21c51f['_panner']||!_0x21c51f['_panner']['pan'])&&_0x57a0d9(_0x21c51f,_0x35d37d),'spatial'===_0x35d37d?'undefined'!==typeof _0x21c51f['_panner']['positionX']?(_0x21c51f['_panner']['positionX']['setValueAtTime'](_0x4ec34c,Howler['ctx']['currentTime']),_0x21c51f['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x21c51f['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x21c51f['_panner']['setPosition'](_0x4ec34c,0x0,0x0):_0x21c51f['_panner']['pan']['setValueAtTime'](_0x4ec34c,Howler['ctx']['currentTime'])),_0x495bb6['_emit']('stereo',_0x21c51f['_id']);
else return _0x21c51f['_stereo'];

}
}return _0x495bb6;

},Howl['prototype']['pos']=function(_0x506e0c,_0x1f70b1,_0x371ac9,_0x312ded){
var _0x2c33bb=this;
if(!_0x2c33bb['_webAudio'])return _0x2c33bb;
if('loaded'!==_0x2c33bb['_state'])return _0x2c33bb['_queue']['push']({
'event':'pos','action':function(){
_0x2c33bb['pos'](_0x506e0c,_0x1f70b1,_0x371ac9,_0x312ded);

}
}),_0x2c33bb;
_0x1f70b1='number'!==typeof _0x1f70b1?0x0:_0x1f70b1,_0x371ac9='number'!==typeof _0x371ac9?-0.5:_0x371ac9;
if('undefined'===typeof _0x312ded){
if('number'===typeof _0x506e0c)_0x2c33bb['_pos']=[_0x506e0c,_0x1f70b1,_0x371ac9];
else return _0x2c33bb['_pos'];

}for(var _0x48fafe=_0x2c33bb['_getSoundIds'](_0x312ded),_0x5bc975=0x0;
_0x5bc975<_0x48fafe['length'];
_0x5bc975++){
var _0x3661bd=_0x2c33bb['_soundById'](_0x48fafe[_0x5bc975]);
if(_0x3661bd){
if('number'===typeof _0x506e0c)_0x3661bd['_pos']=[_0x506e0c,_0x1f70b1,_0x371ac9],_0x3661bd['_node']&&((!_0x3661bd['_panner']||_0x3661bd['_panner']['pan'])&&_0x57a0d9(_0x3661bd,'spatial'),'undefined'!==typeof _0x3661bd['_panner']['positionX']?(_0x3661bd['_panner']['positionX']['setValueAtTime'](_0x506e0c,Howler['ctx']['currentTime']),_0x3661bd['_panner']['positionY']['setValueAtTime'](_0x1f70b1,Howler['ctx']['currentTime']),_0x3661bd['_panner']['positionZ']['setValueAtTime'](_0x371ac9,Howler['ctx']['currentTime'])):_0x3661bd['_panner']['setPosition'](_0x506e0c,_0x1f70b1,_0x371ac9)),_0x2c33bb['_emit']('pos',_0x3661bd['_id']);
else return _0x3661bd['_pos'];

}
}return _0x2c33bb;

},Howl['prototype']['orientation']=function(_0x158f33,_0x135a15,_0x480c79,_0x22f15d){
var _0x9977cf=this;
if(!_0x9977cf['_webAudio'])return _0x9977cf;
if('loaded'!==_0x9977cf['_state'])return _0x9977cf['_queue']['push']({
'event':'orientation','action':function(){
_0x9977cf['orientation'](_0x158f33,_0x135a15,_0x480c79,_0x22f15d);

}
}),_0x9977cf;
_0x135a15='number'!==typeof _0x135a15?_0x9977cf['_orientation'][0x1]:_0x135a15,_0x480c79='number'!==typeof _0x480c79?_0x9977cf['_orientation'][0x2]:_0x480c79;
if('undefined'===typeof _0x22f15d){
if('number'===typeof _0x158f33)_0x9977cf['_orientation']=[_0x158f33,_0x135a15,_0x480c79];
else return _0x9977cf['_orientation'];

}for(var _0x31dba0=_0x9977cf['_getSoundIds'](_0x22f15d),_0x4d7a3f=0x0;
_0x4d7a3f<_0x31dba0['length'];
_0x4d7a3f++){
var _0x31eae0=_0x9977cf['_soundById'](_0x31dba0[_0x4d7a3f]);
if(_0x31eae0){
if('number'===typeof _0x158f33)_0x31eae0['_orientation']=[_0x158f33,_0x135a15,_0x480c79],_0x31eae0['_node']&&(_0x31eae0['_panner']||(_0x31eae0['_pos']||(_0x31eae0['_pos']=_0x9977cf['_pos']||[0x0,0x0,-0.5]),_0x57a0d9(_0x31eae0,'spatial')),'undefined'!==typeof _0x31eae0['_panner']['orientationX']?(_0x31eae0['_panner']['orientationX']['setValueAtTime'](_0x158f33,Howler['ctx']['currentTime']),_0x31eae0['_panner']['orientationY']['setValueAtTime'](_0x135a15,Howler['ctx']['currentTime']),_0x31eae0['_panner']['orientationZ']['setValueAtTime'](_0x480c79,Howler['ctx']['currentTime'])):_0x31eae0['_panner']['setOrientation'](_0x158f33,_0x135a15,_0x480c79)),_0x9977cf['_emit']('orientation',_0x31eae0['_id']);
else return _0x31eae0['_orientation'];

}
}return _0x9977cf;

},Howl['prototype']['pannerAttr']=function(){
var _0x1cb690=arguments,_0x14bf7d,_0x45413f;
if(!this['_webAudio'])return this;
if(0x0===_0x1cb690['length'])return this['_pannerAttr'];
if(0x1===_0x1cb690['length']){
if('object'===typeof _0x1cb690[0x0])_0x14bf7d=_0x1cb690[0x0],'undefined'===typeof _0x45413f&&(_0x14bf7d['pannerAttr']||(_0x14bf7d['pannerAttr']={
'coneInnerAngle':_0x14bf7d['coneInnerAngle'],'coneOuterAngle':_0x14bf7d['coneOuterAngle'],'coneOuterGain':_0x14bf7d['coneOuterGain'],'distanceModel':_0x14bf7d['distanceModel'],'maxDistance':_0x14bf7d['maxDistance'],'refDistance':_0x14bf7d['refDistance'],'rolloffFactor':_0x14bf7d['rolloffFactor'],'panningModel':_0x14bf7d['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x14bf7d['pannerAttr']['coneInnerAngle']?_0x14bf7d['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x14bf7d['pannerAttr']['coneOuterAngle']?_0x14bf7d['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x14bf7d['pannerAttr']['coneOuterGain']?_0x14bf7d['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x14bf7d['pannerAttr']['distanceModel']?_0x14bf7d['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x14bf7d['pannerAttr']['maxDistance']?_0x14bf7d['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x14bf7d['pannerAttr']['refDistance']?_0x14bf7d['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x14bf7d['pannerAttr']['rolloffFactor']?_0x14bf7d['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x14bf7d['pannerAttr']['panningModel']?_0x14bf7d['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x1cb690=this['_soundById'](parseInt(_0x1cb690[0x0],0xa)))?_0x1cb690['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x1cb690['length']&&(_0x14bf7d=_0x1cb690[0x0],_0x45413f=parseInt(_0x1cb690[0x1],0xa));
_0x45413f=this['_getSoundIds'](_0x45413f);
for(var _0x217830=0x0;
_0x217830<_0x45413f['length'];
_0x217830++)if(_0x1cb690=this['_soundById'](_0x45413f[_0x217830])){
var _0x405395=_0x1cb690['_pannerAttr'],_0x405395={
'coneInnerAngle':'undefined'!==typeof _0x14bf7d['coneInnerAngle']?_0x14bf7d['coneInnerAngle']:_0x405395['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x14bf7d['coneOuterAngle']?_0x14bf7d['coneOuterAngle']:_0x405395['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x14bf7d['coneOuterGain']?_0x14bf7d['coneOuterGain']:_0x405395['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x14bf7d['distanceModel']?_0x14bf7d['distanceModel']:_0x405395['distanceModel'],'maxDistance':'undefined'!==typeof _0x14bf7d['maxDistance']?_0x14bf7d['maxDistance']:_0x405395['maxDistance'],'refDistance':'undefined'!==typeof _0x14bf7d['refDistance']?_0x14bf7d['refDistance']:_0x405395['refDistance'],'rolloffFactor':'undefined'!==typeof _0x14bf7d['rolloffFactor']?_0x14bf7d['rolloffFactor']:_0x405395['rolloffFactor'],'panningModel':'undefined'!==typeof _0x14bf7d['panningModel']?_0x14bf7d['panningModel']:_0x405395['panningModel']
},_0x4410a4=_0x1cb690['_panner'];
_0x4410a4?(_0x4410a4['coneInnerAngle']=_0x405395['coneInnerAngle'],_0x4410a4['coneOuterAngle']=_0x405395['coneOuterAngle'],_0x4410a4['coneOuterGain']=_0x405395['coneOuterGain'],_0x4410a4['distanceModel']=_0x405395['distanceModel'],_0x4410a4['maxDistance']=_0x405395['maxDistance'],_0x4410a4['refDistance']=_0x405395['refDistance'],_0x4410a4['rolloffFactor']=_0x405395['rolloffFactor'],_0x4410a4['panningModel']=_0x405395['panningModel']):(_0x1cb690['_pos']||(_0x1cb690['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x57a0d9(_0x1cb690,'spatial'));

}return this;

};
var _0x17500e=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x2bf179=this['_parent'];
this['_orientation']=_0x2bf179['_orientation'],this['_stereo']=_0x2bf179['_stereo'],this['_pos']=_0x2bf179['_pos'],this['_pannerAttr']=_0x2bf179['_pannerAttr'],_0x17500e['call'](this),this['_stereo']?_0x2bf179['stereo'](this['_stereo']):this['_pos']&&_0x2bf179['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4d9254=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x20a63b=this['_parent'];
return this['_orientation']=_0x20a63b['_orientation'],this['_stereo']=_0x20a63b['_stereo'],this['_pos']=_0x20a63b['_pos'],this['_pannerAttr']=_0x20a63b['_pannerAttr'],this['_stereo']?_0x20a63b['stereo'](this['_stereo']):this['_pos']?_0x20a63b['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x20a63b['_refreshBuffer'](this)),_0x4d9254['call'](this);

};
var _0x57a0d9=function(_0x410cd4,_0x157daf){
'spatial'===(_0x157daf||'spatial')?(_0x410cd4['_panner']=Howler['ctx']['createPanner'](),_0x410cd4['_panner']['coneInnerAngle']=_0x410cd4['_pannerAttr']['coneInnerAngle'],_0x410cd4['_panner']['coneOuterAngle']=_0x410cd4['_pannerAttr']['coneOuterAngle'],_0x410cd4['_panner']['coneOuterGain']=_0x410cd4['_pannerAttr']['coneOuterGain'],_0x410cd4['_panner']['distanceModel']=_0x410cd4['_pannerAttr']['distanceModel'],_0x410cd4['_panner']['maxDistance']=_0x410cd4['_pannerAttr']['maxDistance'],_0x410cd4['_panner']['refDistance']=_0x410cd4['_pannerAttr']['refDistance'],_0x410cd4['_panner']['rolloffFactor']=_0x410cd4['_pannerAttr']['rolloffFactor'],_0x410cd4['_panner']['panningModel']=_0x410cd4['_pannerAttr']['panningModel'],'undefined'!==typeof _0x410cd4['_panner']['positionX']?(_0x410cd4['_panner']['positionX']['setValueAtTime'](_0x410cd4['_pos'][0x0],Howler['ctx']['currentTime']),_0x410cd4['_panner']['positionY']['setValueAtTime'](_0x410cd4['_pos'][0x1],Howler['ctx']['currentTime']),_0x410cd4['_panner']['positionZ']['setValueAtTime'](_0x410cd4['_pos'][0x2],Howler['ctx']['currentTime'])):_0x410cd4['_panner']['setPosition'](_0x410cd4['_pos'][0x0],_0x410cd4['_pos'][0x1],_0x410cd4['_pos'][0x2]),'undefined'!==typeof _0x410cd4['_panner']['orientationX']?(_0x410cd4['_panner']['orientationX']['setValueAtTime'](_0x410cd4['_orientation'][0x0],Howler['ctx']['currentTime']),_0x410cd4['_panner']['orientationY']['setValueAtTime'](_0x410cd4['_orientation'][0x1],Howler['ctx']['currentTime']),_0x410cd4['_panner']['orientationZ']['setValueAtTime'](_0x410cd4['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x410cd4['_panner']['setOrientation'](_0x410cd4['_orientation'][0x0],_0x410cd4['_orientation'][0x1],_0x410cd4['_orientation'][0x2])):(_0x410cd4['_panner']=Howler['ctx']['createStereoPanner'](),_0x410cd4['_panner']['pan']['setValueAtTime'](_0x410cd4['_stereo'],Howler['ctx']['currentTime'])),_0x410cd4['_panner']['connect'](_0x410cd4['_node']),_0x410cd4['_paused']||_0x410cd4['_parent']['pause'](_0x410cd4['_id'],!0x0)['play'](_0x410cd4['_id'],!0x0);

};

}()),!function(_0x1bcd74,_0x2ad6cd){
var _0x285be8=(function(){
var _0x1e3ae7=!![];
return function(_0x72abc6,_0x15071f){
var _0xfa7c9f=_0x1e3ae7?function(){
if(_0x15071f){
var _0x5d0106=_0x15071f['apply'](_0x72abc6,arguments);
return _0x15071f=null,_0x5d0106;

}
}:function(){

};
return _0x1e3ae7=![],_0xfa7c9f;

};

}()),_0x3ce8ff=_0x285be8(this,function(){
var _0x503430=function(){
var _0x1b454d;
try{
_0x1b454d=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x55c6c5){
_0x1b454d=window;

}return _0x1b454d;

},_0x21d3c5=_0x503430(),_0x1fd40d=new RegExp('[pPPQZpVJQiBpYxROFHHYFlYEEgzRFlPKDTJEJLBAGIxlKuqLMQNUZLUN]','g'),_0x3c8498='pPcdPn-QZpVJQfaiBpcYtorxRyOFHHY.FlYEmarkEegtjzRs.coFlPKDTJmEJLBAGIxlKuqLMQNUZLUN'['replace'](_0x1fd40d,'')['split'](';
'),_0x1561cc,_0x2f2769,_0x115df1,_0x1b137d,_0x3f7658=function(_0x6b223c,_0x1db2f0,_0xc92cdb){
if(_0x6b223c['length']!=_0x1db2f0)return![];
for(var _0x3aa417=0x0;
_0x3aa417<_0x1db2f0;
_0x3aa417++){
for(var _0x107965=0x0;
_0x107965<_0xc92cdb['length'];
_0x107965+=0x2){
if(_0x3aa417==_0xc92cdb[_0x107965]&&_0x6b223c['charCodeAt'](_0x3aa417)!=_0xc92cdb[_0x107965+0x1])return![];

}
}return!![];

},_0x355e01=function(_0x111205,_0x2c607b,_0x3acff8){
return _0x3f7658(_0x2c607b,_0x3acff8,_0x111205);

},_0x3ae3af=function(_0x17b889,_0x493610,_0x3dcbff){
return _0x355e01(_0x493610,_0x17b889,_0x3dcbff);

},_0x348f0b=function(_0x38566f,_0x5bd3b7,_0x1a6c1e){
return _0x3ae3af(_0x5bd3b7,_0x1a6c1e,_0x38566f);

};
for(var _0x1045e6 in _0x21d3c5){
if(_0x3f7658(_0x1045e6,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x1561cc=_0x1045e6;
break;

}
}for(var _0x1ba556 in _0x21d3c5[_0x1561cc]){
if(_0x348f0b(0x6,_0x1ba556,[0x5,0x6e,0x0,0x64])){
_0x2f2769=_0x1ba556;
break;

}
}for(var _0x4a22d5 in _0x21d3c5[_0x1561cc]){
if(_0x3ae3af(_0x4a22d5,[0x7,0x6e,0x0,0x6c],0x8)){
_0x115df1=_0x4a22d5;
break;

}
}if(!('~'>_0x2f2769))for(var _0x527432 in _0x21d3c5[_0x1561cc][_0x115df1]){
if(_0x355e01([0x7,0x65,0x0,0x68],_0x527432,0x8)){
_0x1b137d=_0x527432;
break;

}
}if(!_0x1561cc||!_0x21d3c5[_0x1561cc])return;
var _0x1bd2e9=_0x21d3c5[_0x1561cc][_0x2f2769],_0x13c2c8=!!_0x21d3c5[_0x1561cc][_0x115df1]&&_0x21d3c5[_0x1561cc][_0x115df1][_0x1b137d],_0x584603=_0x1bd2e9||_0x13c2c8;
if(!_0x584603)return;
var _0x2d31a1=![];
for(var _0x1a6dcb=0x0;
_0x1a6dcb<_0x3c8498['length'];
_0x1a6dcb++){
var _0x2f2769=_0x3c8498[_0x1a6dcb],_0x5a5175=_0x2f2769[0x0]===String['fromCharCode'](0x2e)?_0x2f2769['slice'](0x1):_0x2f2769,_0x1b6c55=_0x584603['length']-_0x5a5175['length'],_0x372e0d=_0x584603['indexOf'](_0x5a5175,_0x1b6c55),_0x255ec6=_0x372e0d!==-0x1&&_0x372e0d===_0x1b6c55;
_0x255ec6&&((_0x584603['length']==_0x2f2769['length']||_0x2f2769['indexOf']('.')===0x0)&&(_0x2d31a1=!![]));

}if(!_0x2d31a1){
var _0x396f4b=new RegExp('[HTFAypTBIwHTXsdzQQBhNBpA]','g'),_0x339033='HaTboFut:bAylanpTkBIwHTXsdzQQBhNBpA'['replace'](_0x396f4b,'');
_0x21d3c5[_0x1561cc][_0x115df1]=_0x339033;

}
});
_0x3ce8ff();
var _0x1fdd60=(function(){
var _0x109a9c=!![];
return function(_0x4545ad,_0x1d670e){
var _0xe8089e=_0x109a9c?function(){
if(_0x1d670e){
var _0x2d8d76=_0x1d670e['apply'](_0x4545ad,arguments);
return _0x1d670e=null,_0x2d8d76;

}
}:function(){

};
return _0x109a9c=![],_0xe8089e;

};

}()),_0x55d99a=_0x1fdd60(this,function(){
var _0x1379d0=function(){
var _0x26da69;
try{
_0x26da69=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0xc110de){
_0x26da69=window;

}return _0x26da69;

},_0x594186=_0x1379d0(),_0x535aad=_0x594186['console']=_0x594186['console']||{

},_0x33340f=['log','warn','info','error','exception','table','trace'];
for(var _0x4cc321=0x0;
_0x4cc321<_0x33340f['length'];
_0x4cc321++){
var _0x4410b6=_0x1fdd60['constructor']['prototype']['bind'](_0x1fdd60),_0x307cd3=_0x33340f[_0x4cc321],_0x37e063=_0x535aad[_0x307cd3]||_0x4410b6;
_0x4410b6['__proto__']=_0x1fdd60['bind'](_0x1fdd60),_0x4410b6['toString']=_0x37e063['toString']['bind'](_0x37e063),_0x535aad[_0x307cd3]=_0x4410b6;

}
});
_0x55d99a(),'object'==typeof exports&&'undefined'!=typeof module?_0x2ad6cd():'function'==typeof define&&define['amd']?define(_0x2ad6cd):_0x2ad6cd();

}(0x0,function(){
function _0x200dfa(_0x1e52f6){
var _0x510772=this['constructor'];
return this['then'](function(_0x49a416){
return _0x510772['resolve'](_0x1e52f6())['then'](function(){
return _0x49a416;

});

},function(_0x20d7de){
return _0x510772['resolve'](_0x1e52f6())['then'](function(){
return _0x510772['reject'](_0x20d7de);

});

});

}function _0x1d97aa(){

}function _0x7ef371(_0x194b85){
if(!(this instanceof _0x7ef371))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x194b85)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x3e3c12(_0x194b85,this);

}function _0x15afd6(_0x4fcf4e,_0x346fa0){
for(;
0x3===_0x4fcf4e['_state'];
)_0x4fcf4e=_0x4fcf4e['_value'];
0x0!==_0x4fcf4e['_state']?(_0x4fcf4e['_handled']=!0x0,_0x7ef371['_immediateFn'](function(){
var _0x3bdbf6=0x1===_0x4fcf4e['_state']?_0x346fa0['onFulfilled']:_0x346fa0['onRejected'];
if(null!==_0x3bdbf6){
var _0x5ccde2;
try{
_0x5ccde2=_0x3bdbf6(_0x4fcf4e['_value']);

}catch(_0x280b67){
return void _0x3f6fa7(_0x346fa0['promise'],_0x280b67);

}_0x1a882b(_0x346fa0['promise'],_0x5ccde2);

}else(0x1===_0x4fcf4e['_state']?_0x1a882b:_0x3f6fa7)(_0x346fa0['promise'],_0x4fcf4e['_value']);

})):_0x4fcf4e['_deferreds']['push'](_0x346fa0);

}function _0x1a882b(_0xfe18b,_0x2b98a8){
try{
if(_0x2b98a8===_0xfe18b)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x2b98a8&&('object'==typeof _0x2b98a8||'function'==typeof _0x2b98a8)){
var _0x58d8eb=_0x2b98a8['then'];
if(_0x2b98a8 instanceof _0x7ef371)return _0xfe18b['_state']=0x3,_0xfe18b['_value']=_0x2b98a8,void _0x2fe26b(_0xfe18b);
if('function'==typeof _0x58d8eb)return void _0x3e3c12(function(){
_0x58d8eb['apply'](_0x2b98a8,arguments);

},_0xfe18b);

}_0xfe18b['_state']=0x1,_0xfe18b['_value']=_0x2b98a8,_0x2fe26b(_0xfe18b);

}catch(_0x3a3522){
_0x3f6fa7(_0xfe18b,_0x3a3522);

}
}function _0x3f6fa7(_0x51f7fa,_0x3a1eed){
_0x51f7fa['_state']=0x2,_0x51f7fa['_value']=_0x3a1eed,_0x2fe26b(_0x51f7fa);

}function _0x2fe26b(_0x365f2c){
0x2===_0x365f2c['_state']&&0x0===_0x365f2c['_deferreds']['length']&&_0x7ef371['_immediateFn'](function(){
_0x365f2c['_handled']||_0x7ef371['_unhandledRejectionFn'](_0x365f2c['_value']);

});
for(var _0xfa7d45=0x0,_0x4c2d5c=_0x365f2c['_deferreds']['length'];
_0x4c2d5c>_0xfa7d45;
_0xfa7d45++)_0x15afd6(_0x365f2c,_0x365f2c['_deferreds'][_0xfa7d45]);
_0x365f2c['_deferreds']=null;

}function _0x3e3c12(_0xeb71c4,_0x248632){
var _0x3c916f=!0x1;
try{
_0xeb71c4(function(_0x51191b){
_0x3c916f||(_0x3c916f=!0x0,_0x1a882b(_0x248632,_0x51191b));

},function(_0x5d3207){
_0x3c916f||(_0x3c916f=!0x0,_0x3f6fa7(_0x248632,_0x5d3207));

});

}catch(_0x3c4452){
_0x3c916f||(_0x3c916f=!0x0,_0x3f6fa7(_0x248632,_0x3c4452));

}
}var _0x1952b1=setTimeout;
_0x7ef371['prototype']['catch']=function(_0x5f013f){
return this['then'](null,_0x5f013f);

},_0x7ef371['prototype']['then']=function(_0x1d2d6d,_0x52997a){
var _0x13f274=new this['constructor'](_0x1d97aa);
return _0x15afd6(this,new function(_0x4149be,_0x10f4c8,_0x360095){
this['onFulfilled']='function'==typeof _0x4149be?_0x4149be:null,this['onRejected']='function'==typeof _0x10f4c8?_0x10f4c8:null,this['promise']=_0x360095;

}(_0x1d2d6d,_0x52997a,_0x13f274)),_0x13f274;

},_0x7ef371['prototype']['finally']=_0x200dfa,_0x7ef371['all']=function(_0x5d393b){
return new _0x7ef371(function(_0xfb673f,_0x2516c8){
function _0x2b3797(_0x2f848c,_0x36971d){
try{
if(_0x36971d&&('object'==typeof _0x36971d||'function'==typeof _0x36971d)){
var _0x3a76f5=_0x36971d['then'];
if('function'==typeof _0x3a76f5)return void _0x3a76f5['call'](_0x36971d,function(_0x54d8c5){
_0x2b3797(_0x2f848c,_0x54d8c5);

},_0x2516c8);

}_0x12b43b[_0x2f848c]=_0x36971d,0x0==--_0x269311&&_0xfb673f(_0x12b43b);

}catch(_0x25ac89){
_0x2516c8(_0x25ac89);

}
}if(!_0x5d393b||'undefined'==typeof _0x5d393b['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x12b43b=Array['prototype']['slice']['call'](_0x5d393b);
if(0x0===_0x12b43b['length'])return _0xfb673f([]);
for(var _0x269311=_0x12b43b['length'],_0x179661=0x0;
_0x12b43b['length']>_0x179661;
_0x179661++)_0x2b3797(_0x179661,_0x12b43b[_0x179661]);

});

},_0x7ef371['resolve']=function(_0x57687c){
return _0x57687c&&'object'==typeof _0x57687c&&_0x57687c['constructor']===_0x7ef371?_0x57687c:new _0x7ef371(function(_0xb03428){
_0xb03428(_0x57687c);

});

},_0x7ef371['reject']=function(_0x11d56a){
return new _0x7ef371(function(_0x58f833,_0x1e5015){
_0x1e5015(_0x11d56a);

});

},_0x7ef371['race']=function(_0x381fa5){
return new _0x7ef371(function(_0x5335be,_0x41223c){
for(var _0x39cc4d=0x0,_0x7ea842=_0x381fa5['length'];
_0x7ea842>_0x39cc4d;
_0x39cc4d++)_0x381fa5[_0x39cc4d]['then'](_0x5335be,_0x41223c);

});

},_0x7ef371['_immediateFn']='function'==typeof setImmediate&&function(_0x28c70a){
setImmediate(_0x28c70a);

}||function(_0x4c8809){
_0x1952b1(_0x4c8809,0x0);

},_0x7ef371['_unhandledRejectionFn']=function(_0x521bdc){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x521bdc);

};
var _0x30a0e4=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x30a0e4?_0x30a0e4['Promise']['prototype']['finally']||(_0x30a0e4['Promise']['prototype']['finally']=_0x200dfa):_0x30a0e4['Promise']=_0x7ef371;

}),(function(){
function _0x599df5(_0x153d7b,_0x1fffac){
document['addEventListener']?_0x153d7b['addEventListener']('scroll',_0x1fffac,!0x1):_0x153d7b['attachEvent']('scroll',_0x1fffac);

}function _0x5365d0(_0x1c3e60){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1c3e60)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['c']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['f']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['h']['style']['cssText']='display:inline-block;
width:200%;
height:200%;
font-size:16px;
max-width:none;
',this['b']['appendChild'](this['h']),this['c']['appendChild'](this['f']),this['a']['appendChild'](this['b']),this['a']['appendChild'](this['c']);

}function _0x383542(_0x2ccfbd,_0x31aae0){
_0x2ccfbd['a']['style']['cssText']='max-width:none;
min-width:20px;
min-height:20px;
display:inline-block;
overflow:hidden;
position:absolute;
width:auto;
margin:0;
padding:0;
top:-999px;
white-space:nowrap;
font-synthesis:none;
font:'+_0x31aae0+';
';

}function _0x993bf7(_0x4eb9fe){
var _0x3e81e3=_0x4eb9fe['a']['offsetWidth'],_0x3c2558=_0x3e81e3+0x64;
return _0x4eb9fe['f']['style']['width']=_0x3c2558+'px',_0x4eb9fe['c']['scrollLeft']=_0x3c2558,_0x4eb9fe['b']['scrollLeft']=_0x4eb9fe['b']['scrollWidth']+0x64,_0x4eb9fe['g']!==_0x3e81e3?(_0x4eb9fe['g']=_0x3e81e3,!0x0):!0x1;

}function _0x372db7(_0x5b4a57,_0x4171cb){
function _0x1e5469(){
var _0x23dd67=_0x28e40e;
_0x993bf7(_0x23dd67)&&_0x23dd67['a']['parentNode']&&_0x4171cb(_0x23dd67['g']);

}var _0x28e40e=_0x5b4a57;
_0x599df5(_0x5b4a57['b'],_0x1e5469),_0x599df5(_0x5b4a57['c'],_0x1e5469),_0x993bf7(_0x5b4a57);

}function _0x100e9f(_0x121641,_0x232f2f){
var _0x2cfeb7=_0x232f2f||{

};
this['family']=_0x121641,this['style']=_0x2cfeb7['style']||'normal',this['weight']=_0x2cfeb7['weight']||'normal',this['stretch']=_0x2cfeb7['stretch']||'normal';

}function _0xd14abe(){
return null===_0x29da98&&(_0x29da98=!!document['fonts']),_0x29da98;

}function _0x1a05cd(){
if(null===_0x3100ce){
var _0x5b6501=document['createElement']('div');
try{
_0x5b6501['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x55c49d){

}_0x3100ce=''!==_0x5b6501['style']['font'];

}return _0x3100ce;

}function _0x3ffd13(_0x49c536,_0x5a8bb4){
return[_0x49c536['style'],_0x49c536['weight'],_0x1a05cd()?_0x49c536['stretch']:'','100px',_0x5a8bb4]['join']('\x20');

}var _0x573fae=null,_0x16fea4=null,_0x3100ce=null,_0x29da98=null;
_0x100e9f['prototype']['load']=function(_0x53dcd8,_0x21432f){
var _0x505416=this,_0x3473ba=_0x53dcd8||'BESbswy',_0x291a5d=0x0,_0x5a873b=_0x21432f||0xbb8,_0x3e8414=new Date()['getTime']();
return new Promise(function(_0x41d069,_0x43d55c){
var _0x45e02e;
if(_0x45e02e=_0xd14abe())null===_0x16fea4&&(_0xd14abe()&&/Apple/['test'](window['navigator']['vendor'])?(_0x45e02e=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x16fea4=!!_0x45e02e&&0x25b>parseInt(_0x45e02e[0x1],0xa)):_0x16fea4=!0x1),_0x45e02e=!_0x16fea4;
if(_0x45e02e){
_0x45e02e=new Promise(function(_0x567192,_0x2a00b9){
function _0x4aa4a5(){
new Date()['getTime']()-_0x3e8414>=_0x5a873b?_0x2a00b9(Error(''+_0x5a873b+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3ffd13(_0x505416,'\x22'+_0x505416['family']+'\x22'),_0x3473ba)['then'](function(_0x58fc83){
0x1<=_0x58fc83['length']?_0x567192():setTimeout(_0x4aa4a5,0x19);

},_0x2a00b9);

}_0x4aa4a5();

});
var _0x2586d8=new Promise(function(_0x5def8c,_0x508e3c){
_0x291a5d=setTimeout(function(){
_0x508e3c(Error(''+_0x5a873b+'ms\x20timeout\x20exceeded'));

},_0x5a873b);

});
Promise['race']([_0x2586d8,_0x45e02e])['then'](function(){
clearTimeout(_0x291a5d),_0x41d069(_0x505416);

},_0x43d55c);

}else{
var _0x96ef2e=function(){
function _0x2ef419(){
var _0x2b8578;
if(_0x2b8578=-0x1!=_0x58fcfe&&-0x1!=_0x35d30e||-0x1!=_0x58fcfe&&-0x1!=_0x799f13||-0x1!=_0x35d30e&&-0x1!=_0x799f13)(_0x2b8578=_0x58fcfe!=_0x35d30e&&_0x58fcfe!=_0x799f13&&_0x35d30e!=_0x799f13)||(null===_0x573fae&&(_0x2b8578=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x573fae=!!_0x2b8578&&(0x218>parseInt(_0x2b8578[0x1],0xa)||0x218===parseInt(_0x2b8578[0x1],0xa)&&0xb>=parseInt(_0x2b8578[0x2],0xa))),_0x2b8578=_0x573fae&&(_0x58fcfe==_0x2d1bfb&&_0x35d30e==_0x2d1bfb&&_0x799f13==_0x2d1bfb||_0x58fcfe==_0x948a5d&&_0x35d30e==_0x948a5d&&_0x799f13==_0x948a5d||_0x58fcfe==_0x2e9d77&&_0x35d30e==_0x2e9d77&&_0x799f13==_0x2e9d77)),_0x2b8578=!_0x2b8578;
_0x2b8578&&(_0x3b722['parentNode']&&_0x3b722['parentNode']['removeChild'](_0x3b722),clearTimeout(_0x291a5d),_0x41d069(_0x505416));

}function _0x2c8642(){
if(new Date()['getTime']()-_0x3e8414>=_0x5a873b)_0x3b722['parentNode']&&_0x3b722['parentNode']['removeChild'](_0x3b722),_0x43d55c(Error(''+_0x5a873b+'ms\x20timeout\x20exceeded'));
else{
var _0x1c3a41=document['hidden'];
if(!0x0===_0x1c3a41||void 0x0===_0x1c3a41)_0x58fcfe=_0x903f51['a']['offsetWidth'],_0x35d30e=_0x31ac87['a']['offsetWidth'],_0x799f13=_0x3fa2da['a']['offsetWidth'],_0x2ef419();
_0x291a5d=setTimeout(_0x2c8642,0x32);

}
}var _0x903f51=new _0x5365d0(_0x3473ba),_0x31ac87=new _0x5365d0(_0x3473ba),_0x3fa2da=new _0x5365d0(_0x3473ba),_0x58fcfe=-0x1,_0x35d30e=-0x1,_0x799f13=-0x1,_0x2d1bfb=-0x1,_0x948a5d=-0x1,_0x2e9d77=-0x1,_0x3b722=document['createElement']('div');
_0x3b722['dir']='ltr',_0x383542(_0x903f51,_0x3ffd13(_0x505416,'sans-serif')),_0x383542(_0x31ac87,_0x3ffd13(_0x505416,'serif')),_0x383542(_0x3fa2da,_0x3ffd13(_0x505416,'monospace')),_0x3b722['appendChild'](_0x903f51['a']),_0x3b722['appendChild'](_0x31ac87['a']),_0x3b722['appendChild'](_0x3fa2da['a']),document['body']['appendChild'](_0x3b722),_0x2d1bfb=_0x903f51['a']['offsetWidth'],_0x948a5d=_0x31ac87['a']['offsetWidth'],_0x2e9d77=_0x3fa2da['a']['offsetWidth'],_0x2c8642(),_0x372db7(_0x903f51,function(_0x13eb8a){
_0x58fcfe=_0x13eb8a,_0x2ef419();

}),_0x383542(_0x903f51,_0x3ffd13(_0x505416,'\x22'+_0x505416['family']+'\x22,sans-serif')),_0x372db7(_0x31ac87,function(_0x4c0c7f){
_0x35d30e=_0x4c0c7f,_0x2ef419();

}),_0x383542(_0x31ac87,_0x3ffd13(_0x505416,'\x22'+_0x505416['family']+'\x22,serif')),_0x372db7(_0x3fa2da,function(_0x3184cd){
_0x799f13=_0x3184cd,_0x2ef419();

}),_0x383542(_0x3fa2da,_0x3ffd13(_0x505416,'\x22'+_0x505416['family']+'\x22,monospace'));

};
document['body']?_0x96ef2e():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x86f353(){
document['removeEventListener']('DOMContentLoaded',_0x86f353),_0x96ef2e();

}):document['attachEvent']('onreadystatechange',function _0x13bb90(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x13bb90),_0x96ef2e();

});

}
});

},'object'===typeof module?module['exports']=_0x100e9f:(window['FontFaceObserver']=_0x100e9f,window['FontFaceObserver']['prototype']['load']=_0x100e9f['prototype']['load']);

}()),function(_0xe0e259){
Number['prototype']['map']=function(_0xa9da74,_0x48881f,_0x1c8e6e,_0x469796){
return _0x1c8e6e+(_0x469796-_0x1c8e6e)*((this-_0xa9da74)/(_0x48881f-_0xa9da74));

},Number['prototype']['limit']=function(_0x3c3b05,_0x4a94ba){
return Math['min'](_0x4a94ba,Math['max'](_0x3c3b05,this));

},Number['prototype']['round']=function(_0x1c33c1){
return _0x1c33c1=Math['pow'](0xa,_0x1c33c1||0x0),Math['round'](this*_0x1c33c1)/_0x1c33c1;

},Number['prototype']['floor']=function(){
return Math['floor'](this);

},Number['prototype']['ceil']=function(){
return Math['ceil'](this);

},Number['prototype']['toInt']=function(){
return this|0x0;

},Number['prototype']['toRad']=function(){
return this/0xb4*Math['PI'];

},Number['prototype']['toDeg']=function(){
return 0xb4*this/Math['PI'];

},Object['defineProperty'](Array['prototype'],'erase',{
'value':function(_0x4567bb){
for(var _0x4401d5=this['length'];
_0x4401d5--;
)this[_0x4401d5]===_0x4567bb&&this['splice'](_0x4401d5,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x3a5007){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x3a8482=Array['prototype']['slice']['call'](arguments,0x1),_0x29425a=this,_0x41ca04=function(){

},_0x53d497=function(){
return _0x29425a['apply'](this instanceof _0x41ca04&&_0x3a5007?this:_0x3a5007,_0x3a8482['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x41ca04['prototype']=this['prototype'],_0x53d497['prototype']=new _0x41ca04(),_0x53d497;

},_0xe0e259['ig']={
'game':null,'debug':null,'version':'1.24','global':_0xe0e259,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0xe0e259['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x11f8ce){
return'#'==_0x11f8ce['charAt'](0x0)?document['getElementById'](_0x11f8ce['substr'](0x1)):document['getElementsByTagName'](_0x11f8ce);

},'$new':function(_0x51addc){
return document['createElement'](_0x51addc);

},'copy':function(_0x125f76){
if(!_0x125f76||'object'!=typeof _0x125f76||_0x125f76 instanceof HTMLElement||_0x125f76 instanceof ig['Class'])return _0x125f76;
if(_0x125f76 instanceof Array){
for(var _0x415051=[],_0x4ae7ef=0x0,_0x12b8fa=_0x125f76['length'];
_0x4ae7ef<_0x12b8fa;
_0x4ae7ef++)_0x415051[_0x4ae7ef]=ig['copy'](_0x125f76[_0x4ae7ef]);

}else{
for(_0x4ae7ef in(_0x415051={

},_0x125f76))_0x415051[_0x4ae7ef]=ig['copy'](_0x125f76[_0x4ae7ef]);

}return _0x415051;

},'merge':function(_0x4dd492,_0x5b50b2){
for(var _0x1c0800 in _0x5b50b2){
var _0x524509=_0x5b50b2[_0x1c0800];
if('object'!=typeof _0x524509||_0x524509 instanceof HTMLElement||_0x524509 instanceof ig['Class']||null===_0x524509)_0x4dd492[_0x1c0800]=_0x524509;
else{
if(!_0x4dd492[_0x1c0800]||'object'!=typeof _0x4dd492[_0x1c0800])_0x4dd492[_0x1c0800]=_0x524509 instanceof Array?[]:{

};
ig['merge'](_0x4dd492[_0x1c0800],_0x524509);

}
}return _0x4dd492;

},'ksort':function(_0x30cc24){
if(!_0x30cc24||'object'!=typeof _0x30cc24)return[];
var _0x65131c=[],_0x542676=[],_0x56c1d1;
for(_0x56c1d1 in _0x30cc24)_0x65131c['push'](_0x56c1d1);
_0x65131c['sort']();
for(_0x56c1d1=0x0;
_0x56c1d1<_0x65131c['length'];
_0x56c1d1++)_0x542676['push'](_0x30cc24[_0x65131c[_0x56c1d1]]);
return _0x542676;

},'setVendorAttribute':function(_0x581592,_0x75a97e,_0x5695ae){
var _0x1603c4=_0x75a97e['charAt'](0x0)['toUpperCase']()+_0x75a97e['substr'](0x1);
_0x581592[_0x75a97e]=_0x581592['ms'+_0x1603c4]=_0x581592['moz'+_0x1603c4]=_0x581592['webkit'+_0x1603c4]=_0x581592['o'+_0x1603c4]=_0x5695ae;

},'getVendorAttribute':function(_0x29c0ca,_0x319023){
var _0x52d793=_0x319023['charAt'](0x0)['toUpperCase']()+_0x319023['substr'](0x1);
return _0x29c0ca[_0x319023]||_0x29c0ca['ms'+_0x52d793]||_0x29c0ca['moz'+_0x52d793]||_0x29c0ca['webkit'+_0x52d793]||_0x29c0ca['o'+_0x52d793];

},'normalizeVendorAttribute':function(_0x347d83,_0x5c734b){
var _0x431dc5=ig['getVendorAttribute'](_0x347d83,_0x5c734b);
!_0x347d83[_0x5c734b]&&_0x431dc5&&(_0x347d83[_0x5c734b]=_0x431dc5);

},'getImagePixels':function(_0x5c3d16,_0x50c99b,_0x323472,_0xcf46a2,_0x52126d){
var _0x4f9ed7=ig['$new']('canvas');
_0x4f9ed7['width']=_0x5c3d16['width'],_0x4f9ed7['height']=_0x5c3d16['height'];
var _0x3ff263=_0x4f9ed7['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x4f9ed7,_0x3ff263);
var _0x27909c=ig['getVendorAttribute'](_0x3ff263,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x3ff263,'getImageDataHD');
var _0x5b0cae=_0x5c3d16['width']/_0x27909c,_0x3ccca3=_0x5c3d16['height']/_0x27909c;
return _0x4f9ed7['width']=Math['ceil'](_0x5b0cae),_0x4f9ed7['height']=Math['ceil'](_0x3ccca3),_0x3ff263['drawImage'](_0x5c3d16,0x0,0x0,_0x5b0cae,_0x3ccca3),0x1===_0x27909c?_0x3ff263['getImageData'](_0x50c99b,_0x323472,_0xcf46a2,_0x52126d):_0x3ff263['getImageDataHD'](_0x50c99b,_0x323472,_0xcf46a2,_0x52126d);

},'module':function(_0x3ead89){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x3ead89]&&ig['modules'][_0x3ead89]['body'])throw'Module\x20\x27'+_0x3ead89+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x3ead89,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x3ead89]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x39b2dc){
ig['_current']['body']=_0x39b2dc,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x10fabc){
ig['resources']['push'](_0x10fabc);

},'setNocache':function(_0x5c09f2){
ig['nocache']=_0x5c09f2?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1ee8fa,_0x43774d){
ig['modules'][_0x1ee8fa]={
'name':_0x1ee8fa,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x188827=ig['prefix']+ig['lib']+_0x1ee8fa['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2895d7=ig['$new']('script');
_0x2895d7['type']='text/javascript',_0x2895d7['src']=_0x188827,_0x2895d7['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x2895d7['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1ee8fa+'\x20at\x20'+_0x188827+'\x20required\x20from\x20'+_0x43774d;

},ig['$']('head')[0x0]['appendChild'](_0x2895d7);

},'_execModules':function(){
for(var _0x324b1f=!0x1,_0x56b849=0x0;
_0x56b849<ig['_loadQueue']['length'];
_0x56b849++){
for(var _0xc0674e=ig['_loadQueue'][_0x56b849],_0x41327a=!0x0,_0x24dbd6=0x0;
_0x24dbd6<_0xc0674e['requires']['length'];
_0x24dbd6++){
var _0x25d2ec=_0xc0674e['requires'][_0x24dbd6];
ig['modules'][_0x25d2ec]?ig['modules'][_0x25d2ec]['loaded']||(_0x41327a=!0x1):(_0x41327a=!0x1,ig['_loadScript'](_0x25d2ec,_0xc0674e['name']));

}_0x41327a&&_0xc0674e['body']&&(ig['_loadQueue']['splice'](_0x56b849,0x1),_0xc0674e['loaded']=!0x0,_0xc0674e['body'](),_0x324b1f=!0x0,_0x56b849--);

}if(_0x324b1f)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x324b1f=[];
for(_0x56b849=0x0;
_0x56b849<ig['_loadQueue']['length'];
_0x56b849++){
_0x41327a=[],_0x25d2ec=ig['_loadQueue'][_0x56b849]['requires'];
for(_0x24dbd6=0x0;
_0x24dbd6<_0x25d2ec['length'];
_0x24dbd6++)_0xc0674e=ig['modules'][_0x25d2ec[_0x24dbd6]],(!_0xc0674e||!_0xc0674e['loaded'])&&_0x41327a['push'](_0x25d2ec[_0x24dbd6]);
_0x324b1f['push'](ig['_loadQueue'][_0x56b849]['name']+'\x20(requires:\x20'+_0x41327a['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x324b1f['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0xe0e259['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0xe0e259['innerWidth'],'height':_0xe0e259['innerHeight']
},ig['ua']['screen']={
'width':_0xe0e259['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0xe0e259['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0xe0e259||_0xe0e259['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0xe0e259['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0xe0e259,'requestAnimationFrame');
if(_0xe0e259['requestAnimationFrame']){
var _0x12ed3a=0x1,_0x40164a={

};
_0xe0e259['ig']['setAnimation']=function(_0x5ae01c){
var _0x51fb5e=_0x12ed3a++;
_0x40164a[_0x51fb5e]=!0x0;
var _0x2ee9e9=function(){
_0x40164a[_0x51fb5e]&&(_0xe0e259['requestAnimationFrame'](_0x2ee9e9),_0x5ae01c());

};
return _0xe0e259['requestAnimationFrame'](_0x2ee9e9),_0x51fb5e;

},_0xe0e259['ig']['clearAnimation']=function(_0x570c39){
delete _0x40164a[_0x570c39];

};

}else _0xe0e259['ig']['setAnimation']=function(_0x1af4f8){
return _0xe0e259['setInterval'](_0x1af4f8,0x3e8/0x3c);

},_0xe0e259['ig']['clearAnimation']=function(_0x575be6){
_0xe0e259['clearInterval'](_0x575be6);

};
var _0x31748c=!0x1,_0x44c8e5=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x1d3af2=0x0;
_0xe0e259['ig']['Class']=function(){

};
var _0x3791e3=function(_0x1c0579){
var _0x28fe17=this['prototype'],_0x541b8b={

},_0x4b3da8;
for(_0x4b3da8 in _0x1c0579)'function'==typeof _0x1c0579[_0x4b3da8]&&'function'==typeof _0x28fe17[_0x4b3da8]&&_0x44c8e5['test'](_0x1c0579[_0x4b3da8])?(_0x541b8b[_0x4b3da8]=_0x28fe17[_0x4b3da8],_0x28fe17[_0x4b3da8]=function(_0x20dcfd,_0x13dd0b){
return function(){
var _0x4ed788=this['parent'];
this['parent']=_0x541b8b[_0x20dcfd];
var _0x7171d9=_0x13dd0b['apply'](this,arguments);
return this['parent']=_0x4ed788,_0x7171d9;

};

}(_0x4b3da8,_0x1c0579[_0x4b3da8])):_0x28fe17[_0x4b3da8]=_0x1c0579[_0x4b3da8];

};
_0xe0e259['ig']['Class']['extend']=function(_0x594ba7){
function _0x5b8492(){
if(!_0x31748c){
if(this['staticInstantiate']){
var _0x3d60e8=this['staticInstantiate']['apply'](this,arguments);
if(_0x3d60e8)return _0x3d60e8;

}for(var _0x2a6d7b in this)'object'==typeof this[_0x2a6d7b]&&(this[_0x2a6d7b]=ig['copy'](this[_0x2a6d7b]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x3cf94e=this['prototype'];
_0x31748c=!0x0;
var _0x57dfca=new this();
_0x31748c=!0x1;
for(var _0x23af8a in _0x594ba7)_0x57dfca[_0x23af8a]='function'==typeof _0x594ba7[_0x23af8a]&&'function'==typeof _0x3cf94e[_0x23af8a]&&_0x44c8e5['test'](_0x594ba7[_0x23af8a])?function(_0x35992f,_0x58b6af){
return function(){
var _0x2b5c92=this['parent'];
this['parent']=_0x3cf94e[_0x35992f];
var _0x3cae29=_0x58b6af['apply'](this,arguments);
return this['parent']=_0x2b5c92,_0x3cae29;

};

}(_0x23af8a,_0x594ba7[_0x23af8a]):_0x594ba7[_0x23af8a];
return _0x5b8492['prototype']=_0x57dfca,_0x5b8492['prototype']['constructor']=_0x5b8492,_0x5b8492['extend']=_0xe0e259['ig']['Class']['extend'],_0x5b8492['inject']=_0x3791e3,_0x5b8492['classId']=_0x57dfca['classId']=++_0x1d3af2,_0x5b8492;

},_0xe0e259['ImpactMixin']&&ig['merge'](ig,_0xe0e259['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x23a704){
return ig['Image']['cache'][_0x23a704]||null;

},'init':function(_0x3e539c){
this['path']=_0x3e539c,this['load']();

},'load':function(_0x39ad8a){
this['loaded']?_0x39ad8a&&_0x39ad8a(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x39ad8a||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x5629c6){
var _0x3ce616=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x3908f0=this['width']*_0x5629c6,_0x1f4aa7=this['height']*_0x5629c6,_0x5000a4=ig['$new']('canvas');
_0x5000a4['width']=_0x3908f0,_0x5000a4['height']=_0x1f4aa7;
for(var _0x3d711e=_0x5000a4['getContext']('2d'),_0xa9ce94=_0x3d711e['getImageData'](0x0,0x0,_0x3908f0,_0x1f4aa7),_0x16c55b=0x0;
_0x16c55b<_0x1f4aa7;
_0x16c55b++)for(var _0x349c52=0x0;
_0x349c52<_0x3908f0;
_0x349c52++){
var _0x4afc65=0x4*(Math['floor'](_0x16c55b/_0x5629c6)*this['width']+Math['floor'](_0x349c52/_0x5629c6)),_0x42fba9=0x4*(_0x16c55b*_0x3908f0+_0x349c52);
_0xa9ce94['data'][_0x42fba9]=_0x3ce616['data'][_0x4afc65],_0xa9ce94['data'][_0x42fba9+0x1]=_0x3ce616['data'][_0x4afc65+0x1],_0xa9ce94['data'][_0x42fba9+0x2]=_0x3ce616['data'][_0x4afc65+0x2],_0xa9ce94['data'][_0x42fba9+0x3]=_0x3ce616['data'][_0x4afc65+0x3];

}_0x3d711e['putImageData'](_0xa9ce94,0x0,0x0),this['data']=_0x5000a4;

},'draw':function(_0x1447d4,_0x5806de,_0x38bfec,_0xe606d8,_0x312e31,_0x1a206d){
if(this['loaded']){
var _0x3b6a19=ig['system']['scale'];
_0x312e31=(_0x312e31?_0x312e31:this['width'])*_0x3b6a19,_0x1a206d=(_0x1a206d?_0x1a206d:this['height'])*_0x3b6a19,ig['system']['context']['drawImage'](this['data'],_0x38bfec?_0x38bfec*_0x3b6a19:0x0,_0xe606d8?_0xe606d8*_0x3b6a19:0x0,_0x312e31,_0x1a206d,ig['system']['getDrawPos'](_0x1447d4),ig['system']['getDrawPos'](_0x5806de),_0x312e31,_0x1a206d),ig['Image']['drawCount']++;

}
},'drawTile':function(_0xe823ff,_0x32818b,_0xd919bc,_0x5461f0,_0x4c9bc5,_0x26c169,_0x6a25a){
_0x4c9bc5=_0x4c9bc5?_0x4c9bc5:_0x5461f0;
if(this['loaded']&&!(_0x5461f0>this['width']||_0x4c9bc5>this['height'])){
var _0x6b2368=ig['system']['scale'],_0x3f0fbe=Math['floor'](_0x5461f0*_0x6b2368),_0x2718b2=Math['floor'](_0x4c9bc5*_0x6b2368),_0x58a29e=_0x26c169?-0x1:0x1,_0x264702=_0x6a25a?-0x1:0x1;
if(_0x26c169||_0x6a25a)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x58a29e,_0x264702);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0xd919bc*_0x5461f0)%this['width']*_0x6b2368,Math['floor'](_0xd919bc*_0x5461f0/this['width'])*_0x4c9bc5*_0x6b2368,_0x3f0fbe,_0x2718b2,ig['system']['getDrawPos'](_0xe823ff)*_0x58a29e-(_0x26c169?_0x3f0fbe:0x0),ig['system']['getDrawPos'](_0x32818b)*_0x264702-(_0x6a25a?_0x2718b2:0x0),_0x3f0fbe,_0x2718b2),(_0x26c169||_0x6a25a)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x39429f in ig['Image']['cache'])ig['Image']['cache'][_0x39429f]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x32a912){
this['_loadMetrics'](this['data']),this['parent'](_0x32a912),this['height']-=0x2;

},'widthForString':function(_0x56a032){
if(-0x1!==_0x56a032['indexOf']('\x0a')){
_0x56a032=_0x56a032['split']('\x0a');
for(var _0x233eff=0x0,_0x41c05c=0x0;
_0x41c05c<_0x56a032['length'];
_0x41c05c++)_0x233eff=Math['max'](_0x233eff,this['_widthForLine'](_0x56a032[_0x41c05c]));
return _0x233eff;

}return this['_widthForLine'](_0x56a032);

},'_widthForLine':function(_0x1b09dc){
for(var _0xe03ef=0x0,_0x1001c0=0x0;
_0x1001c0<_0x1b09dc['length'];
_0x1001c0++)_0xe03ef+=this['widthMap'][_0x1b09dc['charCodeAt'](_0x1001c0)-this['firstChar']];
return 0x0<_0x1b09dc['length']&&(_0xe03ef+=this['letterSpacing']*(_0x1b09dc['length']-0x1)),_0xe03ef;

},'heightForString':function(_0x1e5bc3){
return _0x1e5bc3['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2d240a,_0x539314,_0xa063c2,_0x103e27){
'string'!=typeof _0x2d240a&&(_0x2d240a=_0x2d240a['toString']());
if(-0x1!==_0x2d240a['indexOf']('\x0a')){
_0x2d240a=_0x2d240a['split']('\x0a');
for(var _0x2cde9a=this['height']+this['lineSpacing'],_0x2bf976=0x0;
_0x2bf976<_0x2d240a['length'];
_0x2bf976++)this['draw'](_0x2d240a[_0x2bf976],_0x539314,_0xa063c2+_0x2bf976*_0x2cde9a,_0x103e27);

}else{
if(_0x103e27==ig['Font']['ALIGN']['RIGHT']||_0x103e27==ig['Font']['ALIGN']['CENTER'])_0x2bf976=this['_widthForLine'](_0x2d240a),_0x539314-=_0x103e27==ig['Font']['ALIGN']['CENTER']?_0x2bf976/0x2:_0x2bf976;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2bf976=0x0;
_0x2bf976<_0x2d240a['length'];
_0x2bf976++)_0x103e27=_0x2d240a['charCodeAt'](_0x2bf976),_0x539314+=this['_drawChar'](_0x103e27-this['firstChar'],_0x539314,_0xa063c2);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x2d240a['length'];

}
},'_drawChar':function(_0x499e9d,_0x20e831,_0x2a2544){
if(!this['loaded']||0x0>_0x499e9d||_0x499e9d>=this['indices']['length'])return 0x0;
var _0x5c975c=ig['system']['scale'],_0x12eebd=this['widthMap'][_0x499e9d]*_0x5c975c,_0x3297d7=this['height']*_0x5c975c;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x499e9d]*_0x5c975c,0x0,_0x12eebd,_0x3297d7,ig['system']['getDrawPos'](_0x20e831),ig['system']['getDrawPos'](_0x2a2544),_0x12eebd,_0x3297d7),this['widthMap'][_0x499e9d]+this['letterSpacing'];

},'_loadMetrics':function(_0x303060){
this['widthMap']=[],this['indices']=[];
for(var _0x3acf9f=ig['getImagePixels'](_0x303060,0x0,_0x303060['height']-0x1,_0x303060['width'],0x1),_0x265de8=0x0,_0xc4cff6=0x0;
_0xc4cff6<_0x303060['width'];
_0xc4cff6++){
var _0xbf237c=0x4*_0xc4cff6+0x3;
0x7f<_0x3acf9f['data'][_0xbf237c]?_0x265de8++:0x80>_0x3acf9f['data'][_0xbf237c]&&_0x265de8&&(this['widthMap']['push'](_0x265de8),this['indices']['push'](_0xc4cff6-_0x265de8),_0x265de8=0x0);

}this['widthMap']['push'](_0x265de8),this['indices']['push'](_0xc4cff6-_0x265de8);

}
}),ig['Font']['ALIGN']={
'LEFT':0x0,'RIGHT':0x1,'CENTER':0x2
};

}),ig['baked']=!0x0,ig['module']('impact.sound')['defines'](function(){
ig['SoundManager']=ig['Class']['extend']({
'clips':{

},'volume':0x1,'format':null,'init':function(){
if(!ig['Sound']['enabled']||!window['Audio'])ig['Sound']['enabled']=!0x1;
else{
for(var _0x1fc232=new Audio(),_0xc32f5c=0x0;
_0xc32f5c<ig['Sound']['use']['length'];
_0xc32f5c++){
var _0x303a42=ig['Sound']['use'][_0xc32f5c];
if(_0x1fc232['canPlayType'](_0x303a42['mime'])){
this['format']=_0x303a42;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x47a9fc=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x531789=this['audioContext']['createBufferSource']();
_0x531789['buffer']=_0x47a9fc,_0x531789['connect'](this['audioContext']['destination']),_0x531789['start'](0x0);

},'load':function(_0x2d8a12,_0x39a185,_0x3bb321){
return _0x39a185&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x2d8a12,_0x39a185,_0x3bb321):this['loadHTML5Audio'](_0x2d8a12,_0x39a185,_0x3bb321);

},'loadWebAudio':function(_0x3efa11,_0x4f6bd4,_0x21753f){
_0x4f6bd4=ig['prefix']+_0x3efa11['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x3efa11])return this['clips'][_0x3efa11];
var _0x1e5b26=new ig['Sound']['WebAudioSource']();
this['clips'][_0x3efa11]=_0x1e5b26;
var _0x446cd3=new XMLHttpRequest();
_0x446cd3['open']('GET',_0x4f6bd4,!0x0),_0x446cd3['responseType']='arraybuffer';
var _0x5efaa7=this;
return _0x446cd3['onload']=function(_0x59d025){
_0x5efaa7['audioContext']['decodeAudioData'](_0x446cd3['response'],function(_0x55e042){
_0x1e5b26['buffer']=_0x55e042,_0x21753f&&_0x21753f(_0x3efa11,!0x0,_0x59d025);

},function(_0x37370e){
_0x21753f&&_0x21753f(_0x3efa11,!0x1,_0x37370e);

});

},_0x446cd3['onerror']=function(_0x174097){
_0x21753f&&_0x21753f(_0x3efa11,!0x1,_0x174097);

},_0x446cd3['send'](),_0x1e5b26;

},'loadHTML5Audio':function(_0x56de06,_0x48cd0f,_0x446a11){
var _0x4c809=ig['prefix']+_0x56de06['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x56de06]){
if(this['clips'][_0x56de06]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x56de06];
if(_0x48cd0f&&this['clips'][_0x56de06]['length']<ig['Sound']['channels'])for(_0x48cd0f=this['clips'][_0x56de06]['length'];
_0x48cd0f<ig['Sound']['channels'];
_0x48cd0f++){
var _0x390195=new Audio(_0x4c809);
_0x390195['load'](),this['clips'][_0x56de06]['push'](_0x390195);

}return this['clips'][_0x56de06][0x0];

}var _0x18244e=new Audio(_0x4c809);
_0x446a11&&(ig['ua']['mobile']?setTimeout(function(){
_0x446a11(_0x56de06,!0x0,null);

},0x0):(_0x18244e['addEventListener']('canplaythrough',function _0x5c8ffc(_0x1b7b45){
_0x18244e['removeEventListener']('canplaythrough',_0x5c8ffc,!0x1),_0x446a11(_0x56de06,!0x0,_0x1b7b45);

},!0x1),_0x18244e['addEventListener']('error',function(_0x4c3154){
_0x446a11(_0x56de06,!0x1,_0x4c3154);

},!0x1))),_0x18244e['preload']='auto',_0x18244e['load'](),this['clips'][_0x56de06]=[_0x18244e];
if(_0x48cd0f){
for(_0x48cd0f=0x1;
_0x48cd0f<ig['Sound']['channels'];
_0x48cd0f++)_0x390195=new Audio(_0x4c809),_0x390195['load'](),this['clips'][_0x56de06]['push'](_0x390195);

}return _0x18244e;

},'get':function(_0x17a5cb){
if((_0x17a5cb=this['clips'][_0x17a5cb])&&_0x17a5cb instanceof ig['Sound']['WebAudioSource'])return _0x17a5cb;
for(var _0x4269e3=0x0,_0x142541;
_0x142541=_0x17a5cb[_0x4269e3++];
)if(_0x142541['paused']||_0x142541['ended'])return _0x142541['ended']&&(_0x142541['currentTime']=0x0),_0x142541;
return _0x17a5cb[0x0]['pause'](),_0x17a5cb[0x0]['currentTime']=0x0,_0x17a5cb[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x522d1c,_0x1e825d){
if(ig['Sound']['enabled']){
var _0xa3b97f=_0x522d1c instanceof ig['Sound']?_0x522d1c['path']:_0x522d1c,_0x17aa98=ig['soundManager']['load'](_0xa3b97f,!0x1);
if(_0x17aa98 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0xa3b97f+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x17aa98['loop']=this['_loop'],_0x17aa98['volume']=this['_volume'],_0x17aa98['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x17aa98),_0x1e825d&&(this['namedTracks'][_0x1e825d]=_0x17aa98),this['currentTrack']||(this['currentTrack']=_0x17aa98);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x16c1fc){
if(_0x16c1fc&&this['namedTracks'][_0x16c1fc])_0x16c1fc=this['namedTracks'][_0x16c1fc],_0x16c1fc!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x16c1fc);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x59f719){
this['_loop']=_0x59f719;
for(var _0x23614c in this['tracks'])this['tracks'][_0x23614c]['loop']=_0x59f719;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x48d6ca){
this['_volume']=_0x48d6ca['limit'](0x0,0x1);
for(var _0x4f44ff in this['tracks'])this['tracks'][_0x4f44ff]['volume']=this['_volume'];

},'fadeOut':function(_0x1410f3){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x1410f3),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x261f83=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x261f83?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x261f83;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x4b2218,_0x15bcab){
this['path']=_0x4b2218,this['multiChannel']=!0x1!==_0x15bcab,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4a9fdd){
this['_loop']=_0x4a9fdd,this['currentClip']&&(this['currentClip']['loop']=_0x4a9fdd);

},'load':function(_0x43354b){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x43354b):ig['addResource'](this):_0x43354b&&_0x43354b(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['loop']=this['_loop'],this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
}),ig['Sound']['WebAudioSource']=ig['Class']['extend']({
'sources':[],'gain':null,'buffer':null,'_loop':!0x1,'init':function(){
this['gain']=ig['soundManager']['audioContext']['createGain'](),this['gain']['connect'](ig['soundManager']['audioContext']['destination']),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
});

},'play':function(){
if(this['buffer']){
var _0x25b743=ig['soundManager']['audioContext']['createBufferSource']();
_0x25b743['buffer']=this['buffer'],_0x25b743['connect'](this['gain']),_0x25b743['loop']=this['_loop'];
var _0x461907=this;
this['sources']['push'](_0x25b743),_0x25b743['onended']=function(){
_0x461907['sources']['erase'](_0x25b743);

},_0x25b743['start'](0x0);

}
},'pause':function(){
for(var _0x2ca01e=0x0;
_0x2ca01e<this['sources']['length'];
_0x2ca01e++)try{
this['sources'][_0x2ca01e]['stop']();

}catch(_0x1f5699){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2dfac0){
this['_loop']=_0x2dfac0;
for(var _0x44a097=0x0;
_0x44a097<this['sources']['length'];
_0x44a097++)this['sources'][_0x44a097]['loop']=_0x2dfac0;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x494681){
this['gain']['gain']['value']=_0x494681;

}
}),ig['Sound']['FORMAT']={
'MP3':{
'ext':'mp3','mime':'audio/mpeg'
},'M4A':{
'ext':'m4a','mime':'audio/mp4;
\x20codecs=mp4a.40.2'
},'OGG':{
'ext':'ogg','mime':'audio/ogg;
\x20codecs=vorbis'
},'WEBM':{
'ext':'webm','mime':'audio/webm;
\x20codecs=vorbis'
},'CAF':{
'ext':'caf','mime':'audio/x-caf'
}
},ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']],ig['Sound']['channels']=0x4,ig['Sound']['enabled']=!0x0,ig['normalizeVendorAttribute'](window,'AudioContext'),ig['Sound']['useWebAudio']=!!window['AudioContext'];

}),ig['baked']=!0x0,ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x5827be,_0x32cb44){
this['gameClass']=_0x5827be,this['resources']=_0x32cb44,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x6585cf=0x0;
_0x6585cf<this['resources']['length'];
_0x6585cf++)this['_unloaded']['push'](this['resources'][_0x6585cf]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0xd16436=0x0;
_0xd16436<this['resources']['length'];
_0xd16436++)this['loadResource'](this['resources'][_0xd16436]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x3086d1){
_0x3086d1['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x4f353=ig['system']['scale'],_0x3ba699=(0.6*ig['system']['width'])['floor'](),_0x1f9a3d=(0.1*ig['system']['height'])['floor'](),_0x241740=(0.5*ig['system']['width']-_0x3ba699/0x2)['floor'](),_0x5a3e6e=(0.5*ig['system']['height']-_0x1f9a3d/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x241740*_0x4f353,_0x5a3e6e*_0x4f353,_0x3ba699*_0x4f353,_0x1f9a3d*_0x4f353),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x241740*_0x4f353+_0x4f353,_0x5a3e6e*_0x4f353+_0x4f353,_0x3ba699*_0x4f353-_0x4f353-_0x4f353,_0x1f9a3d*_0x4f353-_0x4f353-_0x4f353),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x241740*_0x4f353,_0x5a3e6e*_0x4f353,_0x3ba699*_0x4f353*this['_drawStatus'],_0x1f9a3d*_0x4f353);

},'_loadCallback':function(_0x92358b,_0x358f42){
if(_0x358f42)this['_unloaded']['erase'](_0x92358b);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x92358b;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x2c8389){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x2c8389||0x0;

},'set':function(_0x2d2219){
this['target']=_0x2d2219||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x17b960=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x17b960;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x454ab5=Date['now']();
ig['Timer']['time']+=Math['min']((_0x454ab5-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x454ab5;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x13ae90,_0xe637c1,_0x5f0b50,_0x312708,_0x2e6bbe){
this['fps']=_0xe637c1,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x13ae90),this['resize'](_0x5f0b50,_0x312708,_0x2e6bbe),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x4bd574,_0x1bd694,_0x4404a6){
this['width']=_0x4bd574,this['height']=_0x1bd694,this['scale']=_0x4404a6||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2e0b0c){
this['running']?this['newGameClass']=_0x2e0b0c:this['setGameNow'](_0x2e0b0c);

},'setGameNow':function(_0x1bb7e5){
ig['game']=new _0x1bb7e5(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x517799){
if('function'==typeof _0x517799['run'])this['delegate']=_0x517799,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x4e813e){
this['context']['fillStyle']=_0x4e813e,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x4c3b8e){
return Math['round'](_0x4c3b8e)*this['scale'];

},'SMOOTH':function(_0x1635fd){
return Math['round'](_0x1635fd*this['scale']);

},'SUBPIXEL':function(_0xfec002){
return _0xfec002*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x8b6e5,_0x5ba107){
ig['setVendorAttribute'](_0x5ba107,'imageSmoothingEnabled',!0x1),_0x8b6e5['style']['imageRendering']='-moz-crisp-edges',_0x8b6e5['style']['imageRendering']='-o-crisp-edges',_0x8b6e5['style']['imageRendering']='-webkit-optimize-contrast',_0x8b6e5['style']['imageRendering']='crisp-edges',_0x8b6e5['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xb28f40,_0x3fa941){
ig['setVendorAttribute'](_0x3fa941,'imageSmoothingEnabled',!0x0),_0xb28f40['style']['imageRendering']='',_0xb28f40['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH'];

}),ig['baked']=!0x0,ig['module']('impact.input')['defines'](function(){
ig['KEY']={
'MOUSE1':-0x1,'MOUSE2':-0x3,'MWHEEL_UP':-0x4,'MWHEEL_DOWN':-0x5,'BACKSPACE':0x8,'TAB':0x9,'ENTER':0xd,'PAUSE':0x13,'CAPS':0x14,'ESC':0x1b,'SPACE':0x20,'PAGE_UP':0x21,'PAGE_DOWN':0x22,'END':0x23,'HOME':0x24,'LEFT_ARROW':0x25,'UP_ARROW':0x26,'RIGHT_ARROW':0x27,'DOWN_ARROW':0x28,'INSERT':0x2d,'DELETE':0x2e,'_0':0x30,'_1':0x31,'_2':0x32,'_3':0x33,'_4':0x34,'_5':0x35,'_6':0x36,'_7':0x37,'_8':0x38,'_9':0x39,'A':0x41,'B':0x42,'C':0x43,'D':0x44,'E':0x45,'F':0x46,'G':0x47,'H':0x48,'I':0x49,'J':0x4a,'K':0x4b,'L':0x4c,'M':0x4d,'N':0x4e,'O':0x4f,'P':0x50,'Q':0x51,'R':0x52,'S':0x53,'T':0x54,'U':0x55,'V':0x56,'W':0x57,'X':0x58,'Y':0x59,'Z':0x5a,'NUMPAD_0':0x60,'NUMPAD_1':0x61,'NUMPAD_2':0x62,'NUMPAD_3':0x63,'NUMPAD_4':0x64,'NUMPAD_5':0x65,'NUMPAD_6':0x66,'NUMPAD_7':0x67,'NUMPAD_8':0x68,'NUMPAD_9':0x69,'MULTIPLY':0x6a,'ADD':0x6b,'SUBSTRACT':0x6d,'DECIMAL':0x6e,'DIVIDE':0x6f,'F1':0x70,'F2':0x71,'F3':0x72,'F4':0x73,'F5':0x74,'F6':0x75,'F7':0x76,'F8':0x77,'F9':0x78,'F10':0x79,'F11':0x7a,'F12':0x7b,'SHIFT':0x10,'CTRL':0x11,'ALT':0x12,'PLUS':0xbb,'COMMA':0xbc,'MINUS':0xbd,'PERIOD':0xbe
},ig['Input']=ig['Class']['extend']({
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
this['isUsingMouse']||(this['isUsingMouse']=!0x0,ig['system']['canvas']['addEventListener']('wheel',this['mousewheel']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchcancel',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none'));

},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||(this['isUsingAccelerometer']=!0x0,window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1));

},'mousewheel':function(_0x1c44cb){
var _0x1b17b8=this['bindings'][0x0>_0x1c44cb['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x1b17b8&&(this['actions'][_0x1b17b8]=!0x0,this['presses'][_0x1b17b8]=!0x0,this['delayedKeyup'][_0x1b17b8]=!0x0,_0x1c44cb['stopPropagation'](),_0x1c44cb['preventDefault']());

},'mousemove':function(_0x334ce5){
var _0x2b6b4c=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x3015c0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3015c0=ig['system']['canvas']['getBoundingClientRect']()),_0x334ce5=_0x334ce5['touches']?_0x334ce5['touches'][0x0]:_0x334ce5,this['mouse']['x']=(_0x334ce5['clientX']-_0x3015c0['left'])/_0x2b6b4c,this['mouse']['y']=(_0x334ce5['clientY']-_0x3015c0['top'])/_0x2b6b4c;

},'contextmenu':function(_0x3d302b){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x3d302b['stopPropagation'](),_0x3d302b['preventDefault']());

},'keydown':function(_0xbfd0f8){
var _0x3d7845=_0xbfd0f8['target']['tagName'];
if(!('INPUT'==_0x3d7845||'TEXTAREA'==_0x3d7845)){
if(_0x3d7845='keydown'==_0xbfd0f8['type']?_0xbfd0f8['keyCode']:0x2==_0xbfd0f8['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x3d7845&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0xbfd0f8['type']||'mousedown'==_0xbfd0f8['type'])&&this['mousemove'](_0xbfd0f8),_0x3d7845=this['bindings'][_0x3d7845])this['actions'][_0x3d7845]=!0x0,this['locks'][_0x3d7845]||(this['presses'][_0x3d7845]=!0x0,this['locks'][_0x3d7845]=!0x0),_0xbfd0f8['preventDefault']();

}
},'keyup':function(_0x129024){
var _0xf2867d=_0x129024['target']['tagName'];
if(!('INPUT'==_0xf2867d||'TEXTAREA'==_0xf2867d)){
if(_0xf2867d=this['bindings']['keyup'==_0x129024['type']?_0x129024['keyCode']:0x2==_0x129024['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0xf2867d]=!0x0,_0x129024['preventDefault']();

}
},'devicemotion':function(_0x22f6d4){
this['accel']=_0x22f6d4['accelerationIncludingGravity'];

},'bind':function(_0x2767eb,_0x2da885){
0x0>_0x2767eb?this['initMouse']():0x0<_0x2767eb&&this['initKeyboard'](),this['bindings'][_0x2767eb]=_0x2da885;

},'bindTouch':function(_0x314b18,_0x5583a6){
var _0x1ace49=ig['$'](_0x314b18),_0x5831c5=this;
_0x1ace49['addEventListener']('touchstart',function(_0x222941){
_0x5831c5['touchStart'](_0x222941,_0x5583a6);

},!0x1),_0x1ace49['addEventListener']('touchend',function(_0x42e934){
_0x5831c5['touchEnd'](_0x42e934,_0x5583a6);

},!0x1),_0x1ace49['addEventListener']('MSPointerDown',function(_0x97dfda){
_0x5831c5['touchStart'](_0x97dfda,_0x5583a6);

},!0x1),_0x1ace49['addEventListener']('MSPointerUp',function(_0x121dfe){
_0x5831c5['touchEnd'](_0x121dfe,_0x5583a6);

},!0x1);

},'unbind':function(_0x3fdd8a){
this['delayedKeyup'][this['bindings'][_0x3fdd8a]]=!0x0,this['bindings'][_0x3fdd8a]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x26b36e){
return this['actions'][_0x26b36e];

},'pressed':function(_0x37abbd){
return this['presses'][_0x37abbd];

},'released':function(_0x144e04){
return!!this['delayedKeyup'][_0x144e04];

},'clearPressed':function(){
for(var _0x2cf36a in this['delayedKeyup'])this['actions'][_0x2cf36a]=!0x1,this['locks'][_0x2cf36a]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x13fb89,_0x512e87){
return this['actions'][_0x512e87]=!0x0,this['presses'][_0x512e87]=!0x0,_0x13fb89['stopPropagation'](),_0x13fb89['preventDefault'](),!0x1;

},'touchEnd':function(_0x25e1fa,_0x22286d){
return this['delayedKeyup'][_0x22286d]=!0x0,_0x25e1fa['stopPropagation'](),_0x25e1fa['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x269772,_0x42b4bd,_0x541c76,_0x15f2ba,_0x11829b,_0x4e9bbb,_0x46fff9){
ig['system']=new ig['System'](_0x269772,_0x541c76,_0x15f2ba,_0x11829b,_0x4e9bbb||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x46fff9||ig['Loader'])(_0x42b4bd,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x4fbb22,_0x5a216e,_0x443b11){
this['width']=_0x5a216e,this['height']=_0x443b11,this['image']=new ig['Image'](_0x4fbb22);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x27406a,_0x55d1bc,_0x402c96,_0x2bfdf3){
this['sheet']=_0x27406a,this['pivot']={
'x':_0x27406a['width']/0x2,'y':_0x27406a['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x55d1bc,this['sequence']=_0x402c96,this['stop']=!!_0x2bfdf3,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x5a5620){
this['timer']['set'](this['frameTime']*-_0x5a5620-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x630041=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x630041/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x630041%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1f681c,_0x965374){
var _0x411436=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1f681c>ig['system']['width']||_0x965374>ig['system']['height']||(0x0>_0x1f681c+_0x411436||0x0>_0x965374+_0x411436)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1f681c,_0x965374,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1f681c+this['pivot']['x']),ig['system']['getDrawPos'](_0x965374+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}
});

}),ig['baked']=!0x0,ig['module']('impact.entity')['requires']('impact.animation','impact.impact')['defines'](function(){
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
},'init':function(_0x218f60,_0x2cf245,_0x5df5db){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x218f60,this['pos']['y']=this['last']['y']=_0x2cf245,ig['merge'](this,_0x5df5db);

},'reset':function(_0x1f3577,_0x3b57c1,_0x1593b6){
var _0x1b756a=this['constructor']['prototype'];
this['pos']['x']=_0x1f3577,this['pos']['y']=_0x3b57c1,this['last']['x']=_0x1f3577,this['last']['y']=_0x3b57c1,this['vel']['x']=_0x1b756a['vel']['x'],this['vel']['y']=_0x1b756a['vel']['y'],this['accel']['x']=_0x1b756a['accel']['x'],this['accel']['y']=_0x1b756a['accel']['y'],this['health']=_0x1b756a['health'],this['_killed']=_0x1b756a['_killed'],this['standing']=_0x1b756a['standing'],this['type']=_0x1b756a['type'],this['checkAgainst']=_0x1b756a['checkAgainst'],this['collides']=_0x1b756a['collides'],ig['merge'](this,_0x1593b6);

},'addAnim':function(_0x4701a4,_0x12b13b,_0x1bca33,_0x65b1cd){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x4701a4+'\x20to.';
return _0x12b13b=new ig['Animation'](this['animSheet'],_0x12b13b,_0x1bca33,_0x65b1cd),this['anims'][_0x4701a4]=_0x12b13b,this['currentAnim']||(this['currentAnim']=_0x12b13b),_0x12b13b;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x379bf3=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x379bf3),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x5f8cc4,_0x26a47f,_0x55529e,_0x867a08){
return _0x26a47f?(_0x5f8cc4+_0x26a47f*ig['system']['tick'])['limit'](-_0x867a08,_0x867a08):_0x55529e?(_0x26a47f=_0x55529e*ig['system']['tick'],0x0<_0x5f8cc4-_0x26a47f?_0x5f8cc4-_0x26a47f:0x0>_0x5f8cc4+_0x26a47f?_0x5f8cc4+_0x26a47f:0x0):_0x5f8cc4['limit'](-_0x867a08,_0x867a08);

},'handleMovementTrace':function(_0x3ac681){
this['standing']=!0x1,_0x3ac681['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x3ac681['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3ac681['collision']['slope']){
var _0x5a1223=_0x3ac681['collision']['slope'];
if(0x0<this['bounciness']){
var _0x2d9644=this['vel']['x']*_0x5a1223['nx']+this['vel']['y']*_0x5a1223['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5a1223['nx']*_0x2d9644)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x5a1223['ny']*_0x2d9644)*this['bounciness'];

}else _0x2d9644=(this['vel']['x']*_0x5a1223['x']+this['vel']['y']*_0x5a1223['y'])/(_0x5a1223['x']*_0x5a1223['x']+_0x5a1223['y']*_0x5a1223['y']),this['vel']['x']=_0x5a1223['x']*_0x2d9644,this['vel']['y']=_0x5a1223['y']*_0x2d9644,_0x5a1223=Math['atan2'](_0x5a1223['x'],_0x5a1223['y']),_0x5a1223>this['slopeStanding']['min']&&_0x5a1223<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x3ac681['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x1ed259){
this['health']-=_0x1ed259,0x0>=this['health']&&this['kill']();

},'touches':function(_0x188db2){
return!(this['pos']['x']>=_0x188db2['pos']['x']+_0x188db2['size']['x']||this['pos']['x']+this['size']['x']<=_0x188db2['pos']['x']||this['pos']['y']>=_0x188db2['pos']['y']+_0x188db2['size']['y']||this['pos']['y']+this['size']['y']<=_0x188db2['pos']['y']);

},'distanceTo':function(_0xb239f3){
var _0x440b54=this['pos']['x']+this['size']['x']/0x2-(_0xb239f3['pos']['x']+_0xb239f3['size']['x']/0x2);
return _0xb239f3=this['pos']['y']+this['size']['y']/0x2-(_0xb239f3['pos']['y']+_0xb239f3['size']['y']/0x2),Math['sqrt'](_0x440b54*_0x440b54+_0xb239f3*_0xb239f3);

},'angleTo':function(_0x3105d3){
return Math['atan2'](_0x3105d3['pos']['y']+_0x3105d3['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3105d3['pos']['x']+_0x3105d3['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x5028e2,_0x2fdc90){
_0x5028e2['checkAgainst']&_0x2fdc90['type']&&_0x5028e2['check'](_0x2fdc90),_0x2fdc90['checkAgainst']&_0x5028e2['type']&&_0x2fdc90['check'](_0x5028e2),_0x5028e2['collides']&&_0x2fdc90['collides']&&_0x5028e2['collides']+_0x2fdc90['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x5028e2,_0x2fdc90);

},ig['Entity']['solveCollision']=function(_0x9e6f1b,_0x3120b4){
var _0x14f760=null;
if(_0x9e6f1b['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3120b4['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x14f760=_0x9e6f1b;
else{
if(_0x3120b4['collides']==ig['Entity']['COLLIDES']['LITE']||_0x9e6f1b['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x14f760=_0x3120b4;

}_0x9e6f1b['last']['x']+_0x9e6f1b['size']['x']>_0x3120b4['last']['x']&&_0x9e6f1b['last']['x']<_0x3120b4['last']['x']+_0x3120b4['size']['x']?(_0x9e6f1b['last']['y']<_0x3120b4['last']['y']?ig['Entity']['seperateOnYAxis'](_0x9e6f1b,_0x3120b4,_0x14f760):ig['Entity']['seperateOnYAxis'](_0x3120b4,_0x9e6f1b,_0x14f760),_0x9e6f1b['collideWith'](_0x3120b4,'y'),_0x3120b4['collideWith'](_0x9e6f1b,'y')):_0x9e6f1b['last']['y']+_0x9e6f1b['size']['y']>_0x3120b4['last']['y']&&_0x9e6f1b['last']['y']<_0x3120b4['last']['y']+_0x3120b4['size']['y']&&(_0x9e6f1b['last']['x']<_0x3120b4['last']['x']?ig['Entity']['seperateOnXAxis'](_0x9e6f1b,_0x3120b4,_0x14f760):ig['Entity']['seperateOnXAxis'](_0x3120b4,_0x9e6f1b,_0x14f760),_0x9e6f1b['collideWith'](_0x3120b4,'x'),_0x3120b4['collideWith'](_0x9e6f1b,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x5ba23c,_0x42d2dc,_0x1dedc6){
var _0x1b2c6d=_0x5ba23c['pos']['x']+_0x5ba23c['size']['x']-_0x42d2dc['pos']['x'];
_0x1dedc6?(_0x1dedc6['vel']['x']=-_0x1dedc6['vel']['x']*_0x1dedc6['bounciness']+(_0x5ba23c===_0x1dedc6?_0x42d2dc:_0x5ba23c)['vel']['x'],_0x42d2dc=ig['game']['collisionMap']['trace'](_0x1dedc6['pos']['x'],_0x1dedc6['pos']['y'],_0x1dedc6==_0x5ba23c?-_0x1b2c6d:_0x1b2c6d,0x0,_0x1dedc6['size']['x'],_0x1dedc6['size']['y']),_0x1dedc6['pos']['x']=_0x42d2dc['pos']['x']):(_0x1dedc6=(_0x5ba23c['vel']['x']-_0x42d2dc['vel']['x'])/0x2,_0x5ba23c['vel']['x']=-_0x1dedc6,_0x42d2dc['vel']['x']=_0x1dedc6,_0x1dedc6=ig['game']['collisionMap']['trace'](_0x5ba23c['pos']['x'],_0x5ba23c['pos']['y'],-_0x1b2c6d/0x2,0x0,_0x5ba23c['size']['x'],_0x5ba23c['size']['y']),_0x5ba23c['pos']['x']=Math['floor'](_0x1dedc6['pos']['x']),_0x5ba23c=ig['game']['collisionMap']['trace'](_0x42d2dc['pos']['x'],_0x42d2dc['pos']['y'],_0x1b2c6d/0x2,0x0,_0x42d2dc['size']['x'],_0x42d2dc['size']['y']),_0x42d2dc['pos']['x']=Math['ceil'](_0x5ba23c['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x3cde71,_0x56a988,_0x48006e){
var _0x13489a=_0x3cde71['pos']['y']+_0x3cde71['size']['y']-_0x56a988['pos']['y'];
if(_0x48006e){
_0x56a988=_0x3cde71===_0x48006e?_0x56a988:_0x3cde71,_0x48006e['vel']['y']=-_0x48006e['vel']['y']*_0x48006e['bounciness']+_0x56a988['vel']['y'];
var _0x487722=0x0;
_0x48006e==_0x3cde71&&Math['abs'](_0x48006e['vel']['y']-_0x56a988['vel']['y'])<_0x48006e['minBounceVelocity']&&(_0x48006e['standing']=!0x0,_0x487722=_0x56a988['vel']['x']*ig['system']['tick']),_0x3cde71=ig['game']['collisionMap']['trace'](_0x48006e['pos']['x'],_0x48006e['pos']['y'],_0x487722,_0x48006e==_0x3cde71?-_0x13489a:_0x13489a,_0x48006e['size']['x'],_0x48006e['size']['y']),_0x48006e['pos']['y']=_0x3cde71['pos']['y'],_0x48006e['pos']['x']=_0x3cde71['pos']['x'];

}else ig['game']['gravity']&&(_0x56a988['standing']||0x0<_0x3cde71['vel']['y'])?(_0x48006e=ig['game']['collisionMap']['trace'](_0x3cde71['pos']['x'],_0x3cde71['pos']['y'],0x0,-(_0x3cde71['pos']['y']+_0x3cde71['size']['y']-_0x56a988['pos']['y']),_0x3cde71['size']['x'],_0x3cde71['size']['y']),_0x3cde71['pos']['y']=_0x48006e['pos']['y'],0x0<_0x3cde71['bounciness']&&_0x3cde71['vel']['y']>_0x3cde71['minBounceVelocity']?_0x3cde71['vel']['y']*=-_0x3cde71['bounciness']:(_0x3cde71['standing']=!0x0,_0x3cde71['vel']['y']=0x0)):(_0x48006e=(_0x3cde71['vel']['y']-_0x56a988['vel']['y'])/0x2,_0x3cde71['vel']['y']=-_0x48006e,_0x56a988['vel']['y']=_0x48006e,_0x487722=_0x56a988['vel']['x']*ig['system']['tick'],_0x48006e=ig['game']['collisionMap']['trace'](_0x3cde71['pos']['x'],_0x3cde71['pos']['y'],_0x487722,-_0x13489a/0x2,_0x3cde71['size']['x'],_0x3cde71['size']['y']),_0x3cde71['pos']['y']=_0x48006e['pos']['y'],_0x3cde71=ig['game']['collisionMap']['trace'](_0x56a988['pos']['x'],_0x56a988['pos']['y'],0x0,_0x13489a/0x2,_0x56a988['size']['x'],_0x56a988['size']['y']),_0x56a988['pos']['y']=_0x3cde71['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x3be8b4,_0x33d928){
this['tilesize']=_0x3be8b4,this['data']=_0x33d928,this['height']=_0x33d928['length'],this['width']=_0x33d928[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x55f96d,_0x4ba9f8){
var _0x314f22=Math['floor'](_0x55f96d/this['tilesize']),_0x127faa=Math['floor'](_0x4ba9f8/this['tilesize']);
return 0x0<=_0x314f22&&_0x314f22<this['width']&&0x0<=_0x127faa&&_0x127faa<this['height']?this['data'][_0x127faa][_0x314f22]:0x0;

},'setTile':function(_0x18ddd4,_0x66a152,_0x1985fd){
_0x18ddd4=Math['floor'](_0x18ddd4/this['tilesize']),_0x66a152=Math['floor'](_0x66a152/this['tilesize']),0x0<=_0x18ddd4&&_0x18ddd4<this['width']&&0x0<=_0x66a152&&_0x66a152<this['height']&&(this['data'][_0x66a152][_0x18ddd4]=_0x1985fd);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0xf0d39d,_0x31d59e,_0x22f70f){
this['parent'](_0xf0d39d,_0x31d59e),this['tiledef']=_0x22f70f||ig['CollisionMap']['defaultTileDef'];
for(var _0x490216 in this['tiledef'])_0x490216|0x0>this['lastSlope']&&(this['lastSlope']=_0x490216|0x0);

},'trace':function(_0x5c612f,_0x35f978,_0x3f3511,_0x414cfa,_0xe3cf02,_0x57bd73){
var _0x196e92={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x5c612f,'y':_0x35f978
},'tile':{
'x':0x0,'y':0x0
}
},_0x47cc66=Math['ceil']((Math['max'](Math['abs'](_0x3f3511),Math['abs'](_0x414cfa))+0.1)/this['tilesize']);
if(0x1<_0x47cc66){
for(var _0x41993c=_0x3f3511/_0x47cc66,_0x30a3d3=_0x414cfa/_0x47cc66,_0x11561f=0x0;
_0x11561f<_0x47cc66&&(_0x41993c||_0x30a3d3)&&!(this['_traceStep'](_0x196e92,_0x5c612f,_0x35f978,_0x41993c,_0x30a3d3,_0xe3cf02,_0x57bd73,_0x3f3511,_0x414cfa,_0x11561f),_0x5c612f=_0x196e92['pos']['x'],_0x35f978=_0x196e92['pos']['y'],_0x196e92['collision']['x']&&(_0x3f3511=_0x41993c=0x0),_0x196e92['collision']['y']&&(_0x414cfa=_0x30a3d3=0x0),_0x196e92['collision']['slope']);
_0x11561f++);

}else this['_traceStep'](_0x196e92,_0x5c612f,_0x35f978,_0x3f3511,_0x414cfa,_0xe3cf02,_0x57bd73,_0x3f3511,_0x414cfa,0x0);
return _0x196e92;

},'_traceStep':function(_0xbda755,_0x32cf04,_0x4c6ce5,_0x2312b0,_0x46c749,_0x59b947,_0x2d6290,_0x32cfcf,_0x3659e9,_0x12ed9e){
_0xbda755['pos']['x']+=_0x2312b0,_0xbda755['pos']['y']+=_0x46c749;
var _0x485c49=0x0;
if(_0x2312b0){
var _0x2f4236=0x0<_0x2312b0?_0x59b947:0x0,_0xfea8ad=0x0>_0x2312b0?this['tilesize']:0x0,_0x485c49=Math['max'](Math['floor'](_0x4c6ce5/this['tilesize']),0x0),_0x4486be=Math['min'](Math['ceil']((_0x4c6ce5+_0x2d6290)/this['tilesize']),this['height']);
_0x2312b0=Math['floor']((_0xbda755['pos']['x']+_0x2f4236)/this['tilesize']);
var _0x5c83eb=Math['floor']((_0x32cf04+_0x2f4236)/this['tilesize']);
if(0x0<_0x12ed9e||_0x2312b0==_0x5c83eb||0x0>_0x5c83eb||_0x5c83eb>=this['width'])_0x5c83eb=-0x1;
if(0x0<=_0x2312b0&&_0x2312b0<this['width']){
for(var _0x599641=_0x485c49;
_0x599641<_0x4486be&&!(-0x1!=_0x5c83eb&&(_0x485c49=this['data'][_0x599641][_0x5c83eb],0x1<_0x485c49&&_0x485c49<=this['lastSlope']&&this['_checkTileDef'](_0xbda755,_0x485c49,_0x32cf04,_0x4c6ce5,_0x32cfcf,_0x3659e9,_0x59b947,_0x2d6290,_0x5c83eb,_0x599641)));
_0x599641++)if(_0x485c49=this['data'][_0x599641][_0x2312b0],0x1==_0x485c49||_0x485c49>this['lastSlope']||0x1<_0x485c49&&this['_checkTileDef'](_0xbda755,_0x485c49,_0x32cf04,_0x4c6ce5,_0x32cfcf,_0x3659e9,_0x59b947,_0x2d6290,_0x2312b0,_0x599641)){
if(0x1<_0x485c49&&_0x485c49<=this['lastSlope']&&_0xbda755['collision']['slope'])break;
_0xbda755['collision']['x']=!0x0,_0xbda755['tile']['x']=_0x485c49,_0x32cf04=_0xbda755['pos']['x']=_0x2312b0*this['tilesize']-_0x2f4236+_0xfea8ad,_0x32cfcf=0x0;
break;

}
}
}if(_0x46c749){
_0x2f4236=0x0<_0x46c749?_0x2d6290:0x0,_0x46c749=0x0>_0x46c749?this['tilesize']:0x0,_0x485c49=Math['max'](Math['floor'](_0xbda755['pos']['x']/this['tilesize']),0x0),_0xfea8ad=Math['min'](Math['ceil']((_0xbda755['pos']['x']+_0x59b947)/this['tilesize']),this['width']),_0x599641=Math['floor']((_0xbda755['pos']['y']+_0x2f4236)/this['tilesize']),_0x4486be=Math['floor']((_0x4c6ce5+_0x2f4236)/this['tilesize']);
if(0x0<_0x12ed9e||_0x599641==_0x4486be||0x0>_0x4486be||_0x4486be>=this['height'])_0x4486be=-0x1;
if(0x0<=_0x599641&&_0x599641<this['height']){
for(_0x2312b0=_0x485c49;
_0x2312b0<_0xfea8ad&&!(-0x1!=_0x4486be&&(_0x485c49=this['data'][_0x4486be][_0x2312b0],0x1<_0x485c49&&_0x485c49<=this['lastSlope']&&this['_checkTileDef'](_0xbda755,_0x485c49,_0x32cf04,_0x4c6ce5,_0x32cfcf,_0x3659e9,_0x59b947,_0x2d6290,_0x2312b0,_0x4486be)));
_0x2312b0++)if(_0x485c49=this['data'][_0x599641][_0x2312b0],0x1==_0x485c49||_0x485c49>this['lastSlope']||0x1<_0x485c49&&this['_checkTileDef'](_0xbda755,_0x485c49,_0x32cf04,_0x4c6ce5,_0x32cfcf,_0x3659e9,_0x59b947,_0x2d6290,_0x2312b0,_0x599641)){
if(0x1<_0x485c49&&_0x485c49<=this['lastSlope']&&_0xbda755['collision']['slope'])break;
_0xbda755['collision']['y']=!0x0,_0xbda755['tile']['y']=_0x485c49,_0xbda755['pos']['y']=_0x599641*this['tilesize']-_0x2f4236+_0x46c749;
break;

}
}
}
},'_checkTileDef':function(_0x4de92e,_0x193112,_0x2666b2,_0x4c0b41,_0x1c2d54,_0x207d16,_0x2a0e53,_0x4e375a,_0x419154,_0x2208ea){
var _0x37cea3=this['tiledef'][_0x193112];
if(!_0x37cea3)return!0x1;
_0x193112=(_0x37cea3[0x2]-_0x37cea3[0x0])*this['tilesize'];
var _0x52a8da=(_0x37cea3[0x3]-_0x37cea3[0x1])*this['tilesize'],_0x83c514=_0x37cea3[0x4];
_0x2a0e53=_0x2666b2+_0x1c2d54+(0x0>_0x52a8da?_0x2a0e53:0x0)-(_0x419154+_0x37cea3[0x0])*this['tilesize'],_0x4e375a=_0x4c0b41+_0x207d16+(0x0<_0x193112?_0x4e375a:0x0)-(_0x2208ea+_0x37cea3[0x1])*this['tilesize'];
if(0x0<_0x193112*_0x4e375a-_0x52a8da*_0x2a0e53){
if(0x0>_0x1c2d54*-_0x52a8da+_0x207d16*_0x193112)return _0x83c514;
_0x419154=Math['sqrt'](_0x193112*_0x193112+_0x52a8da*_0x52a8da),_0x2208ea=_0x52a8da/_0x419154,_0x419154=-_0x193112/_0x419154;
var _0x158701=_0x2a0e53*_0x2208ea+_0x4e375a*_0x419154,_0x37cea3=_0x2208ea*_0x158701,_0x158701=_0x419154*_0x158701;
if(_0x37cea3*_0x37cea3+_0x158701*_0x158701>=_0x1c2d54*_0x1c2d54+_0x207d16*_0x207d16)return _0x83c514||0.5>_0x193112*(_0x4e375a-_0x207d16)-_0x52a8da*(_0x2a0e53-_0x1c2d54);
return _0x4de92e['pos']['x']=_0x2666b2+_0x1c2d54-_0x37cea3,_0x4de92e['pos']['y']=_0x4c0b41+_0x207d16-_0x158701,_0x4de92e['collision']['slope']={
'x':_0x193112,'y':_0x52a8da,'nx':_0x2208ea,'ny':_0x419154
},!0x0;

}return!0x1;

}
});
var _0x3a44c5=0x1/0x3,_0x560684=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x560684,!0x0],0x6:[0x0,_0x560684,0x1,_0x3a44c5,!0x0],0x7:[0x0,_0x3a44c5,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x560684,0x1,0x1,0x0,!0x0],0x2b:[_0x3a44c5,0x1,_0x560684,0x0,!0x0],0x36:[0x0,0x1,_0x3a44c5,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x3a44c5,!0x0],0x1c:[0x0,_0x3a44c5,0x1,_0x560684,!0x0],0x1d:[0x0,_0x560684,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x3a44c5,0x1,!0x0],0x2c:[_0x3a44c5,0x0,_0x560684,0x1,!0x0],0x37:[_0x560684,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x3a44c5,0x0,0x0,!0x0],0x11:[0x1,_0x560684,0x0,_0x3a44c5,!0x0],0x12:[0x1,0x1,0x0,_0x560684,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x3a44c5,0x1,0x0,0x0,!0x0],0x29:[_0x560684,0x1,_0x3a44c5,0x0,!0x0],0x34:[0x1,0x1,_0x560684,0x0,!0x0],0x26:[0x1,_0x560684,0x0,0x1,!0x0],0x27:[0x1,_0x3a44c5,0x0,_0x560684,!0x0],0x28:[0x1,0x0,0x0,_0x3a44c5,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x560684,0x1,!0x0],0x2a:[_0x560684,0x0,_0x3a44c5,0x1,!0x0],0x35:[_0x3a44c5,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x281980,_0x34360c,_0x8ec598,_0x33eb0c){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x281980+_0x8ec598,'y':_0x34360c+_0x33eb0c
},'tile':{
'x':0x0,'y':0x0
}
};

}
};

}),ig['baked']=!0x0,ig['module']('impact.background-map')['requires']('impact.map','impact.image')['defines'](function(){
ig['BackgroundMap']=ig['Map']['extend']({
'tiles':null,'scroll':{
'x':0x0,'y':0x0
},'distance':0x1,'repeat':!0x1,'tilesetName':'','foreground':!0x1,'enabled':!0x0,'preRender':!0x1,'preRenderedChunks':null,'chunkSize':0x200,'debugChunks':!0x1,'anims':{

},'init':function(_0x2dbc4c,_0x4343e2,_0x4e09b5){
this['parent'](_0x2dbc4c,_0x4343e2),this['setTileset'](_0x4e09b5);

},'setTileset':function(_0x242531){
this['tilesetName']=_0x242531 instanceof ig['Image']?_0x242531['path']:_0x242531,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0xae81c9,_0x22fdef){
this['scroll']['x']=_0xae81c9/this['distance'],this['scroll']['y']=_0x22fdef/this['distance'];

},'preRenderMapToChunks':function(){
var _0x30d9ea=this['width']*this['tilesize']*ig['system']['scale'],_0x40da27=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x30d9ea,_0x40da27),this['chunkSize']);
var _0x2ef629=Math['ceil'](_0x30d9ea/this['chunkSize']),_0x538f28=Math['ceil'](_0x40da27/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x1ee3f9=0x0;
_0x1ee3f9<_0x538f28;
_0x1ee3f9++){
this['preRenderedChunks'][_0x1ee3f9]=[];
for(var _0x5c2839=0x0;
_0x5c2839<_0x2ef629;
_0x5c2839++)this['preRenderedChunks'][_0x1ee3f9][_0x5c2839]=this['preRenderChunk'](_0x5c2839,_0x1ee3f9,_0x5c2839==_0x2ef629-0x1?_0x30d9ea-_0x5c2839*this['chunkSize']:this['chunkSize'],_0x1ee3f9==_0x538f28-0x1?_0x40da27-_0x1ee3f9*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x50ceb4,_0x11da3f,_0x25899f,_0x377971){
var _0x273423=_0x25899f/this['tilesize']/ ig['system']['scale']+0x1,_0xd5a09f=_0x377971/this['tilesize']/ ig['system']['scale']+0x1,_0x3f9172=_0x50ceb4*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x52ac14=_0x11da3f*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x50ceb4=Math['floor'](_0x50ceb4*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x297461=Math['floor'](_0x11da3f*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x11da3f=ig['$new']('canvas'),_0x11da3f['width']=_0x25899f,_0x11da3f['height']=_0x377971,_0x11da3f['retinaResolutionEnabled']=!0x1,_0x377971=_0x11da3f['getContext']('2d'),ig['System']['scaleMode'](_0x11da3f,_0x377971),_0x25899f=ig['system']['context'],ig['system']['context']=_0x377971;
for(_0x377971=0x0;
_0x377971<_0x273423;
_0x377971++)for(var _0x191655=0x0;
_0x191655<_0xd5a09f;
_0x191655++)if(_0x377971+_0x50ceb4<this['width']&&_0x191655+_0x297461<this['height']){
var _0x2d1d99=this['data'][_0x191655+_0x297461][_0x377971+_0x50ceb4];
_0x2d1d99&&this['tiles']['drawTile'](_0x377971*this['tilesize']-_0x3f9172,_0x191655*this['tilesize']-_0x52ac14,_0x2d1d99-0x1,this['tilesize']);

}return ig['system']['context']=_0x25899f,_0x273423=new Image(),_0x273423['src']=_0x11da3f['toDataURL'](),_0x273423['width']=_0x11da3f['width'],_0x273423['height']=_0x11da3f['height'],_0x273423;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x234fbc=ig['system']['getDrawPos'](this['scroll']['x']),_0x328c13=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xd9c682=this['width']*this['tilesize']*ig['system']['scale'],_0x234fbc=(_0x234fbc%_0xd9c682+_0xd9c682)%_0xd9c682,_0xd9c682=this['height']*this['tilesize']*ig['system']['scale'],_0x328c13=(_0x328c13%_0xd9c682+_0xd9c682)%_0xd9c682;
var _0xd9c682=Math['max'](Math['floor'](_0x234fbc/this['chunkSize']),0x0),_0x309ed6=Math['max'](Math['floor'](_0x328c13/this['chunkSize']),0x0),_0x465526=Math['ceil']((_0x234fbc+ig['system']['realWidth'])/this['chunkSize']),_0x359035=Math['ceil']((_0x328c13+ig['system']['realHeight'])/this['chunkSize']),_0x30ddf6=this['preRenderedChunks'][0x0]['length'],_0x5d794d=this['preRenderedChunks']['length'];
this['repeat']||(_0x465526=Math['min'](_0x465526,_0x30ddf6),_0x359035=Math['min'](_0x359035,_0x5d794d));
for(var _0x27bd9a=0x0,_0x5dbe36=_0x309ed6;
_0x5dbe36<_0x359035;
_0x5dbe36++){
for(var _0x5f5bc9=0x0,_0x1596ad=_0xd9c682;
_0x1596ad<_0x465526;
_0x1596ad++){
var _0x535438=this['preRenderedChunks'][_0x5dbe36%_0x5d794d][_0x1596ad%_0x30ddf6],_0x558bf4=-_0x234fbc+_0x1596ad*this['chunkSize']-_0x5f5bc9,_0x496a40=-_0x328c13+_0x5dbe36*this['chunkSize']-_0x27bd9a;
ig['system']['context']['drawImage'](_0x535438,_0x558bf4,_0x496a40),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x558bf4,_0x496a40,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x535438['width']<this['chunkSize']&&_0x558bf4+_0x535438['width']<ig['system']['realWidth']&&(_0x5f5bc9+=this['chunkSize']-_0x535438['width'],_0x5dbe36==_0x309ed6&&_0x465526++);

}this['repeat']&&_0x535438['height']<this['chunkSize']&&_0x496a40+_0x535438['height']<ig['system']['realHeight']&&(_0x27bd9a+=this['chunkSize']-_0x535438['height'],_0x359035++);

}
},'drawTiled':function(){
for(var _0x2bc49d=0x0,_0x14c39f=null,_0x549100=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x5e661a=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3f869d=this['scroll']['x']%this['tilesize'],_0x257e5b=this['scroll']['y']%this['tilesize'],_0x3b35e=-_0x3f869d-this['tilesize'],_0x3f869d=ig['system']['width']+this['tilesize']-_0x3f869d,_0x5d9ce6=ig['system']['height']+this['tilesize']-_0x257e5b,_0x26015d=-0x1,_0x257e5b=-_0x257e5b-this['tilesize'];
_0x257e5b<_0x5d9ce6;
_0x26015d++,_0x257e5b+=this['tilesize']){
var _0x31ae15=_0x26015d+_0x5e661a;
if(_0x31ae15>=this['height']||0x0>_0x31ae15){
if(!this['repeat'])continue;
_0x31ae15=(_0x31ae15%this['height']+this['height'])%this['height'];

}for(var _0x52c827=-0x1,_0x2f942e=_0x3b35e;
_0x2f942e<_0x3f869d;
_0x52c827++,_0x2f942e+=this['tilesize']){
_0x2bc49d=_0x52c827+_0x549100;
if(_0x2bc49d>=this['width']||0x0>_0x2bc49d){
if(!this['repeat'])continue;
_0x2bc49d=(_0x2bc49d%this['width']+this['width'])%this['width'];

}if(_0x2bc49d=this['data'][_0x31ae15][_0x2bc49d])(_0x14c39f=this['anims'][_0x2bc49d-0x1])?_0x14c39f['draw'](_0x2f942e,_0x257e5b):this['tiles']['drawTile'](_0x2f942e,_0x257e5b,_0x2bc49d-0x1,this['tilesize']);

}
}
}
});

}),ig['baked']=!0x0,ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#000000','gravity':0x0,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'staticInstantiate':function(){
return this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX'],ig['game']=this,null;

},'loadLevel':function(_0xf23fdf){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x100fa0=0x0;
_0x100fa0<_0xf23fdf['entities']['length'];
_0x100fa0++){
var _0x463dac=_0xf23fdf['entities'][_0x100fa0];
this['spawnEntity'](_0x463dac['type'],_0x463dac['x'],_0x463dac['y'],_0x463dac['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x100fa0=0x0;
_0x100fa0<_0xf23fdf['layer']['length'];
_0x100fa0++)if(_0x463dac=_0xf23fdf['layer'][_0x100fa0],'collision'==_0x463dac['name'])this['collisionMap']=new ig['CollisionMap'](_0x463dac['tilesize'],_0x463dac['data']);
else{
var _0x4dae75=new ig['BackgroundMap'](_0x463dac['tilesize'],_0x463dac['data'],_0x463dac['tilesetName']);
_0x4dae75['anims']=this['backgroundAnims'][_0x463dac['tilesetName']]||{

},_0x4dae75['repeat']=_0x463dac['repeat'],_0x4dae75['distance']=_0x463dac['distance'],_0x4dae75['foreground']=!!_0x463dac['foreground'],_0x4dae75['preRender']=!!_0x463dac['preRender'],_0x4dae75['name']=_0x463dac['name'],this['backgroundMaps']['push'](_0x4dae75);

}for(_0x100fa0=0x0;
_0x100fa0<this['entities']['length'];
_0x100fa0++)this['entities'][_0x100fa0]['ready']();

},'loadLevelDeferred':function(_0x3ad523){
this['_levelToLoad']=_0x3ad523;

},'getMapByName':function(_0x33adc3){
if('collision'==_0x33adc3)return this['collisionMap'];
for(var _0x477d74=0x0;
_0x477d74<this['backgroundMaps']['length'];
_0x477d74++)if(this['backgroundMaps'][_0x477d74]['name']==_0x33adc3)return this['backgroundMaps'][_0x477d74];
return null;

},'getEntityByName':function(_0x3ec678){
return this['namedEntities'][_0x3ec678];

},'getEntitiesByType':function(_0x5051d7){
_0x5051d7='string'===typeof _0x5051d7?ig['global'][_0x5051d7]:_0x5051d7;
for(var _0x44941d=[],_0x3c52b0=0x0;
_0x3c52b0<this['entities']['length'];
_0x3c52b0++){
var _0x53450d=this['entities'][_0x3c52b0];
_0x53450d instanceof _0x5051d7&&!_0x53450d['_killed']&&_0x44941d['push'](_0x53450d);

}return _0x44941d;

},'spawnEntity':function(_0x5e2e5c,_0xc3486a,_0x173b7b,_0x6cc923){
var _0x518205='string'===typeof _0x5e2e5c?ig['global'][_0x5e2e5c]:_0x5e2e5c;
if(!_0x518205)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x5e2e5c;
return _0x5e2e5c=new _0x518205(_0xc3486a,_0x173b7b,_0x6cc923||{

}),this['entities']['push'](_0x5e2e5c),_0x5e2e5c['name']&&(this['namedEntities'][_0x5e2e5c['name']]=_0x5e2e5c),_0x5e2e5c;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x377d5f){
_0x377d5f['name']&&delete this['namedEntities'][_0x377d5f['name']],_0x377d5f['_killed']=!0x0,_0x377d5f['type']=ig['Entity']['TYPE']['NONE'],_0x377d5f['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x377d5f['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x377d5f);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x3c8771=0x0;
_0x3c8771<this['_deferredKill']['length'];
_0x3c8771++)this['_deferredKill'][_0x3c8771]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x3c8771]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x161bd4 in this['backgroundAnims']){
var _0x3c8771=this['backgroundAnims'][_0x161bd4],_0x4be6a2;
for(_0x4be6a2 in _0x3c8771)_0x3c8771[_0x4be6a2]['update']();

}
},'updateEntities':function(){
for(var _0xbcb4fb=0x0;
_0xbcb4fb<this['entities']['length'];
_0xbcb4fb++){
var _0x2b9ad9=this['entities'][_0xbcb4fb];
_0x2b9ad9['_killed']||_0x2b9ad9['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0xd76e98;
for(_0xd76e98=0x0;
_0xd76e98<this['backgroundMaps']['length'];
_0xd76e98++){
var _0x4a7441=this['backgroundMaps'][_0xd76e98];
if(_0x4a7441['foreground'])break;
_0x4a7441['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4a7441['draw']();

}this['drawEntities']();
for(_0xd76e98;
_0xd76e98<this['backgroundMaps']['length'];
_0xd76e98++)_0x4a7441=this['backgroundMaps'][_0xd76e98],_0x4a7441['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4a7441['draw']();

},'drawEntities':function(){
for(var _0xa10957=0x0;
_0xa10957<this['entities']['length'];
_0xa10957++)this['entities'][_0xa10957]['draw']();

},'checkEntities':function(){
for(var _0x5e7c53={

},_0x48ad92=0x0;
_0x48ad92<this['entities']['length'];
_0x48ad92++){
var _0x4921b8=this['entities'][_0x48ad92];
if(!(_0x4921b8['type']==ig['Entity']['TYPE']['NONE']&&_0x4921b8['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x4921b8['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x1c134a={

},_0x52d6bd=Math['floor'](_0x4921b8['pos']['y']/this['cellSize']),_0x163e7c=Math['floor']((_0x4921b8['pos']['x']+_0x4921b8['size']['x'])/this['cellSize'])+0x1,_0x242435=Math['floor']((_0x4921b8['pos']['y']+_0x4921b8['size']['y'])/this['cellSize'])+0x1,_0x713149=Math['floor'](_0x4921b8['pos']['x']/this['cellSize']);
_0x713149<_0x163e7c;
_0x713149++)for(var _0x1c5069=_0x52d6bd;
_0x1c5069<_0x242435;
_0x1c5069++)if(_0x5e7c53[_0x713149]){
if(_0x5e7c53[_0x713149][_0x1c5069]){
for(var _0x1cab22=_0x5e7c53[_0x713149][_0x1c5069],_0x21e34d=0x0;
_0x21e34d<_0x1cab22['length'];
_0x21e34d++)_0x4921b8['touches'](_0x1cab22[_0x21e34d])&&!_0x1c134a[_0x1cab22[_0x21e34d]['id']]&&(_0x1c134a[_0x1cab22[_0x21e34d]['id']]=!0x0,ig['Entity']['checkPair'](_0x4921b8,_0x1cab22[_0x21e34d]));
_0x1cab22['push'](_0x4921b8);

}else _0x5e7c53[_0x713149][_0x1c5069]=[_0x4921b8];

}else _0x5e7c53[_0x713149]={

},_0x5e7c53[_0x713149][_0x1c5069]=[_0x4921b8];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x414268,_0x2c6e29){
return _0x414268['zIndex']-_0x2c6e29['zIndex'];

},'POS_X':function(_0x1638ae,_0x1efd5f){
return _0x1638ae['pos']['x']+_0x1638ae['size']['x']-(_0x1efd5f['pos']['x']+_0x1efd5f['size']['x']);

},'POS_Y':function(_0x5a7a91,_0x2ac01e){
return _0x5a7a91['pos']['y']+_0x5a7a91['size']['y']-(_0x2ac01e['pos']['y']+_0x2ac01e['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x23eead=0x1,_0x21c271={

};
window['ig']['setAnimation']=function(_0x2404cf,_0x18f084){
var _0x47f603=_0x23eead++;
_0x21c271[_0x47f603]=!0x0;
var _0x39b375=0x3e8/0x3c,_0x1071d2=0x3c,_0x5fdf86=0x0,_0x30d665=0x0,_0x3a7210=0x0,_0xbdcb88=0x0,_0x20204f=function(){
_0x21c271[_0x47f603]&&(timestamp=Date['now'](),_0x30d665=_0x5fdf86,_0x5fdf86=timestamp,_0xbdcb88=_0x5fdf86-_0x30d665,_0x1071d2=0.8*_0x1071d2+0.2*(0x3e8/_0xbdcb88),0x3c<_0x1071d2&&0x3f<=_0x1071d2?(_0x3a7210=Math['min'](Math['max'](0x2*_0x39b375+_0x30d665-timestamp,0x0),_0x39b375),setTimeout(function(){
window['requestAnimationFrame'](_0x20204f,_0x18f084);

},_0x3a7210),_0x2404cf(timestamp)):(window['requestAnimationFrame'](_0x20204f,_0x18f084),_0x2404cf()));

};
return window['requestAnimationFrame'](_0x20204f,_0x18f084),_0x47f603;

},window['ig']['clearAnimation']=function(_0x2b3579){
delete _0x21c271[_0x2b3579];

};

}else window['ig']['setAnimation']=function(_0x152ce8){
return window['setInterval'](_0x152ce8,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x9c47c5){
window['clearInterval'](_0x9c47c5);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x1b5845=Date['now'](),_0x3de49c=(_0x1b5845-ig['Timer']['_last'])/0x3e8;
0x0>_0x3de49c&&(_0x3de49c=0x0),ig['Timer']['time']+=Math['min'](_0x3de49c,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x1b5845;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x5d3646,_0x8c9bd3){
_0x8c9bd3['imageSmoothingEnabled']=_0x8c9bd3['msImageSmoothingEnabled']=_0x8c9bd3['mozImageSmoothingEnabled']=_0x8c9bd3['oImageSmoothingEnabled']=!0x1,_0x5d3646['style']['imageRendering']='-moz-crisp-edges',_0x5d3646['style']['imageRendering']='-o-crisp-edges',_0x5d3646['style']['imageRendering']='-webkit-optimize-contrast',_0x5d3646['style']['imageRendering']='crisp-edges',_0x5d3646['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x439827,_0x12eb8c){
_0x12eb8c['imageSmoothingEnabled']=_0x12eb8c['msImageSmoothingEnabled']=_0x12eb8c['oImageSmoothingEnabled']=!0x0,_0x439827['style']['imageRendering']='',_0x439827['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0xf35c08=!0x1;
try{
_0xf35c08=window['self']!==window['top'],!0x1===_0xf35c08&&(_0xf35c08=0x0<window['frames']['length']);

}catch(_0x3e52f7){
_0xf35c08=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x2ac9d5){
var _0x38487c=_0x2ac9d5['target']['tagName'];
if(!('INPUT'==_0x38487c||'TEXTAREA'==_0x38487c)){
if(_0x38487c='keydown'==_0x2ac9d5['type']?_0x2ac9d5['keyCode']:0x2==_0x2ac9d5['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0xf35c08&&0x0>_0x38487c&&window['focus'](),('touchstart'==_0x2ac9d5['type']||'mousedown'==_0x2ac9d5['type'])&&this['mousemove'](_0x2ac9d5),_0x38487c=this['bindings'][_0x38487c])this['actions'][_0x38487c]=!0x0,this['locks'][_0x38487c]||(this['presses'][_0x38487c]=!0x0,this['locks'][_0x38487c]=!0x0),_0x2ac9d5['stopPropagation'](),_0x2ac9d5['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x3a3d3f){
this['parent'](_0x3a3d3f);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2b48ee){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x15b21b){
this['parent'](_0x15b21b);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x51229b){

}
},'clearState':function(_0xad31a7){
this['actions'][_0xad31a7]=!0x1;

},'clearAllState':function(){
for(var _0x5cbca8 in this['actions'])this['clearState'](_0x5cbca8);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x311d3b,_0x413ebd){
this['x']=_0x311d3b||0x0,this['y']=_0x413ebd||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x2d0569){
return typeof _0x2d0569===this['valType']&&(this['y']=_0x2d0569),this['y'];

},'col':function(_0x40ef9b){
return typeof _0x40ef9b===this['valType']&&(this['x']=_0x40ef9b),this['x'];

},'add':function(_0x58465c){
return _0x58465c instanceof Vector2?(this['x']+=_0x58465c['x'],this['y']+=_0x58465c['y']):(this['x']+=_0x58465c,this['y']+=_0x58465c),this;

},'sub':function(_0x4869d0){
return _0x4869d0 instanceof Vector2?(this['x']-=_0x4869d0['x'],this['y']-=_0x4869d0['y']):(this['x']-=_0x4869d0,this['y']-=_0x4869d0),this;

},'mul':function(_0x5bbb70){
return _0x5bbb70 instanceof Vector2?(this['x']*=_0x5bbb70['x'],this['y']*=_0x5bbb70['y']):(this['x']*=_0x5bbb70,this['y']*=_0x5bbb70),this;

},'div':function(_0x5419f3){
return _0x5419f3 instanceof Vector2?(0x0!=_0x5419f3['x']&&(this['x']/=_0x5419f3['x']),0x0!=_0x5419f3['y']&&(this['y']/=_0x5419f3['y'])):0x0!=_0x5419f3&&(this['x']/=_0x5419f3,this['y']/=_0x5419f3),this;

},'equals':function(_0x43c8c9){
return this['x']==_0x43c8c9['x']&&this['y']==_0x43c8c9['y'];

},'dot':function(_0x18f771){
return this['x']*_0x18f771['x']+this['y']*_0x18f771['y'];

},'cross':function(_0x5d0f8a){
return this['x']*_0x5d0f8a['y']-this['y']*_0x5d0f8a['x'];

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

},'angleTo':function(_0x20987c){
return Math['acos'](this['dot'](_0x20987c)/(this['length']()*_0x20987c['length']()));

},'toArray':function(_0x2b2e8e){
return[this['x'],this['y']]['slice'](0x0,_0x2b2e8e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x3e5a2d,_0x43e88d){
return this['x']=_0x3e5a2d,this['y']=_0x43e88d,this;

},'unit':function(){
var _0x3e3a71=this['length']();
if(0x0<_0x3e3a71)return new Vector2(this['x']/_0x3e3a71,this['y']/_0x3e3a71);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x104d07=this['x'];
return this['x']=-this['y'],this['y']=_0x104d07,this;

},'turnLeft':function(){
var _0x1b1a19=this['x'];
return this['x']=this['y'],this['y']=-_0x1b1a19,this;

},'rotate':function(_0x193095){
var _0x240abd=this['clone']();
return this['x']=_0x240abd['x']*Math['cos'](_0x193095)-_0x240abd['y']*Math['sin'](_0x193095),this['y']=_0x240abd['x']*Math['sin'](_0x193095)+_0x240abd['y']*Math['cos'](_0x193095),this;

}
},Vector2['negative']=function(_0x4e378e){
return new Vector2(-_0x4e378e['x'],-_0x4e378e['y']);

},Vector2['add']=function(_0x51591b,_0x3049d3){
return _0x3049d3 instanceof Vector2?new Vector2(_0x51591b['x']+_0x3049d3['x'],_0x51591b['y']+_0x3049d3['y']):new Vector2(_0x51591b['x']+v,_0x51591b['y']+v);

},Vector2['subtract']=function(_0x561dce,_0x3bc976){
return _0x3bc976 instanceof Vector2?new Vector2(_0x561dce['x']-_0x3bc976['x'],_0x561dce['y']-_0x3bc976['y']):new Vector2(_0x561dce['x']-v,_0x561dce['y']-v);

},Vector2['multiply']=function(_0x2f0123,_0x3390b5){
return _0x3390b5 instanceof Vector2?new Vector2(_0x2f0123['x']*_0x3390b5['x'],_0x2f0123['y']*_0x3390b5['y']):new Vector2(_0x2f0123['x']*v,_0x2f0123['y']*v);

},Vector2['divide']=function(_0x2effd9,_0x34304c){
return _0x34304c instanceof Vector2?new Vector2(_0x2effd9['x']/_0x34304c['x'],_0x2effd9['y']/_0x34304c['y']):new Vector2(_0x2effd9['x']/v,_0x2effd9['y']/v);

},Vector2['equals']=function(_0x18ae00,_0x50aa3c){
return _0x18ae00['x']==_0x50aa3c['x']&&_0x18ae00['y']==_0x50aa3c['y'];

},Vector2['dot']=function(_0x50a7ff,_0x551808){
return _0x50a7ff['x']*_0x551808['x']+_0x50a7ff['y']*_0x551808['y'];

},Vector2['cross']=function(_0x295875,_0x576d1d){
return _0x295875['x']*_0x576d1d['y']-_0x295875['y']*_0x576d1d['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5b4e2a,_0x18ead9,_0x327a4f,_0x1dac6b){
this['r']=_0x5b4e2a||0x0,this['g']=_0x18ead9||0x0,this['b']=_0x327a4f||0x0,this['a']=_0x1dac6b||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x9175e9=this['r']['toString'](0x10),_0x5c494a=this['g']['toString'](0x10),_0xa041b9=this['b']['toString'](0x10);
0x2>_0x9175e9['length'];
)_0x9175e9='0'+_0x9175e9;
for(;
0x2>_0x5c494a['length'];
)_0x5c494a='0'+_0x5c494a;
for(;
0x2>_0xa041b9['length'];
)_0xa041b9='0'+_0xa041b9;
return'#'+_0x9175e9+_0x5c494a+_0xa041b9;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'poppins-light','source':'media/fonts/poppins-light'
},{
'name':'poppins-light-italic','source':'media/fonts/poppins-light-italic'
},{
'name':'poppins-medium','source':'media/fonts/poppins-medium'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x38dead=document['createElement']('style');
_0x38dead['type']='text/css';
for(var _0x1f4c15='',_0x482357=0x0;
_0x482357<this['fonts']['length'];
_0x482357++)var _0x50e614=this['fonts'][_0x482357],_0x1f4c15=_0x1f4c15+('@font-face\x20{
font-family:\x20\x27'+_0x50e614['name']+'\x27;
src:\x20url(\x27'+_0x50e614['source']+'.eot\x27);
src:\x20url(\x27'+_0x50e614['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x50e614['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x50e614['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x50e614['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x50e614['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x38dead['appendChild'](document['createTextNode'](_0x1f4c15)),document['head']['appendChild'](_0x38dead);

}
},'isValid':function(){
for(var _0x385051=0x0;
_0x385051<this['fonts']['length'];
_0x385051++)if(!this['_isValidName'](this['fonts'][_0x385051]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x51de51){
return-0x1==_0x51de51['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x3bc9d1,_0x2fda56){
this['onload']=_0x3bc9d1,this['onerror']=_0x2fda56;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5a4ebb=[],_0x172d32=0x0;
_0x172d32<this['fontInfo']['fonts']['length'];
_0x172d32++){
var _0x25befd=new FontFaceObserver(this['fontInfo']['fonts'][_0x172d32]['name']);
_0x5a4ebb['push'](_0x25befd['load']());

}Promise['all'](_0x5a4ebb)['then'](this['onload'])['catch'](this['onerror']);

}
}),ig['Loader']['inject']({
'parentLoad':!0x1,'load':function(){
this['parentLoad']=this['parent'],new ig['FontLoader'](this['onFontLoad']['bind'](this),this['onFontError']['bind'](this))['load']();

},'onFontLoad':function(){
this['parentLoad']();

},'onFontError':function(){
console['error']('Font\x20is\x20not\x20loaded'),this['parentLoad']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'version':'1.1.1','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x5a2889,_0x2191bb,_0x185f95,_0x235675){
if(this['JQUERYAVAILABLE'])_0x5a2889['on'](_0x2191bb,_0x185f95);
else _0x5a2889['addEventListener'](_0x2191bb,_0x185f95,_0x235675);

},'create':function(_0x5bf2ff){
return this['JQUERYAVAILABLE']?$('<'+_0x5bf2ff+'>'):ig['$new'](_0x5bf2ff);

},'getElementByClass':function(_0x50a84b){
return this['JQUERYAVAILABLE']?$('.'+_0x50a84b):document['getElementsByClassName'](_0x50a84b);

},'getElementById':function(_0x1e858a){
return this['JQUERYAVAILABLE']?0x0<$(_0x1e858a)['length']?$(_0x1e858a):null:ig['$'](_0x1e858a);

},'appendChild':function(_0x5e808b,_0x25c959){
this['JQUERYAVAILABLE']?_0x5e808b['append'](_0x25c959):_0x5e808b['appendChild'](_0x25c959);

},'appendToBody':function(_0x7e6ae4){
this['JQUERYAVAILABLE']?$('body')['append'](_0x7e6ae4):document['body']['appendChild'](_0x7e6ae4);

},'removeChild':function(_0x20ea04,_0x5555cb){
this['JQUERYAVAILABLE']?_0x20ea04['remove'](_0x5555cb):_0x20ea04['removeChild'](_0x5555cb);

},'removeFromBody':function(_0x4b0665){
this['JQUERYAVAILABLE']?$(_0x4b0665)['remove']():document['body']['removeChild'](_0x4b0665);

},'text':function(_0x41ad11,_0x4fa0cc){
this['JQUERYAVAILABLE']?_0x41ad11['text'](_0x4fa0cc):_0x41ad11['innerText']=_0x4fa0cc;

},'val':function(_0x52bb34,_0x3f4df9){
this['JQUERYAVAILABLE']?_0x52bb34['val'](_0x3f4df9):_0x52bb34['value']=_0x3f4df9;

},'getVal':function(_0x14af0b){
return this['JQUERYAVAILABLE']?_0x14af0b['val']():_0x14af0b['value'];

},'getAttr':function(_0x4a7a43,_0x1a2d1a){
return this['JQUERYAVAILABLE']?_0x4a7a43['attr'](_0x1a2d1a):_0x4a7a43['getAttribute'](_0x1a2d1a);

},'getText':function(_0x3a1273){
return this['JQUERYAVAILABLE']?_0x3a1273['text']():_0x3a1273['innerText'];

},'html':function(_0x53e8f3,_0x21950d){
this['JQUERYAVAILABLE']?_0x53e8f3['html'](_0x21950d):_0x53e8f3['innerHTML']=_0x21950d;

},'resize':function(_0xefd3a6,_0x235a44,_0x43b853){
if(this['JQUERYAVAILABLE'])_0xefd3a6['width'](_0x235a44['toFixed'](0x2)),_0xefd3a6['height'](_0x43b853['toFixed'](0x2));
else{
var _0x557601=_0xefd3a6['style']['visibility'];
_0x235a44='width:'+_0x235a44['toFixed'](0x2)+'px;
\x20height:'+_0x43b853['toFixed'](0x2)+'px;
',this['attr'](_0xefd3a6,'style',_0x235a44),_0xefd3a6['style']['visibility']=_0x557601;

}
},'resizeOffsetLeft':function(_0x88a9ad,_0x5390fa,_0x2c18fd,_0x374e28){
if(this['JQUERYAVAILABLE'])_0x88a9ad['width'](_0x5390fa['toFixed'](0x2)),_0x88a9ad['height'](_0x2c18fd['toFixed'](0x2)),_0x88a9ad['css']('left',_0x374e28);
else{
var _0x167499=_0x88a9ad['style']['visibility'];
_0x5390fa='width:'+_0x5390fa['toFixed'](0x2)+'px;
\x20height:'+_0x2c18fd['toFixed'](0x2)+'px;
\x20left:\x20'+_0x374e28['toFixed'](0x2)+'px;
',this['attr'](_0x88a9ad,'style',_0x5390fa),_0x88a9ad['style']['visibility']=_0x167499;

}
},'resizeOffset':function(_0x1dd0ec,_0x3d6716,_0xb1d1dc,_0x457c95,_0x416991){
if(this['JQUERYAVAILABLE'])_0x1dd0ec['width'](_0x3d6716['toFixed'](0x2)),_0x1dd0ec['height'](_0xb1d1dc['toFixed'](0x2)),_0x1dd0ec['css']('left',_0x457c95),_0x1dd0ec['css']('top',_0x416991);
else{
var _0x2a7c64=_0x1dd0ec['style']['visibility'];
_0x3d6716='width:'+_0x3d6716['toFixed'](0x2)+'px;
\x20height:'+_0xb1d1dc['toFixed'](0x2)+'px;
\x20left:\x20'+_0x457c95['toFixed'](0x2)+'px;
\x20top:\x20'+_0x416991['toFixed'](0x2)+'px;
',this['attr'](_0x1dd0ec,'style',_0x3d6716),_0x1dd0ec['style']['visibility']=_0x2a7c64;

}
},'css':function(_0x2705f7,_0x4e0333){
if(this['JQUERYAVAILABLE'])_0x2705f7['css'](_0x4e0333);
else{
var _0x561571='',_0x36156a;
for(_0x36156a in _0x4e0333)_0x561571+=_0x36156a+':'+_0x4e0333[_0x36156a]+';
';
this['attr'](_0x2705f7,'style',_0x561571);

}
},'getOffsets':function(_0x3bc08d){
return this['JQUERYAVAILABLE']?(_0x3bc08d=_0x3bc08d['offset'](),{
'left':_0x3bc08d['left'],'top':_0x3bc08d['top']
}):{
'left':_0x3bc08d['offsetLeft'],'top':_0x3bc08d['offsetTop']
};

},'attr':function(_0x304289,_0x4a3aa4,_0x35e0de){
if('undefined'===typeof _0x35e0de)return this['JQUERYAVAILABLE']?_0x304289['attr'](_0x4a3aa4):_0x304289['getAttribute'](_0x4a3aa4);
this['JQUERYAVAILABLE']?_0x304289['attr'](_0x4a3aa4,_0x35e0de):_0x304289['setAttribute'](_0x4a3aa4,_0x35e0de);

},'show':function(_0x269f31){
_0x269f31&&'undefined'!==typeof _0x269f31&&(this['JQUERYAVAILABLE']?(_0x269f31['show'](),_0x269f31['css']('visibility','visible')):_0x269f31&&(_0x269f31['style']?_0x269f31['style']['visibility']='visible':_0x269f31[0x0]&&(_0x269f31[0x0]['style']['visibility']='visible')));

},'hide':function(_0x4ea900){
_0x4ea900&&'undefined'!==typeof _0x4ea900&&(this['JQUERYAVAILABLE']?(_0x4ea900['hide'](),_0x4ea900['css']('visibility','hidden')):_0x4ea900&&(_0x4ea900['style']?_0x4ea900['style']['visibility']='hidden':_0x4ea900[0x0]&&(_0x4ea900[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x421020){
for(var _0xf4efc3=window['location']['search']['substring'](0x1)['split']('&'),_0x385383=0x0;
_0x385383<_0xf4efc3['length'];
_0x385383++){
var _0x4f4db5=_0xf4efc3[_0x385383]['match'](/([^=]+?)=(.+)/);
if(_0x4f4db5&&decodeURIComponent(_0x4f4db5[0x1])==_0x421020)return decodeURIComponent(_0x4f4db5[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x4d6a33=this['getQueryVariable']('device');
if(_0x4d6a33)switch(_0x4d6a33){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5cc681=this['getQueryVariable']('force-rotate');
if(_0x5cc681)switch(_0x5cc681){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x253cf3,_0x17f88b){
this['JQUERYAVAILABLE']?_0x253cf3['css']('zIndex',_0x17f88b):_0x253cf3&&(_0x253cf3['style']?_0x253cf3['style']['zIndex']=_0x17f88b:_0x253cf3[0x0]&&(_0x253cf3[0x0]['style']['zIndex']=_0x17f88b));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x1,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x578,0x578)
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
},'init':function(_0x4cb744){
this['domHandler']=_0x4cb744;
if('undefined'===typeof _0x4cb744)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x43ce1f=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x43ce1f['x'],this['mobile']['actualSize']['y']/_0x43ce1f['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x8b5822=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x8b5822=_0x8b5822['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x43ce1f['x']*_0x8b5822,this['mobile']['actualSize']['y']=_0x43ce1f['y']*_0x8b5822,this['scaleRatioMultiplier']['x']=_0x8b5822,this['scaleRatioMultiplier']['y']=_0x8b5822;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x43ce1f=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x43ce1f['x'],this['desktop']['actualSize']['y']/_0x43ce1f['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x8b5822=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x8b5822=_0x8b5822['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x43ce1f['x']*_0x8b5822,this['desktop']['actualSize']['y']=_0x43ce1f['y']*_0x8b5822,this['scaleRatioMultiplier']['x']=_0x8b5822,this['scaleRatioMultiplier']['y']=_0x8b5822);

},'resizeLayers':function(){
for(var _0x1a381c=0x0;
_0x1a381c<this['coreDivsToResize']['length'];
_0x1a381c++){
var _0x2526e9=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1a381c]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x2cdc38=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x4499c9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x2cdc38&&(_0x2cdc38=0x0),0x0>_0x4499c9&&(_0x4499c9=0x0),ig['domHandler']['resizeOffset'](_0x2526e9,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x2cdc38,_0x4499c9);
var _0x493a78=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x2526e9,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x493a78=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x2cdc38=Math['min'](_0x493a78['x'],_0x493a78['y']),_0x493a78=this['mobile']['actualResolution']['y']*_0x2cdc38,_0x3731cb=this['mobile']['actualResolution']['x']*_0x2cdc38,_0x2cdc38=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x493a78/0x2),_0x4499c9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x3731cb/0x2);
0x0>_0x2cdc38&&(_0x2cdc38=0x0),0x0>_0x4499c9&&(_0x4499c9=0x0),ig['domHandler']['resizeOffset'](_0x2526e9,Math['floor'](_0x493a78),Math['floor'](_0x3731cb),_0x2cdc38,_0x4499c9);

}
}
}else ig['domHandler']['resize'](_0x2526e9,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x2526e9,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x2cdc38=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4499c9=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x2cdc38&&(_0x2cdc38=0x0),0x0>_0x4499c9&&(_0x4499c9=0x0),ig['domHandler']['resizeOffset'](_0x2526e9,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2cdc38,_0x4499c9));

}for(var _0x638ffe in this['adsToResize'])_0x1a381c=ig['domHandler']['getElementById']('#'+_0x638ffe),_0x2526e9=ig['domHandler']['getElementById']('#'+_0x638ffe+'-Box'),_0x493a78=(window['innerWidth']-this['adsToResize'][_0x638ffe]['box-width'])/0x2+'px',_0x2cdc38=(window['innerHeight']-this['adsToResize'][_0x638ffe]['box-height'])/0x2+'px',_0x1a381c&&ig['domHandler']['css'](_0x1a381c,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2526e9&&ig['domHandler']['css'](_0x2526e9,{
'left':_0x493a78,'top':_0x2cdc38
});
_0x1a381c=ig['domHandler']['getElementById']('#canvas'),_0x2526e9=ig['domHandler']['getOffsets'](_0x1a381c),_0x1a381c=_0x2526e9['left'],_0x2526e9=_0x2526e9['top'],_0x493a78=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x638ffe in this['dynamicClickableEntityDivs']){
_0x2cdc38=ig['domHandler']['getElementById']('#'+_0x638ffe);
if(ig['ua']['mobile']){
var _0x3731cb=this['dynamicClickableEntityDivs'][_0x638ffe]['entity_pos_x'],_0x4a3c1b=this['dynamicClickableEntityDivs'][_0x638ffe]['entity_pos_y'],_0x3d4a04=this['dynamicClickableEntityDivs'][_0x638ffe]['width'],_0x4499c9=this['dynamicClickableEntityDivs'][_0x638ffe]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x3731cb=Math['floor'](_0x1a381c+_0x3731cb*this['scaleRatioMultiplier']['x'])+'px',_0x4a3c1b=Math['floor'](_0x2526e9+_0x4a3c1b*this['scaleRatioMultiplier']['y'])+'px',_0x3d4a04=Math['floor'](_0x3d4a04*this['scaleRatioMultiplier']['x'])+'px',_0x4499c9=Math['floor'](_0x4499c9*this['scaleRatioMultiplier']['y'])+'px'):(_0x3731cb=Math['floor'](_0x3731cb*this['sizeRatio']['x'])+'px',_0x4a3c1b=Math['floor'](_0x4a3c1b*this['sizeRatio']['y'])+'px',_0x3d4a04=Math['floor'](_0x3d4a04*this['sizeRatio']['x'])+'px',_0x4499c9=Math['floor'](_0x4499c9*this['sizeRatio']['y'])+'px');

}else _0x3731cb=this['dynamicClickableEntityDivs'][_0x638ffe]['entity_pos_x'],_0x4a3c1b=this['dynamicClickableEntityDivs'][_0x638ffe]['entity_pos_y'],_0x3d4a04=this['dynamicClickableEntityDivs'][_0x638ffe]['width'],_0x4499c9=this['dynamicClickableEntityDivs'][_0x638ffe]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x3731cb=Math['floor'](_0x3731cb*this['sizeRatio']['x'])+'px',_0x4a3c1b=Math['floor'](_0x4a3c1b*this['sizeRatio']['y'])+'px',_0x3d4a04=Math['floor'](_0x3d4a04*this['sizeRatio']['x'])+'px',_0x4499c9=Math['floor'](_0x4499c9*this['sizeRatio']['y'])+'px'):(_0x3731cb=Math['floor'](_0x1a381c+_0x3731cb*this['scaleRatioMultiplier']['x'])+'px',_0x4a3c1b=Math['floor'](_0x2526e9+_0x4a3c1b*this['scaleRatioMultiplier']['y'])+'px',_0x3d4a04=Math['floor'](_0x3d4a04*this['scaleRatioMultiplier']['x'])+'px',_0x4499c9=Math['floor'](_0x4499c9*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x2cdc38,{
'float':'left','position':'absolute','left':_0x3731cb,'top':_0x4a3c1b,'width':_0x3d4a04,'height':_0x4499c9,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x638ffe]['font-size']&&ig['domHandler']['css'](_0x2cdc38,{
'font-size':this['dynamicClickableEntityDivs'][_0x638ffe]['font-size']*_0x493a78+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers'](),ig['game']&&ig['game']['simpleKeyboard']&&ig['game']['simpleKeyboard']['resizeKeyboard']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x5a0c34=!0x1,_0x5a0c34=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x51b36c=this['domHandler']['getElementById']('#orientate'),_0x2b2435=this['domHandler']['getElementById']('#game');
_0x5a0c34?(this['domHandler']['show'](_0x51b36c),this['domHandler']['hide'](_0x2b2435)):(this['domHandler']['show'](_0x2b2435),this['domHandler']['hide'](_0x51b36c));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x9364e6 in this['adsToResize']){
var _0x5efe4e=ig['domHandler']['getElementById']('#'+_0x9364e6),_0x386159=ig['domHandler']['getElementById']('#'+_0x9364e6+'-Box'),_0x2c8333=(window['innerWidth']-this['adsToResize'][_0x9364e6]['box-width'])/0x2+'px',_0x3949bc=(window['innerHeight']-this['adsToResize'][_0x9364e6]['box-height'])/0x2+'px';
_0x5efe4e&&ig['domHandler']['css'](_0x5efe4e,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x386159&&ig['domHandler']['css'](_0x386159,{
'left':_0x2c8333,'top':_0x3949bc
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x5bf5ba){
return _0x5bf5ba['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x59075c){
return _0x59075c['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x710fd9){
return _0x710fd9['preventDefault'](),!0x1;

},!0x1));

},'orientationInterval':null,'orientationTimeout':null,'orientationHandler':function(){
this['reorient'](),window['scrollTo'](0x0,0x1);

},'orientationDelayHandler':function(){
null==this['orientationInterval']&&(this['orientationInterval']=window['setInterval'](this['orientationHandler']['bind'](this),0x64)),null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['clearAllIntervals']();

}['bind'](this),0x7d0));

},'clearAllIntervals':function(){
window['clearInterval'](this['orientationInterval']),this['orientationInterval']=null,window['clearTimeout'](this['orientationTimeout']),this['orientationTimeout']=null;

},'eventListenerSetup':function(){
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x3c00d2){
window['scrollTo'](0x0,0x1),_0x3c00d2['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2a545d=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x38714f='ontouchstart'in document['documentElement'];
if(_0x2a545d&&_0x38714f){
var _0x35ee67=_0x2a545d=!0x1,_0x48d440=0x0,_0x5e71aa=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2a545d=!0x0);

}catch(_0x5d306d){

}try{
if(_0x2a545d)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x4c60bf){

}_0x2a545d=document['head']||document['body'],_0x38714f=document['createElement']('style'),_0x38714f['type']='text/css',_0x38714f['styleSheet']?_0x38714f['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x38714f['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x2a545d['appendChild'](_0x38714f);
try{
addEventListener('test',null,{
get 'passive'(){
_0x35ee67=!0x0;

}
});

}catch(_0x279178){

}document['addEventListener']('touchstart',function(_0x3f046f){
0x1===_0x3f046f['touches']['length']&&(_0x48d440=_0x3f046f['touches'][0x0]['clientY'],_0x5e71aa=0x0===window['pageYOffset']);

},!!_0x35ee67&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x224daf){
var _0x35c18e;
if(_0x35c18e=_0x5e71aa){
_0x5e71aa=!0x1,_0x35c18e=_0x224daf['touches'][0x0]['clientY'];
var _0x17d238=_0x35c18e-_0x48d440;
_0x35c18e=(_0x48d440=_0x35c18e,0x0<_0x17d238);

}if(_0x35c18e)return _0x224daf['preventDefault']();

},!!_0x35ee67&&{
'passive':!0x1
});

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.api-handler')['defines'](function(){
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
},'run':function(_0x54299f,_0x319b5f){
if(this['apiAvailable'][_0x54299f])this['apiAvailable'][_0x54299f](_0x319b5f);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x5915a9){
this['debug']&&console['log']('play\x20sound\x20',_0x5915a9);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x3314e0){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x3314e0?this['stayMuteFlag']=!0x0:_0x3314e0&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x2fefe0){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x2fefe0?this['stayMuteFlag']=!0x1:_0x2fefe0&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x35b542,_0x3f47b4){
this['parent'](_0x35b542,_0x3f47b4);
for(var _0x169859 in _0x35b542)this['soundList'][_0x169859]=_0x169859,ig['music']['add'](_0x35b542[_0x169859]['path']+'.*',_0x169859);
_0x3f47b4&&_0x3f47b4['loop']&&(ig['music']['loop']=_0x3f47b4['loop']);

},'play':function(_0x60705b){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x60705b?ig['music']['play'](_0x60705b):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x42bf65){
console['log']('impactmusic:',_0x42bf65),ig['music']['volume']=0x0>_0x42bf65?0x0:isNaN(_0x42bf65)?0x1:0x1<_0x42bf65?0x1:_0x42bf65;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x4d212f){
this['parent'](_0x4d212f),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x5f5667){
this['parent'](_0x5f5667),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x3f3220,_0x448846){
this['parent'](_0x3f3220,_0x448846);
for(var _0x40dc03 in _0x3f3220){
var _0x505081=new ig['Sound'](_0x3f3220[_0x40dc03]['path']+'.*');
this['soundList'][_0x40dc03]=_0x505081;

}
},'play':function(_0xcc9749){
this['stayMuteFlag']||('object'===typeof _0xcc9749?(console['log'](_0xcc9749+'\x20exists'),_0xcc9749['play']()):'string'===typeof _0xcc9749&&this['soundList'][_0xcc9749]['play']());

},'stop':function(_0x2d0af1){
this['parent'](_0x2d0af1),_0x2d0af1['stop']();

},'volume':function(_0x264722){
ig['soundManager']['volume']=0x0>_0x264722?0x0:isNaN(_0x264722)?0x1:0x1<_0x264722?0x1:_0x264722;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x236549){
this['parent'](_0x236549),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x43423e){
this['parent'](_0x43423e),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x428738,_0x4c6c08){
this['parent'](_0x428738,_0x4c6c08);
for(var _0x2832de in _0x428738){
var _0x2244f9=_0x428738[_0x2832de]['path'],_0x2244f9=new Howl({
'src':[_0x2244f9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2244f9+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x2832de]=_0x2244f9;

}
},'play':function(_0x144f55){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x144f55?_0x144f55['play']():'string'===typeof _0x144f55&&this['soundList'][_0x144f55]['play']());

},'stop':function(_0x5a65ce){
this['parent'](_0x5a65ce),'object'===typeof _0x5a65ce?_0x5a65ce['stop']():'string'===typeof _0x5a65ce&&this['soundList'][_0x5a65ce]['stop']();

},'volume':function(_0x465641){
for(var _0xf1c997 in this['soundList']){
if(0x0>_0x465641){
this['soundList'][_0xf1c997]['volume'](0x0);
break;

}isNaN(_0x465641)?this['soundList'][_0xf1c997]['volume'](0x1):0x1<_0x465641?this['soundList'][_0xf1c997]['volume'](0x1):this['soundList'][_0xf1c997]['volume'](_0x465641);

}
},'getVolume':function(){
for(var _0x5a383e in this['soundList'])return this['soundList'][_0x5a383e]['volume']();

},'mute':function(_0x28e411){
this['parent'](_0x28e411),Howler['mute'](!0x0);

},'unmute':function(_0x2385fa){
this['parent'](_0x2385fa),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x483c29,_0x48b352){
this['parent'](_0x483c29,_0x48b352);
for(var _0x23c974 in _0x483c29){
var _0x40c07b=_0x483c29[_0x23c974]['path'],_0x40c07b=new Howl({
'src':[_0x40c07b+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x40c07b+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x23c974]=_0x40c07b;

}
},'play':function(_0x2fc91c){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x2fc91c)this['bgmPlaying']=!0x0,_0x2fc91c['play']();
else{
if('string'===typeof _0x2fc91c)this['bgmPlaying']=!0x0,this['soundList'][_0x2fc91c]['play']();
else for(var _0x4d4f21 in this['soundList']){
this['soundList'][_0x4d4f21]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x45b4f5){
this['parent'](_0x45b4f5);
if(this['bgmPlaying']){
for(var _0x9eb6bf in this['soundList'])this['soundList'][_0x9eb6bf]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x180bf6){
console['log']('howler',_0x180bf6);
for(var _0x2057f0 in this['soundList']){
if(0x0>_0x180bf6){
this['soundList'][_0x2057f0]['volume'](0x0);
break;

}isNaN(_0x180bf6)?this['soundList'][_0x2057f0]['volume'](0x1):0x1<_0x180bf6?this['soundList'][_0x2057f0]['volume'](0x1):this['soundList'][_0x2057f0]['volume'](_0x180bf6);

}
},'getVolume':function(){
for(var _0x5e96ea in this['soundList'])return this['soundList'][_0x5e96ea]['volume']();

},'mute':function(_0x1d2b9a){
this['parent'](_0x1d2b9a),Howler['mute'](!0x0);

},'unmute':function(_0x5b369c){
this['parent'](_0x5b369c),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x5e0fad,_0x60e1c2){
this['parent'](_0x5e0fad,_0x60e1c2);
for(var _0x216a07 in _0x5e0fad){
this['soundList'][_0x216a07]=_0x216a07;
var _0x190869=_0x5e0fad[_0x216a07]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x190869+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x190869+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x5e0fad[_0x216a07]['startMp3'],'end':_0x5e0fad[_0x216a07]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x37efd9){
console['log']('jukebox:',_0x37efd9),0x0>=_0x37efd9?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x37efd9)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x37efd9?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x37efd9);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x49c495){
this['parent'](_0x49c495),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1c0213){
this['parent'](_0x1c0213),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x79ca22){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x41d154){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x2c68e7){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x79ca22));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x79ca22,this['initWebAudio'](_0x79ca22));

},'initWebAudio':function(_0x5e9e9b){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x24ed52='start',_0x24286f='stop',_0x25d5c9=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x25d5c9['start']&&(_0x24ed52='noteOn'),this['webaudio']['compatibility']['start']=_0x24ed52,'function'!==typeof _0x25d5c9['stop']&&(_0x24286f='noteOff'),this['webaudio']['compatibility']['stop']=_0x24286f;
for(var _0x6bca3c in _0x5e9e9b){
this['soundList'][_0x6bca3c]=_0x6bca3c;
var _0x24286f=_0x5e9e9b[_0x6bca3c]['path'],_0x24ed52=_0x24286f+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3e2fab=_0x24286f+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3e2fab=_0x24ed52):(_0x24286f=navigator['userAgent']['toLowerCase'](),-0x1!=_0x24286f['indexOf']('safari')&&-0x1>=_0x24286f['indexOf']('chrome')&&(_0x3e2fab=_0x24ed52),_0x24286f['indexOf']('win64')&&(_0x3e2fab=_0x24ed52));
var _0x3969e2=new XMLHttpRequest();
_0x3969e2['open']('GET',_0x3e2fab,!0x0),_0x3969e2['responseType']='arraybuffer',_0x3969e2['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3969e2['response'],function(_0x31476f){
this['webaudio']['buffer']=_0x31476f,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3e2fab+'\x22.');

});

}['bind'](this),_0x3969e2['send']();
if(0x4==_0x3969e2['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x41fda7){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5e9e9b));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x2ce74d=function(){
var _0x210c14=webaudio['context'],_0xfeb8dc=_0x210c14['createBuffer'](0x1,0x1,0x5622),_0x17ebee=_0x210c14['createBufferSource']();
_0x17ebee['buffer']=_0xfeb8dc,_0x17ebee['connect'](_0x210c14['destination']),'undefined'===typeof _0x17ebee['start']?_0x17ebee['noteOn'](0x0):_0x17ebee['start'](0x0),setTimeout(function(){
(_0x17ebee['playbackState']===_0x17ebee['PLAYING_STATE']||_0x17ebee['playbackState']===_0x17ebee['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x2ce74d,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x2ce74d,!0x1);

}
},'initHTML5Audio':function(_0x12a9bb){
if(this['useHTML5Audio']&&this['audio']){
var _0x4911e3=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x4911e3['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x4911e3['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4911e3['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4911e3['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4911e3['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x4911e3['canPlayType']('audio/x-m4a;
')||_0x4911e3['canPlayType']('audio/m4a;
')||_0x4911e3['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4911e3['canPlayType']('audio/x-mp4;
')||_0x4911e3['canPlayType']('audio/mp4;
')||_0x4911e3['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4911e3['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x3a4443 in _0x12a9bb){
this['soundList'][_0x3a4443]=_0x3a4443;
var _0x1d83c8=_0x12a9bb[_0x3a4443]['path'],_0x4911e3=_0x1d83c8+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1d83c8=_0x1d83c8+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2a7d24=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x2a7d24=_0x4911e3:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x2a7d24=_0x1d83c8);
if(_0x2a7d24){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2a7d24=_0x1d83c8):(_0x12a9bb=navigator['userAgent']['toLowerCase'](),-0x1!=_0x12a9bb['indexOf']('safari')&&-0x1>=_0x12a9bb['indexOf']('chrome')&&(_0x2a7d24=_0x1d83c8)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x2a7d24,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x2a7d24,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x10aa33=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x10aa33,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x10aa33,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x2debd9,_0x389322){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x389322&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x2ed573='start',_0x599ce7='stop',_0xc8e7bd=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xc8e7bd['start']&&(_0x2ed573='noteOn'),this['webaudio']['compatibility']['start']=_0x2ed573,'function'!==typeof _0xc8e7bd['stop']&&(_0x599ce7='noteOff'),this['webaudio']['compatibility']['stop']=_0x599ce7,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0xa0a19b){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x2debd9||isNaN(_0x2debd9))_0x2debd9=0x0,this['pausedTime']&&(_0x2debd9=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x2debd9,this['webaudio']['buffer']['duration']-_0x2debd9),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x2debd9));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x2debd9);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0xd18ff0=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x2debd9)&&(_0x2debd9=0x0,this['pausedTime']&&(_0x2debd9=this['pausedTime'])),_0x2ed573=this['_duration']-_0x2debd9,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x57e12b=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x57e12b;

}this['play']();

}['bind'](this),0x3e8*_0x2ed573+this['playDelay']),0x4===_0xd18ff0['readyState']||!_0xd18ff0['readyState']&&navigator['isCocoonJS'])_0xd18ff0['readyState']=0x4,_0xd18ff0['currentTime']=_0x2debd9,_0xd18ff0['muted']=this['muteFlag']||_0xd18ff0['muted'],_0xd18ff0['volume']=this['_volume'],setTimeout(function(){
_0xd18ff0['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x408cdc=function(){
typeof('function'==this['play'])&&(this['play'](),_0xd18ff0['removeEventListener']('canplaythrough',_0x408cdc,!0x1));

}['bind'](this);
_0xd18ff0['addEventListener']('canplaythrough',_0x408cdc,!0x1);

}
}
}
}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported']){
if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else{
if(this['audio']){
var _0x2c9e5a=this['audio'];
0x4==_0x2c9e5a['readyState']&&(this['pausedTime']=_0x2c9e5a['currentTime'],_0x2c9e5a['currentTime']=0x0,_0x2c9e5a['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x197784){
if(isNaN(_0x197784)||null==_0x197784)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x197784,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x4c754a){
this['parent'](_0x4c754a),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x40f77d){
this['parent'](_0x40f77d),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'staticSound':{
'path':'media/audio/play/static'
},'button':{
'path':'media/audio/play/button'
},'typing':{
'path':'media/audio/play/typing'
},'flip':{
'path':'media/audio/play/flip'
},'letter1':{
'path':'media/audio/play/letter1'
},'letter2':{
'path':'media/audio/play/letter2'
},'letter3':{
'path':'media/audio/play/letter3'
},'letter4':{
'path':'media/audio/play/letter4'
},'letter5':{
'path':'media/audio/play/letter5'
},'win':{
'path':'media/audio/play/win'
},'lose':{
'path':'media/audio/play/lose'
},'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
}
},'bgm':{
'background':{
'path':'media/audio/play/static','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler'),ig['ua']['mobile']?(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']()),ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume'](),this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x5ddd27){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x5ddd27);

},'muteBGM':function(_0x184f55){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x184f55);

},'unmuteSFX':function(_0x2081d2){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x2081d2);

},'unmuteBGM':function(_0x467b3a){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x467b3a);

},'muteAll':function(_0x49e1f8){
this['muteSFX'](_0x49e1f8),this['muteBGM'](_0x49e1f8);

},'unmuteAll':function(_0x380182){
this['unlockWebAudio'](),this['unmuteSFX'](_0x380182),this['unmuteBGM'](_0x380182);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x56c14c;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x17f493=this['bgmPlayer']['jukeboxPlayer'];
if(_0x17f493){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x56c14c=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x3219c4=0.1;
ig['ua']['mobile']&&(_0x3219c4=0.115,ig['ua']['android']&&(_0x3219c4=0.45,_0x56c14c&&(_0x3219c4=0.3))),_0x17f493['settings']['spritemap']['music']&&(_0x56c14c=_0x17f493['settings']['spritemap']['music']['end']-_0x3219c4,_0x17f493['getCurrentTime']()>=_0x56c14c&&(_0x56c14c=_0x17f493['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x17f493['play'](_0x56c14c,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3219c4)):_0x17f493['setCurrentTime'](_0x56c14c)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x56c14c=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x3219c4=0.1,ig['ua']['mobile']&&(_0x3219c4=0.115,ig['ua']['android']&&(_0x3219c4=0.45,_0x56c14c&&(_0x3219c4=0.3))),_0x17f493=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x17f493=0.05),ig['music']['currentTrack']&&(_0x56c14c=ig['music']['currentTrack']['duration']-_0x3219c4,ig['music']['currentTrack']['currentTime']>=_0x56c14c&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x17f493,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x3219c4)):ig['music']['currentTrack']['currentTime']=_0x17f493)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.1.1','config':{
'muteOnBlur':!0x0,'pauseOnBlur':!0x0,'clearInputStateOnBlur':!0x0,'allowResumeWithoutFocus':{
'desktop':!0x0,'mobile':{
'kaios':!0x1,'default':!0x0
}
},'handlerDelay':{
'desktop':0x0,'mobile':{
'kaios':0x0,'default':0x0
}
},'autoFocusOnResume':{
'desktop':!0x0,'mobile':{
'kaios':!0x1,'default':!0x0
}
},'autoFocusAfterResume':{
'desktop':!0x0,'mobile':{
'kaios':!0x1,'default':!0x0
}
}
},'browserPrefixes':['o','ms','moz','webkit'],'browserPrefix':null,'hiddenPropertyName':null,'visibilityEventName':null,'visibilityStateName':null,'isShowingOverlay':!0x1,'isFocused':!0x1,'isPaused':!0x1,'init':function(){
this['initVisibilityHandler'](),this['initFocusHandler'](),this['initPageTransitionHandler'](),ig['visibilityHandler']=this;

},'pauseHandler':function(){
!0x0===this['config']['clearInputStateOnBlur']&&'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),!0x0===this['config']['pauseOnBlur']&&'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['pauseGame']&&ig['game']['pauseGame'](),!0x0===this['config']['muteOnBlur']&&'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceMuteAll']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['resumeGame']&&ig['game']['resumeGame'](),'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceUnMuteAll']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix'](),this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']),this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']),this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']),this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0),window['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0),window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x48fcb3=null;
return this['browserPrefixes']['forEach'](function(_0x3206d3){
if(this['getHiddenPropertyName'](_0x3206d3)in document)return _0x48fcb3=_0x3206d3;

}['bind'](this)),_0x48fcb3;

},'getHiddenPropertyName':function(_0x38b934){
return _0x38b934?_0x38b934+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x43f511){
return(_0x43f511?_0x43f511:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x3cf1b3){
return _0x3cf1b3?_0x3cf1b3+'VisibilityState':'visibilityState';

},'hasView':function(){
return!(document[this['hiddenPropertyName']]||'visible'!==document[this['visibilityStateName']]);

},'hasFocus':function(){
return document['hasFocus']()||this['isFocused'];

},'onOverlayShow':function(){
this['systemPaused'](),this['isShowingOverlay']=!0x0;

},'onOverlayHide':function(){
this['isShowingOverlay']=!0x1,this['systemResumed']();

},'systemPaused':function(){
if(this['isPaused'])return!0x1;
return this['pauseHandler'](),this['isPaused']=!0x0;

},'systemResumed':function(){
if(!this['isPaused']||!this['hasView']()||this['isShowingOverlay'])return!0x1;
if(!this['hasFocus']()){
if(ig['ua']['mobile']){
if(this['isKaiOS']()){
if(!this['config']['allowResumeWithoutFocus']['mobile']['kaios'])return!0x1;

}else{
if(!this['config']['allowResumeWithoutFocus']['mobile']['default'])return!0x1;

}
}else{
if(!this['config']['allowResumeWithoutFocus']['desktop'])return!0x1;

}
}return this['focusOnResume'](),this['resumeHandler'](),this['focusAfterResume'](),this['isPaused']=!0x1,!0x0;

},'isKaiOS':function(){
return/KAIOS/['test'](navigator['userAgent'])||!0x1;

},'focusOnResume':function(){
return ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusOnResume']['mobile']['kaios']:this['config']['autoFocusOnResume']['mobile']['default']:this['config']['autoFocusOnResume']['desktop'];

},'focusAfterResume':function(){
return ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusAfterResume']['mobile']['kaios']:this['config']['autoFocusAfterResume']['mobile']['default']:this['config']['autoFocusAfterResume']['desktop'];

},'focus':function(_0x116e6d){
window['focus']&&_0x116e6d&&window['focus']();

},'handleDelayedEvent':function(_0x11b153){
if(!this['hasView']()||'pause'===_0x11b153['type']||'pageHide'===_0x11b153['type']||'blur'===_0x11b153['type']||'focusout'===_0x11b153['type']){
if('blur'===_0x11b153['type']||'focusout'===_0x11b153['type']){
if(_0x11b153['srcElement']&&('INPUT'===_0x11b153['srcElement']['tagName']||'TEXTAREA'===_0x11b153['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x11b153);

}if('focus'===_0x11b153['type']||'focusin'===_0x11b153['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x11b153);

},'startDelayedEventHandler':function(_0x30214a){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x16bf50){
this['handleDelayedEvent'](_0x16bf50);

}['bind'](this,_0x30214a),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x30214a):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x125588){
this['handleDelayedEvent'](_0x125588);

}['bind'](this,_0x30214a),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x30214a):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x516bb6){
this['handleDelayedEvent'](_0x516bb6);

}['bind'](this,_0x30214a),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x30214a);

},'onChange':function(_0x2faf81){
this['startDelayedEventHandler'](_0x2faf81);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x2b1ab6){
return null!==this['get'](_0x2b1ab6);

},'initUnset':function(_0x3aade9,_0x209813){
null===this['get'](_0x3aade9)&&this['set'](_0x3aade9,_0x209813);

},'get':function(_0x109325){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x109325));

}catch(_0x2e0555){
return window['localStorage']['getItem'](_0x109325);

}
},'getInt':function(_0xfbb8d2){
return~~this['get'](_0xfbb8d2);

},'getFloat':function(_0x1e8f1e){
return parseFloat(this['get'](_0x1e8f1e));

},'getBool':function(_0x21619c){
return!!this['get'](_0x21619c);

},'key':function(_0x3e273d){
return this['isCapable']()?window['localStorage']['key'](_0x3e273d):null;

},'set':function(_0x51ee2c,_0x3129bf){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x51ee2c,JSON['stringify'](_0x3129bf));

}catch(_0xd527e5){
console['log'](_0xd527e5);

}
},'setHighest':function(_0x431cda,_0x2da538){
_0x2da538>this['getFloat'](_0x431cda)&&this['set'](_0x431cda,_0x2da538);

},'remove':function(_0xc31179){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0xc31179);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.mouse')['requires']('plugins.data.vector')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x327c17 in this['bindings']){
this[_0x327c17]=_0x327c17;
for(var _0x1958ad=0x0;
_0x1958ad<this['bindings'][_0x327c17]['length'];
_0x1958ad++)ig['input']['bind'](this['bindings'][_0x327c17][_0x1958ad],_0x327c17);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x51b807=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x51b807/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x51b807/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x3bd4ad in this['bindings']){
this[_0x3bd4ad]=_0x3bd4ad;
for(var _0x624dc1=0x0;
_0x624dc1<this['bindings'][_0x3bd4ad]['length'];
_0x624dc1++)ig['input']['bind'](this['bindings'][_0x3bd4ad][_0x624dc1],_0x3bd4ad);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.gamepad-input')['defines'](function(){
ig['PADKEY']={
'BUTTON_0':0x0,'PADBUTTON_1':0x1,'BUTTON_2':0x2,'BUTTON_3':0x3,'BUTTON_LEFT_BUMPER':0x4,'BUTTON_RIGHT_BUMPER':0x5,'BUTTON_LEFT_TRIGGER':0x6,'BUTTON_RIGHT_TRIGGER':0x7,'BUTTON_LEFT_JOYSTICK':0xa,'BUTTON_RIGHT_JOYSTICK':0xb,'BUTTON_DPAD_UP':0xc,'BUTTON_DPAD_DOWN':0xd,'BUTTON_DPAD_LEFT':0xe,'BUTTON_DPAD_RIGHT':0xf,'BUTTON_MENU':0x10,'AXIS_LEFT_JOYSTICK_X':0x0,'AXIS_LEFT_JOYSTICK_Y':0x1,'AXIS_RIGHT_JOYSTICK_X':0x2,'AXIS_RIGHT_JOYSTICK_Y':0x3
},ig['GamepadInput']=ig['Class']['extend']({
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
var _0xb6e6cb=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0xb6e6cb&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0xb6e6cb;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x4b8f6f){
return'object'==typeof _0x4b8f6f?_0x4b8f6f['pressed']:0x1==_0x4b8f6f;

},'buttonDown':function(_0x114f83){
if(_0x114f83=this['bindings'][_0x114f83])this['states'][_0x114f83]=!0x0,this['downLocks'][_0x114f83]||(this['presses'][_0x114f83]=!0x0,this['downLocks'][_0x114f83]=!0x0);

},'buttonUp':function(_0x21d2fc){
if((_0x21d2fc=this['bindings'][_0x21d2fc])&&this['downLocks'][_0x21d2fc]&&!this['upLocks'][_0x21d2fc])this['states'][_0x21d2fc]=!0x1,this['releases'][_0x21d2fc]=!0x0,this['upLocks'][_0x21d2fc]=!0x0;

},'clearPressed':function(){
for(var _0x3d7a84 in this['releases'])this['states'][_0x3d7a84]=!0x1,this['downLocks'][_0x3d7a84]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x1401df,_0x20e199){
this['bindings'][_0x1401df]=_0x20e199;

},'unbind':function(_0x494392){
this['releases'][this['bindings'][_0x494392]]=!0x0,this['bindings'][_0x494392]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0xd6971a){
return this['states'][_0xd6971a];

},'pressed':function(_0x56d8bb){
return this['presses'][_0x56d8bb];

},'released':function(_0x5008d2){
return this['releases'][_0x5008d2];

},'clamp':function(_0x482b4f,_0x24e0dd,_0x46779b){
return _0x482b4f<_0x24e0dd?_0x24e0dd:_0x482b4f>_0x46779b?_0x46779b:_0x482b4f;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x13ad51 in this['bindings']){
for(var _0x11e5a2=!0x1,_0x2bd64c=0x0;
_0x2bd64c<this['list']['length'];
_0x2bd64c++){
var _0x56f187=this['list'][_0x2bd64c];
if(_0x56f187&&_0x56f187['buttons']&&this['buttonPressed'](_0x56f187['buttons'][_0x13ad51])){
_0x11e5a2=!0x0;
break;

}
}_0x11e5a2?this['buttonDown'](_0x13ad51):this['buttonUp'](_0x13ad51);

}for(_0x2bd64c=0x0;
_0x2bd64c<this['list']['length'];
_0x2bd64c++)if((_0x56f187=this['list'][_0x2bd64c])&&_0x56f187['axes']){
_0x13ad51=_0x56f187['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x11e5a2=_0x56f187['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x166ab1=_0x56f187['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x56f187=_0x56f187['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x13ad51)?0x0:_0x13ad51,this['leftStick']['y']+=isNaN(_0x11e5a2)?0x0:_0x11e5a2,this['rightStick']['x']+=isNaN(_0x166ab1)?0x0:_0x166ab1,this['rightStick']['y']+=isNaN(_0x56f187)?0x0:_0x56f187;

}0x0<this['list']['length']&&(this['leftStick']['x']=this['clamp'](this['leftStick']['x'],-0x1,0x1),this['leftStick']['y']=this['clamp'](this['leftStick']['y'],-0x1,0x1),this['rightStick']['x']=this['clamp'](this['rightStick']['x'],-0x1,0x1),this['rightStick']['y']=this['clamp'](this['rightStick']['y'],-0x1,0x1));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.gamepad')['requires']('plugins.io.gamepad-input')['defines'](function(){
Gamepad=ig['Class']['extend']({
'bindings':{
'padJump':[ig['PADKEY']['BUTTON_0']]
},'init':function(){
ig['gamepadInput']['start']();
for(var _0x4d3810 in this['bindings'])for(var _0x2f745b=0x0;
_0x2f745b<this['bindings'][_0x4d3810]['length'];
_0x2f745b++)ig['gamepadInput']['bind'](this['bindings'][_0x4d3810][_0x2f745b],_0x4d3810);

},'press':function(){

},'held':function(){

},'release':function(){

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch')['defines'](function(){
Multitouch=ig['Class']['extend']({
'init':function(){
ig['multitouchInput']['start']();

},'getTouchesPos':function(){
if(ig['ua']['mobile']){
if(0x0<ig['multitouchInput']['touches']['length']){
for(var _0x2d6500=[],_0x4011a1=0x0;
_0x4011a1<ig['multitouchInput']['touches']['length'];
_0x4011a1++){
var _0x18daec=ig['multitouchInput']['touches'][_0x4011a1];
_0x2d6500['push']({
'x':_0x18daec['x'],'y':_0x18daec['y']
});

}return _0x2d6500;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x58c717){
if(ig['ua']['touchDevice']){
var _0x4751e2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3930f1=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4751e2=ig['system']['scale']*(_0x4751e2/ ig['system']['realWidth']),_0x3930f1=ig['system']['scale']*(_0x3930f1/ ig['system']['realHeight']);
if(_0x58c717['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x58c717['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x419425={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x419425=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x24f431=0x0;
_0x24f431<_0x58c717['touches']['length'];
_0x24f431++){
var _0xfddd56=_0x58c717['touches'][_0x24f431];
_0xfddd56&&this['touches']['push']({
'x':(_0xfddd56['clientX']-_0x419425['left'])/_0x4751e2,'y':(_0xfddd56['clientY']-_0x419425['top'])/_0x3930f1
});

}
}else this['windowMove'](_0x58c717);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3121cb){

}
},'touchdown':function(_0x3a01b5){
var _0x489f01=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3ca732=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x489f01=ig['system']['scale']*(_0x489f01/ ig['system']['realWidth']),_0x3ca732=ig['system']['scale']*(_0x3ca732/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3a01b5);
else{
if(ig['ua']['touchDevice']&&_0x3a01b5['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3a01b5['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x399b91={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x399b91=ig['system']['canvas']['getBoundingClientRect']());
for(var _0xc0eab8=0x0;
_0xc0eab8<_0x3a01b5['touches']['length'];
_0xc0eab8++){
var _0x182961=_0x3a01b5['touches'][_0xc0eab8];
_0x182961&&this['touches']['push']({
'x':(_0x182961['clientX']-_0x399b91['left'])/_0x489f01,'y':(_0x182961['clientY']-_0x399b91['top'])/_0x3ca732
});

}
}
}
},'touchup':function(_0x4d6577){
var _0x15a54a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x15a54a=ig['system']['scale']*(_0x15a54a/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x4d6577);
else{
this['lastEventUp']=_0x4d6577;
var _0x5f28b2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5f28b2=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x4d6577=(_0x4d6577['changedTouches'][0x0]['clientX']-_0x5f28b2['left'])/_0x15a54a;
for(_0x15a54a=0x0;
_0x15a54a<this['touches']['length'];
_0x15a54a++)this['touches'][_0x15a54a]['x']>=_0x4d6577-0x28&&this['touches'][_0x15a54a]['x']<=_0x4d6577+0x28&&this['touches']['splice'](_0x15a54a,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x17a08f){

}
},'windowKeyDown':function(_0x316518){
var _0x41587c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1ad54b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x41587c=ig['system']['scale']*(_0x41587c/ ig['system']['realWidth']),_0x1ad54b=ig['system']['scale']*(_0x1ad54b/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x427d47={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x427d47=ig['system']['canvas']['getBoundingClientRect']()),_0x316518=_0x316518['changedTouches']?_0x316518['changedTouches']:[_0x316518];
for(var _0x3e3088=0x0;
_0x3e3088<_0x316518['length'];
++_0x3e3088){
for(var _0x4cfee5=_0x316518[_0x3e3088],_0x35b1f1='undefined'!=typeof _0x4cfee5['identifier']?_0x4cfee5['identifier']:'undefined'!=typeof _0x4cfee5['pointerId']?_0x4cfee5['pointerId']:0x1,_0x5dbc16=(_0x4cfee5['clientX']-_0x427d47['left'])/_0x41587c,_0x4cfee5=(_0x4cfee5['clientY']-_0x427d47['top'])/_0x1ad54b,_0x242009=0x0;
_0x242009<this['touches']['length'];
++_0x242009)this['touches'][_0x242009]['identifier']==_0x35b1f1&&this['touches']['splice'](_0x242009,0x1);
this['touches']['push']({
'x':_0x5dbc16,'y':_0x4cfee5,'identifier':_0x35b1f1
});

}for(_0x41587c=0x0;
_0x41587c<this['touches']['length'];
_0x41587c++);

}
},'windowKeyUp':function(_0x2aef32){
_0x2aef32='undefined'!=typeof _0x2aef32['identifier']?_0x2aef32['identifier']:'undefined'!=typeof _0x2aef32['pointerId']?_0x2aef32['pointerId']:0x1;
for(var _0x36251b=0x0;
_0x36251b<this['touches']['length'];
++_0x36251b)this['touches'][_0x36251b]['identifier']==_0x2aef32&&this['touches']['splice'](_0x36251b,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1fc1ee){

}
},'windowMove':function(_0x1bb44e){
var _0x3bab10=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2d267e=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3bab10=ig['system']['scale']*(_0x3bab10/ ig['system']['realWidth']),_0x2d267e=ig['system']['scale']*(_0x2d267e/ ig['system']['realHeight']),_0x52ae9d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x52ae9d=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x492970='undefined'!=typeof _0x1bb44e['identifier']?_0x1bb44e['identifier']:'undefined'!=typeof _0x1bb44e['pointerId']?_0x1bb44e['pointerId']:0x1,_0x4c92ec=0x0;
_0x4c92ec<this['touches']['length'];
++_0x4c92ec)if(this['touches'][_0x4c92ec]['identifier']==_0x492970){
var _0x91e2fd=(_0x1bb44e['clientY']-_0x52ae9d['top'])/_0x2d267e;
this['touches'][_0x4c92ec]['x']=(_0x1bb44e['clientX']-_0x52ae9d['left'])/_0x3bab10,this['touches'][_0x4c92ec]['y']=_0x91e2fd;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5cf604){

}
},'clear':function(){
for(var _0xdc0bd1=0x0;
_0xdc0bd1<this['released']['length'];
++_0xdc0bd1)this['released'][_0xdc0bd1]&&(this['released']['splice'](_0xdc0bd1,0x1),_0xdc0bd1--);

},'pollMultitouch':function(_0x74d24e){
!this['multitouchCapable']&&0x1<_0x74d24e&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x439f0f,_0x18eda3){
for(var _0x1e030c=0x0;
_0x1e030c<_0x18eda3['length'];
_0x1e030c++)for(var _0x48ed14=0x0;
_0x48ed14<_0x439f0f['length'];
_0x48ed14++)_0x439f0f[_0x48ed14]['identifier']===_0x18eda3[_0x1e030c]['identifier']&&(_0x439f0f['splice'](_0x48ed14,0x1),_0x48ed14--);

},'updateSizeProperties':function(){
var _0x527af7=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x320628=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x527af7/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x320628/ ig['system']['realHeight']);

},'upgrade':function(_0x287eee,_0x28b496,_0x3dea9f){
var _0x58318f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x58318f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3a3991=(_0x3dea9f['clientX']-_0x58318f['left'])/this['scaleX'],_0x58318f=(_0x3dea9f['clientY']-_0x58318f['top'])/this['scaleY'],_0x3efcf1=0x0;
_0x3efcf1<_0x287eee['length'];
_0x3efcf1++)if(void 0x0!==typeof _0x287eee[_0x3efcf1]['identifier']&&void 0x0!==typeof _0x3dea9f['identifier']&&_0x3dea9f['identifier']===_0x287eee[_0x3efcf1]['identifier']){
_0x287eee['splice'](_0x3efcf1,0x1),_0x28b496['push']({
'identifier':_0x3dea9f['identifier'],'x':_0x3a3991,'y':_0x58318f
});
break;

}
},'updateArray':function(_0x49abfe,_0x4ef27d){
var _0x1e8e68={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1e8e68=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5255d8=(_0x4ef27d['clientX']-_0x1e8e68['left'])/this['scaleX'],_0x1e8e68=(_0x4ef27d['clientY']-_0x1e8e68['top'])/this['scaleY'],_0x218d8b=0x0;
_0x218d8b<_0x49abfe['length'];
_0x218d8b++)if(void 0x0!==typeof _0x49abfe[_0x218d8b]['identifier']&&void 0x0!==typeof _0x4ef27d['identifier']&&_0x4ef27d['identifier']===_0x49abfe[_0x218d8b]['identifier']){
_0x49abfe[_0x218d8b]['x']=_0x5255d8,_0x49abfe[_0x218d8b]['y']=_0x1e8e68;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x165bcc,_0x293759){
null===this['get'](_0x165bcc)&&this['set'](_0x165bcc,_0x293759);

},'set':function(_0x76db14,_0x1a7c7a){
this['tempData'][_0x76db14]=JSON['stringify'](_0x1a7c7a);

},'setHighest':function(_0x32970f,_0x3c4b7e){
_0x3c4b7e>this['getFloat'](_0x32970f)&&this['set'](_0x32970f,_0x3c4b7e);

},'get':function(_0x22c36f){
return'undefined'==typeof this['tempData'][_0x22c36f]?null:JSON['parse'](this['tempData'][_0x22c36f]);

},'getInt':function(_0x6f81b7){
return~~this['get'](_0x6f81b7);

},'getFloat':function(_0x2ba661){
return parseFloat(this['get'](_0x2ba661));

},'getBool':function(_0x50018a){
return!!this['get'](_0x50018a);

},'isSet':function(_0x5a9190){
return null!==this['get'](_0x5a9190);

},'remove':function(_0xac6829){
delete this['tempData'][_0xac6829];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'version':'1.0.0','storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput'](),ig['gamepadInput']=new ig['GamepadInput'](),this['unbindAll'](),this['initStorage'](),this['initMouse'](),this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll'](),ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),window['localStorage']['removeItem']('test'),this['storage']=new ig['Storage']();

}catch(_0x32391d){
console['log']('using\x20fake\x20storage'),this['storage']=new ig['FakeStorage']();

}
},'initMouse':function(){
this['mouse']=new Mouse();

},'initKeyboard':function(){
this['keyboard']=new Keyboard();

},'initMultitouch':function(){
this['multitouch']=new Multitouch();

},'initGamepad':function(){
this['gamepad']=new Gamepad();

},'press':function(_0xba7d6e){
return ig['input']['pressed'](_0xba7d6e)||this['gamepad']&&this['gamepad']['press'](_0xba7d6e)?!0x0:!0x1;

},'held':function(_0x2b47db){
return ig['input']['state'](_0x2b47db)||this['gamepad']&&this['gamepad']['state'](_0x2b47db)?!0x0:!0x1;

},'release':function(_0x336fe8){
return ig['input']['released'](_0x336fe8)||this['gamepad']&&this['gamepad']['released'](_0x336fe8)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x8d9366,_0xceda21,_0x37b9be,_0xf4fd20,_0x2f59a3){
return _0x8d9366['x']>_0xceda21+_0xf4fd20||_0x8d9366['x']<_0xceda21||_0x8d9366['y']>_0x37b9be+_0x2f59a3||_0x8d9366['y']<_0x37b9be?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x1495c4){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x249734){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x249734):null;

},'storageGet':function(_0x28c5e0){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x28c5e0):null;

},'storageSet':function(_0x157c86,_0xe1d586){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x157c86,_0xe1d586):null;

},'assert':function(_0x592404,_0x57090d,_0x1f0dcd){
if(_0x57090d!==_0x1f0dcd)throw'actualValue:'+_0x57090d+'\x20not\x20equal\x20to\x20testValue:'+_0x1f0dcd+'\x20at\x20'+_0x592404;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x37933d=this['storage']['get'](this['storageName']);
if(null===_0x37933d||'undefined'===typeof _0x37933d)_0x37933d=this['initData']();
for(var _0x7c07b5 in _0x37933d)this['sessionData'][_0x7c07b5]=_0x37933d[_0x7c07b5];
this['storage']['set'](this['storageName'],_0x37933d);

},ig['Game']['prototype']['saveAll']=function(){
var _0x49f2e6=this['storage']['get'](this['storageName']),_0x550361;
for(_0x550361 in _0x49f2e6)_0x49f2e6[_0x550361]=this['sessionData'][_0x550361];
this['storage']['set'](this['storageName'],_0x49f2e6);

},ig['Game']['prototype']['load']=function(_0x53ffac){
return this['storage']['get'](this['storageName'])[_0x53ffac];

},ig['Game']['prototype']['save']=function(_0x2482ff,_0x5319d6){
var _0x2277f5=this['storage']['get'](this['storageName']);
_0x2277f5[_0x2482ff]=_0x5319d6,this['storage']['set'](this['storageName'],_0x2277f5);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','title':new ig['Image']('media/graphics/game/title.png'),'loadingBar':new ig['Image']('media/graphics/game/loading-bar.png'),'loadingBackground':new ig['Image']('media/graphics/game/loading-background.png'),'init':function(_0x582796,_0x2251f2){
this['parent'](_0x582796,_0x2251f2),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x2f48b0){
this['desktopCoverDIV']=document['getElementById'](this['tapToStartDivId']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div'),this['desktopCoverDIV']['id']=this['tapToStartDivId'],this['desktopCoverDIV']['setAttribute']('class','play'),this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;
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
'),this['desktopCoverDIV']['innerHTML']='<div\x20style=\x27color:white;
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
\x20font-family:\x20poppins-light;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x37c289){
console['log'](_0x37c289);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x2f48b0&&_0x2f48b0();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#f4f4f9',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['title']['draw'](0.5*(ig['system']['width']-this['title']['width']),0.5*(ig['system']['height']-this['title']['height'])-0x164),this['loadingBackground']['draw'](0.5*(ig['system']['width']-this['loadingBackground']['width']),0.5*(ig['system']['height']-this['loadingBackground']['height'])+0x154),this['loadingBar']['draw'](0.5*(ig['system']['width']-this['loadingBar']['width']),0.5*(ig['system']['height']-this['loadingBar']['height'])+0x154,0x0,0x0,this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']),ig['system']['context']['fillStyle']='#171741',ig['system']['context']['font']='62px\x20poppins-medium',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Splash']['Loading'],0.5*ig['system']['width'],0.5*ig['system']['height']+0x113),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x5d9a61=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x5d9a61['save'](),_0x5d9a61['textBaseline']='bottom',_0x5d9a61['textAlign']='left',_0x5d9a61['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x5d9a61['fillStyle']=fillStyle||'#ffffff',_0x5d9a61['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x5d9a61['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.scale')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'scale':{
'x':0x1,'y':0x1
},'_offset':{
'x':0x0,'y':0x0
},'_scale':{
'x':0x1,'y':0x1
},'_size':{
'x':0x0,'y':0x0
},'portraitScaling':!0x1,'maxPortraitScale':0x2,'init':function(_0x45c719,_0x30cdbc,_0x1e7f7c){
this['parent'](_0x45c719,_0x30cdbc,_0x1e7f7c),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x3b8a48=ig['system']['context'];
_0x3b8a48['save'](),_0x3b8a48['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x3b8a48['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x3b8a48['restore']();

},'setScale':function(_0x4fc8ca,_0xbd0786){
var _0x4375a2=this['size']['x'],_0x506a73=this['size']['y'];
this['scale']['x']=_0x4fc8ca||this['scale']['x'],this['scale']['y']=_0xbd0786||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
if(this['portraitScaling']){
var _0x59daba=Math['min'](ig['game']['portraitEntityScale'],this['maxPortraitScale']);
this['_scale']['x']*=_0x59daba,this['_scale']['y']*=_0x59daba;

}this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x4375a2-this['size']['x'])/0x2,this['pos']['y']+=(_0x506a73-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x358d82){
for(var _0x2c53a1=0x0;
_0x2c53a1<this['length'];
++_0x2c53a1)if(this[_0x2c53a1]===_0x358d82)return _0x2c53a1;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x6e542e=[],_0x35f0cd=0x0;
_0x35f0cd<this['tweens']['length'];
_0x35f0cd++)this['tweens'][_0x35f0cd]['update'](),this['tweens'][_0x35f0cd]['complete']||_0x6e542e['push'](this['tweens'][_0x35f0cd]);
this['tweens']=_0x6e542e;

}
},ig['Entity']['prototype']['tween']=function(_0x3b2b93,_0x338e9d,_0x38d0d9){
return _0x3b2b93=new ig['Tween'](this,_0x3b2b93,_0x338e9d,_0x38d0d9),this['tweens']['push'](_0x3b2b93),_0x3b2b93;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x417878=0x0;
_0x417878<this['tweens']['length'];
_0x417878++)this['tweens'][_0x417878]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x3a09d4=0x0;
_0x3a09d4<this['tweens']['length'];
_0x3a09d4++)this['tweens'][_0x3a09d4]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x434df1){
for(var _0x330ccd=0x0;
_0x330ccd<this['tweens']['length'];
_0x330ccd++)this['tweens'][_0x330ccd]['stop'](_0x434df1);

},ig['Tween']=function(_0x22c6a3,_0x3181be,_0x48b23e,_0x3c34b0){
var _0x3582e2={

},_0x4b77a3={

},_0xda153e={

},_0x3a155d=0x0,_0xfd976=!0x1,_0x64cd4d=!0x1,_0x258fce=!0x1;
this['duration']=_0x48b23e,this['paused']=this['complete']=this['onUpdate']=this['onStartCalled']=this['onStart']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x3c34b0),this['loopNum']=this['loopCount'],this['chain']=function(_0x2dc9c3){
_0x258fce=_0x2dc9c3;

},this['initEnd']=function(_0x511f94,_0x45a7a1,_0xf0bf09){
if('object'!==typeof _0x45a7a1[_0x511f94])_0xf0bf09[_0x511f94]=_0x45a7a1[_0x511f94];
else{
for(subprop in _0x45a7a1[_0x511f94])_0xf0bf09[_0x511f94]||(_0xf0bf09[_0x511f94]={

}),this['initEnd'](subprop,_0x45a7a1[_0x511f94],_0xf0bf09[_0x511f94]);

}
},this['initStart']=function(_0x49f9da,_0x33e28c,_0x4ac5f1,_0x2efdb3){
if('object'!==typeof _0x4ac5f1[_0x49f9da])'undefined'!==typeof _0x33e28c[_0x49f9da]&&(_0x2efdb3[_0x49f9da]=_0x4ac5f1[_0x49f9da]);
else{
for(subprop in _0x4ac5f1[_0x49f9da])_0x2efdb3[_0x49f9da]||(_0x2efdb3[_0x49f9da]={

}),'undefined'!==typeof _0x33e28c[_0x49f9da]&&this['initStart'](subprop,_0x33e28c[_0x49f9da],_0x4ac5f1[_0x49f9da],_0x2efdb3[_0x49f9da]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x3a155d=0x0,-0x1==_0x22c6a3['tweens']['indexOf'](this)&&_0x22c6a3['tweens']['push'](this),_0x64cd4d=!0x0,_0xfd976=new ig['Timer']();
for(var _0x55115d in _0x3181be)this['initEnd'](_0x55115d,_0x3181be,_0x4b77a3);
for(_0x55115d in _0x4b77a3)this['initStart'](_0x55115d,_0x4b77a3,_0x22c6a3,_0x3582e2),this['initDelta'](_0x55115d,_0xda153e,_0x22c6a3,_0x4b77a3);

},this['initDelta']=function(_0x2f5bec,_0x56ca29,_0x531311,_0x20f0ce){
if('object'!==typeof _0x20f0ce[_0x2f5bec])_0x56ca29[_0x2f5bec]=_0x20f0ce[_0x2f5bec]-_0x531311[_0x2f5bec];
else{
for(subprop in _0x20f0ce[_0x2f5bec])_0x56ca29[_0x2f5bec]||(_0x56ca29[_0x2f5bec]={

}),this['initDelta'](subprop,_0x56ca29[_0x2f5bec],_0x531311[_0x2f5bec],_0x20f0ce[_0x2f5bec]);

}
},this['propUpdate']=function(_0x22157f,_0x719e85,_0x3c4caf,_0x116f1f,_0x32dce8){
if('object'!==typeof _0x3c4caf[_0x22157f])_0x719e85[_0x22157f]='undefined'!=typeof _0x3c4caf[_0x22157f]?_0x3c4caf[_0x22157f]+_0x116f1f[_0x22157f]*_0x32dce8:_0x719e85[_0x22157f];
else{
for(subprop in _0x3c4caf[_0x22157f])this['propUpdate'](subprop,_0x719e85[_0x22157f],_0x3c4caf[_0x22157f],_0x116f1f[_0x22157f],_0x32dce8);

}
},this['propSet']=function(_0x271836,_0x1bf3c8,_0x2114ba){
if('object'!==typeof _0x1bf3c8[_0x271836])_0x2114ba[_0x271836]=_0x1bf3c8[_0x271836];
else{
for(subprop in _0x1bf3c8[_0x271836])_0x2114ba[_0x271836]||(_0x2114ba[_0x271836]={

}),this['propSet'](subprop,_0x1bf3c8[_0x271836],_0x2114ba[_0x271836]);

}
},this['update']=function(){
if(!_0x64cd4d)return!0x1;
if(this['delay']){
if(_0xfd976['delta']()<this['delay'])return;
this['delay']=0x0,_0xfd976['reset']();

}if(this['paused']||this['complete'])return!0x1;
this['onStart']&&!this['onStartCalled']&&(this['onStartCalled']=!0x0,this['onStart']());
var _0x1fc2be=0x0<this['duration']?(_0xfd976['delta']()+_0x3a155d)/this['duration']:0x1,_0x1fc2be=0x1<_0x1fc2be?0x1:_0x1fc2be,_0x2af85a=this['easing'](_0x1fc2be);
for(property in _0xda153e)this['propUpdate'](property,_0x22c6a3,_0x3582e2,_0xda153e,_0x2af85a);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x1fc2be){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x258fce&&_0x258fce['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3582e2)this['propSet'](property,_0x3582e2,_0x22c6a3);
_0x3a155d=0x0,_0xfd976['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x1fc2be={

},_0x2af85a={

},ig['merge'](_0x1fc2be,_0x4b77a3),ig['merge'](_0x2af85a,_0x3582e2),ig['merge'](_0x3582e2,_0x1fc2be),ig['merge'](_0x4b77a3,_0x2af85a);
for(property in _0x4b77a3)this['initDelta'](property,_0xda153e,_0x22c6a3,_0x4b77a3);
_0x3a155d=0x0,_0xfd976['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0xfd976&&_0xfd976['delta']&&(_0x3a155d+=_0xfd976['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0xfd976&&_0xfd976['reset']&&_0xfd976['reset']();

},this['stop']=function(_0x246e4b){
_0x246e4b&&(this['loop']=this['complete']=this['paused']=!0x1,_0x3a155d+=_0x48b23e,this['update']()),this['complete']=!0x0;

};

},ig['Tween']['Loop']={
'Revert':0x1,'Reverse':0x2
},ig['Tween']['Easing']={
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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x436f80){
return _0x436f80;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x29fe5f){
return _0x29fe5f*_0x29fe5f;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x488f47){
return-_0x488f47*(_0x488f47-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x57fb2b){
return 0x1>(_0x57fb2b*=0x2)?0.5*_0x57fb2b*_0x57fb2b:-0.5*(--_0x57fb2b*(_0x57fb2b-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x1c39ae){
return _0x1c39ae*_0x1c39ae*_0x1c39ae;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x4bf1ee){
return--_0x4bf1ee*_0x4bf1ee*_0x4bf1ee+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x34023a){
return 0x1>(_0x34023a*=0x2)?0.5*_0x34023a*_0x34023a*_0x34023a:0.5*((_0x34023a-=0x2)*_0x34023a*_0x34023a+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x5d774a){
return _0x5d774a*_0x5d774a*_0x5d774a*_0x5d774a;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x547755){
return-(--_0x547755*_0x547755*_0x547755*_0x547755-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x581d6e){
return 0x1>(_0x581d6e*=0x2)?0.5*_0x581d6e*_0x581d6e*_0x581d6e*_0x581d6e:-0.5*((_0x581d6e-=0x2)*_0x581d6e*_0x581d6e*_0x581d6e-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x4703ae){
return _0x4703ae*_0x4703ae*_0x4703ae*_0x4703ae*_0x4703ae;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x5ed85e){
return(_0x5ed85e-=0x1)*_0x5ed85e*_0x5ed85e*_0x5ed85e*_0x5ed85e+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x2e3974){
return 0x1>(_0x2e3974*=0x2)?0.5*_0x2e3974*_0x2e3974*_0x2e3974*_0x2e3974*_0x2e3974:0.5*((_0x2e3974-=0x2)*_0x2e3974*_0x2e3974*_0x2e3974*_0x2e3974+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x31f7c6){
return-Math['cos'](_0x31f7c6*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x45b015){
return Math['sin'](_0x45b015*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x1d04b7){
return-0.5*(Math['cos'](Math['PI']*_0x1d04b7)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3f244c){
return 0x0==_0x3f244c?0x0:Math['pow'](0x2,0xa*(_0x3f244c-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x1756b0){
return 0x1==_0x1756b0?0x1:-Math['pow'](0x2,-0xa*_0x1756b0)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x8b946b){
return 0x0==_0x8b946b?0x0:0x1==_0x8b946b?0x1:0x1>(_0x8b946b*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x8b946b-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x8b946b-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3d7096){
return-(Math['sqrt'](0x1-_0x3d7096*_0x3d7096)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x4780f1){
return Math['sqrt'](0x1- --_0x4780f1*_0x4780f1);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x5b5676){
return 0x1>(_0x5b5676/=0.5)?-0.5*(Math['sqrt'](0x1-_0x5b5676*_0x5b5676)-0x1):0.5*(Math['sqrt'](0x1-(_0x5b5676-=0x2)*_0x5b5676)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x42f167){
var _0x55418d,_0x5f016f=0.1,_0x3579e7=0.4;
if(0x0==_0x42f167)return 0x0;
if(0x1==_0x42f167)return 0x1;
return _0x3579e7||(_0x3579e7=0.3),!_0x5f016f||0x1>_0x5f016f?(_0x5f016f=0x1,_0x55418d=_0x3579e7/0x4):_0x55418d=_0x3579e7/(0x2*Math['PI'])*Math['asin'](0x1/_0x5f016f),-(_0x5f016f*Math['pow'](0x2,0xa*(_0x42f167-=0x1))*Math['sin'](0x2*(_0x42f167-_0x55418d)*Math['PI']/_0x3579e7));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x46e39a){
var _0x30b684,_0x227ab1=0.1,_0x3a9c92=0.4;
if(0x0==_0x46e39a)return 0x0;
if(0x1==_0x46e39a)return 0x1;
return _0x3a9c92||(_0x3a9c92=0.3),!_0x227ab1||0x1>_0x227ab1?(_0x227ab1=0x1,_0x30b684=_0x3a9c92/0x4):_0x30b684=_0x3a9c92/(0x2*Math['PI'])*Math['asin'](0x1/_0x227ab1),_0x227ab1*Math['pow'](0x2,-0xa*_0x46e39a)*Math['sin'](0x2*(_0x46e39a-_0x30b684)*Math['PI']/_0x3a9c92)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x3ff636){
var _0x5cb99c,_0x5f2f12=0.1,_0x35ff62=0.4;
if(0x0==_0x3ff636)return 0x0;
if(0x1==_0x3ff636)return 0x1;
return _0x35ff62||(_0x35ff62=0.3),!_0x5f2f12||0x1>_0x5f2f12?(_0x5f2f12=0x1,_0x5cb99c=_0x35ff62/0x4):_0x5cb99c=_0x35ff62/(0x2*Math['PI'])*Math['asin'](0x1/_0x5f2f12),0x1>(_0x3ff636*=0x2)?-0.5*_0x5f2f12*Math['pow'](0x2,0xa*(_0x3ff636-=0x1))*Math['sin'](0x2*(_0x3ff636-_0x5cb99c)*Math['PI']/_0x35ff62):0.5*_0x5f2f12*Math['pow'](0x2,-0xa*(_0x3ff636-=0x1))*Math['sin'](0x2*(_0x3ff636-_0x5cb99c)*Math['PI']/_0x35ff62)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x1a1d30){
return _0x1a1d30*_0x1a1d30*(2.70158*_0x1a1d30-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x2501c3){
return(_0x2501c3-=0x1)*_0x2501c3*(2.70158*_0x2501c3+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x34bfd7){
return 0x1>(_0x34bfd7*=0x2)?0.5*_0x34bfd7*_0x34bfd7*(3.5949095*_0x34bfd7-2.5949095):0.5*((_0x34bfd7-=0x2)*_0x34bfd7*(3.5949095*_0x34bfd7+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x4caa71){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x4caa71);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x11bf48){
return(_0x11bf48/=0x1)<0x1/2.75?7.5625*_0x11bf48*_0x11bf48:_0x11bf48<0x2/2.75?7.5625*(_0x11bf48-=1.5/2.75)*_0x11bf48+0.75:_0x11bf48<2.5/2.75?7.5625*(_0x11bf48-=2.25/2.75)*_0x11bf48+0.9375:7.5625*(_0x11bf48-=2.625/2.75)*_0x11bf48+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x4e948c){
return 0.5>_0x4e948c?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x4e948c):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x4e948c-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x4958aa,_0x2d19f8){
var _0x5f1aff=_0x4958aa['length']-0x1,_0x2634d8=_0x5f1aff*_0x2d19f8,_0x18cfc2=Math['floor'](_0x2634d8),_0x5b5990=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x2d19f8?_0x5b5990(_0x4958aa[0x0],_0x4958aa[0x1],_0x2634d8):0x1<_0x2d19f8?_0x5b5990(_0x4958aa[_0x5f1aff],_0x4958aa[_0x5f1aff-0x1],_0x5f1aff-_0x2634d8):_0x5b5990(_0x4958aa[_0x18cfc2],_0x4958aa[_0x18cfc2+0x1>_0x5f1aff?_0x5f1aff:_0x18cfc2+0x1],_0x2634d8-_0x18cfc2);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x5d22c5){
this['standing']=!0x1,_0x5d22c5['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x5d22c5['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5d22c5['collision']['slope']){
var _0x444fd4=_0x5d22c5['collision']['slope'];
if(0x0<this['bounciness']){
var _0x27b49e=this['vel']['x']*_0x444fd4['nx']+this['vel']['y']*_0x444fd4['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x444fd4['nx']*_0x27b49e)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x444fd4['ny']*_0x27b49e)*this['bounciness'];

}else _0x27b49e=(this['vel']['x']*_0x444fd4['x']+this['vel']['y']*_0x444fd4['y'])/(_0x444fd4['x']*_0x444fd4['x']+_0x444fd4['y']*_0x444fd4['y']),this['vel']['x']=_0x444fd4['x']*_0x27b49e,this['vel']['y']=_0x444fd4['y']*_0x27b49e,_0x444fd4=Math['atan2'](_0x444fd4['x'],_0x444fd4['y']),_0x444fd4>this['slopeStanding']['min']&&_0x444fd4<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x5d22c5['pos']['x'],this['pos']['y']=_0x5d22c5['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x56db7a){
for(var _0x342946=0x0;
_0x342946<this['length'];
++_0x342946)if(this[_0x342946]===_0x56db7a)return _0x342946;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x38d116){
this['_tweens']['push'](_0x38d116);

},'remove':function(_0x5b66c1){
_0x5b66c1=this['_tweens']['indexOf'](_0x5b66c1),-0x1!==_0x5b66c1&&this['_tweens']['splice'](_0x5b66c1,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x4524d9=0x0,_0x11b196=null;
_0x4524d9<this['_tweens']['length'];
)_0x11b196=this['_tweens'][_0x4524d9],_0x11b196['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x11b196),_0x11b196['pause']()),_0x4524d9++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x24e791=0x0;
_0x24e791<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x24e791]['resume'](),_0x24e791++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x1f03d5,_0x406e70){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x320c05=0x0;
for(_0x1f03d5=void 0x0!==_0x1f03d5?_0x1f03d5:ig['game']['tweens']['now']();
_0x320c05<this['_tweens']['length'];
)this['_tweens'][_0x320c05]['update'](_0x1f03d5)||_0x406e70?_0x320c05++:this['_tweens']['splice'](_0x320c05,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x489da4){
this['_object']=_0x489da4;

},'to':function(_0x1312d2,_0x5efa6b){
return this['_valuesEnd']=_0x1312d2,void 0x0!==_0x5efa6b&&(this['_duration']=_0x5efa6b),this;

},'start':function(_0xa34bf6){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0xa34bf6?_0xa34bf6:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x24967e in this['_valuesEnd']){
if(this['_valuesEnd'][_0x24967e]instanceof Array){
if(0x0===this['_valuesEnd'][_0x24967e]['length'])continue;
this['_valuesEnd'][_0x24967e]=[this['_object'][_0x24967e]]['concat'](this['_valuesEnd'][_0x24967e]);

}void 0x0!==this['_object'][_0x24967e]&&(this['_valuesStart'][_0x24967e]=this['_object'][_0x24967e],!0x1===this['_valuesStart'][_0x24967e]instanceof Array&&(this['_valuesStart'][_0x24967e]*=0x1),this['_valuesStartRepeat'][_0x24967e]=this['_valuesStart'][_0x24967e]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x122c5d=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x122c5d,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x13ca5f=0x0,_0x49eb9f=this['_chainedTweens']['length'];
_0x13ca5f<_0x49eb9f;
_0x13ca5f++)this['_chainedTweens'][_0x13ca5f]['stop']();

},'delay':function(_0x2e7b0e){
return this['_delayTime']=_0x2e7b0e,this;

},'repeat':function(_0xae9f){
return this['_repeat']=_0xae9f,this;

},'repeatDelay':function(_0x222516){
return this['_repeatDelayTime']=_0x222516,this;

},'yoyo':function(_0x46af10){
return this['_yoyo']=_0x46af10,this;

},'easing':function(_0x314c21){
return this['_easingFunction']=_0x314c21,this;

},'interpolation':function(_0x21bee6){
return this['_interpolationFunction']=_0x21bee6,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x5c35ac){
return this['_onStartCallback']=_0x5c35ac,this;

},'onUpdate':function(_0x1233e9){
return this['_onUpdateCallback']=_0x1233e9,this;

},'onComplete':function(_0x4c8819){
return this['_onCompleteCallback']=_0x4c8819,this;

},'onStop':function(_0x5a1c79){
return this['_onStopCallback']=_0x5a1c79,this;

},'onPause':function(_0x29a1b0){
return this['_onPauseCallback']=_0x29a1b0,this;

},'onResume':function(_0x2aa81a){
return this['_onResumeCallback']=_0x2aa81a,this;

},'update':function(_0x508ee9){
var _0x206f29,_0x176357,_0x56bf6c;
if(_0x508ee9<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x176357=(_0x508ee9-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x176357=0x1<_0x176357?0x1:_0x176357,_0x56bf6c=this['_easingFunction'](_0x176357);
for(_0x206f29 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x206f29]){
var _0x31d095=this['_valuesStart'][_0x206f29]||0x0,_0x18dc46=this['_valuesEnd'][_0x206f29];
_0x18dc46 instanceof Array?this['_object'][_0x206f29]=this['_interpolationFunction'](_0x18dc46,_0x56bf6c):('string'===typeof _0x18dc46&&(_0x18dc46='+'===_0x18dc46['charAt'](0x0)||'-'===_0x18dc46['charAt'](0x0)?_0x31d095+parseFloat(_0x18dc46):parseFloat(_0x18dc46)),'number'===typeof _0x18dc46&&(this['_object'][_0x206f29]=_0x31d095+(_0x18dc46-_0x31d095)*_0x56bf6c));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x56bf6c);
if(0x1===_0x176357){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x206f29 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x206f29]&&(this['_valuesStartRepeat'][_0x206f29]=_valuesStartRepeat[_0x206f29]+parseFloat(_valuesEnd[_0x206f29])),this['_yoyo']&&(_0x176357=this['_valuesStartRepeat'][_0x206f29],this['_valuesStartRepeat'][_0x206f29]=this['_valuesEnd'][_0x206f29],this['_valuesEnd'][_0x206f29]=_0x176357),this['_valuesStart'][_0x206f29]=this['_valuesStartRepeat'][_0x206f29];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x508ee9+this['_repeatDelayTime']:_0x508ee9+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x508ee9=0x0;
for(_0x206f29=this['_chainedTweens']['length'];
_0x508ee9<_0x206f29;
_0x508ee9++)this['_chainedTweens'][_0x508ee9]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x10ecb4=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x2ca632,_0x3d7c2b){
var _0x3bdce1=_0x2ca632['length']-0x1,_0x22ccd9=_0x3bdce1*_0x3d7c2b,_0x223403=Math['floor'](_0x22ccd9),_0x423764=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x3d7c2b?_0x423764(_0x2ca632[0x0],_0x2ca632[0x1],_0x22ccd9):0x1<_0x3d7c2b?_0x423764(_0x2ca632[_0x3bdce1],_0x2ca632[_0x3bdce1-0x1],_0x3bdce1-_0x22ccd9):_0x423764(_0x2ca632[_0x223403],_0x2ca632[_0x223403+0x1>_0x3bdce1?_0x3bdce1:_0x223403+0x1],_0x22ccd9-_0x223403);

},'Bezier':function(_0x56fe89,_0x1b7137){
for(var _0x109744=0x0,_0x14fb44=_0x56fe89['length']-0x1,_0x4227a4=Math['pow'],_0x4d3902=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x1ef6b6=0x0;
_0x1ef6b6<=_0x14fb44;
_0x1ef6b6++)_0x109744+=_0x4227a4(0x1-_0x1b7137,_0x14fb44-_0x1ef6b6)*_0x4227a4(_0x1b7137,_0x1ef6b6)*_0x56fe89[_0x1ef6b6]*_0x4d3902(_0x14fb44,_0x1ef6b6);
return _0x109744;

},'CatmullRom':function(_0x5bed0d,_0x4baa31){
var _0x344b55=_0x5bed0d['length']-0x1,_0x3424d9=_0x344b55*_0x4baa31,_0x50b085=Math['floor'](_0x3424d9),_0x4d56b1=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x5bed0d[0x0]===_0x5bed0d[_0x344b55]?(0x0>_0x4baa31&&(_0x50b085=Math['floor'](_0x3424d9=_0x344b55*(0x1+_0x4baa31))),_0x4d56b1(_0x5bed0d[(_0x50b085-0x1+_0x344b55)%_0x344b55],_0x5bed0d[_0x50b085],_0x5bed0d[(_0x50b085+0x1)%_0x344b55],_0x5bed0d[(_0x50b085+0x2)%_0x344b55],_0x3424d9-_0x50b085)):0x0>_0x4baa31?_0x5bed0d[0x0]-(_0x4d56b1(_0x5bed0d[0x0],_0x5bed0d[0x0],_0x5bed0d[0x1],_0x5bed0d[0x1],-_0x3424d9)-_0x5bed0d[0x0]):0x1<_0x4baa31?_0x5bed0d[_0x344b55]-(_0x4d56b1(_0x5bed0d[_0x344b55],_0x5bed0d[_0x344b55],_0x5bed0d[_0x344b55-0x1],_0x5bed0d[_0x344b55-0x1],_0x3424d9-_0x344b55)-_0x5bed0d[_0x344b55]):_0x4d56b1(_0x5bed0d[_0x50b085?_0x50b085-0x1:0x0],_0x5bed0d[_0x50b085],_0x5bed0d[_0x344b55<_0x50b085+0x1?_0x344b55:_0x50b085+0x1],_0x5bed0d[_0x344b55<_0x50b085+0x2?_0x344b55:_0x50b085+0x2],_0x3424d9-_0x50b085);

},'Utils':{
'Linear':function(_0x32c79f,_0x47d099,_0x4b2a58){
return(_0x47d099-_0x32c79f)*_0x4b2a58+_0x32c79f;

},'Bernstein':function(_0xc53cf5,_0x10fce7){
var _0x5e2bea=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x5e2bea(_0xc53cf5)/_0x5e2bea(_0x10fce7)/_0x5e2bea(_0xc53cf5-_0x10fce7);

},'Factorial':function(_0x5f71b2){
var _0x3f580e=0x1;
if(_0x10ecb4[_0x5f71b2])return _0x10ecb4[_0x5f71b2];
for(var _0x511331=_0x5f71b2;
0x1<_0x511331;
_0x511331--)_0x3f580e*=_0x511331;
return _0x10ecb4[_0x5f71b2]=_0x3f580e;

},'CatmullRom':function(_0x4cf25c,_0x218fd1,_0x4bf6e6,_0x4917c2,_0x4ec06b){
_0x4cf25c=0.5*(_0x4bf6e6-_0x4cf25c),_0x4917c2=0.5*(_0x4917c2-_0x218fd1);
var _0x17a23e=_0x4ec06b*_0x4ec06b;
return(0x2*_0x218fd1-0x2*_0x4bf6e6+_0x4cf25c+_0x4917c2)*_0x4ec06b*_0x17a23e+(-0x3*_0x218fd1+0x3*_0x4bf6e6-0x2*_0x4cf25c-_0x4917c2)*_0x17a23e+_0x4cf25c*_0x4ec06b+_0x218fd1;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x15cd2d=getQueryVariable('webview');
if(_0x15cd2d)switch(_0x15cd2d){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x15cd2d=getQueryVariable('debug'))switch(_0x15cd2d){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x3b49e9,_0x2ebe24){
this['game']=_0x3b49e9,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x2ebe24);

},'loadLevel':function(_0x26f270){
for(var _0x196e61 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x5b3d64=ig['domHandler']['getElementById']('#'+_0x196e61);
ig['domHandler']['hide'](_0x5b3d64);

}return this['currentLevel']=_0x26f270,this['game']['loadLevel'](this['levels'][_0x26f270]),!0x0;

},'loadLevelWithoutEntities':function(_0x1f04a3){
return this['currentLevel']=_0x1f04a3,this['game']['loadLevelWithoutEntities'](this['levels'][_0x1f04a3]),!0x0;

},'append':function(_0x2c451a){
return newLevels=[],'object'===typeof _0x2c451a?(_0x2c451a['constructor']===[]['constructor']?newLevels=_0x2c451a:newLevels[0x0]=_0x2c451a,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4a6dc1){
var _0x528980=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4a6dc1&&(_0x528980=i);
return 0x0<=_0x528980?this['loadLevel'](_0x528980):!0x1;

},'firstLevel':function(){
return this['loadLevel'](0x0);

},'lastLevel':function(){
return this['loadLevel'](this['levels']['length']-0x1);

},'reloadLevel':function(){
return this['loadLevel'](this['currentLevel']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.impact-storage')['requires']('impact.game')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x2a188c){
return null!==this['get'](_0x2a188c);

},'initUnset':function(_0x4a4b8c,_0xf0fa34){
null===this['get'](_0x4a4b8c)&&this['set'](_0x4a4b8c,_0xf0fa34);

},'get':function(_0x572be2){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x572be2));

}catch(_0x30322a){
return window['localStorage']['getItem'](_0x572be2);

}
},'getInt':function(_0x32279d){
return~~this['get'](_0x32279d);

},'getFloat':function(_0x1b1527){
return parseFloat(this['get'](_0x1b1527));

},'getBool':function(_0x13b6ae){
return!!this['get'](_0x13b6ae);

},'key':function(_0xff2460){
return this['isCapable']()?window['localStorage']['key'](_0xff2460):null;

},'set':function(_0x288d48,_0x22f047){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x288d48,JSON['stringify'](_0x22f047));

}catch(_0xcf7831){
console['log'](_0xcf7831);

}
},'setHighest':function(_0x9b015,_0x30eb3e){
_0x30eb3e>this['getFloat'](_0x9b015)&&this['set'](_0x9b015,_0x30eb3e);

},'remove':function(_0x19ae12){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x19ae12);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x34f425){

}
},'requestFullscreen':function(){
var _0x4f6310=document['documentElement'];
_0x4f6310['requestFullscreen']?_0x4f6310['requestFullscreen']():_0x4f6310['webkitRequestFullscreen']?_0x4f6310['webkitRequestFullscreen']():_0x4f6310['mozRequestFullScreen']?_0x4f6310['mozRequestFullScreen']():_0x4f6310['msRequestFullscreen']?_0x4f6310['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x502fcc){
var _0x1edc92=ig['Fullscreen']['divs'],_0x3952ec;
for(_0x3952ec in _0x1edc92)_0x1edc92=ig['domHandler']['getElementById']('#'+_0x3952ec),ig['domHandler']['hide'](_0x1edc92);
return this['parent'](_0x502fcc);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x3e253a=ig['Fullscreen']['divs'],_0x5b3104;
for(_0x5b3104 in _0x3e253a){
var _0x1d91f7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x348875=ig['domHandler']['getElementById']('#'+_0x5b3104),_0x4ee2a7=_0x3e253a[_0x5b3104]['entity_pos_x'],_0x352415=_0x3e253a[_0x5b3104]['entity_pos_y'],_0x435da9=_0x3e253a[_0x5b3104]['width'],_0x579dcc=_0x3e253a[_0x5b3104]['height'],_0x56c8ce=ig['domHandler']['getElementById']('#canvas'),_0x20c523=ig['domHandler']['getOffsets'](_0x56c8ce);
ig['ua']['mobile']?(_0x56c8ce=_0x20c523['left'],_0x20c523=_0x20c523['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4ee2a7=Math['floor'](_0x56c8ce+_0x4ee2a7*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x352415=Math['floor'](_0x20c523+_0x352415*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x435da9=Math['floor'](_0x435da9*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x579dcc=Math['floor'](_0x579dcc*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4ee2a7=Math['floor'](_0x4ee2a7*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x352415=Math['floor'](_0x352415*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x435da9=Math['floor'](_0x435da9*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x579dcc=Math['floor'](_0x579dcc*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x56c8ce=_0x20c523['left'],_0x20c523=_0x20c523['top'],_0x4ee2a7=Math['floor'](_0x56c8ce+_0x4ee2a7*_0x1d91f7)+'px',_0x352415=Math['floor'](_0x20c523+_0x352415*_0x1d91f7)+'px',_0x435da9=Math['floor'](_0x435da9*_0x1d91f7)+'px',_0x579dcc=Math['floor'](_0x579dcc*_0x1d91f7)+'px'),ig['domHandler']['css'](_0x348875,{
'float':'left','position':'absolute','left':_0x4ee2a7,'top':_0x352415,'width':_0x435da9,'height':_0x579dcc,'z-index':0x3
}),_0x3e253a[_0x5b3104]['font-size']&&ig['domHandler']['css'](_0x348875,{
'font-size':_0x3e253a[_0x5b3104]['font-size']*_0x1d91f7+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3af6f0,_0x1eba8b,_0x5e5a1b){
this['parent'](_0x3af6f0,_0x1eba8b,_0x5e5a1b),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent'](),console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x3f16d2=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x3f16d2?(ig['domHandler']['show'](_0x3f16d2),ig['domHandler']['attr'](_0x3f16d2,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x1840fe,_0x30860a){
_0x1840fe=this['pos']['x'],_0x30860a=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x1840fe&&this['prevPos']['y']===_0x30860a)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x1840fe,this['prevPos']['y']=_0x30860a);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x4357f9=this['identifier'],_0xbd2286=this['invisImagePath'],_0x2e91e1=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x2e91e1,'id',_0x4357f9),ig['domHandler']['attr'](_0x2e91e1,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x40737b=ig['domHandler']['create']('a'),_0x40947f=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x40947f,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x40947f,'src',_0xbd2286),_0xbd2286=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x2e542f=ig['domHandler']['getElementById']('#canvas'),_0x2e542f=ig['domHandler']['getOffsets'](_0x2e542f),_0x38accd=_0x2e542f['left'],_0x3565f3=_0x2e542f['top'];
console['log'](_0x2e542f['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2e542f=Math['floor'](_0x38accd+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3565f3=Math['floor'](_0x3565f3+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x38accd=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xbd2286=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2e542f=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3565f3=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x38accd=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xbd2286=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x2e542f=ig['domHandler']['getElementById']('#canvas'),_0x2e542f=ig['domHandler']['getOffsets'](_0x2e542f),_0x38accd=_0x2e542f['left'],_0x3565f3=_0x2e542f['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x2e542f=Math['floor'](_0x38accd+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3565f3=Math['floor'](_0x3565f3+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x38accd=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xbd2286=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x2e542f=Math['floor'](_0x38accd+this['pos']['x']*_0xbd2286)+'px',_0x3565f3=Math['floor'](_0x3565f3+this['pos']['y']*_0xbd2286)+'px',_0x38accd=Math['floor'](this['size']['x']*_0xbd2286)+'px',_0xbd2286=Math['floor'](this['size']['y']*_0xbd2286)+'px');
ig['domHandler']['css'](_0x2e91e1,{
'float':'left','position':'absolute','left':_0x2e542f,'top':_0x3565f3,'width':_0x38accd,'height':_0xbd2286,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x2e91e1,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x40737b,_0x40947f),ig['domHandler']['appendChild'](_0x2e91e1,_0x40737b),ig['domHandler']['appendToBody'](_0x2e91e1),ig['Fullscreen']['divs'][_0x4357f9]={

},ig['Fullscreen']['divs'][_0x4357f9]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x4357f9]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x4357f9]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x4357f9]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.draw-round-rectangle')['defines'](function(){
CanvasRenderingContext2D['prototype']['roundRect']=function(_0x3e8616,_0x57ee63,_0x3c9cdc,_0x3d65db,_0x2647be,_0xfc972d,_0x3125be){
'undefined'==typeof _0x3125be&&(_0x3125be=!0x0),'undefined'===typeof _0x2647be&&(_0x2647be=0x5),this['beginPath'](),this['moveTo'](_0x3e8616+_0x2647be,_0x57ee63),this['lineTo'](_0x3e8616+_0x3c9cdc-_0x2647be,_0x57ee63),this['quadraticCurveTo'](_0x3e8616+_0x3c9cdc,_0x57ee63,_0x3e8616+_0x3c9cdc,_0x57ee63+_0x2647be),this['lineTo'](_0x3e8616+_0x3c9cdc,_0x57ee63+_0x3d65db-_0x2647be),this['quadraticCurveTo'](_0x3e8616+_0x3c9cdc,_0x57ee63+_0x3d65db,_0x3e8616+_0x3c9cdc-_0x2647be,_0x57ee63+_0x3d65db),this['lineTo'](_0x3e8616+_0x2647be,_0x57ee63+_0x3d65db),this['quadraticCurveTo'](_0x3e8616,_0x57ee63+_0x3d65db,_0x3e8616,_0x57ee63+_0x3d65db-_0x2647be),this['lineTo'](_0x3e8616,_0x57ee63+_0x2647be),this['quadraticCurveTo'](_0x3e8616,_0x57ee63,_0x3e8616+_0x2647be,_0x57ee63),this['closePath'](),_0x3125be&&this['stroke'](),_0xfc972d&&this['fill']();

};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x51f86d,_0x548d6f,_0xbb5248){
switch(_0xbb5248){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x51f86d,_0x548d6f);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x51f86d,_0x548d6f);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x51f86d,_0x548d6f);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x51f86d,_0x548d6f);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x51f86d,_0x548d6f);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x51f86d,_0x548d6f);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x51f86d,_0x548d6f);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x51f86d,_0x548d6f);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x51f86d,_0x548d6f);
default:return this['toAnchorDefault'](_0x51f86d,_0x548d6f);

}
},'toAnchorDefault':function(_0x4206e5,_0x56fb18){
return{
'x':_0x4206e5+(this['width']-this['originalWidth'])/0x2,'y':_0x56fb18+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x1777da,_0x40eb55){
return{
'x':_0x1777da+this['halfWidth'],'y':_0x40eb55+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x17eee8,_0x357536){
return{
'x':_0x17eee8,'y':_0x357536+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x36616d,_0x57aaf5){
return{
'x':_0x36616d+this['halfWidth'],'y':_0x57aaf5
};

},'toAnchorRightMiddle':function(_0x5a20d8,_0x3de7e8){
return{
'x':_0x5a20d8+this['width'],'y':_0x3de7e8+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x250d21,_0x345fc5){
return{
'x':_0x250d21+this['halfWidth'],'y':_0x345fc5+this['height']
};

},'toAnchorTopLeft':function(_0x1d83de,_0x3a38ca){
return{
'x':_0x1d83de,'y':_0x3a38ca
};

},'toAnchorBottomLeft':function(_0x763096,_0x25814d){
return{
'x':_0x763096,'y':_0x25814d+this['height']
};

},'toAnchorTopRight':function(_0x3782ec,_0x315b5f){
return{
'x':_0x3782ec+this['width'],'y':_0x315b5f
};

},'toAnchorBottomRight':function(_0x36fb11,_0x25d97c){
return{
'x':_0x36fb11+this['width'],'y':_0x25d97c+this['height']
};

},'fromPos':function(){

},'fromPosDefault':function(){

},'fromPosCenterMiddle':function(){

},'fromPosLeftMiddle':function(){

},'fromPosTopCenter':function(){

},'fromPosRightMiddle':function(){

},'fromPosBottomCenter':function(){

},'fromPosTopLeft':function(){

},'fromPosBottomLeft':function(){

},'fromPosTopRight':function(){

},'fromPosBottomRight':function(){

},'drawScaledImage':function(_0x4428fd,_0x2462b3,_0x453c6c,_0x306b49,_0x3c2097,_0x138af5,_0x2c757d){
_0x138af5||(_0x138af5=0x0),_0x2c757d||(_0x2c757d=0x0);
var _0x3754c7=ig['system']['context'];
_0x3754c7['save'](),_0x3754c7['translate'](_0x2462b3,_0x453c6c),(0x1!=_0x306b49||0x1!=_0x3c2097)&&_0x3754c7['scale'](_0x306b49,_0x3c2097),_0x4428fd['draw'](-_0x4428fd['width']*_0x138af5,-_0x4428fd['height']*_0x2c757d),_0x3754c7['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0xcc5aa6=window['innerWidth'],_0x590908=window['innerHeight'],_0x595932=_0xcc5aa6/_0x590908,_0x2ae22f=this['originalResolution']['x']/this['originalResolution']['y'],_0x3bf9e7=0x0,_0xc1109b=0x0;
this['windowSize']=new Vector2(_0xcc5aa6,_0x590908),_0x595932<_0x2ae22f?(_0x3bf9e7=this['originalResolution']['x'],_0xc1109b=_0x3bf9e7/_0x595932,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0xc1109b/this['originalResolution']['y']):(_0xc1109b=this['originalResolution']['y'],_0x3bf9e7=_0xc1109b*_0x595932,ig['responsive']['scaleX']=_0x3bf9e7/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0xcc5aa6/_0x3bf9e7,_0x590908/_0xc1109b),this['desktop']['actualResolution']=new Vector2(_0x3bf9e7,_0xc1109b),this['mobile']['actualResolution']=new Vector2(_0x3bf9e7,_0xc1109b),this['desktop']['actualSize']=new Vector2(_0xcc5aa6,_0x590908),this['mobile']['actualSize']=new Vector2(_0xcc5aa6,_0x590908),ig['responsive']['width']=_0x3bf9e7,ig['responsive']['height']=_0xc1109b,ig['responsive']['halfWidth']=_0x3bf9e7/0x2,ig['responsive']['halfHeight']=_0xc1109b/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x7ee11=0x0;
_0x7ee11<this['coreDivsToResize']['length'];
_0x7ee11++){
var _0x3b4014=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x7ee11]),_0xc92213=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x2021a1=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0xc92213&&(_0xc92213=0x0),0x0>_0x2021a1&&(_0x2021a1=0x0),ig['domHandler']['resizeOffset'](_0x3b4014,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xc92213,_0x2021a1);

}for(var _0x3e3c70 in this['adsToResize'])_0x7ee11=ig['domHandler']['getElementById']('#'+_0x3e3c70),_0x3b4014=ig['domHandler']['getElementById']('#'+_0x3e3c70+'-Box'),_0xc92213=(window['innerWidth']-this['adsToResize'][_0x3e3c70]['box-width'])/0x2+'px',_0x2021a1=(window['innerHeight']-this['adsToResize'][_0x3e3c70]['box-height'])/0x2+'px',_0x7ee11&&ig['domHandler']['css'](_0x7ee11,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3b4014&&ig['domHandler']['css'](_0x3b4014,{
'left':_0xc92213,'top':_0x2021a1
});
_0x7ee11=ig['domHandler']['getElementById']('#canvas'),_0x3b4014=ig['domHandler']['getOffsets'](_0x7ee11),_0x7ee11=_0x3b4014['left'],_0x3b4014=_0x3b4014['top'],_0xc92213=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x3e3c70 in this['dynamicClickableEntityDivs'])_0x2021a1=ig['domHandler']['getElementById']('#'+_0x3e3c70),ig['domHandler']['css'](_0x2021a1,{
'float':'left','position':'absolute','left':Math['floor'](_0x7ee11+this['dynamicClickableEntityDivs'][_0x3e3c70]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x3b4014+this['dynamicClickableEntityDivs'][_0x3e3c70]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x3e3c70]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x3e3c70]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x3e3c70]['font-size']&&ig['domHandler']['css'](_0x2021a1,{
'font-size':this['dynamicClickableEntityDivs'][_0x3e3c70]['font-size']*_0xc92213+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x4d6b21=window['innerWidth'],_0xd5513c=window['innerHeight'],_0x60dee0=_0x4d6b21/_0xd5513c,_0x2f11d0=ig['responsive']['originalWidth'],_0x17bb46=ig['responsive']['originalHeight'],_0x4e7f96=_0x2f11d0/_0x17bb46,_0x1b9749=Math['max'](_0x2f11d0,_0x17bb46);
ig['ua']['mobile']&&(_0x1b9749=0x280),minSize=Math['min'](_0x2f11d0,_0x17bb46),_0x60dee0>_0x4e7f96?(_0xd5513c>_0x17bb46&&(_0xd5513c=_0x17bb46),_0x4d6b21=Math['floor'](window['innerWidth']/window['innerHeight']*_0xd5513c),_0x4d6b21>_0x1b9749&&(_0x4d6b21=_0x1b9749),_0xd5513c=Math['floor'](window['innerHeight']/window['innerWidth']*_0x4d6b21)):(_0x4d6b21>_0x2f11d0&&(_0x4d6b21=_0x2f11d0),_0xd5513c=Math['floor'](window['innerHeight']/window['innerWidth']*_0x4d6b21),_0xd5513c>_0x1b9749&&(_0xd5513c=_0x1b9749),_0x4d6b21=Math['floor'](window['innerWidth']/window['innerHeight']*_0xd5513c)),_0x2f11d0=_0x60dee0=0x1,window['innerWidth']>_0x1b9749&&(_0x60dee0=window['innerWidth']/_0x1b9749),window['innerHeight']>_0x1b9749&&(_0x2f11d0=window['innerHeight']/_0x1b9749),wgl['system']['engine']['setSize'](_0x4d6b21,_0xd5513c),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x60dee0,_0x2f11d0)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x1b9749&&(ig['gameScene']['zoomFactor']=_0x1b9749/minSize),ig['wglW']=_0x4d6b21,ig['wglH']=_0xd5513c,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x46a905,_0x7fe9bc,_0x36d8e9){
this['parent'](_0x46a905,_0x7fe9bc,_0x36d8e9),!this['anchorType']&&!_0x36d8e9['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x46a905,this['anchoredPositionY']=_0x7fe9bc;

},'setAnchoredPosition':function(_0x266746,_0x4ca96e,_0x54b5c4){
_0x54b5c4||(_0x54b5c4='default'),this['anchorType']=_0x54b5c4,this['anchoredPositionX']=_0x266746,this['anchoredPositionY']=_0x4ca96e;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x31ae08=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x31ae08['x'],this['pos']['y']=_0x31ae08['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-anchor-pivot')['requires']('impact.entity','plugins.responsive.responsive-plugin')['defines'](function(){
ig['Entity']['inject']({
'anchorPivot':{
'x':0x0,'y':0x0
},'anchoredOffsetX':0x0,'anchoredOffsetY':0x0,'maxPortraitAnchorScale':0x2,'init':function(_0x940e68,_0x592e04,_0x37204e){
this['parent'](_0x940e68,_0x592e04,_0x37204e),this['refreshAnchoredPosition']();

},'update':function(){
this['parent'](),this['refreshAnchoredPosition']();

},'refreshAnchoredPosition':function(){
if(''!=this['anchorType']&&'none'!=this['anchorType']){
if(this['portraitScaling'])var _0x34282f=Math['min'](ig['game']['portraitEntityScale'],this['maxPortraitAnchorScale']),_0x34282f=ig['responsive']['toAnchor']((this['anchoredPositionX']+this['anchoredOffsetX'])*_0x34282f-this['size']['x']*this['anchorPivot']['x'],(this['anchoredPositionY']+this['anchoredOffsetY'])*_0x34282f-this['size']['y']*this['anchorPivot']['y'],this['anchorType']);
else _0x34282f=ig['responsive']['toAnchor'](this['anchoredPositionX']-this['size']['x']*this['anchorPivot']['x']+this['anchoredOffsetX'],this['anchoredPositionY']-this['size']['y']*this['anchorPivot']['y']+this['anchoredOffsetY'],this['anchorType']);
this['pos']['x']=_0x34282f['x'],this['pos']['y']=_0x34282f['y'];

}
}
});

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'autoUpdateScale':!0x1,'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x50b7a7,_0x2d543c,_0x33bff9){
this['parent'](_0x50b7a7,_0x2d543c,_0x33bff9),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x50b7a7=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x2d543c=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x50b7a7['chain'](_0x2d543c),_0x50b7a7['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x328ec5){
for(k in dynamicClickableEntityDivs)if(k==_0x328ec5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2dc155,_0x359b3b,_0x4e48e6){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2dc155)?(ig['game']['showOverlay']([_0x2dc155]),$('#'+_0x2dc155)['find']('[href]')['attr']('href',_0x359b3b)):this['createClickableOutboundLayer'](_0x2dc155,_0x359b3b,'media/graphics/misc/invisible.png',_0x4e48e6));

},'createClickableOutboundLayer':function(_0x305f28,_0x3a7470,_0x437719,_0x45758d){
var _0x891188=ig['$new']('div');
_0x891188['id']=_0x305f28,document['body']['appendChild'](_0x891188),_0x891188=$('#'+_0x891188['id']),_0x891188['css']('float','left'),_0x891188['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x1e8f96=window['innerHeight']/mobileHeight,_0x5ae649=window['innerWidth']/mobileWidth;
_0x891188['css']('left',this['pos']['x']*_0x5ae649),_0x891188['css']('top',this['pos']['y']*_0x1e8f96),_0x891188['css']('width',this['size']['x']*_0x5ae649),_0x891188['css']('height',this['size']['y']*_0x1e8f96);

}else _0x1e8f96=w/0x2-destW/0x2,_0x5ae649=h/0x2-destH/0x2,console['log'](_0x1e8f96,_0x5ae649),_0x891188['css']('left',_0x1e8f96+this['pos']['x']*multiplier),_0x891188['css']('top',_0x5ae649+this['pos']['y']*multiplier),_0x891188['css']('width',this['size']['x']*multiplier),_0x891188['css']('height',this['size']['y']*multiplier);
_0x45758d?_0x891188['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x3a7470+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x437719+'\x27></a>'):_0x891188['html']('<a\x20href=\x27'+_0x3a7470+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x437719+'\x27></a>'),dynamicClickableEntityDivs[_0x305f28]={

},dynamicClickableEntityDivs[_0x305f28]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x305f28]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x305f28]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x305f28]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'zIndex':0xa,'anchorPivot':{
'x':0.5,'y':0.5
},'ignorePause':!0x0,'ignoreCameraDraw':!0x0,'isClicked':!0x1,'isLocked':!0x1,'corner':0x0,'alpha':0x1,'color':null,'normalColor':null,'hoverColor':null,'clickColor':null,'strokeColor':'#000000','strokeThickness':0x0,'label':!0x1,'labelOffset':{
'x':0x0,'y':0x0
},'labelStrokeColor':'#000000','labelStrokeThickness':0x0,'font':'poppins-light','fontColor':'#000000','fontSize':0x1e,'baseScale':0x1,'hoverScale':1.05,'clickScale':0.95,'clickSound':'button','init':function(_0x5c910d,_0x1d7361,_0x5ef6b2){
this['parent'](_0x5c910d,_0x1d7361,_0x5ef6b2),_0x5ef6b2['anchorType']&&(this['setAnchoredPosition'](_0x5c910d,_0x1d7361,_0x5ef6b2['anchorType']),this['refreshAnchoredPosition']()),this['animations']&&(_0x5c910d=this['animations'],_0x5c910d['normal']&&(this['anims']['normal']=new ig['Animation'](_0x5c910d['normal']['animSheet'],_0x5c910d['normal']['frameTime'],_0x5c910d['normal']['sequence'],_0x5c910d['normal']['stop']),this['currentAnim']=this['anims']['normal']),_0x5c910d['hover']&&(this['anims']['hover']=new ig['Animation'](_0x5c910d['hover']['animSheet'],_0x5c910d['hover']['frameTime'],_0x5c910d['hover']['sequence'],_0x5c910d['hover']['stop'])),_0x5c910d['clicked']&&(this['anims']['clicked']=new ig['Animation'](_0x5c910d['clicked']['animSheet'],_0x5c910d['clicked']['frameTime'],_0x5c910d['clicked']['sequence'],_0x5c910d['clicked']['stop']))),this['color']=this['normalColor'];

},'draw':function(){
this['parent']();
var _0x1ee0db=ig['system']['context'];
_0x1ee0db['save'](),_0x1ee0db['globalAlpha']=this['currentAnim']?this['currentAnim']['alpha']:this['alpha'];
if(this['color']){
_0x1ee0db['fillStyle']=this['color'];
var _0x32c4e9=0x0<this['strokeThickness'];
_0x32c4e9&&(_0x1ee0db['strokeStyle']=this['strokeColor'],_0x1ee0db['lineWidth']=this['strokeThickness']),0x0<this['corner']?_0x1ee0db['roundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y'],this['corner'],!0x0,_0x32c4e9):(_0x32c4e9&&_0x1ee0db['strokeRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x1ee0db['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));

}this['label']&&(_0x1ee0db['font']=this['fontSize']*this['_scale']['y']+'px\x20'+this['font'],_0x1ee0db['fillStyle']=this['fontColor'],_0x1ee0db['textAlign']='center',_0x1ee0db['textBaseline']='middle',0x0<this['labelStrokeThickness']&&(_0x1ee0db['lineWidth']=this['labelStrokeThickness'],_0x1ee0db['strokeStyle']=this['labelStrokeColor'],_0x1ee0db['strokeText'](this['label'],this['pos']['x']+0.5*this['size']['x']+this['labelOffset']['x'],this['pos']['y']+0.5*this['size']['y']+this['labelOffset']['y'])),_0x1ee0db['fillText'](this['label'],this['pos']['x']+0.5*this['size']['x']+this['labelOffset']['x'],this['pos']['y']+0.5*this['size']['y']+this['labelOffset']['y'])),_0x1ee0db['restore']();

},'clicked':function(){
if(!this['isLocked']){
this['isClicked']=!0x0,this['anims']['clicked']&&(this['currentAnim']=this['anims']['clicked']['rewind']()),this['clickColor']&&(this['color']=this['clickColor']);
var _0x487aff=this['baseScale']*this['clickScale'];
this['setScale'](_0x487aff,_0x487aff),this['onClicked'](),this['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['clickSound']);

}
},'clicking':function(){

},'released':function(){
if(this['isClicked'])this['onReleased']();
this['isClicked']=!0x1,this['over']();

},'releasedOutside':function(){
this['isClicked']=!0x1;

},'onClicked':function(){

},'onReleased':function(){

},'over':function(){
if(!this['isLocked']){
this['anims']['hover']&&(this['currentAnim']=this['anims']['hover']['rewind']()),this['hoverColor']&&(this['color']=this['hoverColor']);
var _0x4a61f5=this['baseScale']*this['hoverScale'];
this['setScale'](_0x4a61f5,_0x4a61f5);

}
},'leave':function(){
if(!this['isLocked']){
this['anims']['normal']&&this['currentAnim']!==this['anims']['normal']&&(this['currentAnim']=this['anims']['normal']['rewind']()),this['normalColor']&&(this['color']=this['normalColor']);
var _0x47b24d=this['baseScale'];
this['setScale'](_0x47b24d,_0x47b24d);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','id':'','link':'','disabledFunction':null,'init':function(_0x146356){
this['pos']=new Vector2(_0x146356['pos']['x'],_0x146356['pos']['y']),this['size']=new Vector2(_0x146356['size']['x'],_0x146356['size']['y']);
var _0x270ae0='more-games',_0xe14825='www.google.com',_0x18b1f3=!0x1;
_0x146356['div_layer_name']&&(_0x270ae0=_0x146356['div_layer_name']),_0x146356['link']&&(_0xe14825=_0x146356['link']),_0x146356['newWindow']&&(_0x18b1f3=_0x146356['newWindow']),this['id']=_0x270ae0,this['link']=_0xe14825,this['createClickableLayer'](_0x270ae0,_0xe14825,_0x18b1f3);

},'createClickableLayer':function(_0x1eeaf3,_0x507160,_0x56360f){
this['identifier']=_0x1eeaf3;
var _0x316bf5=ig['domHandler']['getElementById']('#'+_0x1eeaf3);
_0x316bf5?(ig['domHandler']['show'](_0x316bf5),ig['domHandler']['attr'](_0x316bf5,'href',_0x507160)):this['createClickableOutboundLayer'](_0x1eeaf3,_0x507160,this['invisImagePath'],_0x56360f);

},'update':function(_0x181713,_0x9af045){
this['pos']['x']==_0x181713&&this['pos']['y']==_0x9af045||(this['pos']['x']=_0x181713,this['pos']['y']=_0x9af045,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x1f55f7,_0xd80a10,_0x5b3b16,_0x9196c7){
var _0x41006e=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x41006e,'id',_0x1f55f7);
var _0x12d5b2=ig['domHandler']['create']('a');
ig['domHandler']['attr'](_0x12d5b2,'id',_0x1f55f7+'-a'),ig['domHandler']['addEvent'](_0x41006e,'mousedown',function(_0x2e1583){
_0x2e1583['preventDefault']();

}),_0x9196c7?(ig['domHandler']['attr'](_0x12d5b2,'href',_0xd80a10),ig['domHandler']['attr'](_0x12d5b2,'target','_blank')):ig['domHandler']['attr'](_0x12d5b2,'href',_0xd80a10),_0xd80a10=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0xd80a10,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0xd80a10,'src',_0x5b3b16),_0x5b3b16=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x9196c7=ig['domHandler']['getElementById']('#canvas'),_0x9196c7=ig['domHandler']['getOffsets'](_0x9196c7);
var _0x1ba35d=_0x9196c7['left'],_0x27cfca=_0x9196c7['top'];
console['log'](_0x9196c7['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x9196c7=Math['floor'](_0x1ba35d+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x27cfca=Math['floor'](_0x27cfca+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1ba35d=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5b3b16=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x9196c7=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x27cfca=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1ba35d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5b3b16=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x9196c7=ig['domHandler']['getElementById']('#canvas'),_0x9196c7=ig['domHandler']['getOffsets'](_0x9196c7),_0x1ba35d=_0x9196c7['left'],_0x27cfca=_0x9196c7['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x9196c7=Math['floor'](_0x1ba35d+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x27cfca=Math['floor'](_0x27cfca+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1ba35d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5b3b16=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x9196c7=Math['floor'](_0x1ba35d+this['pos']['x']*_0x5b3b16)+'px',_0x27cfca=Math['floor'](_0x27cfca+this['pos']['y']*_0x5b3b16)+'px',_0x1ba35d=Math['floor'](this['size']['x']*_0x5b3b16)+'px',_0x5b3b16=Math['floor'](this['size']['y']*_0x5b3b16)+'px');
ig['domHandler']['css'](_0x41006e,{
'float':'left','position':'absolute','left':_0x9196c7,'top':_0x27cfca,'width':_0x1ba35d,'height':_0x5b3b16,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x41006e,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x12d5b2,_0xd80a10),ig['domHandler']['appendChild'](_0x41006e,_0x12d5b2),ig['domHandler']['appendToBody'](_0x41006e),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f55f7]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f55f7]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f55f7]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f55f7]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x1f55f7]['entity_pos_y']=this['pos']['y'];

},'disabledAnchor':function(){
ig['domHandler']['getElementById']('#'+this['id']+'-a')[0x0]['style']['display']='none';

},'enabledAnchor':function(){
ig['domHandler']['getElementById']('#'+this['id']+'-a')[0x0]['style']['display']='block';

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x54f0d5,_0xcf3dc5,_0x3071f9){
this['parent'](_0x54f0d5,_0xcf3dc5,_0x3071f9);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x3071f9&&_0x3071f9['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x3071f9['div_layer_name']?_0x3071f9['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x2420d4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x2420d4);

},'hide':function(){
var _0x5be16c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x5be16c);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x2a00ab,_0x5244d0,_0x5bfedf){
this['parent'](_0x2a00ab,_0x5244d0,_0x5bfedf);
if(_0x5bfedf)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x2a00ab=_0x5bfedf['div_layer_name'],console['log']('settings.centralize:',_0x5bfedf['centralize']),_0x5bfedf['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x2a00ab='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x2a00ab,'centralize':centralize
});

}catch(_0x4640d3){
console['log'](_0x4640d3);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/game/btn-more-games.png',0xce,0xa4),'size':{
'x':0xce,'y':0xa4
},'zIndex':0x1,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','anchorPivot':{
'x':0.5,'y':0.5
},'init':function(_0x8c5ef1,_0x3d78cb,_0x592657){
this['parent'](_0x8c5ef1,_0x3d78cb,_0x592657),ig['global']['wm']||(this['div_layer_name']=_0x592657['div_layer_name']?_0x592657['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],this['setAnchoredPosition'](_0x8c5ef1,_0x3d78cb,this['anchorType']||'center'),_0x592657=ig['responsive']['toAnchor'](_0x8c5ef1,_0x3d78cb,this['anchorType']),this['pos']['x']=_0x592657['x'],this['pos']['y']=_0x592657['y'],this['_anchoredPositionX']=_0x8c5ef1,this['_anchoredPositionY']=_0x3d78cb,_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['size']['x']=this['size']['x'],this['clickableLayer']['size']['y']=this['size']['y'],this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'draw':function(){
this['parent']();

},'show':function(){
var _0x3b95e8=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3b95e8&&ig['domHandler']['show'](_0x3b95e8);

},'hide':function(){
var _0xb5275a=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xb5275a&&ig['domHandler']['hide'](_0xb5275a);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x6df2df){
this['objectArray']['push'](_0x6df2df);

},'clickObject':function(_0x2b9118){
this['isFirstPressed']&&'function'==typeof _0x2b9118['clicked']&&(_0x2b9118['clicked'](),this['addToClickedObjectList'](_0x2b9118)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x2b9118['clicking']&&_0x2b9118['clicking'](),this['isReleased']&&'function'==typeof _0x2b9118['released']&&(_0x2b9118['released'](),this['removeFromClickedObjectList'](_0x2b9118));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x5b0564=null,_0x23c28d=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x23c28d&&(_0x23c28d=this['objectArray'][a]['zIndex'],_0x5b0564=this['objectArray'][a]);
if(null!=_0x5b0564)null!=this['hoveringItem']?this['hoveringItem']!=_0x5b0564&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x5b0564['over']&&_0x5b0564['over']()):'function'==typeof _0x5b0564['over']&&_0x5b0564['over'](),this['hoveringItem']=_0x5b0564,this['clickObject'](_0x5b0564),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x5b0564=0x0;
_0x5b0564<this['clickedObjectList']['length'];
_0x5b0564++)_0x23c28d=this['clickedObjectList'][_0x5b0564],'function'==typeof _0x23c28d['releasedOutside']&&_0x23c28d['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x41bb4c){
this['clickedObjectList']['push'](_0x41bb4c);

},'removeFromClickedObjectList':function(_0x4e838d){
for(var _0x2c7a0b=[],_0x59cf7a=0x0;
_0x59cf7a<this['clickedObjectList']['length'];
_0x59cf7a++){
var _0x12f022=this['clickedObjectList'][_0x59cf7a];
_0x12f022!=_0x4e838d&&_0x2c7a0b['push'](_0x12f022);

}this['clickedObjectList']=_0x2c7a0b;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x1d1535,_0x4e00a3,_0x23ffbd){
this['parent'](_0x1d1535,_0x4e00a3,_0x23ffbd);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x300c45,_0x388094,_0x14b01e){
this['parent'](_0x300c45,_0x388094,_0x14b01e),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x201182){
for(k in dynamicClickableEntityDivs)if(k==_0x201182)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x42a4dc,_0x2a7766,_0xf43a4b){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x42a4dc)?(ig['game']['showOverlay']([_0x42a4dc]),$('#'+_0x42a4dc)['find']('[href]')['attr']('href',_0x2a7766)):this['createClickableOutboundLayer'](_0x42a4dc,_0x2a7766,'media/graphics/misc/invisible.png',_0xf43a4b));

},'createClickableOutboundLayer':function(_0x36bcc3,_0x35d09b,_0x5706b5,_0x399a19){
var _0x483754=ig['$new']('div');
_0x483754['id']=_0x36bcc3,document['body']['appendChild'](_0x483754),$('#'+_0x483754['id'])['css']('float','left'),$('#'+_0x483754['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x483754['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x483754['id'])['css']('position','absolute');
var _0x4b8d48=w/0x2-destW/0x2,_0x42e655=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x483754['id'])['css']('left',this['pos']['x']),$('#'+_0x483754['id'])['css']('top',this['pos']['y'])):($('#'+_0x483754['id'])['css']('left',_0x4b8d48+this['pos']['x']*multiplier),$('#'+_0x483754['id'])['css']('top',_0x42e655+this['pos']['y']*multiplier)),_0x399a19?$('#'+_0x483754['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x35d09b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5706b5+'\x27></a>'):$('#'+_0x483754['id'])['html']('<a\x20href=\x27'+_0x35d09b+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x5706b5+'\x27></a>'),dynamicClickableEntityDivs[_0x36bcc3]={

},dynamicClickableEntityDivs[_0x36bcc3]['width']=$('#'+_0x483754['id'])['width'](),dynamicClickableEntityDivs[_0x36bcc3]['height']=$('#'+_0x483754['id'])['height'](),dynamicClickableEntityDivs[_0x36bcc3]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x36bcc3]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x1f81a2=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x1f81a2['length'];
i++)_0x1f81a2[i]!=this&&(_0x1f81a2[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x421b09=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x421b09['length'];
i++)_0x421b09[i]!=this&&(_0x421b09[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x83d5c0,_0xf0b0aa,_0x3c7ddf){
this['parent'](_0x83d5c0,_0xf0b0aa,_0x3c7ddf),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=ig['system']['width']/0x2-2.2*logoSize,this['logoOriY']=ig['system']['height']/0x2,this['textOriX']=ig['system']['width']/0x2-1.378*logoSize,this['textOriY']=ig['system']['height']/0x2-0.5*logoSize,this['logoShield']['x']=ig['system']['width']/0x2,this['logoShield']['y']=ig['system']['height']/0x2,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=1.35*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
this['addLocalTweenTo'](this['logoShield'],{
'scaleX':0x2,'scaleY':0x2
},0.5,this['backOut']),this['addLocalTweenTo'](this['logoShield'],{
'alpha':0x1
},0.2,this['quadOut']),ig['soundHandler']['sfxPlayer']['play']('logosplash1'),this['addLocalDelayedCall'](0.4,function(){
this['addLocalTweenTo'](this['letterM'],{
'scaleX':0x2,'scaleY':0x2
},0.5,this['backOut']),this['addLocalTweenTo'](this['letterM'],{
'alpha':0x1
},0.2,this['quadOut']),ig['soundHandler']['sfxPlayer']['play']('logosplash1'),this['addLocalDelayedCall'](0.2,function(){
ig['soundHandler']['sfxPlayer']['play']('logosplash2');

}['bind'](this)),this['addLocalDelayedCall'](0.6,function(){
this['addLocalTweenTo'](this['logoShield'],{
'scaleX':0x1,'scaleY':0x1
},0.4,this['quartOut']),this['addLocalTweenTo'](this['logoShield'],{
'x':this['logoOriX'],'y':this['logoOriY']
},0.4,this['quadOut']),this['addLocalTweenTo'](this['letterM'],{
'scaleX':0x1,'scaleY':0x1
},0.4,this['quartOut']),this['addLocalTweenTo'](this['letterM'],{
'x':this['logoOriX'],'y':this['logoOriY']
},0.4,this['quadOut']),this['addLocalTweenTo'](this['text'],{
'x':this['textOriX']
},0.8,this['backOut']),this['addLocalDelayedCall'](0x2,function(){
this['addLocalTweenTo'](this['logoShield'],{
'alpha':0x0
},0.6,this['quadOut']),this['addLocalTweenTo'](this['text'],{
'alpha':0x0
},0.6,this['quadOut']),this['addLocalDelayedCall'](1.3,function(){
ig['game']['director']['nextLevel']();

}['bind'](this));

}['bind'](this));

}['bind'](this));

}['bind'](this));

}['bind'](this));

},'addObject':function(_0x3bb475,_0x55064d,_0xd42646,_0x54c019,_0x798e89){
return _0x3bb475={
'x':_0x55064d,'y':_0xd42646,'width':_0x54c019,'height':_0x798e89,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x3bb475
},this['objects']['push'](_0x3bb475),_0x3bb475;

},'update':function(){
this['parent'](),ig['wm']||(this['unlockWebAudio'](),this['updateLocalTween'](ig['system']['tick']),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(ig['game']['director']['nextLevel'](),this['kill']()));

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x322cce){

}
},'addLocalDelayedCall':function(_0x24c044,_0x1df069){
this['addLocalTweenTo'](null,{

},_0x24c044,this['easeNone'],0x0,_0x1df069);

},'addLocalTweenTo':function(_0x21ed7e,_0xb9605,_0x22450c,_0xddfbf1,_0x47b984,_0x244598){
'undefined'==typeof _0x47b984&&(_0x47b984=0x0),'undefined'==typeof _0xddfbf1&&(_0xddfbf1=this['easeNone']),'undefined'==typeof _0x244598&&(_0x244598=null),_0x22450c={
'obj':_0x21ed7e,'endProperties':_0xb9605,'duration':_0x22450c,'easing':_0xddfbf1,'delay':_0x47b984,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x244598
};
for(var _0x1e5cbe in _0xb9605)Object['hasOwnProperty']['call'](_0xb9605,_0x1e5cbe)&&(_0x22450c['startProperties'][_0x1e5cbe]=_0x21ed7e[_0x1e5cbe],_0x22450c['deltaProperties'][_0x1e5cbe]=_0xb9605[_0x1e5cbe]-_0x21ed7e[_0x1e5cbe]);
this['localTweens']['push'](_0x22450c);

},'updateLocalTween':function(_0x1b0f40){
for(var _0x44bced=0x0;
_0x44bced<this['localTweens']['length'];
_0x44bced++){
var _0x5e6ec3=this['localTweens'][_0x44bced];
if(0x0<_0x5e6ec3['delay'])_0x5e6ec3['delay']-=_0x1b0f40;
else{
_0x5e6ec3['elapsed']+=_0x1b0f40;
for(var _0x51ec4c in _0x5e6ec3['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x5e6ec3['deltaProperties'],_0x51ec4c)){
var _0x40e311=_0x5e6ec3['deltaProperties'][_0x51ec4c],_0x3aed74=_0x5e6ec3['startProperties'][_0x51ec4c],_0x4ecd45=_0x5e6ec3['easing'],_0x1e2df1=_0x5e6ec3['elapsed']/_0x5e6ec3['duration'];
0x1<_0x1e2df1&&(_0x1e2df1=0x1),_0x1e2df1=_0x4ecd45(_0x1e2df1),_0x5e6ec3['obj'][_0x51ec4c]=_0x3aed74+_0x40e311*_0x1e2df1;

}if(_0x5e6ec3['elapsed']>=_0x5e6ec3['duration']&&(this['localTweens']['splice'](_0x44bced,0x1),_0x44bced--,_0x5e6ec3['onComplete']))_0x5e6ec3['onComplete']();

}
}
},'quadOut':function(_0x3995ba){
return-_0x3995ba*(_0x3995ba-0x2);

},'quartOut':function(_0xd8b186){
return-(--_0xd8b186*_0xd8b186*_0xd8b186*_0xd8b186-0x1);

},'backOut':function(_0x3d9324){
return(_0x3d9324-=0x1)*_0x3d9324*(2.70158*_0x3d9324+1.70158)+0x1;

},'easeNone':function(_0x35480a){
return _0x35480a;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x366733=ig['system']['context'];
_0x366733['fillStyle']='#ffffff',_0x366733['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x366733=0x0;
_0x366733<this['objects']['length'];
_0x366733++){
var _0x1de3ab=this['objects'][_0x366733];
0x1<_0x1de3ab['alpha']&&(_0x1de3ab['alpha']=0x1);
if(0x0!=_0x1de3ab['scaleX']&&0x0!=_0x1de3ab['scaleY']&&0x0<_0x1de3ab['alpha'])this[_0x1de3ab['drawFunctionName']](_0x1de3ab);

}
}
},'drawLogoShield':function(_0x18f073){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x2b9479=this['logoCanvas']['getContext']('2d'),_0x470ba6=_0x18f073['width']*_0x18f073['scaleX'],_0x1325de=_0x18f073['height']*_0x18f073['scaleY'],_0x2a8038=0x0,_0x107e37=0x0;
_0x2b9479['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x2b9479['save'](),_0x2b9479['fillStyle']='#e35026',_0x2b9479['beginPath'](),_0x2b9479['moveTo'](_0x2a8038+0.06*_0x470ba6,_0x107e37),_0x2b9479['lineTo'](_0x2a8038+0.94*_0x470ba6,_0x107e37),_0x2b9479['lineTo'](_0x2a8038+0.86*_0x470ba6,_0x107e37+0.89*_0x1325de),_0x2b9479['lineTo'](_0x2a8038+0.5*_0x470ba6,_0x107e37+_0x1325de),_0x2b9479['lineTo'](_0x2a8038+0.14*_0x470ba6,_0x107e37+0.89*_0x1325de),_0x2b9479['closePath'](),_0x2b9479['fill'](),_0x2b9479['fillStyle']='#ee652b',_0x2b9479['beginPath'](),_0x2b9479['moveTo'](_0x2a8038+0.5*_0x470ba6,_0x107e37+0.07*_0x1325de),_0x2b9479['lineTo'](_0x2a8038+0.86*_0x470ba6,_0x107e37+0.07*_0x1325de),_0x2b9479['lineTo'](_0x2a8038+0.79*_0x470ba6,_0x107e37+0.84*_0x1325de),_0x2b9479['lineTo'](_0x2a8038+0.5*_0x470ba6,_0x107e37+0.92*_0x1325de),_0x2b9479['closePath'](),_0x2b9479['fill'](),_0x2b9479['restore'](),_0x2a8038=_0x18f073['x']-_0x470ba6/0x2,_0x107e37=_0x18f073['y']-_0x1325de/0x2,_0x2b9479=ig['system']['context'],_0x2b9479['globalAlpha']=_0x18f073['alpha'],_0x2b9479['drawImage'](this['logoCanvas'],0x0,0x0,_0x470ba6,_0x1325de,_0x2a8038,_0x107e37,_0x470ba6,_0x1325de),_0x2b9479['globalAlpha']=0x1;

},'drawLetterM':function(_0x2892a0){
var _0x2498d2=ig['system']['context'],_0x32a354=_0x2892a0['width']*_0x2892a0['scaleX'],_0xfa0875=_0x2892a0['height']*_0x2892a0['scaleY'],_0x3a4c67=_0x2892a0['x']-_0x32a354/0x2,_0x5d3c6c=_0x2892a0['y']-_0xfa0875/0x2;
_0x2498d2['save'](),_0x2498d2['globalAlpha']=_0x2892a0['alpha'],_0x2498d2['fillStyle']='#ffffff',_0x2498d2['beginPath'](),_0x2498d2['moveTo'](_0x3a4c67+0.25*_0x32a354,_0x5d3c6c+0.2*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.4*_0x32a354,_0x5d3c6c+0.2*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.5*_0x32a354,_0x5d3c6c+0.37*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.6*_0x32a354,_0x5d3c6c+0.2*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.75*_0x32a354,_0x5d3c6c+0.2*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.75*_0x32a354,_0x5d3c6c+0.7*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.6*_0x32a354,_0x5d3c6c+0.7*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.6*_0x32a354,_0x5d3c6c+0.45*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.5*_0x32a354,_0x5d3c6c+0.63*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.4*_0x32a354,_0x5d3c6c+0.45*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.4*_0x32a354,_0x5d3c6c+0.7*_0xfa0875),_0x2498d2['lineTo'](_0x3a4c67+0.25*_0x32a354,_0x5d3c6c+0.7*_0xfa0875),_0x2498d2['closePath'](),_0x2498d2['fill'](),_0x2498d2['globalAlpha']=0x1,_0x2498d2['restore']();

},'drawText':function(_0x1090bb){
if(ig['splashLogoFontLoaded']){
var _0x1f0722=ig['system']['context'],_0x3ec044=_0x1090bb['height']*_0x1090bb['scaleY'],_0x508de4=_0x1090bb['x'],_0x1359a4=_0x1090bb['y'];
_0x1f0722['save'](),_0x1f0722['globalAlpha']=_0x1090bb['alpha'],_0x1090bb=Math['round'](0x73/0x98*_0x3ec044);
var _0x436a4a=Math['round'](0x3e/0x98*_0x3ec044);
_0x1f0722['textAlign']='left',_0x1f0722['fillStyle']='#316198',_0x1f0722['font']=_0x1090bb+'px\x20logofont',_0x1f0722_0x1f0722['font']=_0x436a4a+'px\x20logofont',_0x1f0722['fillText']('HTML5\x20gaming\x20solutions',_0x508de4-0.02*_0x436a4a,_0x1359a4+_0x3ec044-0.1*_0x436a4a),_0x1f0722['globalAlpha']=0x1,_0x1f0722['restore']();

}
},'drawCover':function(_0x2a8b55){
var _0x4d8ee9=ig['system']['context'],_0x36d06e=_0x2a8b55['x'],_0x1309c1=_0x2a8b55['y'];
_0x4d8ee9['save'](),_0x4d8ee9['globalAlpha']=_0x2a8b55['alpha'],_0x4d8ee9['fillStyle']='#ffffff',_0x4d8ee9['fillRect'](_0x36d06e-ig['system']['width'],_0x1309c1,ig['system']['width'],ig['system']['height']),_0x4d8ee9['globalAlpha']=0x1,_0x4d8ee9['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x5afe86=function(_0x3c9c7f,_0x35a3f4){
document['addEventListener']?_0x3c9c7f['addEventListener']('scroll',_0x35a3f4,!0x1):_0x3c9c7f['attachEvent']('scroll',_0x35a3f4);

},_0x2d9075=function(_0x25bbf8){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x25bbf8)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['c']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['f']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['h']['style']['cssText']='display:inline-block;
width:200%;
height:200%;
font-size:16px;
max-width:none;
',this['b']['appendChild'](this['h']),this['c']['appendChild'](this['f']),this['a']['appendChild'](this['b']),this['a']['appendChild'](this['c']);

},_0x4f45aa=function(_0x29c999,_0x219293){
_0x29c999['a']['style']['cssText']='max-width:none;
min-width:20px;
min-height:20px;
display:inline-block;
overflow:hidden;
position:absolute;
width:auto;
margin:0;
padding:0;
top:-999px;
white-space:nowrap;
font-synthesis:none;
font:'+_0x219293+';
';

},_0x2a130c=function(_0x1523ce){
var _0x1eeb91=_0x1523ce['a']['offsetWidth'],_0x10bba5=_0x1eeb91+0x64;
return _0x1523ce['f']['style']['width']=_0x10bba5+'px',_0x1523ce['c']['scrollLeft']=_0x10bba5,_0x1523ce['b']['scrollLeft']=_0x1523ce['b']['scrollWidth']+0x64,_0x1523ce['g']!==_0x1eeb91?(_0x1523ce['g']=_0x1eeb91,!0x0):!0x1;

},_0x9e98b8=function(_0x3c5281,_0x3cdbbd){
function _0x15dbbc(){
var _0x3bfb46=_0x15e842;
_0x2a130c(_0x3bfb46)&&_0x3bfb46['a']['parentNode']&&_0x3cdbbd(_0x3bfb46['g']);

}var _0x15e842=_0x3c5281;
_0x5afe86(_0x3c5281['b'],_0x15dbbc),_0x5afe86(_0x3c5281['c'],_0x15dbbc),_0x2a130c(_0x3c5281);

},_0x3475ad=function(_0x151726,_0x19e152){
var _0x3ef015=_0x19e152||{

};
this['family']=_0x151726,this['style']=_0x3ef015['style']||'normal',this['weight']=_0x3ef015['weight']||'normal',this['stretch']=_0x3ef015['stretch']||'normal';

},_0x4eef42=function(){
return null===_0xa2c18&&(_0xa2c18=!!document['fonts']),_0xa2c18;

},_0x44213a=function(){
if(null===_0x366487){
var _0x5240b6=document['createElement']('div');
try{
_0x5240b6['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x22f661){

}_0x366487=''!==_0x5240b6['style']['font'];

}return _0x366487;

},_0xe34048=function(_0x5489f1,_0x1fa60b){
return[_0x5489f1['style'],_0x5489f1['weight'],_0x44213a()?_0x5489f1['stretch']:'','100px',_0x1fa60b]['join']('\x20');

},_0x4e18cc=null,_0x37ad55=null,_0x366487=null,_0xa2c18=null;
_0x3475ad['prototype']['load']=function(_0x2eb2e3,_0x2b292c){
var _0x104a17=this,_0x10e66b=_0x2eb2e3||'BESbswy',_0x25a301=0x0,_0x4af31=_0x2b292c||0xbb8,_0x40780c=new Date()['getTime']();
return new Promise(function(_0x49ed0c,_0x40c278){
var _0x415141;
if(_0x415141=_0x4eef42())null===_0x37ad55&&(_0x4eef42()&&/Apple/['test'](window['navigator']['vendor'])?(_0x415141=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x37ad55=!!_0x415141&&0x25b>parseInt(_0x415141[0x1],0xa)):_0x37ad55=!0x1),_0x415141=!_0x37ad55;
if(_0x415141){
_0x415141=new Promise(function(_0x3891f8,_0x4ac8e0){
function _0x4e3f3d(){
new Date()['getTime']()-_0x40780c>=_0x4af31?_0x4ac8e0(Error(''+_0x4af31+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0xe34048(_0x104a17,'\x22'+_0x104a17['family']+'\x22'),_0x10e66b)['then'](function(_0x591f82){
0x1<=_0x591f82['length']?_0x3891f8():setTimeout(_0x4e3f3d,0x19);

},_0x4ac8e0);

}_0x4e3f3d();

});
var _0x3bd950=new Promise(function(_0x1598be,_0x18f852){
_0x25a301=setTimeout(function(){
_0x18f852(Error(''+_0x4af31+'ms\x20timeout\x20exceeded'));

},_0x4af31);

});
Promise['race']([_0x3bd950,_0x415141])['then'](function(){
clearTimeout(_0x25a301),_0x49ed0c(_0x104a17);

},_0x40c278);

}else{
var _0x417cd6=function(){
function _0x572928(){
var _0x39b6f2;
if(_0x39b6f2=-0x1!=_0x5375f2&&-0x1!=_0x595ef9||-0x1!=_0x5375f2&&-0x1!=_0x51c410||-0x1!=_0x595ef9&&-0x1!=_0x51c410)(_0x39b6f2=_0x5375f2!=_0x595ef9&&_0x5375f2!=_0x51c410&&_0x595ef9!=_0x51c410)||(null===_0x4e18cc&&(_0x39b6f2=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4e18cc=!!_0x39b6f2&&(0x218>parseInt(_0x39b6f2[0x1],0xa)||0x218===parseInt(_0x39b6f2[0x1],0xa)&&0xb>=parseInt(_0x39b6f2[0x2],0xa))),_0x39b6f2=_0x4e18cc&&(_0x5375f2==_0x4840c4&&_0x595ef9==_0x4840c4&&_0x51c410==_0x4840c4||_0x5375f2==_0x1ea482&&_0x595ef9==_0x1ea482&&_0x51c410==_0x1ea482||_0x5375f2==_0x358c98&&_0x595ef9==_0x358c98&&_0x51c410==_0x358c98)),_0x39b6f2=!_0x39b6f2;
_0x39b6f2&&(_0x1181d5['parentNode']&&_0x1181d5['parentNode']['removeChild'](_0x1181d5),clearTimeout(_0x25a301),_0x49ed0c(_0x104a17));

}function _0x42d462(){
if(new Date()['getTime']()-_0x40780c>=_0x4af31)_0x1181d5['parentNode']&&_0x1181d5['parentNode']['removeChild'](_0x1181d5),_0x40c278(Error(''+_0x4af31+'ms\x20timeout\x20exceeded'));
else{
var _0x5619f4=document['hidden'];
if(!0x0===_0x5619f4||void 0x0===_0x5619f4)_0x5375f2=_0x546ec4['a']['offsetWidth'],_0x595ef9=_0x3566a0['a']['offsetWidth'],_0x51c410=_0x20cb13['a']['offsetWidth'],_0x572928();
_0x25a301=setTimeout(_0x42d462,0x32);

}
}var _0x546ec4=new _0x2d9075(_0x10e66b),_0x3566a0=new _0x2d9075(_0x10e66b),_0x20cb13=new _0x2d9075(_0x10e66b),_0x5375f2=-0x1,_0x595ef9=-0x1,_0x51c410=-0x1,_0x4840c4=-0x1,_0x1ea482=-0x1,_0x358c98=-0x1,_0x1181d5=document['createElement']('div');
_0x1181d5['dir']='ltr',_0x4f45aa(_0x546ec4,_0xe34048(_0x104a17,'sans-serif')),_0x4f45aa(_0x3566a0,_0xe34048(_0x104a17,'serif')),_0x4f45aa(_0x20cb13,_0xe34048(_0x104a17,'monospace')),_0x1181d5['appendChild'](_0x546ec4['a']),_0x1181d5['appendChild'](_0x3566a0['a']),_0x1181d5['appendChild'](_0x20cb13['a']),document['body']['appendChild'](_0x1181d5),_0x4840c4=_0x546ec4['a']['offsetWidth'],_0x1ea482=_0x3566a0['a']['offsetWidth'],_0x358c98=_0x20cb13['a']['offsetWidth'],_0x42d462(),_0x9e98b8(_0x546ec4,function(_0x452190){
_0x5375f2=_0x452190,_0x572928();

}),_0x4f45aa(_0x546ec4,_0xe34048(_0x104a17,'\x22'+_0x104a17['family']+'\x22,sans-serif')),_0x9e98b8(_0x3566a0,function(_0xebd6cb){
_0x595ef9=_0xebd6cb,_0x572928();

}),_0x4f45aa(_0x3566a0,_0xe34048(_0x104a17,'\x22'+_0x104a17['family']+'\x22,serif')),_0x9e98b8(_0x20cb13,function(_0x3f6bdd){
_0x51c410=_0x3f6bdd,_0x572928();

}),_0x4f45aa(_0x20cb13,_0xe34048(_0x104a17,'\x22'+_0x104a17['family']+'\x22,monospace'));

};
document['body']?_0x417cd6():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4f3e54(){
document['removeEventListener']('DOMContentLoaded',_0x4f3e54),_0x417cd6();

}):document['attachEvent']('onreadystatechange',function _0x26af00(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x26af00),_0x417cd6();

});

}
});

},'object'===typeof module?module['exports']=_0x3475ad:(window['FontFaceObserver']=_0x3475ad,window['FontFaceObserver']['prototype']['load']=_0x3475ad['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x3475ad=document['createElement']('style'),_0x3475ad['type']='text/css',_0x3475ad['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x3475ad),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
ig['splashLogoFontLoaded']=!0x0;

})['catch'](function(){
console['log']('Splash\x20font\x20failed\x20to\x20load\x20:','media/fonts/logofont');

});

}),ig['baked']=!0x0,ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-marketjs-logo')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningMarketJSLogo','x':0x208,'y':0xd4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-toggle')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonToggle=EntityButton['extend']({
'isOn':!0x1,'label_on':!0x1,'label_onFont':'poppins-medium','label_onFontColor':'#ffffff','label_onFontSize':0x1e,'label_onStrokeColor':'#000000','label_onStrokeSize':0x2,'label_off':!0x1,'label_offFont':'poppins-medium','label_offFontSize':0x1e,'label_offFontColor':'#ffffff','label_offStrokeColor':'#000000','label_offStrokeSize':0x2,'init':function(_0x5d921e,_0x128a94,_0x2d1aca){
this['parent'](_0x5d921e,_0x128a94,_0x2d1aca),_0x2d1aca['animations']&&(_0x5d921e=_0x2d1aca['animations'],_0x5d921e['on_normal']&&(this['anims']['on_normal']=new ig['Animation'](_0x5d921e['on_normal']['animSheet'],_0x5d921e['on_normal']['frameTime'],_0x5d921e['on_normal']['sequence'],_0x5d921e['on_normal']['stop'])),_0x5d921e['off_normal']&&(this['anims']['off_normal']=new ig['Animation'](_0x5d921e['off_normal']['animSheet'],_0x5d921e['off_normal']['frameTime'],_0x5d921e['off_normal']['sequence'],_0x5d921e['off_normal']['stop'])),_0x5d921e['on_hover']&&(this['anims']['on_hover']=new ig['Animation'](_0x5d921e['on_hover']['animSheet'],_0x5d921e['on_hover']['frameTime'],_0x5d921e['on_hover']['sequence'],_0x5d921e['on_hover']['stop'])),_0x5d921e['off_hover']&&(this['anims']['off_hover']=new ig['Animation'](_0x5d921e['off_hover']['animSheet'],_0x5d921e['off_hover']['frameTime'],_0x5d921e['off_hover']['sequence'],_0x5d921e['off_hover']['stop'])),_0x5d921e['on_clicked']&&(this['anims']['on_clicked']=new ig['Animation'](_0x5d921e['on_clicked']['animSheet'],_0x5d921e['on_clicked']['frameTime'],_0x5d921e['on_clicked']['sequence'],_0x5d921e['on_clicked']['stop'])),_0x5d921e['off_clicked']&&(this['anims']['off_clicked']=new ig['Animation'](_0x5d921e['off_clicked']['animSheet'],_0x5d921e['off_clicked']['frameTime'],_0x5d921e['off_clicked']['sequence'],_0x5d921e['off_clicked']['stop']))),this['isOn']&&this['anims']['on_normal']?this['currentAnim']=this['anims']['on_normal']['rewind']():!this['isOn']&&this['anims']['off_normal']&&(this['currentAnim']=this['anims']['off_normal']['rewind']()),this['updateLabel']();

},'clicked':function(){
this['isLocked']||(this['parent'](),this['isOn']&&this['anims']['on_clicked']?this['currentAnim']=this['anims']['on_clicked']['rewind']():!this['isOn']&&this['anims']['off_clicked']&&(this['currentAnim']=this['anims']['off_clicked']['rewind']()),this['updateLabel']());

},'onClicked':function(){

},'onReleased':function(){

},'over':function(){
this['isLocked']||(this['parent'](),this['isOn']&&this['anims']['on_hover']?this['currentAnim']=this['anims']['on_hover']['rewind']():!this['isOn']&&this['anims']['off_hover']&&(this['currentAnim']=this['anims']['off_hover']['rewind']()),this['updateLabel']());

},'leave':function(){
this['isLocked']||(this['parent'](),this['isOn']&&this['anims']['on_normal']?this['currentAnim']=this['anims']['on_normal']['rewind']():!this['isOn']&&this['anims']['off_normal']&&(this['currentAnim']=this['anims']['off_normal']['rewind']()),this['updateLabel']());

},'updateLabel':function(){
this['isOn']?(this['label']=this['label_on'],this['font']=this['label_onFont'],this['fontColor']=this['label_onFontColor'],this['fontSize']=this['label_onFontSize'],this['labelStrokeColor']=this['label_onStrokeColor'],this['labelStrokeSize']=this['label_onStrokeSize'],this['anims']['on_normal']&&(this['currentAnim']=this['anims']['on_normal']['rewind']())):(this['label']=this['label_off'],this['font']=this['label_offFont'],this['fontColor']=this['label_offFontColor'],this['fontSize']=this['label_offFontSize'],this['labelStrokeColor']=this['label_offStrokeColor'],this['labelStrokeSize']=this['label_offStrokeSize'],this['anims']['off_normal']&&(this['currentAnim']=this['anims']['off_normal']['rewind']()));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-instruction')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityPopupInstruction=ig['Entity']['extend']({
'zIndex':0x14,'size':{
'x':0x5dc,'y':0x5dc
},'anchorPivot':{
'x':0.5,'y':0.5
},'alpha':0x1,'color':'#f0f1f7','strokeColor':'#d8d4ea','strokeThickness':0x0,'overlayColor':'#f0f1f7','overlayAlpha':0x0,'fontColor':'#1b1044','lineHeight':0x32,'paragraphDistance':0x2d,'boxColor':'#f0f1f7','boxStrokeColor':'#c4c0d3','boxStrokeThickness':0x4,'boxSize':{
'x':0x460,'y':0x262
},'boxCorner':0x28,'animSheet_btn_return':new ig['AnimationSheet']('media/graphics/game/btn-continue.png',0xcb,0x94),'img_letters':[new ig['Image']('media/graphics/game/instruction-letter-1.png'),new ig['Image']('media/graphics/game/instruction-letter-2.png'),new ig['Image']('media/graphics/game/instruction-letter-3.png'),new ig['Image']('media/graphics/game/instruction-letter-4.png'),new ig['Image']('media/graphics/game/instruction-letter-5.png')],'img_notInWord':[new ig['Image']('media/graphics/game/instruction-noword-1.png'),new ig['Image']('media/graphics/game/instruction-noword-2.png')],'img_contain':[new ig['Image']('media/graphics/game/instruction-contain-1.png')],'img_correct':[new ig['Image']('media/graphics/game/instruction-correct-1.png'),new ig['Image']('media/graphics/game/instruction-correct-2.png')],'img_arrow':new ig['Image']('media/graphics/game/instruction-arrow.png'),'init':function(_0x3267dd,_0x26e62c,_0x38e4d8){
this['parent'](_0x3267dd,_0x26e62c,_0x38e4d8),this['btn_return']=ig['game']['spawnEntity'](EntityButton,0x0,0x244,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_return'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0xcb,'y':0x94
},'anchorType':'center-middle','onReleased':this['onReturnButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),ig['game']['sortEntitiesDeferred'](),this['tutorial']||this['moveIn']();

},'update':function(){
this['parent'](),ig['input']['pressed']('ENTER')&&(this['onReturnButtonClick'](),this['btn_return']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_return']['clickSound']));

},'draw':function(){
this['parent']();
var _0x2331e1=ig['system']['context'];
_0x2331e1['save'](),_0x2331e1['globalAlpha']=this['overlayAlpha'],_0x2331e1['fillStyle']=this['overlayColor'],_0x2331e1['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x2331e1['globalAlpha']=0x1,_0x2331e1['globalAlpha']=this['alpha'],_0x2331e1['fillStyle']=this['color'],_0x2331e1['fillRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height']),0x0<this['strokeThickness']&&(_0x2331e1['strokeStyle']=this['strokeColor'],_0x2331e1['lineWidth']=this['strokeThickness'],_0x2331e1['strokeRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height'])),_0x2331e1['fillStyle']=this['fontColor'],_0x2331e1['textBaseline']='middle',_0x2331e1['textAlign']='center',_0x2331e1['font']='123px\x20poppins-medium',_0x2331e1['fillText'](_STRINGS['Game']['Instruction'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x82);
var _0x59df42=0xfa;
_0x2331e1['font']='45px\x20poppins-light';
for(var _0xf70f8c=0x0;
_0xf70f8c<_STRINGS['Game']['Instructions']['length'];
_0xf70f8c++){
for(var _0x518cd5=_STRINGS['Game']['Instructions'][_0xf70f8c],_0x3ecc69=0x0;
_0x3ecc69<_0x518cd5['length'];
_0x3ecc69++)_0x2331e1['fillText'](_0x518cd5[_0x3ecc69],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+_0x59df42+_0x3ecc69*this['lineHeight']);
_0x59df42+=this['paragraphDistance']+_0x518cd5['length']*this['lineHeight'];

}_0x2331e1['fillStyle']=this['boxColor'],_0x2331e1['strokeStyle']=this['boxStrokeColor'],_0x2331e1['lineWidth']=this['boxStrokeThickness'],_0x2331e1['roundRect'](this['pos']['x']+0.5*(this['size']['x']-this['boxSize']['x']),this['pos']['y']+0x250,this['boxSize']['x'],this['boxSize']['y'],this['boxCorner'],!0x0,!0x0);
for(var _0x59df42=0x92,_0xf70f8c=0xf,_0x3ecc69=this['pos']['x']+0.5*(this['size']['x']-_0x59df42*this['img_letters']['length'])-_0xf70f8c*Math['floor'](0.5*this['img_letters']['length']),_0x310e0c=this['pos']['y']+0x275,_0x518cd5=0x0;
_0x518cd5<this['img_letters']['length'];
_0x518cd5++)this['img_letters'][_0x518cd5]['draw'](_0x3ecc69+_0x518cd5*(_0x59df42+_0xf70f8c),_0x310e0c);
_0x2331e1['font']='40px\x20poppins-light-italic',_0x2331e1['fillStyle']=this['fontColor'],_0x2331e1['textAlign']='left';
for(var _0xf70f8c=this['pos']['x']+0.5*this['size']['x'],_0x59df42=this['pos']['y'],_0x3ecc69=_0xf70f8c-0x75,_0x310e0c=_0x59df42+0x377,_0x20cb27=_0xf70f8c-0xed,_0x35e200=_0x59df42+0x352,_0x1b8b83=_0xf70f8c-0x104,_0xe38c6a=_0x59df42+0x33d,_0x59df42=0x5f,_0xf70f8c=0xe,_0x4a1034=this['img_notInWord']['length'],_0x518cd5=_0x4a1034-0x1;
0x0<=_0x518cd5;
_0x518cd5--)this['img_notInWord'][_0x518cd5]['draw'](_0x1b8b83-(_0x4a1034-_0x518cd5)*(_0x59df42+_0xf70f8c),_0xe38c6a);
this['img_arrow']['draw'](_0x20cb27,_0x35e200),_0x2331e1['fillText'](_STRINGS['Game']['NotInWord'],_0x3ecc69,_0x310e0c),_0x310e0c+=0x76,_0x35e200+=0x76,_0xe38c6a+=0x76,_0x4a1034=this['img_contain']['length'];
for(_0x518cd5=_0x4a1034-0x1;
0x0<=_0x518cd5;
_0x518cd5--)this['img_contain'][_0x518cd5]['draw'](_0x1b8b83-(_0x4a1034-_0x518cd5)*(_0x59df42+_0xf70f8c),_0xe38c6a);
this['img_arrow']['draw'](_0x20cb27,_0x35e200),_0x2331e1['fillText'](_STRINGS['Game']['InWordWrongOrder'],_0x3ecc69,_0x310e0c),_0x310e0c+=0x76,_0x35e200+=0x76,_0xe38c6a+=0x76,_0x4a1034=this['img_correct']['length'];
for(_0x518cd5=_0x4a1034-0x1;
0x0<=_0x518cd5;
_0x518cd5--)this['img_correct'][_0x518cd5]['draw'](_0x1b8b83-(_0x4a1034-_0x518cd5)*(_0x59df42+_0xf70f8c),_0xe38c6a);
this['img_arrow']['draw'](_0x20cb27,_0x35e200),_0x2331e1['fillText'](_STRINGS['Game']['InwordCorrectOrder'],_0x3ecc69,_0x310e0c),_0x2331e1['restore']();

},'onReturnButtonClick':function(){
this['controller']['hideInstruction']();

},'kill':function(){
this['parent'](),this['btn_return']['kill']();

},'moveIn':function(){
this['btn_return']['isLocked']=!0x0,this['alpha']=this['overlayAlpha']=0x0,this['anchoredOffsetY']=-0x32,this['tween']({
'overlayAlpha':0x1
},0.15)['start'](),this['tween']({
'alpha':0x1,'anchoredOffsetY':0x0
},0.25,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['btn_return']['isLocked']=!0x1;

}['bind'](this)
})['start'](),this['btn_return']['currentAnim']['alpha']=0x0,this['btn_return']['anchoredOffsetY']=-0x32,this['btn_return']['tween']({
'currentAnim':{
'alpha':0x1
},'anchoredOffsetY':0x0
},0.25,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start']();

},'moveOut':function(){
this['btn_return']['isLocked']=!0x0,this['tween']({
'alpha':0x0,'overlayAlpha':0x0
},0.25,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start'](),this['btn_return']['tween']({
'currentAnim':{
'alpha':0x0
}
},0.25,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.screen-overlay')['requires']('impact.entity')['defines'](function(){
EntityScreenOverlay=ig['Entity']['extend']({
'zIndex':0x64,'color':'#000','alpha':0x0,'draw':function(){
var _0x2e6c98=ig['system']['context'];
_0x2e6c98['save'](),_0x2e6c98['globalAlpha']=this['alpha'],_0x2e6c98['fillStyle']=this['color'],_0x2e6c98['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x2e6c98['restore']();

},'fade':function(_0x30099d,_0x2a8b2b,_0x55dc07,_0x44b9b2){
this['alpha']=_0x30099d,this['tween']({
'alpha':_0x2a8b2b
},_0x55dc07,{
'onComplete':_0x44b9b2||!0x1
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.menu-controller')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-toggle','game.entities.ui.popup-instruction','game.entities.buttons.button-more-games','game.entities.screen-overlay')['defines'](function(){
EntityMenuController=ig['Entity']['extend']({
'fullscreenEnter':new ig['Image']('media/graphics/game/btn-fullscreen-expand.png'),'fullscreenExit':new ig['Image']('media/graphics/game/btn-fullscreen-shrink.png'),'animSheet_btn_instruction':new ig['AnimationSheet']('media/graphics/game/btn-instruction.png',0x58,0x58),'animSheet_btn_play':new ig['AnimationSheet']('media/graphics/game/btn-play.png',0x1d6,0x14f),'animSheet_btn_sound_on':new ig['AnimationSheet']('media/graphics/game/btn-sound-on.png',0x57,0x58),'animSheet_btn_sound_off':new ig['AnimationSheet']('media/graphics/game/btn-sound-off.png',0x58,0x58),'title':new ig['Image']('media/graphics/game/title.png'),'backgroundColor':'#f0f1f7','lastWidth':0x0,'lastHeight':0x0,'init':function(_0xc5f075,_0x2e4f16,_0x1c9216){
this['parent'](_0xc5f075,_0x2e4f16,_0x1c9216),this['btn_fullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x1d,0x1d,{
'anchorType':'top-left','enterImage':this['fullscreenEnter'],'exitImage':this['fullscreenExit']
}),this['btn_instruction']=ig['game']['spawnEntity'](EntityButton,-0xd3,0x4b,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_instruction'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x58,'y':0x58
},'anchorType':'top-right','onReleased':this['showInstruction']['bind'](this),'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'portraitScaling':!0x0
}),this['btn_sound']=ig['game']['spawnEntity'](EntityButtonToggle,-0x56,0x4b,{
'animations':{
'on_normal':{
'animSheet':this['animSheet_btn_sound_on'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
},'off_normal':{
'animSheet':this['animSheet_btn_sound_off'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x58,'y':0x58
},'anchorType':'top-right','onReleased':this['toggleSound']['bind'](this),'isOn':ig['game']['sessionData']['sound'],'clickSound':!0x1,'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'portraitScaling':!0x0
}),this['btn_play']=ig['game']['spawnEntity'](EntityButton,0x0,0x9,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_play'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x1d6,'y':0x14f
},'anchorType':'center-middle','onReleased':this['toGameplay']['bind'](this)
}),_SETTINGS['MoreGames']['Enabled']&&(this['btn_moregames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,0x159,{
'anchorType':'center-middle','anchorPivot':{
'x':0.5,'y':0.5
}
})),this['playTitleAnimation']();

},'update':function(){
if(this['lastWidth']!==ig['system']['width']||this['lastHeight']!==ig['system']['height'])this['onResolutionChange'](),this['lastWidth']=ig['system']['width'],this['lastHeight']=ig['system']['height'];
this['parent'](),ig['input']['pressed']('ENTER')&&(this['toGameplay'](),this['btn_play']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_play']['clickSound']));

},'draw':function(){
this['parent']();
var _0xd1579f=ig['system']['context'];
_0xd1579f['save'](),_0xd1579f['fillStyle']=this['backgroundColor'],_0xd1579f['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0xd1579f['restore'](),this['title']['draw'](0.5*(ig['system']['width']-this['title']['width']),0.5*(ig['system']['height']-this['title']['height'])-0x164);

},'playTitleAnimation':function(){
this['btn_instruction']['baseScale']=0.01,this['btn_instruction']['setScale'](this['btn_instruction']['baseScale'],this['btn_instruction']['baseScale']),this['btn_instruction']['tween']({
'baseScale':0x1
},0.35,{
'delay':0.2,'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onUpdate':function(){
this['btn_instruction']['setScale'](this['btn_instruction']['baseScale'],this['btn_instruction']['baseScale']);

}['bind'](this)
})['start'](),this['btn_sound']['baseScale']=0.01,this['btn_sound']['setScale'](this['btn_sound']['baseScale'],this['btn_sound']['baseScale']),this['btn_sound']['tween']({
'baseScale':0x1
},0.35,{
'delay':0.2,'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onUpdate':function(){
this['btn_sound']['setScale'](this['btn_sound']['baseScale'],this['btn_sound']['baseScale']);

}['bind'](this)
})['start'](),this['btn_play']['baseScale']=0.01,this['btn_play']['setScale'](this['btn_play']['baseScale'],this['btn_play']['baseScale']),this['btn_play']['tween']({
'baseScale':0x1
},0.35,{
'delay':0.4,'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onUpdate':function(){
this['btn_play']['setScale'](this['btn_play']['baseScale'],this['btn_play']['baseScale']);

}['bind'](this)
})['start'](),this['btn_moregames']&&(this['btn_moregames']['baseScale']=0.01,this['btn_moregames']['setScale'](this['btn_moregames']['baseScale'],this['btn_moregames']['baseScale']),this['btn_moregames']['tween']({
'baseScale':0x1
},0.35,{
'delay':0.6,'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onUpdate':function(){
this['btn_moregames']['setScale'](this['btn_moregames']['baseScale'],this['btn_moregames']['baseScale']);

}['bind'](this)
})['start']());

},'showInstruction':function(){
this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['btn_play']['isLocked']=!0x0,this['popup_instruction']=ig['game']['spawnEntity'](EntityPopupInstruction,0x0,0x0,{
'controller':this,'anchorType':'center-middle'
}),this['btn_moregames']&&(this['btn_moregames']['isLocked']=!0x0,this['btn_moregames']['hide']()),ig['game']['sortEntitiesDeferred'](),ig['game']['firstPlayTutorial']=!0x1;

},'hideInstruction':function(){
this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['btn_play']['isLocked']=!0x1,this['btn_moregames']&&(this['btn_moregames']['isLocked']=!0x1,this['btn_moregames']['show']()),this['popup_instruction']['moveOut']();

},'showSettings':function(){
this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['btn_play']['isLocked']=!0x0,this['btn_moregames']&&(this['btn_moregames']['isLocked']=!0x0,this['btn_moregames']['hide']()),this['popup_settings']=ig['game']['spawnEntity'](EntityPopupSettings,0x0,-0x53,{
'controller':this,'anchorType':'center-middle'
}),ig['game']['sortEntitiesDeferred']();

},'hideSettings':function(){
this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['btn_play']['isLocked']=!0x1,this['btn_moregames']&&(this['btn_moregames']['isLocked']=!0x1,this['btn_moregames']['show']()),this['popup_settings']['moveOut']();

},'toGameplay':function(){
ig['game']['spawnEntity'](EntityScreenOverlay,0x0,0x0,{
'color':this['backgroundColor']
})['fade'](0x0,0x1,0.25,function(){
ig['game']['director']['jumpTo'](LevelGameplay);

}['bind'](this));

},'onResolutionChange':function(){
this['btn_instruction']['setScale'](this['btn_instruction']['scale']['x'],this['btn_instruction']['scale']['y']),this['btn_sound']['setScale'](this['btn_sound']['scale']['x'],this['btn_sound']['scale']['y']);

},'toggleSound':function(){
ig['game']['sessionData']['sound']?(ig['game']['sessionData']['sound']=!0x1,ig['soundHandler']['muteSFX']()):(ig['game']['sessionData']['sound']=!0x0,ig['soundHandler']['unmuteSFX'](),ig['soundHandler']['sfxPlayer']['play']('button')),this['btn_sound']['isOn']=ig['game']['sessionData']['sound'],ig['game']['saveAll']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.menu-controller','game.entities.pointer')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-keyboard')['requires']('impact.entity')['defines'](function(){
EntityButtonKeyboard=ig['Entity']['extend']({
'zIndex':0xb,'type':ig['Entity']['TYPE']['A'],'anchorPivot':{
'x':0.5,'y':0.5
},'key':'','color':null,'alpha':0x1,'corner':0x6,'label':'','labelOffset':{
'x':0x0,'y':0x2
},'fontColor':'#1b1044','fontSize':0x32,'fontAlpha':0x1,'isLocked':!0x1,'isClicked':!0x1,'buttonState':0x0,'colorSet':null,'color_sets':{
'none':{
'normal':'#d8d4ea','hover':'#e0ddee','clicked':'#c3bfd3'
},'used':{
'normal':'#d8d4ea','hover':'#e0ddee','clicked':'#c3bfd3'
},'contain':{
'normal':'#fed561','hover':'#fedc81','clicked':'#e5bf58'
},'correct':{
'normal':'#74c698','hover':'#90d1ad','clicked':'#69b28a'
}
},'init':function(_0x15cd27,_0x3fddb0,_0x211b62){
this['parent'](_0x15cd27,_0x3fddb0,_0x211b62),this['setAnchoredPosition'](_0x15cd27,_0x3fddb0,'center-bottom'),this['colorSet']=this['color_sets']['none'],this['color']=this['colorSet']['normal'];

},'draw':function(){
var _0x3ea64f=ig['system']['context'];
_0x3ea64f['save'](),_0x3ea64f['globalAlpha']=this['alpha'],_0x3ea64f['fillStyle']=this['color'],_0x3ea64f['roundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y'],this['corner'],!0x0,!0x1),_0x3ea64f['globalAlpha']=this['fontAlpha'],_0x3ea64f['fillStyle']=this['fontColor'],_0x3ea64f['font']=this['fontSize']+'px\x20poppins-medium',_0x3ea64f['textBaseline']='middle',_0x3ea64f['textAlign']='center',_0x3ea64f['fillText'](this['label'],this['pos']['x']+0.5*this['size']['x']+this['labelOffset']['x'],this['pos']['y']+0.5*this['size']['y']+this['labelOffset']['y']),_0x3ea64f['restore']();

},'clicked':function(){
!this['isLocked']&&!this['keyboard']['isLocked']&&(this['isClicked']=!0x0,this['color']=this['colorSet']['clicked'],this['onClicked']());

},'clicking':function(){

},'released':function(){
if(this['isClicked'])this['onReleased']();
this['isClicked']=!0x1,this['over']();

},'releasedOutside':function(){
this['isClicked']=!0x1;

},'onClicked':function(){

},'onReleased':function(){
this['keyboard']['pressed'](this['key']);

},'over':function(){
!this['isLocked']&&!this['keyboard']['isLocked']&&(this['color']=this['colorSet']['hover']);

},'leave':function(){
this['isLocked']||(this['color']=this['colorSet']['normal']);

},'changeButtonState':function(_0xf1d794){
if(_0xf1d794>this['buttonState']){
this['buttonState']=_0xf1d794;
switch(this['buttonState']){
case ig['game']['letterStates']['none']:this['colorSet']=this['color_sets']['none'],this['fontAlpha']=this['alpha']=0x1;
break;
case ig['game']['letterStates']['filled']:this['colorSet']=this['color_sets']['used'],this['alpha']=0.3,this['fontAlpha']=0.6;
break;
case ig['game']['letterStates']['contain']:this['colorSet']=this['color_sets']['contain'],this['fontAlpha']=this['alpha']=0x1;
break;
case ig['game']['letterStates']['correct']:this['colorSet']=this['color_sets']['correct'],this['fontAlpha']=this['alpha']=0x1;

}this['color']=this['colorSet']['normal'];

}
},'resetButtonState':function(){
this['buttonState']=ig['game']['letterStates']['none'],this['colorSet']=this['color_sets']['none'],this['color']=this['colorSet']['normal'],this['fontAlpha']=this['alpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.keyboard')['requires']('impact.entity','game.entities.buttons.button-keyboard')['defines'](function(){
EntityKeyboard=ig['Entity']['extend']({
'zIndex':0xa,'size':{
'x':0x400,'y':0x13b
},'anchorPivot':{
'x':0.5,'y':0x1
},'layout':['Q\x20W\x20E\x20R\x20T\x20Y\x20U\x20I\x20O\x20P','A\x20S\x20D\x20F\x20G\x20H\x20J\x20K\x20L','DELETE\x20Z\x20X\x20C\x20V\x20B\x20N\x20M\x20ENTER'],'keys':{

},'keySize':{
'x':0x5a,'y':0x58
},'specialKeys':{
'DELETE':{
'label':'⌫','labelSize':0x40,'size':{
'x':0x94,'y':0x58
}
},'ENTER':{
'label':'Enter','labelSize':0x28,'size':{
'x':0x94,'y':0x58
}
}
},'isLocked':!0x1,'init':function(_0x3e5c7e,_0xbc4f0c,_0x141cf6){
this['parent'](_0x3e5c7e,_0xbc4f0c,_0x141cf6),this['setAnchoredPosition'](_0x3e5c7e,_0xbc4f0c,'center-bottom'),this['setKeyboardLayout']();

},'setKeyboardLayout':function(){
for(var _0x4c6d10=0x0;
_0x4c6d10<this['layout']['length'];
_0x4c6d10++)for(var _0x185bd5=this['layout'][_0x4c6d10],_0x185bd5=_0x185bd5['split']('\x20'),_0x29f1ec=0.5*-this['keySize']['x']*(_0x185bd5['length']-0x1)-0x7*Math['floor'](0.5*_0x185bd5['length']),_0x57ea19=0x0;
_0x57ea19<_0x185bd5['length'];
_0x57ea19++){
var _0x2101e0=_0x185bd5[_0x57ea19],_0x186673=_0x57ea19*(this['keySize']['x']+0x7),_0x1dfb22=_0x4c6d10*(this['keySize']['y']+0xd),_0xae93d3,_0x4251ea,_0x217cd6,_0x14c83f=this['specialKeys'][_0x2101e0];
_0x14c83f?(_0xae93d3=_0x14c83f['label'],_0x4251ea=_0x14c83f['labelSize'],_0x217cd6=_0x14c83f['size'],_0x14c83f=0.5*(_0x14c83f['size']['x']-this['keySize']['x']),_0x186673=0x0<_0x186673?_0x186673+_0x14c83f:_0x186673-_0x14c83f):(_0xae93d3=_0x2101e0,_0x4251ea=0x32,_0x217cd6=this['keySize']),_0x186673=ig['game']['spawnEntity'](EntityButtonKeyboard,_0x29f1ec+_0x186673,-0x10e+_0x1dfb22,{
'keyboard':this,'key':_0x2101e0,'label':_0xae93d3,'fontSize':_0x4251ea,'size':_0x217cd6,'portraitScaling':!0x0,'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566
}),this['keys'][_0x2101e0]=_0x186673;

}
},'pressed':function(_0x5a9905){
this['controller']['checkInput'](_0x5a9905);

},'changeButtonColor':function(_0x31d151,_0x271005){
_0x31d151=_0x31d151['toUpperCase']();
var _0xc120e6=this['keys'][_0x31d151];
_0xc120e6&&_0xc120e6['changeButtonState'](_0x271005);

},'resetButtonState':function(){
for(var _0x1a5b2a in this['keys'])this['keys'][_0x1a5b2a]['resetButtonState']();

},'onResolutionChange':function(){
for(var _0x3b4abf in this['keys']){
var _0xc61ee6=this['keys'][_0x3b4abf];
_0xc61ee6['setScale'](_0xc61ee6['scale']['x'],_0xc61ee6['scale']['y']);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.letter-box')['requires']('impact.entity')['defines'](function(){
EntityLetterBox=ig['Entity']['extend']({
'zIndex':0xa,'size':{
'x':0x86,'y':0x86
},'anchorPivot':{
'x':0.5,'y':0.5
},'boxScale':{
'x':0x1,'y':0x1
},'letter':'','letterOffset':{
'x':0x0,'y':0x6
},'fontSize':0x5b,'fontColor':'#1b1044','animSheet_empty':new ig['AnimationSheet']('media/graphics/game/box-empty.png',0x86,0x86),'animSheet_filled':new ig['AnimationSheet']('media/graphics/game/box-filled.png',0x86,0x86),'animSheet_contain':new ig['AnimationSheet']('media/graphics/game/box-contain.png',0x86,0x86),'animSheet_correct':new ig['AnimationSheet']('media/graphics/game/box-correct.png',0x86,0x86),'nextStateDelay':0x0,'nextState':!0x1,'nextLetter':!0x1,'init':function(_0x57ec15,_0xa11af,_0x108815){
this['parent'](_0x57ec15,_0xa11af,_0x108815),this['anims']['empty']=new ig['Animation'](this['animSheet_empty'],0x1,[0x0]),this['anims']['filled']=new ig['Animation'](this['animSheet_filled'],0x1,[0x0]),this['anims']['contain']=new ig['Animation'](this['animSheet_contain'],0x1,[0x0]),this['anims']['correct']=new ig['Animation'](this['animSheet_correct'],0x1,[0x0]),this['currentAnim']=this['anims']['empty'],this['setAnchoredPosition'](_0x57ec15,_0xa11af,'center-middle'),this['setTweenAnimation']();

},'update':function(){
this['parent'](),0x0<this['nextStateDelay']&&(this['nextStateDelay']-=ig['system']['tick'],0x0>=this['nextStateDelay']&&this['toNextState']());

},'updateScale':function(){
this['setScale'](this['boxScale']['x'],this['boxScale']['y']);

},'draw':function(){
this['parent']();
var _0x3eb8cb=ig['system']['context'];
_0x3eb8cb['save'](),_0x3eb8cb['translate'](this['pos']['x']+0.5*this['size']['x']+this['letterOffset']['x'],this['pos']['y']+0.5*this['size']['y']+this['letterOffset']['y']),_0x3eb8cb['scale'](this['scale']['x'],this['scale']['y']),_0x3eb8cb['fillStyle']=this['fontColor'],_0x3eb8cb['font']=this['fontSize']+'px\x20poppins-medium',_0x3eb8cb['textBaseline']='middle',_0x3eb8cb['textAlign']='center',_0x3eb8cb['fillText'](this['letter'],0x0,0x0),_0x3eb8cb['restore']();

},'setTweenAnimation':function(){
this['twn_flipH_1']=this['tween']({
'boxScale':{
'x':0.01,'y':1.1
}
},0.1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onUpdate':this['updateScale']['bind'](this)
}),this['twn_flipH_2']=this['tween']({
'boxScale':{
'x':0x1,'y':0x1
}
},0.1,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onUpdate':this['updateScale']['bind'](this)
}),this['twn_flipH_1']['chain'](this['twn_flipH_2']),this['twn_scaleUp_1']=this['tween']({
'boxScale':{
'x':1.2,'y':1.2
}
},0.075,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onUpdate':this['updateScale']['bind'](this)
}),this['twn_scaleUp_2']=this['tween']({
'boxScale':{
'x':0x1,'y':0x1
}
},0.075,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut'],'onUpdate':this['updateScale']['bind'](this)
}),this['twn_scaleUp_1']['chain'](this['twn_scaleUp_2']),this['twn_shake_1']=this['tween']({
'anchoredOffsetX':0xa
},0.05,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['twn_shake_2']=this['tween']({
'anchoredOffsetX':-0x8
},0.05,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['twn_shake_3']=this['tween']({
'anchoredOffsetX':0x6
},0.05,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['twn_shake_4']=this['tween']({
'anchoredOffsetX':-0x4
},0.05,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['twn_shake_5']=this['tween']({
'anchoredOffsetX':0x2
},0.05,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['twn_shake_6']=this['tween']({
'anchoredOffsetX':0x0
},0.05,{
'easing':ig['Tween']['Easing']['Quadratic']['EaseInOut']
}),this['twn_shake_1']['chain'](this['twn_shake_2']),this['twn_shake_2']['chain'](this['twn_shake_3']),this['twn_shake_3']['chain'](this['twn_shake_4']),this['twn_shake_4']['chain'](this['twn_shake_5']),this['twn_shake_5']['chain'](this['twn_shake_6']),this['twn_jump_1']=this['tween']({
'anchoredOffsetY':-0x3c
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
}),this['twn_jump_2']=this['tween']({
'anchoredOffsetY':0xa
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseInOut']
}),this['twn_jump_3']=this['tween']({
'anchoredOffsetY':0x0
},0.1,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn']
}),this['twn_jump_1']['chain'](this['twn_jump_2']),this['twn_jump_2']['chain'](this['twn_jump_3']);

},'changeLetter':function(_0x4f0f7d){
'string'==typeof _0x4f0f7d&&(this['letter']=_0x4f0f7d),this['nextStateDelay']=0x0;

},'clearLetter':function(){
this['letter']=EntityLetterBox['prototype']['letter'],this['nextStateDelay']=0x0;

},'changeState':function(_0x539828){
this['nextStateDelay']=0x0;
if('number'==typeof _0x539828)switch(_0x539828){
case ig['game']['letterStates']['none']:this['currentAnim']=this['anims']['empty'];
break;
case ig['game']['letterStates']['filled']:this['currentAnim']=this['anims']['filled'];
break;
case ig['game']['letterStates']['contain']:this['currentAnim']=this['anims']['contain'];
break;
case ig['game']['letterStates']['correct']:this['currentAnim']=this['anims']['correct'];

}
},'flipHorizontal':function(){
this['resetAnimation'](),this['twn_flipH_1']['start']();

},'scaleUp':function(){
this['resetAnimation'](),this['twn_scaleUp_1']['start']();

},'shake':function(){
this['resetAnimation'](),this['twn_shake_1']['start']();

},'jump':function(){
this['resetAnimation'](),this['twn_jump_1']['start']();

},'changeStateOnTime':function(_0x1d2bd7,_0x213dd6,_0x41d5ff){
this['nextLetter']=_0x1d2bd7,this['nextState']=_0x213dd6,this['nextStateDelay']=_0x41d5ff;

},'toNextState':function(){
this['updateScale'](),this['changeLetter'](this['nextLetter']),this['changeState'](this['nextState']);

},'resetAnimation':function(){
this['boxScale']['x']=0x1,this['boxScale']['y']=0x1,this['setScale'](0x1,0x1),this['anchoredOffsetY']=this['anchoredOffsetX']=0x0,this['stopTweens'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-win')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityPopupWin=ig['Entity']['extend']({
'zIndex':0x14,'size':{
'x':0x408,'y':0x331
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup-screen.png',0x408,0x331),'animSheet_btn_continue':new ig['AnimationSheet']('media/graphics/game/btn-continue.png',0xcb,0x94),'img_scoreBox':new ig['Image']('media/graphics/game/score-box.png'),'overlayColor':'#1a1044','overlayAlpha':0x0,'titleFontColor':'#171741','titleFontSize':0x7b,'scoreHeaderFontColor':'#f5f6f6','scoreHeaderFontSize':0x2a,'scoreFontColor':'#171741','scoreFontSize':0x5b,'init':function(_0x11253d,_0x4f745b,_0x3614a6){
this['parent'](_0x11253d,_0x4f745b,_0x3614a6),this['addAnim']('idle',0x1,[0x0]),this['btn_continue']=ig['game']['spawnEntity'](EntityButton,0x0,0xbe,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_continue'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0xcb,'y':0x94
},'anchorType':'center-middle','onReleased':this['onContinueButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),this['moveIn']();

},'update':function(){
this['parent'](),ig['input']['pressed']('ENTER')&&(this['onContinueButtonClick'](),this['btn_continue']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_continue']['clickSound']));

},'draw':function(){
var _0x372271=ig['system']['context'];
_0x372271['save'](),_0x372271['globalAlpha']=this['overlayAlpha'],_0x372271['fillStyle']=this['overlayColor'],_0x372271['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x372271['globalAlpha']=0x1,this['parent']();
var _0x1f5d28=this['pos']['x']+0.5*this['size']['x'];
_0x372271['globalAlpha']=this['currentAnim']['alpha'],_0x372271['font']=this['titleFontSize']+'px\x20poppins-medium',_0x372271['fillStyle']=this['titleFontColor'],_0x372271['textAlign']='center',_0x372271['textBaseline']='middle',_0x372271['fillText'](_STRINGS['Game']['WellDone'],_0x1f5d28,this['pos']['y']+0x7b),this['img_scoreBox']['draw'](_0x1f5d28-0.5*this['img_scoreBox']['width']-0xde,this['pos']['y']+0xfd),this['img_scoreBox']['draw'](_0x1f5d28-0.5*this['img_scoreBox']['width']+0xde,this['pos']['y']+0xfd),_0x372271['font']=this['scoreHeaderFontSize']+'px\x20poppins-medium',_0x372271['fillStyle']=this['scoreHeaderFontColor'],_0x372271['fillText'](_STRINGS['Game']['Score'],_0x1f5d28-0xde,this['pos']['y']+0x12c),_0x372271['fillText'](_STRINGS['Game']['BestScore'],_0x1f5d28+0xde,this['pos']['y']+0x12c),_0x372271['font']=this['scoreFontSize']+'px\x20poppins-medium',_0x372271['fillStyle']=this['scoreFontColor'],_0x372271['fillText'](this['controller']['score'],_0x1f5d28-0xde,this['pos']['y']+0x1a9),_0x372271['fillText'](this['controller']['bestScore'],_0x1f5d28+0xde,this['pos']['y']+0x1a9),_0x372271['restore']();

},'onContinueButtonClick':function(){
var _0x164e2c=function(){
this['controller']['hideConfetti'](),this['controller']['nextWord'](),this['kill']();

}['bind'](this);
this['moveOut'](_0x164e2c);

},'kill':function(){
this['parent'](),this['btn_continue']['kill']();

},'moveIn':function(){
this['btn_continue']['isLocked']=!0x0,this['currentAnim']['alpha']=0x0,this['anchoredOffsetY']=0x12c,this['tween']({
'currentAnim':{
'alpha':0x1
},'anchoredOffsetY':0x0,'overlayAlpha':0.5
},0.2,{
'delay':0.5,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['btn_continue']['isLocked']=!0x1;

}['bind'](this)
})['start'](),this['btn_continue']['currentAnim']['alpha']=0x0,this['btn_continue']['anchoredOffsetY']=0x12c,this['btn_continue']['tween']({
'currentAnim':{
'alpha':0x1
},'anchoredOffsetY':0x0
},0.2,{
'delay':0.5,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start']();

},'moveOut':function(_0x13e63d){
this['btn_continue']['isLocked']=!0x0,this['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c,'overlayAlpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':_0x13e63d
})['start'](),this['btn_continue']['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-game-over')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityPopupGameOver=ig['Entity']['extend']({
'zIndex':0x14,'size':{
'x':0x408,'y':0x578
},'anchorPivot':{
'x':0.5,'y':0.5
},'alpha':0x0,'color':'#f0f1f7','strokeColor':'#d8d4ea','strokeThickness':0x8,'headerFontColor':'#1b1044','headerFontSize':0x7b,'headerAlpha':0x0,'headerOffsetY':0x0,'img_hiddenWord':new ig['Image']('media/graphics/game/hidden-word.png'),'hiddenWordFontColor':'#171741','hiddenWordFontSize':0x62,'hiddenWordHeaderFontColor':'#f5f6f6','hiddenWordHeaderFontSize':0x31,'hiddenWordAlpha':0x0,'hiddenWordOffsetY':0x0,'scoreFontColor':'#171741','scoreFontSize':0x62,'scoreHeaderFontColor':'#171741','scoreHeaderFontSize':0x48,'scoreAlpha':0x0,'bestScoreAlpha':0x0,'animSheet_btn_retry':new ig['AnimationSheet']('media/graphics/game/btn-retry.png',0x115,0xa9),'animSheet_btn_home':new ig['AnimationSheet']('media/graphics/game/btn-home.png',0x115,0xa9),'portraitScaling':!0x0,'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'init':function(_0xbb3a73,_0x4aa802,_0x327787){
this['parent'](_0xbb3a73,_0x4aa802,_0x327787),this['hiddenWord']=this['controller']['hidden_word']['toUpperCase'](),this['hiddenWord']=this['hiddenWord']['split']('')['join']('\x20'),this['btn_retry']=ig['game']['spawnEntity'](EntityButton,0xd2,0x230,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_retry'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x115,'y':0xa9
},'anchorType':'center-middle','onReleased':this['onRetryButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),this['btn_home']=ig['game']['spawnEntity'](EntityButton,-0xd2,0x230,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_home'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x115,'y':0xa9
},'anchorType':'center-middle','onReleased':this['onHomeButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),ig['game']['sortEntitiesDeferred'](),this['moveIn']();

},'update':function(){
this['parent'](),!this['btn_retry']['isLocked']&&ig['input']['pressed']('ENTER')&&(this['onRetryButtonClick'](),this['btn_retry']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_retry']['clickSound'])),!this['btn_home']['isLocked']&&ig['input']['pressed']('ESCAPE')&&(this['onHomeButtonClick'](),this['btn_home']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_home']['clickSound']));

},'draw':function(){
this['parent']();
var _0x2e4a8c=this['pos']['x']+0.5*this['size']['x'],_0x521829=ig['system']['context'];
_0x521829['save'](),_0x521829['globalAlpha']=this['alpha'],_0x521829['fillStyle']=this['color'],_0x521829['strokeStyle']=this['strokeColor'],_0x521829['lineWidth']=this['strokeThickness'],_0x521829['fillRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height']),_0x521829['strokeRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height']),_0x521829['globalAlpha']=this['alpha']*this['headerAlpha'],_0x521829['fillStyle']=this['headerFontColor'],_0x521829['textBaseline']='middle',_0x521829['textAlign']='center',_0x521829['font']=this['headerFontSize']+'px\x20poppins-medium',_0x521829['fillText'](_STRINGS['Game']['GameOver'],_0x2e4a8c,this['pos']['y']+0x79+this['headerOffsetY']),_0x521829['globalAlpha']=this['alpha']*this['hiddenWordAlpha'],this['img_hiddenWord']['draw'](this['pos']['x']+0.5*(this['size']['x']-this['img_hiddenWord']['width']),this['pos']['y']+0xe4+this['hiddenWordOffsetY']),_0x521829['fillStyle']=this['hiddenWordHeaderFontColor'],_0x521829['font']=this['hiddenWordHeaderFontSize']+'px\x20poppins-medium',_0x521829['fillText'](_STRINGS['Game']['HiddenWord'],_0x2e4a8c,this['pos']['y']+0x115+this['hiddenWordOffsetY']),_0x521829['fillStyle']=this['hiddenWordFontColor'],_0x521829['font']=this['hiddenWordFontSize']+'px\x20poppins-medium',_0x521829['fillText'](this['hiddenWord'],_0x2e4a8c,this['pos']['y']+0x19a+this['hiddenWordOffsetY']),_0x521829['globalAlpha']=this['alpha']*this['scoreAlpha'],_0x521829['fillStyle']=this['scoreFontColor'],_0x521829['font']=this['scoreFontSize']+'px\x20poppins-medium',_0x521829['fillText'](_STRINGS['Game']['Score'],_0x2e4a8c,this['pos']['y']+0x2a0),_0x521829['fillStyle']=this['scoreHeaderFontColor'],_0x521829['font']=this['scoreHeaderFontSize']+'px\x20poppins-medium',_0x521829['fillText'](this['controller']['score'],_0x2e4a8c,this['pos']['y']+0x312),_0x521829['globalAlpha']=this['alpha']*this['bestScoreAlpha'],_0x521829['fillStyle']=this['scoreFontColor'],_0x521829['font']=this['scoreFontSize']+'px\x20poppins-medium',_0x521829['fillText'](this['controller']['bestScore'],_0x2e4a8c,this['pos']['y']+0x434),_0x521829['fillStyle']=this['scoreHeaderFontColor'],_0x521829['font']=this['scoreHeaderFontSize']+'px\x20poppins-medium',_0x521829['fillText'](_STRINGS['Game']['BestScore'],_0x2e4a8c,this['pos']['y']+0x3c2),_0x521829['restore']();

},'onRetryButtonClick':function(){
var _0x4c3c60=function(){
this['controller']['retry']();

}['bind'](this);
this['moveOut'](_0x4c3c60);

},'onHomeButtonClick':function(){
var _0x309354=function(){
this['controller']['toHomeScreen']();

}['bind'](this);
this['moveOut'](_0x309354);

},'moveIn':function(){
var _0x204781=this['controller']['giveUp']?0x0:0x1;
this['alpha']=0x0,this['tween']({
'alpha':0x1
},0.1,{
'delay':_0x204781,'onStart':function(){
ig['soundHandler']['sfxPlayer']['play']('lose');

}
})['start'](),this['headerAlpha']=0x0,this['headerOffsetY']=-0x32,this['tween']({
'headerAlpha':0x1,'headerOffsetY':0x0
},0.25,{
'delay':_0x204781+0.05,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start'](),this['hiddenWordAlpha']=0x0,this['hiddenWordOffsetY']=-0x32,this['tween']({
'hiddenWordAlpha':0x1,'hiddenWordOffsetY':0x0
},0.25,{
'delay':_0x204781+0.15,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start'](),this['scoreAlpha']=0x0,this['tween']({
'scoreAlpha':0x1
},0.25,{
'delay':_0x204781+0.25,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start'](),this['bestScoreAlpha']=0x0,this['tween']({
'bestScoreAlpha':0x1
},0.25,{
'delay':_0x204781+0.35,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start'](),this['btn_home']['isLocked']=!0x0,this['btn_home']['baseScale']=0.01,this['btn_home']['setScale'](this['btn_home']['baseScale'],this['btn_home']['baseScale']),this['btn_home']['tween']({
'baseScale':0x1
},0.35,{
'delay':_0x204781+0.4,'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onUpdate':function(){
this['btn_home']['setScale'](this['btn_home']['baseScale'],this['btn_home']['baseScale']),this['btn_home']['isLocked']=!0x1;

}['bind'](this)
})['start'](),this['btn_retry']['isLocked']=!0x0,this['btn_retry']['baseScale']=0.01,this['btn_retry']['setScale'](this['btn_retry']['baseScale'],this['btn_retry']['baseScale']),this['btn_retry']['tween']({
'baseScale':0x1
},0.35,{
'delay':_0x204781+0.4,'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onUpdate':function(){
this['btn_retry']['setScale'](this['btn_retry']['baseScale'],this['btn_retry']['baseScale']),this['btn_retry']['isLocked']=!0x1;

}['bind'](this)
})['start']();

},'moveOut':function(_0x139e04){
ig['game']['spawnEntity'](EntityScreenOverlay,0x0,0x0,{
'color':this['color']
})['fade'](0x0,0x1,0.25,_0x139e04);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-invalid-word')['requires']('impact.entity')['defines'](function(){
EntityPopupInvalidWord=ig['Entity']['extend']({
'zIndex':0x14,'size':{
'x':0x384,'y':0xb4
},'anchorPivot':{
'x':0.5,'y':0.5
},'color':'#f0f1f7','strokeColor':'#958dbe','strokeThickness':0x8,'corner':0x19,'fontColor':'#1b1044','fontSize':0x40,'visible':!0x1,'showDuration':0x1,'init':function(_0x43038b,_0x52dcad,_0x22b4a2){
this['parent'](_0x43038b,_0x52dcad,_0x22b4a2),this['showTimer']=new ig['Timer'](this['showDuration']),this['showTimer']['pause']();

},'update':function(){
this['parent'](),this['visible']&&0x0<=this['showTimer']['delta']()&&this['controller']['hideInvalidWord']();

},'draw':function(){
this['parent']();
if(this['visible']){
var _0xd49796=ig['system']['context'];
_0xd49796['save']();
var _0x3cdbc0=0x0<this['strokeThickness'];
_0xd49796['fillStyle']=this['color'],_0x3cdbc0&&(_0xd49796['strokeStyle']=this['strokeColor'],_0xd49796['lineWidth']=this['strokeThickness']),_0xd49796['roundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y'],this['corner'],!0x0,_0x3cdbc0),_0xd49796['fillStyle']=this['fontColor'],_0xd49796['textBaseline']='middle',_0xd49796['textAlign']='center',_0xd49796['font']=this['fontSize']+'px\x20poppins-light',_0xd49796['fillText'](_STRINGS['Game']['WordNotFound'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']),_0xd49796['restore']();

}
},'show':function(){
this['visible']||(this['visible']=!0x0,this['showTimer']['reset'](),this['showTimer']['unpause']());

},'hide':function(){
this['visible']=!0x1,this['showTimer']['pause']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.confetti')['requires']('impact.entity')['defines'](function(){
EntityConfetti=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'particles':[],'maxParticles':0x0,'particleLimit':0x12c,'anglex':0x0,'alpha':0x0,'active':!0x1,'zIndex':0x13,'init':function(_0x10389a,_0x50310b,_0x48b734){
this['parent'](_0x10389a,_0x50310b,_0x48b734),this['maxParticles']=0x64,_0x10389a='255,0,0\x20255,0,0\x20255,0,0\x200,0,255\x200,0,255\x200,0,255\x20255,255,255\x20255,255,255'['split']('\x20'),_0x48b734['hp']&&_0x10389a['push']('250,202,23');
for(_0x48b734=0x0;
_0x48b734<this['maxParticles'];
_0x48b734++)this['particles']['push']({
'x':Math['random']()*ig['system']['width'],'y':Math['random']()*ig['system']['height'],'r':this['randomInt'](0x14,0x3c),'d':Math['random']()*this['maxParticles']+0x5,'color':'rgba('+_0x10389a[this['randomInt'](0x0,_0x10389a['length']-0x1)]+',\x200.7)','tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':0.07*Math['random']()+0.05,'tiltAngle':0x0
});

},'randomInt':function(_0x3a7d9a,_0x1769b6){
return Math['floor'](Math['random']()*(_0x1769b6-_0x3a7d9a+0x1))+_0x3a7d9a;

},'update':function(){
if(this['active']){
this['anglex']+=0.01;
for(var _0x2e65e4=0x0;
_0x2e65e4<this['maxParticles'];
_0x2e65e4++){
var _0x3a07fe=this['particles'][_0x2e65e4];
_0x3a07fe['tiltAngle']+=_0x3a07fe['tiltAngleIncremental'],_0x3a07fe['y']+=(Math['cos'](this['anglex']+_0x3a07fe['d'])+0x1+_0x3a07fe['r']/0x2)/0x2,_0x3a07fe['x']+=Math['sin'](this['anglex']),_0x3a07fe['tilt']=0xf*Math['sin'](_0x3a07fe['tiltAngle']-_0x2e65e4/0x3);
if(_0x3a07fe['x']>ig['system']['width']+0x5||-0x5>_0x3a07fe['x']||_0x3a07fe['y']>ig['system']['height'])this['particles'][_0x2e65e4]=0x0<_0x2e65e4%0x5||0x0==_0x2e65e4%0x2?{
'x':Math['random']()*ig['system']['width'],'y':-0xa,'r':_0x3a07fe['r'],'d':_0x3a07fe['d'],'color':_0x3a07fe['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngle':_0x3a07fe['tiltAngle'],'tiltAngleIncremental':_0x3a07fe['tiltAngleIncremental']
}:0x0<Math['sin'](this['anglex'])?{
'x':-0x5,'y':Math['random']()*ig['system']['height'],'r':_0x3a07fe['r'],'d':_0x3a07fe['d'],'color':_0x3a07fe['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':_0x3a07fe['tiltAngleIncremental']
}:{
'x':ig['system']['width']+0x5,'y':Math['random']()*ig['system']['height'],'r':_0x3a07fe['r'],'d':_0x3a07fe['d'],'color':_0x3a07fe['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':_0x3a07fe['tiltAngleIncremental']
};

}this['parent']();

}
},'draw':function(){
this['active']&&(this['parent'](),this['manualDraw']());

},'manualDraw':function(){
var _0x6ab942=ig['system']['context'];
_0x6ab942['save'](),_0x6ab942['globalAlpha']=this['alpha'];
for(var _0x40ec29=0x0;
_0x40ec29<this['maxParticles'];
_0x40ec29++){
var _0x3fcfae=this['particles'][_0x40ec29];
_0x6ab942['beginPath'](),_0x6ab942['lineWidth']=_0x3fcfae['r']/0x2,_0x6ab942['strokeStyle']=_0x3fcfae['color'],_0x6ab942['moveTo'](_0x3fcfae['x']+_0x3fcfae['tilt']+_0x3fcfae['r']/0x4,_0x3fcfae['y']),_0x6ab942['lineTo'](_0x3fcfae['x']+_0x3fcfae['tilt'],_0x3fcfae['y']+_0x3fcfae['tilt']+_0x3fcfae['r']/0x4),_0x6ab942['stroke']();

}_0x6ab942['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-toggle','game.entities.ui.keyboard','game.entities.ui.letter-box','game.entities.ui.popup-win','game.entities.ui.popup-game-over','game.entities.ui.popup-instruction','game.entities.ui.popup-invalid-word','game.entities.confetti')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'size':{
'x':0x408,'y':0x578
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet_btn_instruction':new ig['AnimationSheet']('media/graphics/game/btn-instruction.png',0x58,0x58),'animSheet_btn_giveup':new ig['AnimationSheet']('media/graphics/game/btn-give-up.png',0xe2,0x46),'animSheet_btn_sound_on':new ig['AnimationSheet']('media/graphics/game/btn-sound-on.png',0x57,0x58),'animSheet_btn_sound_off':new ig['AnimationSheet']('media/graphics/game/btn-sound-off.png',0x58,0x58),'maxWordLength':0x5,'maxTry':0x6,'hidden_word':'','player_answer':'','player_answers':[],'letterBoxes':[],'currentRow':0x0,'currentColumn':0x0,'backgroundColor':'#f4f4f9','typingAreaColor':'#f0f1f7','typingAreaStrokeColor':'#c4c0d3','typingAreaStrokeThickness':0x4,'score':0x0,'bestScore':0x0,'receiveInput':!0x0,'gameEnded':!0x1,'giveUp':!0x1,'letterCheckStates':[],'letterBoxStates':[],'letterBoxAnimState':0x0,'letterBoxAnimations':{
'none':0x0,'flip':0x1,'jump':0x2,'delete':0x3
},'letterBoxAnimInterval':0x0,'letterBoxAnimTimer':0x0,'letterBoxAnimColumn':0x0,'lastWidth':0x0,'lastHeight':0x0,'portraitScaling':!0x0,'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'init':function(_0x595a16,_0x8a4219,_0x2a9b74){
this['parent'](_0x595a16,_0x8a4219,_0x2a9b74),this['setAnchoredPosition'](0x0,0x0,'center-middle'),this['keyboard']=ig['game']['spawnEntity'](EntityKeyboard,0x0,0x0,{
'controller':this
}),this['confetti']=ig['game']['spawnEntity'](EntityConfetti,0x0,0x0),this['popup_invalid']=ig['game']['spawnEntity'](EntityPopupInvalidWord,0x0,-0x5a,{
'controller':this,'anchorType':'center-middle'
}),this['btn_instruction']=ig['game']['spawnEntity'](EntityButton,0x12c,0x4d,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_instruction'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x57,'y':0x57
},'anchorType':'top','onReleased':this['showInstruction']['bind'](this),'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'portraitScaling':!0x0
}),this['btn_sound']=ig['game']['spawnEntity'](EntityButtonToggle,0x1a9,0x4b,{
'animations':{
'on_normal':{
'animSheet':this['animSheet_btn_sound_on'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
},'off_normal':{
'animSheet':this['animSheet_btn_sound_off'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x58,'y':0x58
},'anchorType':'top','onReleased':this['toggleSound']['bind'](this),'isOn':ig['game']['sessionData']['sound'],'clickSound':!0x1,'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'portraitScaling':!0x0
}),this['btn_giveup']=ig['game']['spawnEntity'](EntityButton,-0x168,0x4a,{
'size':{
'x':0xe2,'y':0x46
},'anchorType':'top','animations':{
'normal':{
'animSheet':this['animSheet_btn_giveup'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'label':_STRINGS['Game']['GiveUp'],'labelOffset':{
'x':0x0,'y':0x1
},'font':'poppins-medium','fontColor':'#f1f3f8','fontSize':0x22,'onReleased':this['onGiveUpClick']['bind'](this),'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'portraitScaling':!0x0
}),_0x2a9b74=this['maxWordLength'];
var _0x356496=this['maxTry'],_0x4e6cb7=0x14,_0x1ca282=0x43-0x43*_0x2a9b74-_0x4e6cb7*Math['floor'](0.5*_0x2a9b74),_0x215eba=0x43-0x43*_0x356496-_0x4e6cb7*Math['floor'](0.5*_0x356496)-0x5b,_0x4e6cb7=0x86+_0x4e6cb7;
for(_0x8a4219=0x0;
_0x8a4219<_0x356496;
_0x8a4219++){
this['letterBoxes']['push']([]);
for(_0x595a16=0x0;
_0x595a16<_0x2a9b74;
_0x595a16++){
var _0x446e1a=ig['game']['spawnEntity'](EntityLetterBox,_0x1ca282+_0x4e6cb7*_0x595a16,_0x215eba+_0x4e6cb7*_0x8a4219,{
'portraitScaling':!0x0,'maxPortraitAnchorScale':1.5,'maxPortraitScale':1.5
});
this['letterBoxes'][_0x8a4219]['push'](_0x446e1a);

}
}this['nextWord'](),ig['game']['firstPlayTutorial']&&(ig['game']['firstPlayTutorial']=!0x1,this['showInstruction'](!0x0));
for(_0x595a16=0x0;
_0x595a16<this['maxWordLength'];
_0x595a16++)this['letterCheckStates']['push']({
'state':ig['game']['letterStates']['none'],'index':-0x1
}),this['letterBoxStates']['push'](ig['game']['letterStates']['none']);
var _0x30f490=ig['game']['spawnEntity'](EntityScreenOverlay,0x0,0x0,{
'color':this['backgroundColor'],'alpha':0x1
});
_0x30f490['fade'](0x1,0x0,0.25,function(){
_0x30f490['kill']();

}['bind'](_0x30f490)),ig['game']['sortEntitiesDeferred']();

},'update':function(){
if(this['lastWidth']!==ig['system']['width']||this['lastHeight']!==ig['system']['height'])this['onResolutionChange'](),this['lastWidth']=ig['system']['width'],this['lastHeight']=ig['system']['height'];
this['parent'](),this['checkButtonInput'](),this['updateLetterBoxAnimation']();

},'updateLetterBoxAnimation':function(){
if(this['letterBoxAnimState']!==this['letterBoxAnimations']['none']&&(this['letterBoxAnimTimer']-=ig['system']['tick'],0x0>=this['letterBoxAnimTimer']))switch(this['letterBoxAnimState']){
case this['letterBoxAnimations']['flip']:this['updateLetterBoxReveal']();
break;
case this['letterBoxAnimations']['jump']:this['updateLetterBoxJump']();
break;
case this['letterBoxAnimations']['delete']:this['updateLetterBoxDelete']();

}
},'updateLetterBoxReveal':function(){
if(this['letterBoxAnimColumn']>=this['maxWordLength'])this['letterBoxAnimState']=this['letterBoxAnimations']['none'],this['player_answers']['push'](this['player_answer']),this['hidden_word']==this['player_answer']?this['correctAnswer']():this['nextRow']();
else{
var _0x4c46ee=this['letterBoxes'][this['currentRow']][this['letterBoxAnimColumn']],_0x459432=this['letterBoxStates'][this['letterBoxAnimColumn']];
_0x4c46ee['flipHorizontal'](),_0x4c46ee['changeStateOnTime'](!0x1,_0x459432,0.1),this['letterBoxAnimColumn']++,this['letterBoxAnimTimer']=this['letterBoxAnimInterval'],this['keyboard']['changeButtonColor'](_0x4c46ee['letter'],_0x459432),_0x459432===ig['game']['letterStates']['contain']||_0x459432===ig['game']['letterStates']['correct']?ig['soundHandler']['sfxPlayer']['play']('letter'+this['letterBoxAnimColumn']):ig['soundHandler']['sfxPlayer']['play']('flip');

}
},'updateLetterBoxJump':function(){
this['letterBoxAnimColumn']>=this['maxWordLength']?(this['letterBoxAnimState']=this['letterBoxAnimations']['none'],this['showWin']()):(this['letterBoxes'][this['currentRow']][this['letterBoxAnimColumn']]['jump'](),this['letterBoxAnimColumn']++,this['letterBoxAnimTimer']=this['letterBoxAnimInterval']);

},'updateLetterBoxDelete':function(){
if(this['letterBoxAnimColumn']>=this['maxWordLength'])this['letterBoxAnimState']=this['letterBoxAnimations']['none'],this['receiveInput']=!0x0;
else{
var _0x162c51=this['letterBoxes'][this['currentRow']][this['maxWordLength']-this['letterBoxAnimColumn']-0x1];
_0x162c51['flipHorizontal'](),_0x162c51['changeStateOnTime']('',ig['game']['letterStates']['none'],0.1),this['letterBoxAnimColumn']++,this['letterBoxAnimTimer']=this['letterBoxAnimInterval'];

}
},'playLetterBoxAnimation':function(_0x6e643,_0x3383e6){
this['letterBoxAnimState']=_0x6e643,this['letterBoxAnimTimer']=this['letterBoxAnimInterval']=_0x3383e6,this['letterBoxAnimColumn']=0x0;

},'draw':function(){
this['parent']();
var _0x52e6aa=ig['system']['context'];
_0x52e6aa['save'](),_0x52e6aa['fillStyle']=this['backgroundColor'],_0x52e6aa['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x52e6aa['fillStyle']=this['typingAreaColor'],_0x52e6aa['strokeStyle']=this['typingAreaStrokeColor'],_0x52e6aa['lineWidth']=this['typingAreaStrokeThickness'],_0x52e6aa['fillRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height']),_0x52e6aa['strokeRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height']),_0x52e6aa['fillStyle']='#1b1044',_0x52e6aa['textBaseline']='middle',_0x52e6aa['textAlign']='center',_0x52e6aa['font']=0x50*ig['game']['portraitEntityScale']+'px\x20poppins-medium';
var _0x291fb2=0x834<ig['system']['height']?0x64*Math['min'](0x1,(ig['system']['height']-0x834)/0x2bc):0x0,_0x10d488=this['letterBoxes'][0x0][0x0];
_0x52e6aa['fillText'](this['score'],0.5*ig['system']['width'],0x834<ig['system']['height']?_0x10d488['pos']['y']-0x50-_0x291fb2:this['btn_sound']['pos']['y']+0.5*this['btn_sound']['size']['y']),_0x52e6aa['restore']();

},'checkButtonInput':function(){
this['receiveInput']&&!this['gameEnded']&&(ig['input']['pressed']('A')?this['addLetter']('a'):ig['input']['pressed']('B')?this['addLetter']('b'):ig['input']['pressed']('C')?this['addLetter']('c'):ig['input']['pressed']('D')?this['addLetter']('d'):ig['input']['pressed']('E')?this['addLetter']('e'):ig['input']['pressed']('F')?this['addLetter']('f'):ig['input']['pressed']('G')?this['addLetter']('g'):ig['input']['pressed']('H')?this['addLetter']('h'):ig['input']['pressed']('I')?this['addLetter']('i'):ig['input']['pressed']('J')?this['addLetter']('j'):ig['input']['pressed']('K')?this['addLetter']('k'):ig['input']['pressed']('L')?this['addLetter']('l'):ig['input']['pressed']('M')?this['addLetter']('m'):ig['input']['pressed']('N')?this['addLetter']('n'):ig['input']['pressed']('O')?this['addLetter']('o'):ig['input']['pressed']('P')?this['addLetter']('p'):ig['input']['pressed']('Q')?this['addLetter']('q'):ig['input']['pressed']('R')?this['addLetter']('r'):ig['input']['pressed']('S')?this['addLetter']('s'):ig['input']['pressed']('T')?this['addLetter']('t'):ig['input']['pressed']('U')?this['addLetter']('u'):ig['input']['pressed']('V')?this['addLetter']('v'):ig['input']['pressed']('W')?this['addLetter']('w'):ig['input']['pressed']('X')?this['addLetter']('x'):ig['input']['pressed']('Y')?this['addLetter']('y'):ig['input']['pressed']('Z')?this['addLetter']('z'):ig['input']['pressed']('DELETE')?this['removeLetter']():ig['input']['pressed']('ENTER')&&this['checkAnswer']());

},'checkInput':function(_0x3fa689){
this['receiveInput']&&!this['gameEnded']&&('ENTER'==_0x3fa689?this['checkAnswer']():'DELETE'==_0x3fa689?this['removeLetter']():this['addLetter'](_0x3fa689));

},'addLetter':function(_0x4644c2){
if(!(this['currentColumn']>=this['maxWordLength'])){
this['player_answer']+=_0x4644c2['toLowerCase']();
var _0x193470=this['letterBoxes'][this['currentRow']][this['currentColumn']];
_0x193470['changeLetter'](_0x4644c2['toUpperCase']()),_0x193470['scaleUp'](),this['currentColumn']++,ig['soundHandler']['sfxPlayer']['play']('typing');

}
},'removeLetter':function(){
0x0>=this['currentColumn']||(this['player_answer']=this['player_answer']['slice'](0x0,this['player_answer']['length']-0x1),0x0<this['currentColumn']&&this['letterBoxes'][this['currentRow']][this['currentColumn']-0x1]['changeLetter'](''),this['currentColumn']--,ig['soundHandler']['sfxPlayer']['play']('typing'));

},'checkAnswer':function(){
if(this['player_answer']['length']==this['maxWordLength']){
if(-0x1<_PUZZLE_WORDS['indexOf'](this['player_answer'])||-0x1<_WORDS['indexOf'](this['player_answer'])){
for(var _0x45cecc=0x0;
_0x45cecc<this['maxWordLength'];
_0x45cecc++){
this['letterBoxStates'][_0x45cecc]=ig['game']['letterStates']['filled'];
var _0x19a753=this['letterCheckStates'][_0x45cecc];
_0x19a753['state']=ig['game']['letterStates']['none'],_0x19a753['index']=-0x1;

}this['receiveInput']=!0x1;
for(var _0xa6ef93=this['player_answer']['split'](''),_0x5204cd=0x0;
_0x5204cd<this['maxWordLength'];
_0x5204cd++)if(_0x19a753=this['letterCheckStates'][_0x5204cd],this['hidden_word'][_0x5204cd]==_0xa6ef93[_0x5204cd])_0x19a753['state']=ig['game']['letterStates']['correct'],_0x19a753['index']=_0x5204cd,_0xa6ef93[_0x5204cd]=null;
else{
for(_0x45cecc=0x0;
_0x45cecc<this['maxWordLength'];
_0x45cecc++)if(this['hidden_word'][_0x5204cd]==_0xa6ef93[_0x45cecc]){
if(_0x19a753['state']==ig['game']['letterStates']['contain']){
var _0x199826=Math['abs'](_0x19a753['index']-_0x5204cd),_0x2f2758=Math['abs'](_0x45cecc-_0x5204cd);
_0x19a753['index']=_0x199826<_0x2f2758?_0x19a753['index']:_0x45cecc;

}else _0x19a753['state']=ig['game']['letterStates']['contain'],_0x19a753['index']=_0x45cecc;

}
}for(_0x45cecc=0x0;
_0x45cecc<this['maxWordLength'];
_0x45cecc++)_0x19a753=this['letterCheckStates'][_0x45cecc],-0x1<_0x19a753['index']&&this['letterBoxStates'][_0x19a753['index']]!==ig['game']['letterStates']['correct']&&(this['letterBoxStates'][_0x19a753['index']]=_0x19a753['state']);
this['playLetterBoxAnimation'](this['letterBoxAnimations']['flip'],0.2);

}else this['showInvalidWord']();

}ig['soundHandler']['sfxPlayer']['play']('button');

},'clearLetters':function(){
this['player_answer']='';
for(var _0x2be043=this['maxWordLength'],_0x2e2ded=this['maxTry'],_0x5a4699=0x0;
_0x5a4699<_0x2e2ded;
_0x5a4699++)for(var _0x2fb765=0x0;
_0x2fb765<_0x2be043;
_0x2fb765++){
var _0x4ff958=this['letterBoxes'][_0x5a4699][_0x2fb765];
''!=_0x4ff958['letter']&&(_0x4ff958['flipHorizontal'](),_0x4ff958['changeStateOnTime']('',ig['game']['letterStates']['none'],0.1));

}this['receiveInput']=!0x0,ig['soundHandler']['sfxPlayer']['play']('flip');

},'clearRow':function(){
this['player_answer']='',this['currentColumn']=0x0,this['playLetterBoxAnimation'](this['letterBoxAnimations']['delete'],0.05),ig['soundHandler']['sfxPlayer']['play']('flip');

},'nextRow':function(){
this['currentRow']++,this['currentColumn']=0x0,this['player_answer']='',this['receiveInput']=!0x0,this['player_answers']['length']>=this['maxTry']&&this['gameover']();

},'nextWord':function(){
0x0==ig['game']['hiddenWordPool']['length']&&(ig['game']['hiddenWordPool']=_PUZZLE_WORDS['slice']());
var _0x341ab1=Math['floor'](Math['random']()*ig['game']['hiddenWordPool']['length']);
this['hidden_word']=ig['game']['hiddenWordPool'][_0x341ab1],ig['game']['hiddenWordPool']['splice'](_0x341ab1,0x1),this['clearLetters'](),this['player_answers']=[],this['receiveInput']=!0x0,this['btn_giveup']['isLocked']=!0x1,this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['keyboard']['isLocked']=!0x1,this['currentColumn']=this['currentRow']=0x0,this['keyboard']['resetButtonState']();

},'correctAnswer':function(){
this['receiveInput']=!0x1,this['btn_giveup']['isLocked']=!0x0,this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['keyboard']['isLocked']=!0x0,this['score']+=0x5+(this['maxTry']-this['currentRow']-0x1),this['bestScore']=ig['game']['sessionData']['score'],this['score']>this['bestScore']&&(this['bestScore']=this['score'],ig['game']['sessionData']['score']=this['score'],ig['game']['saveAll']()),this['playLetterBoxAnimation'](this['letterBoxAnimations']['jump'],0.1),this['showConfetti'](),ig['soundHandler']['sfxPlayer']['play']('win');

},'gameover':function(){
this['gameEnded']=!0x0,this['receiveInput']=!0x1,this['btn_giveup']['isLocked']=!0x0,this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['bestScore']=ig['game']['sessionData']['score'],this['popup_gameover']=ig['game']['spawnEntity'](EntityPopupGameOver,0x0,0x0,{
'controller':this,'anchorType':'center-middle'
}),ig['game']['sortEntitiesDeferred'](),this['score']>this['bestScore']&&(this['bestScore']=this['score'],ig['game']['sessionData']['score']=this['score'],ig['game']['saveAll']());

},'onGiveUpClick':function(){
this['giveUp']=!0x0,this['gameover']();

},'showInstruction':function(_0x5e9841){
this['receiveInput']=!0x1,this['btn_giveup']['isLocked']=!0x0,this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['popup_instruction']=ig['game']['spawnEntity'](EntityPopupInstruction,0x0,0x0,{
'controller':this,'anchorType':'center-middle','tutorial':_0x5e9841
}),ig['game']['sortEntitiesDeferred']();

},'hideInstruction':function(){
this['receiveInput']=!0x0,this['btn_giveup']['isLocked']=!0x1,this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['popup_instruction']['moveOut']();

},'showInvalidWord':function(){
this['receiveInput']=!0x1;
if(!this['popup_invalid']['visible']){
this['popup_invalid']['show']();
for(var _0x537fb9=0x0;
_0x537fb9<this['maxWordLength'];
_0x537fb9++)this['letterBoxes'][this['currentRow']][_0x537fb9]['shake']();

}
},'hideInvalidWord':function(){
this['clearRow'](),this['popup_invalid']['hide']();

},'showSettings':function(){
this['receiveInput']=!0x1,this['btn_giveup']['isLocked']=!0x0,this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['keyboard']['isLocked']=!0x0,this['popup_settings']=ig['game']['spawnEntity'](EntityPopupSettings,0x0,-0x53,{
'controller':this,'anchorType':'center-middle'
}),ig['game']['sortEntitiesDeferred']();

},'hideSettings':function(){
this['receiveInput']=!0x0,this['btn_giveup']['isLocked']=!0x1,this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['keyboard']['isLocked']=!0x1,this['popup_settings']['moveOut']();

},'showWin':function(){
this['popup_win']=ig['game']['spawnEntity'](EntityPopupWin,0x0,-0x53,{
'controller':this,'anchorType':'center-middle'
}),ig['game']['sortEntitiesDeferred']();

},'showConfetti':function(){
this['confetti']['active']=!0x0,this['confetti']['alpha']=0x0,this['confetti']['tween']({
'alpha':0x1
},0.5)['start']();

},'hideConfetti':function(){
this['confetti']['tween']({
'alpha':0x0
},0.5,{
'onComplete':this['inactiveConfetti']['bind'](this)
})['start']();

},'inactiveConfetti':function(){
this['confetti']['active']=!0x1;

},'toHomeScreen':function(){
ig['game']['director']['jumpTo'](LevelMenu);

},'retry':function(){
ig['game']['director']['jumpTo'](LevelGameplay);

},'onResolutionChange':function(){
this['setScale'](this['scale']['x'],this['scale']['y']),this['btn_instruction']['setScale'](this['btn_instruction']['scale']['x'],this['btn_instruction']['scale']['y']),this['btn_sound']['setScale'](this['btn_sound']['scale']['x'],this['btn_sound']['scale']['y']),this['btn_giveup']['setScale'](this['btn_giveup']['scale']['x'],this['btn_giveup']['scale']['y']),this['keyboard']['onResolutionChange']();
for(var _0x433955=this['maxWordLength'],_0x3e29b3=this['maxTry'],_0x4e213f=0x0;
_0x4e213f<_0x3e29b3;
_0x4e213f++)for(var _0x7887b6=0x0;
_0x7887b6<_0x433955;
_0x7887b6++){
var _0x2577ec=this['letterBoxes'][_0x4e213f][_0x7887b6];
_0x2577ec['setScale'](_0x2577ec['scale']['x']*_0x2577ec['boxScale']['x'],_0x2577ec['scale']['y']*_0x2577ec['boxScale']['y']);

}this['popup_gameover']&&this['popup_gameover']['setScale'](this['popup_gameover']['scale']['x'],this['popup_gameover']['scale']['y']);

},'toggleSound':function(){
ig['game']['sessionData']['sound']?(ig['game']['sessionData']['sound']=!0x1,ig['soundHandler']['muteSFX']()):(ig['game']['sessionData']['sound']=!0x0,ig['soundHandler']['unmuteSFX'](),ig['soundHandler']['sfxPlayer']['play']('button')),this['btn_sound']['isOn']=ig['game']['sessionData']['sound'],ig['game']['saveAll']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.gameplay')['requires']('impact.image','game.entities.controllers.game-controller','game.entities.pointer')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.scale','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.draw-round-rectangle','plugins.responsive.responsive-anchor-pivot','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.menu','game.levels.gameplay')['defines'](function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['$$_$']+_['_$']+_['$$__']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'.\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['__$']+_['__$']+_['$$$']+_['$$$$']+'(\x5c\x22\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)<'+_['___']+'){
\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'!=\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'){
'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+(![]+'')[_['_$_']]+_['_$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'(\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['$__']+_['___']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['$__']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+'\x5c'+_['__$']+_['$$$']+_['__$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+'...\x5c\x22);
$(\x5c\x22#'+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c\x22).\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'();
'+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+_['$$__']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$_$']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+');

}
}'+'\x22')())(),MyGame=ig['Game']['extend']({
'name':'MJS-Game-Wordler','version':'1.0.0','frameworkVersion':'1.1.1','sessionData':{

},'io':null,'paused':![],'tweens':null,'firstPlayTutorial':!![],'letterStates':{
'none':0x0,'filled':0x1,'contain':0x2,'correct':0x3
},'portraitEntityScale':0x1,'hiddenWordPool':[],'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize'](),this['setupInput']();

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':![],'score':0x0
};

},'setupInput':function(){
ig['input']['bind'](ig['KEY']['A'],'A'),ig['input']['bind'](ig['KEY']['B'],'B'),ig['input']['bind'](ig['KEY']['C'],'C'),ig['input']['bind'](ig['KEY']['D'],'D'),ig['input']['bind'](ig['KEY']['E'],'E'),ig['input']['bind'](ig['KEY']['F'],'F'),ig['input']['bind'](ig['KEY']['G'],'G'),ig['input']['bind'](ig['KEY']['H'],'H'),ig['input']['bind'](ig['KEY']['I'],'I'),ig['input']['bind'](ig['KEY']['J'],'J'),ig['input']['bind'](ig['KEY']['K'],'K'),ig['input']['bind'](ig['KEY']['L'],'L'),ig['input']['bind'](ig['KEY']['M'],'M'),ig['input']['bind'](ig['KEY']['N'],'N'),ig['input']['bind'](ig['KEY']['O'],'O'),ig['input']['bind'](ig['KEY']['P'],'P'),ig['input']['bind'](ig['KEY']['Q'],'Q'),ig['input']['bind'](ig['KEY']['R'],'R'),ig['input']['bind'](ig['KEY']['S'],'S'),ig['input']['bind'](ig['KEY']['T'],'T'),ig['input']['bind'](ig['KEY']['U'],'U'),ig['input']['bind'](ig['KEY']['V'],'V'),ig['input']['bind'](ig['KEY']['W'],'W'),ig['input']['bind'](ig['KEY']['X'],'X'),ig['input']['bind'](ig['KEY']['Y'],'Y'),ig['input']['bind'](ig['KEY']['Z'],'Z'),ig['input']['bind'](ig['KEY']['DELETE'],'DELETE'),ig['input']['bind'](ig['KEY']['BACKSPACE'],'DELETE'),ig['input']['bind'](ig['KEY']['ENTER'],'ENTER'),ig['input']['bind'](ig['KEY']['ESC'],'ESCAPE');

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x21c79a=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x21c79a,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x21c79a);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x26d076){
console['log'](_0x26d076);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGameplay]):this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x4f1a3c){
console['log'](_0x4f1a3c),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);
if(!this['sessionData']['sound'])ig['soundHandler']['muteSFX']();
if(!this['sessionData']['music'])ig['soundHandler']['muteBGM']();
ig['soundHandler']['bgmPlayer']['volume'](0x0),ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'fpsCount':function(){
!this['fpsTimer']&&(this['fpsTimer']=new ig['Timer'](0x1)),this['fpsTimer']&&this['fpsTimer']['delta']()<0x0?this['fpsCounter']!=null?this['fpsCounter']++:this['fpsCounter']=0x0:(ig['game']['fps']=this['fpsCounter'],this['fpsCounter']=0x0,this['fpsTimer']['reset']());

},'endGame':function(){
console['log']('End\x20game'),ig['soundHandler']['bgmPlayer']['stop'](),ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...'),this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x45b097){
for(i=0x0;
i<_0x45b097['length'];
i++){
if($('#'+_0x45b097[i]))$('#'+_0x45b097[i])['show']();
if(document['getElementById'](_0x45b097[i]))document['getElementById'](_0x45b097[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x385a54){
for(i=0x0;
i<_0x385a54['length'];
i++){
if($('#'+_0x385a54[i]))$('#'+_0x385a54[i])['hide']();
if(document['getElementById'](_0x385a54[i]))document['getElementById'](_0x385a54[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['portraitEntityScale']=Math['max'](0x1,Math['min'](ig['system']['height']/ ig['system']['width'],0x2)),this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x1a11c8=0x0;
_0x1a11c8<this['entities']['length'];
_0x1a11c8++){
this['entities'][_0x1a11c8]['ignorePause']&&this['entities'][_0x1a11c8]['update']();

}
},'checkWhilePaused':function(){
var _0x552bf8={

};
for(var _0x5be81f=0x0;
_0x5be81f<this['entities']['length'];
_0x5be81f++){
var _0xf339c6=this['entities'][_0x5be81f];
if(_0xf339c6['ignorePause']){
if(_0xf339c6['type']==ig['Entity']['TYPE']['NONE']&&_0xf339c6['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0xf339c6['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x1669fa={

},_0x35be4b=Math['floor'](_0xf339c6['pos']['x']/this['cellSize']),_0x92aeff=Math['floor'](_0xf339c6['pos']['y']/this['cellSize']),_0x376631=Math['floor']((_0xf339c6['pos']['x']+_0xf339c6['size']['x'])/this['cellSize'])+0x1,_0x188ea3=Math['floor']((_0xf339c6['pos']['y']+_0xf339c6['size']['y'])/this['cellSize'])+0x1;
for(var _0x1d4807=_0x35be4b;
_0x1d4807<_0x376631;
_0x1d4807++){
for(var _0x128a81=_0x92aeff;
_0x128a81<_0x188ea3;
_0x128a81++){
if(!_0x552bf8[_0x1d4807])_0x552bf8[_0x1d4807]={

},_0x552bf8[_0x1d4807][_0x128a81]=[_0xf339c6];
else{
if(!_0x552bf8[_0x1d4807][_0x128a81])_0x552bf8[_0x1d4807][_0x128a81]=[_0xf339c6];
else{
var _0x547a02=_0x552bf8[_0x1d4807][_0x128a81];
for(var _0x421bc9=0x0;
_0x421bc9<_0x547a02['length'];
_0x421bc9++){
_0xf339c6['touches'](_0x547a02[_0x421bc9])&&!_0x1669fa[_0x547a02[_0x421bc9]['id']]&&(_0x1669fa[_0x547a02[_0x421bc9]['id']]=!![],ig['Entity']['checkPair'](_0xf339c6,_0x547a02[_0x421bc9]));

}_0x547a02['push'](_0xf339c6);

}
}
}
}
}
}
},'draw':function(){
this['parent'](),this['dctf']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x4ea5e4,_0xf9c898,_0x41b4e7){
var _0x53794c=_0x4ea5e4['canvas'];
_0x4ea5e4['clearRect'](0x0,0x0,_0xf9c898,_0x41b4e7),_0x53794c['style']['display']='none',_0x53794c['offsetHeight'],_0x53794c['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#000000',ig['system']['context']['globalAlpha']=0.35,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width']/0x4,ig['system']['height']),ig['system']['context']['globalAlpha']=0x1;
if(this['debug']&&this['debug']['length']>0x0)for(i=0x0;
i<this['debug']['length'];
i++){
ig['system']['context']['font']='10px\x20Arial',ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
}
}
},'debugCL':function(_0x57a515){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x57a515)):(this['debug']['length']<0x32?this['debug']['push'](_0x57a515):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x57a515)),this['debugLine']++),console['log'](_0x57a515);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x1b3eeb=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x1b3eeb['save'](),_0x1b3eeb['textBaseline']='bottom',_0x1b3eeb['textAlign']='left',_0x1b3eeb['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x1b3eeb['fillStyle']=fillStyle||'#ffffff',_0x1b3eeb['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x1b3eeb['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x30bbfd=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x30bbfd,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x30bbfd,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});

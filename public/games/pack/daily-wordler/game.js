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
'Settings':'SETTINGS','On':'ON','Off':'OFF','WellDone':'WELL\x20DONE!','PuzzleFinished':['You\x27ve\x20completed\x20all','the\x20puzzles\x20for\x20today!'],'PuzzleSkipped':'PUZZLE\x20SKIPPED','Correct':'CORRECT','Incorrect':'INCORRECT','Score':'Score','BestScore':'Best\x20Score','WordNotFound':'Word\x20not\x20found\x20in\x20the\x20list','GameOver':'GAME\x20OVER','HiddenWord':'Hidden\x20Word','GiveUp':'GIVE\x20UP','Puzzle':'PUZZLE','DailyInfo':['Come\x20back\x20tomorrow','for\x20more\x20puzzles!'],'Instruction':'INSTRUCTIONS','Instructions':[['Guess\x20the\x20hidden\x20word\x20in\x206\x20tries.'],['Type\x20a\x20valid\x20word\x20then\x20press\x20\x22Enter\x22.','Letters\x20can\x20be\x20repeated.'],['The\x20letters\x20of\x20your\x20answers\x20will\x20be\x20highlighted','based\x20on\x20the\x20hidden\x20word.']],'NotInWord':'Not\x20found\x20in\x20the\x20hidden\x20word','InWordWrongOrder':'Correct\x20letter\x20but\x20wrong\x20order','InwordCorrectOrder':'Correct\x20letters\x20and\x20order'
},'Results':{
'Title':'High\x20score'
},'RewardedAds':{
'Congratulations':'CONGRATULATIONS','Confirm':'CONFIRM','OfferText1':'YES','DeclineText1':'NO,\x20THANKS','OptionText1':'Would\x20you\x20like\x20to\x20get\x20extra\x20round?','SuccessMessage1':'Additional\x20round\x20awarded','FailedMessage1':'Reward\x20Unavailable'
}
},_PUZZLE_WORDS='which\x20there\x20their\x20about\x20would\x20these\x20other\x20words\x20could\x20write\x20first\x20water\x20after\x20where\x20right\x20think\x20three\x20years\x20place\x20sound\x20great\x20again\x20still\x20every\x20small\x20found\x20those\x20never\x20under\x20might\x20while\x20house\x20world\x20below\x20asked\x20going\x20large\x20until\x20along\x20shall\x20being\x20often\x20earth\x20began\x20since\x20study\x20night\x20light\x20above\x20paper\x20parts\x20young\x20story\x20point\x20times\x20heard\x20whole\x20white\x20given\x20means\x20music\x20miles\x20thing\x20today\x20later\x20using\x20money\x20lines\x20order\x20group\x20among\x20learn\x20known\x20space\x20table\x20early\x20trees\x20short\x20hands\x20state\x20black\x20shown\x20stood\x20front\x20voice\x20kinds\x20makes\x20comes\x20close\x20power\x20lived\x20vowel\x20taken\x20built\x20heart\x20ready\x20quite\x20class\x20bring\x20round\x20horse\x20shows\x20piece\x20green\x20stand\x20birds\x20start\x20river\x20tried\x20least\x20field\x20whose\x20girls\x20leave\x20added\x20color\x20third\x20hours\x20moved\x20plant\x20doing\x20names\x20forms\x20heavy\x20ideas\x20cried\x20check\x20floor\x20begin\x20woman\x20alone\x20plane\x20spell\x20watch\x20carry\x20wrote\x20clear\x20named\x20books\x20child\x20glass\x20human\x20takes\x20party\x20build\x20seems\x20blood\x20sides\x20seven\x20mouth\x20solve\x20north\x20value\x20death\x20maybe\x20happy\x20tells\x20gives\x20looks\x20shape\x20lives\x20steps\x20areas\x20sense\x20speak\x20force\x20ocean\x20speed\x20women\x20metal\x20south\x20grass\x20scale\x20cells\x20lower\x20sleep\x20wrong\x20pages\x20ships\x20needs\x20rocks\x20eight\x20major\x20level\x20total\x20ahead\x20reach\x20stars\x20store\x20sight\x20terms\x20catch\x20works\x20board\x20cover\x20songs\x20equal\x20stone\x20waves\x20guess\x20dance\x20spoke\x20break\x20cause\x20radio\x20weeks\x20lands\x20basic\x20liked\x20trade\x20fresh\x20final\x20fight\x20meant\x20drive\x20spent\x20local\x20waxes\x20knows\x20train\x20bread\x20homes\x20teeth\x20coast\x20thick\x20brown\x20clean\x20quiet\x20sugar\x20facts\x20steel\x20forth\x20rules\x20notes\x20units\x20peace\x20month\x20verbs\x20seeds\x20helps\x20sharp\x20visit\x20woods\x20chief\x20walls\x20cross\x20wings\x20grown\x20cases\x20foods\x20crops\x20fruit\x20stick\x20wants\x20stage\x20sheep\x20nouns\x20plain\x20drink\x20bones\x20apart\x20turns\x20moves\x20touch\x20angle\x20based\x20range\x20marks\x20tired\x20older\x20farms\x20spend\x20shoes\x20goods\x20chair\x20twice\x20cents\x20empty\x20alike\x20style\x20broke\x20pairs\x20count\x20enjoy\x20score\x20shore\x20roots\x20paint\x20heads\x20shook\x20serve\x20angry\x20crowd\x20wheel\x20quick\x20dress\x20share\x20alive\x20noise\x20solid\x20cloth\x20signs\x20hills\x20types\x20drawn\x20worth\x20truck\x20piano\x20upper\x20loved\x20usual\x20faces\x20drove\x20cabin\x20boats\x20towns\x20proud\x20court\x20model\x20prime\x20fifty\x20plans\x20yards\x20prove\x20tools\x20price\x20sheet\x20smell\x20boxes\x20raise\x20match\x20truth\x20roads\x20threw\x20enemy\x20lunch\x20chart\x20scene\x20graph\x20doubt\x20guide\x20winds\x20block\x20grain\x20smoke\x20mixed\x20games\x20wagon\x20sweet\x20topic\x20extra\x20plate\x20title\x20knife\x20fence\x20falls\x20cloud\x20wheat\x20plays\x20enter\x20broad\x20steam\x20atoms\x20press\x20lying\x20basis\x20clock\x20taste\x20grows\x20thank\x20storm\x20agree\x20brain\x20track\x20smile\x20funny\x20beach\x20stock\x20hurry\x20saved\x20sorry\x20giant\x20trail\x20offer\x20ought\x20rough\x20daily\x20avoid\x20keeps\x20throw\x20allow\x20cream\x20laugh\x20edges\x20teach\x20frame\x20bells\x20dream\x20magic\x20occur\x20ended\x20chord\x20false\x20skill\x20holes\x20dozen\x20brave\x20apple\x20climb\x20outer\x20pitch\x20ruler\x20holds\x20fixed\x20costs\x20calls\x20blank\x20staff\x20labor\x20eaten\x20youth\x20tones\x20honor\x20globe\x20gases\x20doors\x20poles\x20loose\x20apply\x20tears\x20exact\x20brush\x20chest\x20layer\x20whale\x20minor\x20faith\x20tests\x20judge\x20items\x20worry\x20waste\x20hoped\x20strip\x20begun\x20aside\x20lakes\x20bound\x20depth\x20candy\x20event\x20worse\x20aware\x20shell\x20rooms\x20ranch\x20image\x20snake\x20aloud\x20dried\x20likes\x20motor\x20pound\x20knees\x20refer\x20fully\x20chain\x20shirt\x20flour\x20drops\x20spite\x20orbit\x20banks\x20shoot\x20curve\x20tribe\x20tight\x20blind\x20slept\x20shade\x20claim\x20flies\x20theme\x20queen\x20fifth\x20union\x20hence\x20straw\x20entry\x20issue\x20birth\x20feels\x20anger\x20brief\x20rhyme\x20glory\x20guard\x20flows\x20flesh\x20owned\x20trick\x20yours\x20sizes\x20noted\x20width\x20burst\x20route\x20lungs\x20uncle\x20bears\x20royal\x20kings\x20forty\x20trial\x20cards\x20brass\x20opera\x20chose\x20owner\x20vapor\x20beats\x20mouse\x20tough\x20wires\x20meter\x20tower\x20finds\x20inner\x20stuck\x20arrow\x20poems\x20label\x20swing\x20solar\x20truly\x20tense\x20beans\x20split\x20rises\x20weigh\x20hotel\x20stems\x20pride\x20swung\x20grade\x20digit\x20badly\x20boots\x20pilot\x20sales\x20swept\x20lucky\x20prize\x20stove\x20tubes\x20acres\x20wound\x20steep\x20slide\x20trunk\x20error\x20porch\x20slave\x20exist\x20faced\x20mines\x20marry\x20juice\x20raced\x20waved\x20goose\x20trust\x20fewer\x20favor\x20mills\x20views\x20joint\x20eager\x20spots\x20blend\x20rings\x20adult\x20index\x20nails\x20horns\x20balls\x20flame\x20rates\x20drill\x20trace\x20skins\x20waxed\x20seats\x20stuff\x20ratio\x20minds\x20dirty\x20silly\x20coins\x20hello\x20trips\x20leads\x20rifle\x20hopes\x20bases\x20shine\x20bench\x20moral\x20fires\x20meals\x20shake\x20shops\x20cycle\x20movie\x20slope\x20canoe\x20teams\x20folks\x20fired\x20bands\x20thumb\x20shout\x20canal\x20habit\x20reply\x20ruled\x20fever\x20crust\x20shelf\x20walks\x20midst\x20crack\x20print\x20tales\x20coach\x20stiff\x20flood\x20verse\x20awake\x20rocky\x20march\x20fault\x20swift\x20faint\x20civil\x20ghost\x20feast\x20blade\x20limit\x20germs\x20reads\x20ducks\x20dairy\x20worst\x20gifts\x20lists\x20stops\x20rapid\x20brick\x20claws\x20beads\x20beast\x20skirt\x20cakes\x20lions\x20frogs\x20tries\x20nerve\x20grand\x20armed\x20treat\x20honey\x20moist\x20legal\x20penny\x20crown\x20shock\x20taxes\x20sixty\x20altar\x20pulls\x20sport\x20drums\x20talks\x20dying\x20dates\x20drank\x20blows\x20lever\x20wages\x20proof\x20drugs\x20tanks\x20sings\x20tails\x20pause\x20herds\x20arose\x20hated\x20clues\x20novel\x20shame\x20burnt\x20races\x20flash\x20weary\x20heels\x20token\x20coats\x20spare\x20shiny\x20alarm\x20dimes\x20sixth\x20clerk\x20mercy\x20sunny\x20guest\x20float\x20shone\x20pipes\x20worms\x20bills\x20sweat\x20suits\x20smart\x20upset\x20rains\x20sandy\x20rainy\x20parks\x20sadly\x20fancy\x20rider\x20unity\x20bunch\x20rolls\x20crash\x20craft\x20newly\x20gates\x20hatch\x20paths\x20funds\x20wider\x20grace\x20grave\x20tides\x20admit\x20shift\x20sails\x20pupil\x20tiger\x20angel\x20cruel\x20agent\x20drama\x20urged\x20patch\x20nests\x20vital\x20sword\x20blame\x20weeds\x20screw\x20vocal\x20bacon\x20chalk\x20cargo\x20crazy\x20acted\x20goats\x20arise\x20witch\x20loves\x20queer\x20dwell\x20backs\x20ropes\x20shots\x20merry\x20phone\x20cheek\x20peaks\x20ideal\x20beard\x20eagle\x20creek\x20cries\x20ashes\x20stall\x20yield\x20mayor\x20opens\x20input\x20fleet\x20tooth\x20cubic\x20wives\x20burns\x20poets\x20apron\x20spear\x20organ\x20cliff\x20stamp\x20paste\x20rural\x20baked\x20chase\x20slice\x20slant\x20knock\x20noisy\x20sorts\x20stays\x20wiped\x20blown\x20piled\x20clubs\x20cheer\x20widow\x20twist\x20tenth\x20hides\x20comma\x20sweep\x20spoon\x20stern\x20crept\x20maple\x20deeds\x20rides\x20muddy\x20crime\x20jelly\x20ridge\x20drift\x20dusty\x20devil\x20tempo\x20humor\x20sends\x20steal\x20tents\x20waist\x20roses\x20reign\x20noble\x20cheap\x20dense\x20linen\x20geese\x20woven\x20posts\x20hired\x20wrath\x20salad\x20bowed\x20tires\x20shark\x20belts\x20grasp\x20blast\x20polar\x20fungi\x20tends\x20pearl\x20loads\x20jokes\x20veins\x20frost\x20hears\x20loses\x20hosts\x20diver\x20phase\x20toads\x20alert\x20tasks\x20seams\x20coral\x20focus\x20naked\x20puppy\x20jumps\x20spoil\x20quart\x20macro\x20fears\x20flung\x20spark\x20vivid\x20brook\x20steer\x20spray\x20decay\x20ports\x20socks\x20urban\x20goals\x20grant\x20minus\x20films\x20tunes\x20shaft\x20firms\x20skies\x20bride\x20wreck\x20flock\x20stare\x20hobby\x20bonds\x20dared\x20faded\x20thief\x20crude\x20pants\x20flute\x20votes\x20tonal\x20radar\x20wells\x20skull\x20hairs\x20argue\x20wears\x20dolls\x20voted\x20caves\x20cared\x20broom\x20scent\x20panel\x20fairy\x20olive\x20bends\x20prism\x20lamps\x20cable\x20peach\x20ruins\x20rally\x20schwa\x20lambs\x20sells\x20cools\x20draft\x20charm\x20limbs\x20brake\x20gazed\x20cubes\x20delay\x20beams\x20fetch\x20ranks\x20array\x20harsh\x20camel\x20vines\x20picks\x20naval\x20purse\x20rigid\x20crawl\x20toast\x20soils\x20sauce\x20basin\x20ponds\x20twins\x20wrist\x20fluid\x20pools\x20brand\x20stalk\x20robot\x20reeds\x20hoofs\x20buses\x20sheer\x20grief\x20bloom\x20dwelt\x20melts\x20risen\x20flags\x20knelt\x20fiber\x20roofs\x20freed\x20armor\x20piles\x20aimed\x20algae\x20twigs\x20lemon\x20ditch\x20drunk\x20rests\x20chill\x20slain\x20panic\x20cords\x20tuned\x20crisp\x20ledge\x20dived\x20swamp\x20clung\x20stole\x20molds\x20yarns\x20liver\x20gauge\x20breed\x20stool\x20gulls\x20awoke\x20gross\x20diary\x20rails\x20belly\x20trend\x20flask\x20stake\x20fried\x20draws\x20actor\x20handy\x20bowls\x20haste\x20scope\x20deals\x20knots\x20moons\x20essay\x20thump\x20hangs\x20bliss\x20dealt\x20gains\x20bombs\x20clown\x20palms\x20cones\x20roast\x20tidal\x20bored\x20chant\x20acids\x20dough\x20camps\x20swore\x20lover\x20hooks\x20males\x20cocoa\x20punch\x20award\x20reins\x20ninth\x20noses\x20links\x20drain\x20fills\x20nylon\x20lunar\x20pulse\x20flown\x20elbow\x20fatal\x20sites\x20moths\x20meats\x20foxes\x20mined\x20attic\x20fiery\x20mount\x20usage\x20swear\x20snowy\x20rusty\x20scare\x20traps\x20relax\x20react\x20valid\x20robin\x20cease\x20gills\x20prior\x20safer\x20polio\x20loyal\x20swell\x20salty\x20marsh\x20vague\x20weave\x20mound\x20seals\x20mules\x20virus\x20scout\x20acute\x20windy\x20stout\x20folds\x20seize\x20hilly\x20joins\x20pluck\x20stack\x20lords\x20dunes\x20burro\x20hawks\x20trout\x20feeds\x20scarf\x20halls\x20coals\x20towel\x20souls\x20elect\x20buggy\x20pumps\x20loans\x20spins\x20files\x20oxide\x20pains\x20photo\x20rival\x20flats\x20syrup\x20rodeo\x20sands\x20moose\x20pints\x20curly\x20comic\x20cloak\x20onion\x20clams\x20scrap\x20didst\x20couch\x20codes\x20fails\x20ounce\x20lodge\x20greet\x20gypsy\x20utter\x20paved\x20zones\x20fours\x20alley\x20tiles\x20bless\x20crest\x20elder\x20kills\x20yeast\x20erect\x20bugle\x20medal\x20roles\x20hound\x20snail\x20alter\x20ankle\x20relay\x20loops\x20zeros\x20bites\x20modes\x20debts\x20realm\x20glove\x20rayon\x20swims\x20poked\x20stray\x20lifts\x20maker\x20lumps\x20graze\x20dread\x20barns\x20docks\x20masts\x20pours\x20wharf\x20curse\x20plump\x20robes\x20seeks\x20cedar\x20curls\x20jolly\x20myths\x20cages\x20gloom\x20locks\x20pedal\x20beets\x20crows\x20anode\x20slash\x20creep\x20rowed\x20chips\x20fists\x20wines\x20cares\x20valve\x20newer\x20motel\x20ivory\x20necks\x20clamp\x20barge\x20blues\x20alien\x20frown\x20strap\x20crews\x20shack\x20gonna\x20saves\x20stump\x20ferry\x20idols\x20cooks\x20juicy\x20glare\x20carts\x20alloy\x20bulbs\x20lawns\x20lasts\x20fuels\x20oddly\x20crane\x20filed\x20weird\x20shawl\x20slips\x20troop\x20bolts\x20suite\x20sleek\x20quilt\x20tramp\x20blaze\x20atlas\x20odors\x20scrub\x20crabs\x20probe\x20logic\x20adobe\x20exile\x20rebel\x20grind\x20sting\x20spine\x20cling\x20desks\x20grove\x20leaps\x20prose\x20lofty\x20agony\x20snare\x20tusks\x20bulls\x20moods\x20humid\x20finer\x20dimly\x20plank\x20china\x20pines\x20guilt\x20sacks\x20brace\x20quote\x20lathe\x20gaily\x20fonts\x20scalp\x20adopt\x20foggy\x20ferns\x20grams\x20clump\x20perch\x20tumor\x20teens\x20crank\x20fable\x20hedge\x20genes\x20sober\x20boast\x20tract\x20cigar\x20unite\x20owing\x20thigh\x20haiku\x20swish\x20dikes\x20wedge\x20booth\x20eased\x20frail\x20cough\x20tombs\x20darts\x20forts\x20choir\x20pouch\x20pinch\x20hairy\x20buyer\x20torch\x20vigor\x20waltz\x20heats\x20herbs\x20users\x20flint\x20click\x20madam\x20bleak\x20blunt\x20aided\x20lacks\x20masks\x20waded\x20risks\x20nurse\x20chaos\x20sewed\x20cured\x20ample\x20lease\x20steak\x20sinks\x20merit\x20bluff\x20bathe\x20gleam\x20bonus\x20colts\x20shear\x20gland\x20silky\x20skate\x20birch\x20anvil\x20sleds\x20groan\x20maids\x20meets\x20speck\x20hymns\x20hints\x20drown\x20bosom\x20slick\x20quest\x20coils\x20spied\x20snows\x20stead\x20snack\x20plows\x20blond\x20tamed\x20thorn\x20waits\x20glued\x20banjo\x20tease\x20arena\x20bulky\x20carve\x20stunt\x20warms\x20shady\x20razor\x20folly\x20leafy\x20notch\x20fools\x20otter\x20pears\x20flush\x20genus\x20ached\x20fives\x20flaps\x20spout\x20smote\x20fumes\x20adapt\x20cuffs\x20tasty\x20stoop\x20clips\x20disks\x20sniff\x20lanes\x20brisk\x20imply\x20demon\x20super\x20furry\x20raged\x20growl\x20texts\x20hardy\x20stung\x20typed\x20hates\x20wiser\x20timid\x20serum\x20beaks\x20rotor\x20casts\x20baths\x20glide\x20plots\x20trait\x20resin\x20slums\x20lyric\x20puffs\x20decks\x20brood\x20mourn\x20aloft\x20abuse\x20whirl\x20edged\x20ovary\x20quack\x20heaps\x20slang\x20await\x20civic\x20saint\x20bevel\x20sonar\x20aunts\x20packs\x20froze\x20tonic\x20corps\x20swarm\x20frank\x20repay\x20gaunt\x20wired\x20niece\x20cello\x20needy\x20chuck\x20stony\x20media\x20surge\x20hurts\x20repel\x20husky\x20dated\x20hunts\x20mists\x20exert\x20dries\x20mates\x20sworn\x20baker\x20spice\x20oasis\x20boils\x20spurs\x20doves\x20sneak\x20paces\x20colon\x20siege\x20strum\x20drier\x20cacao\x20humus\x20bales\x20piped\x20nasty\x20rinse\x20boxer\x20shrub\x20amuse\x20tacks\x20cited\x20slung\x20delta\x20laden\x20larva\x20rents\x20yells\x20spool\x20spill\x20crush\x20jewel\x20snaps\x20stain\x20kicks\x20tying\x20slits\x20rated\x20eerie\x20smash\x20plums\x20zebra\x20earns\x20bushy\x20scary\x20squad\x20tutor\x20silks\x20slabs\x20bumps\x20evils\x20fangs\x20snout\x20peril\x20pivot\x20yacht\x20lobby\x20jeans\x20grins\x20viola\x20liner\x20comet\x20scars\x20chops\x20raids\x20eater\x20slate\x20skips\x20soles\x20misty\x20urine\x20knobs\x20sleet\x20holly\x20pests\x20forks\x20grill\x20trays\x20pails\x20borne\x20tenor\x20wares\x20carol\x20woody\x20canon\x20wakes\x20kitty\x20miner\x20polls\x20shaky\x20nasal\x20scorn\x20chess\x20taxis\x20crate\x20shyly\x20tulip\x20forge\x20nymph\x20budge\x20lowly\x20abide\x20depot\x20oases\x20asses\x20sheds\x20fudge\x20pills\x20rivet\x20thine\x20groom\x20lanky\x20boost\x20broth\x20heave\x20gravy\x20beech\x20timed\x20quail\x20inert\x20gears\x20chick\x20hinge\x20trash\x20clash\x20sighs\x20renew\x20bough\x20dwarf\x20slows\x20quill\x20shave\x20spore\x20sixes\x20chunk\x20madly\x20paced\x20braid\x20fuzzy\x20motto\x20spies\x20slack\x20mucus\x20magma\x20awful\x20discs\x20erase\x20posed\x20asset\x20cider\x20taper\x20theft\x20churn\x20satin\x20slots\x20taxed\x20bully\x20sloth\x20shale\x20tread\x20raked\x20curds\x20manor\x20aisle\x20bulge\x20loins\x20stair\x20tapes\x20leans\x20bunks\x20squat\x20towed\x20lance\x20panes\x20sakes\x20heirs\x20caste\x20dummy\x20pores\x20fauna\x20crook\x20poise\x20epoch\x20risky\x20warns\x20fling\x20berry\x20grape\x20flank\x20drags\x20squid\x20pelts\x20icing\x20irony\x20irons\x20barks\x20whoop\x20choke\x20diets\x20whips\x20tally\x20dozed\x20twine\x20kites\x20bikes\x20ticks\x20riots\x20roars\x20vault\x20looms\x20scold\x20blink\x20dandy\x20pupae\x20sieve\x20spike\x20ducts\x20lends\x20pizza\x20brink\x20widen\x20plumb\x20pagan\x20feats\x20bison\x20soggy\x20scoop\x20argon\x20nudge\x20skiff\x20amber\x20sexes\x20rouse\x20salts\x20hitch\x20exalt\x20leash\x20dined\x20chute\x20snort\x20gusts\x20melon\x20cheat\x20reefs\x20llama\x20lasso\x20debut\x20quota\x20oaths\x20prone\x20mixes\x20rafts\x20dives\x20stale\x20inlet\x20flick\x20pinto\x20brows\x20untie\x20batch\x20greed\x20chore\x20stirs\x20blush\x20onset\x20barbs\x20volts\x20beige\x20swoop\x20paddy\x20laced\x20shove\x20jerky\x20poppy\x20leaks\x20fares\x20dodge\x20godly\x20squaw\x20affix\x20brute\x20nicer\x20undue\x20snarl\x20merge\x20doses\x20showy\x20daddy\x20roost\x20vases\x20swirl\x20petty\x20colds\x20curry\x20cobra\x20genie\x20flare\x20messy\x20cores\x20soaks\x20ripen\x20whine\x20amino\x20plaid\x20spiny\x20mowed\x20baton\x20peers\x20vowed\x20pious\x20swans\x20exits\x20afoot\x20plugs\x20idiom\x20chili\x20rites\x20serfs\x20cleft\x20berth\x20grubs\x20annex\x20dizzy\x20hasty\x20latch\x20wasps\x20mirth\x20baron\x20plead\x20aloof\x20aging\x20pixel\x20bared\x20mummy\x20hotly\x20auger\x20buddy\x20chaps\x20badge\x20stark\x20fairs\x20gully\x20mumps\x20emery\x20filly\x20ovens\x20drone\x20gauze\x20idiot\x20fussy\x20annoy\x20shank\x20gouge\x20bleed\x20elves\x20roped\x20unfit\x20baggy\x20mower\x20scant\x20grabs\x20fleas\x20lousy\x20album\x20sawed\x20cooky\x20murky\x20infer\x20burly\x20waged\x20dingy\x20brine\x20kneel\x20creak\x20vanes\x20smoky\x20spurt\x20combs\x20easel\x20laces\x20humps\x20rumor\x20aroma\x20horde\x20swiss\x20leapt\x20opium\x20slime\x20afire\x20pansy\x20mares\x20soaps\x20husks\x20snips\x20hazel\x20lined\x20cafes\x20naive\x20wraps\x20sized\x20piers\x20beset\x20agile\x20tongs\x20steed\x20fraud\x20booty\x20valor\x20downy\x20witty\x20mossy\x20psalm\x20scuba\x20tours\x20polka\x20milky\x20gaudy\x20shrug\x20tufts\x20wilds\x20laser\x20truss\x20hares\x20creed\x20lilac\x20siren\x20tarry\x20bribe\x20swine\x20muted\x20flips\x20cures\x20sinew\x20boxed\x20hoops\x20gasps\x20hoods\x20niche\x20yucca\x20glows\x20sewer\x20whack\x20fuses\x20gowns\x20droop\x20bucks\x20pangs\x20mails\x20whisk\x20haven\x20clasp\x20sling\x20stint\x20urges\x20champ\x20piety\x20chirp\x20pleat\x20posse\x20sunup\x20menus\x20howls\x20quake\x20knack\x20plaza\x20fiend\x20caked\x20bangs\x20erupt\x20poker\x20olden\x20cramp\x20voter\x20poses\x20manly\x20slump\x20fined\x20grips\x20gaped\x20purge\x20hiked\x20maize\x20fluff\x20strut\x20sloop\x20prowl\x20roach\x20cocks\x20bland\x20dials\x20plume\x20slaps\x20soups\x20dully\x20wills\x20foams\x20solos\x20skier\x20eaves\x20totem\x20fused\x20latex\x20veils\x20mused\x20mains\x20myrrh\x20racks\x20galls\x20gnats\x20bouts\x20sisal\x20shuts\x20hoses\x20dryly\x20hover\x20gloss\x20seeps\x20denim\x20putty\x20guppy\x20leaky\x20dusky\x20filth\x20oboes\x20spans\x20fowls\x20adorn\x20glaze\x20haunt\x20dares\x20obeys\x20bakes\x20abyss\x20smelt\x20gangs\x20aches\x20trawl\x20claps\x20undid\x20spicy\x20hoist\x20fades\x20vicar\x20acorn\x20pussy\x20gruff\x20musty\x20tarts\x20snuff\x20hunch\x20truce\x20tweed\x20dryer\x20loser\x20sheaf\x20moles\x20lapse\x20tawny\x20vexed\x20autos\x20wager\x20domes\x20sheen\x20clang\x20spade\x20sowed\x20broil\x20slyly\x20studs\x20grunt\x20donor\x20slugs\x20aspen\x20homer\x20croak\x20tithe\x20halts\x20avert\x20havoc\x20hogan\x20glint\x20ruddy\x20jeeps\x20flaky\x20ladle\x20taunt\x20snore\x20fines\x20props\x20prune\x20pesos\x20radii\x20pokes\x20tiled\x20daisy\x20heron\x20villa\x20farce\x20binds\x20cites\x20fixes\x20jerks\x20livid\x20waked\x20inked\x20booms\x20chews\x20licks\x20hyena\x20scoff\x20lusty\x20sonic\x20smith\x20usher\x20tucks\x20vigil\x20molts\x20sects\x20spars\x20dumps\x20scaly\x20wisps\x20sores\x20mince\x20panda\x20flier\x20axles\x20plied\x20booby\x20patio\x20rabbi\x20petal\x20polyp\x20tints\x20grate\x20troll\x20tolls\x20relic\x20phony\x20bleat\x20flaws\x20flake\x20snags\x20aptly\x20drawl\x20ulcer\x20soapy\x20bossy\x20monks\x20crags\x20caged\x20twang\x20diner\x20taped\x20cadet\x20grids\x20spawn\x20guile\x20noose\x20mores\x20girth\x20slimy\x20aides\x20spasm\x20burrs\x20alibi\x20lymph\x20saucy\x20muggy\x20liter\x20joked\x20goofy\x20exams\x20enact\x20stork\x20lured\x20toxic\x20omens\x20nears\x20covet\x20wrung\x20forum\x20venom\x20moody\x20alder\x20sassy\x20flair\x20guild\x20prays\x20wrens\x20hauls\x20stave\x20tilts\x20pecks\x20stomp\x20gales\x20tempt\x20capes\x20mesas\x20omits\x20tepee\x20harry\x20wring\x20evoke\x20limes\x20cluck\x20lunge\x20highs\x20canes\x20giddy\x20lithe\x20verge\x20khaki\x20queue\x20loath\x20foyer\x20outdo\x20fared\x20deter\x20crumb\x20astir\x20spire\x20jumpy\x20extol\x20buoys\x20stubs\x20lucid\x20thong\x20afore\x20whiff\x20maxim\x20hulls\x20clogs\x20slats\x20jiffy\x20arbor\x20cinch\x20igloo\x20goody\x20gazes\x20dowel\x20calms\x20bitch\x20scowl\x20gulps\x20coded\x20waver\x20mason\x20lobes\x20ebony\x20flail\x20isles\x20clods\x20dazed\x20adept\x20oozed\x20sedan\x20clays\x20warts\x20ketch\x20skunk\x20manes\x20adore\x20sneer\x20mango\x20fiord\x20flora\x20roomy\x20minks\x20thaws\x20watts\x20freer\x20exult\x20plush\x20paled\x20twain\x20clink\x20scamp\x20pawed\x20grope\x20bravo\x20gable\x20stink\x20sever\x20waned\x20rarer\x20regal\x20wards\x20fawns\x20babes\x20unify\x20amend\x20oaken\x20glade\x20visor\x20hefty\x20nines\x20throb\x20pecan\x20butts\x20pence\x20sills\x20jails\x20flyer\x20saber\x20nomad\x20miter\x20beeps\x20domed\x20gulfs\x20curbs\x20heath\x20moors\x20aorta\x20larks\x20tangy\x20wryly\x20cheep\x20rages\x20evade\x20lures\x20freak\x20vogue\x20tunic\x20slams\x20knits\x20dumpy\x20mania\x20spits\x20firth\x20hikes\x20trots\x20nosed\x20clank\x20dogma\x20bloat\x20balsa\x20graft\x20middy\x20stile\x20keyed\x20finch\x20sperm\x20chaff\x20wiles\x20amigo\x20copra\x20amiss\x20eying\x20twirl\x20lurch\x20popes\x20chins\x20smock\x20tines\x20guise\x20grits\x20junks\x20shoal\x20cache\x20tapir\x20atoll\x20deity\x20toils\x20spree\x20mocks\x20scans\x20shorn\x20revel\x20raven\x20hoary\x20reels\x20scuff\x20mimic\x20weedy\x20corny\x20truer\x20rouge\x20ember\x20floes\x20torso\x20wipes\x20edict\x20sulky\x20recur\x20groin\x20baste\x20kinks\x20surer\x20piggy\x20moldy\x20franc\x20liars\x20inept\x20gusty\x20facet\x20jetty\x20equip\x20leper\x20slink\x20soars\x20cater\x20dowry\x20sided\x20yearn\x20decoy\x20taboo\x20ovals\x20heals\x20pleas\x20beret\x20spilt\x20gayly\x20rover\x20endow\x20pygmy\x20carat\x20abbey\x20vents\x20waken\x20chimp\x20fumed\x20sodas\x20vinyl\x20clout\x20wades\x20mites\x20smirk\x20bores\x20bunny\x20surly\x20frock\x20foray\x20purer\x20milks\x20query\x20mired\x20blare\x20froth\x20gruel\x20navel\x20paler\x20puffy\x20casks\x20grime\x20derby\x20mamma\x20gavel\x20teddy\x20vomit\x20moans\x20allot\x20defer\x20wield\x20viper\x20louse\x20erred\x20hewed\x20abhor\x20wrest\x20waxen\x20adage\x20ardor\x20stabs\x20pored\x20rondo\x20loped\x20fishy\x20bible\x20hires\x20foals\x20feuds\x20jambs\x20thuds\x20jeers\x20knead\x20quirk\x20rugby\x20expel\x20greys\x20rigor\x20ester\x20lyres\x20aback\x20glues\x20lotus\x20lurid\x20rungs\x20hutch\x20thyme\x20valet\x20tommy\x20yokes\x20epics\x20trill\x20pikes\x20ozone\x20caper\x20chime\x20frees\x20famed\x20leech\x20smite\x20neigh\x20erode\x20robed\x20hoard\x20salve\x20conic\x20gawky\x20craze\x20jacks\x20gloat\x20mushy\x20rumps\x20fetus\x20wince\x20pinks\x20shalt\x20toots\x20glens\x20cooed\x20rusts\x20stews\x20shred\x20parka\x20chugs\x20winks\x20clots\x20shrew\x20booed\x20filmy\x20juror\x20dents\x20gummy\x20grays\x20hooky\x20butte\x20dogie\x20poled\x20reams\x20fifes\x20spank\x20gayer\x20tepid\x20spook\x20taint\x20flirt\x20rogue\x20spiky\x20opals\x20miser\x20cocky\x20coyly\x20balmy\x20slosh\x20brawl\x20aphid\x20faked\x20hydra\x20brags\x20chide\x20yanks\x20allay\x20video\x20altos\x20eases\x20meted\x20chasm\x20longs\x20excel\x20taffy\x20impel\x20savor\x20koala\x20quays\x20dawns\x20proxy\x20clove\x20duets\x20dregs\x20tardy\x20briar\x20grimy\x20ultra\x20meaty\x20halve\x20wails\x20suede\x20mauve\x20envoy\x20arson\x20coves\x20gooey\x20brews\x20sofas\x20chums\x20amaze\x20zooms\x20abbot\x20halos\x20scour\x20suing\x20cribs\x20sagas\x20enema\x20wordy\x20harps\x20coupe\x20molar\x20flops\x20weeps\x20mints\x20ashen\x20felts\x20askew\x20munch\x20mewed\x20divan\x20vices\x20jumbo\x20blobs\x20blots\x20spunk\x20acrid\x20topaz\x20cubed\x20clans\x20flees\x20slurs\x20gnaws\x20welds\x20fords\x20emits\x20agate\x20pumas\x20mends\x20darks\x20dukes\x20plies\x20canny\x20hoots\x20oozes\x20lamed\x20fouls\x20clefs\x20nicks\x20mated\x20skims\x20brunt\x20tuber\x20tinge\x20fates\x20ditty\x20thins\x20frets\x20eider\x20bayou\x20mulch\x20fasts\x20amass\x20damps\x20morns\x20friar\x20palsy\x20vista\x20croon\x20conch\x20udder\x20tacos\x20skits\x20mikes\x20quits\x20preen\x20aster\x20adder\x20elegy\x20pulpy\x20scows\x20baled\x20hovel\x20lavas\x20crave\x20optic\x20welts\x20busts\x20knave\x20razed\x20shins\x20totes\x20scoot\x20dears\x20crock\x20mutes\x20trims\x20skein\x20doted\x20shuns\x20veers\x20fakes\x20yoked\x20wooed\x20hacks\x20sprig\x20wands\x20lulls\x20seers\x20snobs\x20nooks\x20pined\x20perky\x20mooed\x20frill\x20dines\x20booze\x20tripe\x20prong\x20drips\x20odder\x20levee\x20antic\x20sidle\x20pithy\x20corks\x20yelps\x20joker\x20fleck\x20buffs\x20scram\x20tiers\x20bogey\x20doled\x20irate\x20vales\x20coped\x20hails\x20elude\x20bulks\x20aired\x20vying\x20stags\x20strew\x20cocci\x20pacts\x20scabs\x20silos\x20dusts\x20yodel\x20terse\x20jaded\x20baser\x20jibes\x20foils\x20sways\x20forgo\x20slays\x20preys\x20treks\x20quell\x20peeks\x20assay\x20lurks\x20eject\x20boars\x20trite\x20belch\x20gnash\x20wanes\x20lutes\x20whims\x20dosed\x20chewy\x20snipe\x20umbra\x20teems\x20dozes\x20kelps\x20upped\x20brawn\x20doped\x20shush\x20rinds\x20slush\x20moron\x20voile\x20woken\x20fjord\x20sheik\x20jests\x20kayak\x20slews\x20toted\x20saner\x20drape\x20patty\x20raves\x20sulfa\x20grist\x20skied\x20vixen\x20civet\x20vouch\x20tiara\x20homey\x20moped\x20runts\x20serge\x20kinky\x20rills\x20corns\x20brats\x20pries\x20amble\x20fries\x20loons\x20tsars\x20datum\x20musky\x20pigmy\x20gnome\x20ravel\x20ovule\x20icily\x20liken\x20lemur\x20frays\x20silts\x20sifts\x20plods\x20ramps\x20tress\x20earls\x20dudes\x20waive\x20karat\x20jolts\x20peons\x20beers\x20horny\x20pales\x20wreak\x20lairs\x20lynch\x20stank\x20swoon\x20idler\x20abort\x20blitz\x20ensue\x20atone\x20bingo\x20roves\x20kilts\x20scald\x20adios\x20cynic\x20dulls\x20memos\x20elfin\x20dales\x20peels\x20peals\x20bares\x20sinus\x20crone\x20sable\x20hinds\x20shirk\x20enrol\x20wilts\x20roams\x20duped\x20cysts\x20mitts\x20safes\x20spats\x20coops\x20filet\x20knell\x20refit\x20covey\x20punks\x20kilns\x20fitly\x20abate\x20talcs\x20heeds\x20duels\x20wanly\x20ruffs\x20gauss\x20lapel\x20jaunt\x20whelp\x20cleat\x20gauzy\x20dirge\x20edits\x20wormy\x20moats\x20smear\x20prods\x20bowel\x20frisk\x20vests\x20bayed\x20rasps\x20tames\x20delve\x20embed\x20befit\x20wafer\x20ceded\x20novas\x20feign\x20spews\x20larch\x20huffs\x20doles\x20mamas\x20hulks\x20pried\x20brims\x20irked\x20aspic\x20swipe\x20mealy\x20skimp\x20bluer\x20slake\x20dowdy\x20penis\x20brays\x20pupas\x20egret\x20flunk\x20phlox\x20gripe\x20peony\x20douse\x20blurs\x20darns\x20slunk\x20lefts\x20chats\x20inane\x20vials\x20stilt\x20rinks\x20woofs\x20wowed\x20bongs\x20frond\x20ingot\x20evict\x20singe\x20shyer\x20flied\x20slops\x20dolts\x20drool\x20dells\x20whelk\x20hippy\x20feted\x20ether\x20cocos\x20hives\x20jibed\x20mazes\x20trios\x20sirup\x20squab\x20laths\x20leers\x20pasta\x20rifts\x20lopes\x20alias\x20whirs\x20diced\x20slags\x20lodes\x20foxed\x20idled\x20prows\x20plait\x20malts\x20chafe\x20cower\x20toyed\x20chefs\x20keels\x20sties\x20racer\x20etude\x20sucks\x20sulks\x20micas\x20czars\x20copse\x20ailed\x20abler\x20rabid\x20golds\x20croup\x20snaky\x20visas\x20palls\x20mopes\x20boned\x20wispy\x20raved\x20swaps\x20junky\x20doily\x20pawns\x20tamer\x20poach\x20baits\x20damns\x20gumbo\x20daunt\x20prank\x20hunks\x20buxom\x20heres\x20honks\x20stows\x20unbar\x20idles\x20routs\x20sages\x20goads\x20remit\x20copes\x20deign\x20culls\x20girds\x20haves\x20lucks\x20stunk\x20dodos\x20shams\x20snubs\x20icons\x20usurp\x20dooms\x20hells\x20soled\x20comas\x20paves\x20maths\x20perks\x20limps\x20wombs\x20blurb\x20daubs\x20cokes\x20sours\x20stuns\x20cased\x20musts\x20coeds\x20cowed\x20aping\x20zoned\x20rummy\x20fetes\x20skulk\x20quaff\x20rajah\x20deans\x20reaps\x20galas\x20tills\x20roved\x20kudos\x20toned\x20pared\x20scull\x20vexes\x20punts\x20snoop\x20bails\x20dames\x20hazes\x20lores\x20marts\x20voids\x20ameba\x20rakes\x20adzes\x20harms\x20rears\x20satyr\x20swill\x20hexes\x20colic\x20leeks\x20hurls\x20yowls\x20ivies\x20plops\x20musks\x20papaw\x20jells\x20bused\x20cruet\x20bided\x20filch\x20zests\x20rooks\x20laxly\x20rends\x20loams\x20basks\x20sires\x20carps\x20pokey\x20flits\x20muses\x20bawls\x20shuck\x20viler\x20lisps\x20peeps\x20sorer\x20lolls\x20prude\x20diked\x20floss\x20flogs\x20scums\x20dopes\x20bogie\x20pinky\x20leafs\x20tubas\x20scads\x20lowed\x20yeses\x20biked\x20qualm\x20evens\x20caned\x20gawks\x20whits\x20wooly\x20gluts\x20romps\x20bests\x20dunce\x20crony\x20joist\x20tunas\x20boner\x20malls\x20parch\x20avers\x20crams\x20pares\x20dally\x20bigot\x20kales\x20flays\x20leach\x20gushy\x20pooch\x20huger\x20slyer\x20golfs\x20mires\x20flues\x20loafs\x20arced\x20acnes\x20neons\x20fiefs\x20dints\x20dazes\x20pouts\x20cored\x20yules\x20lilts\x20beefs\x20mutts\x20fells\x20cowls\x20spuds\x20lames\x20jawed\x20dupes\x20deads\x20bylaw\x20noons\x20nifty\x20clued\x20vireo\x20gapes\x20metes\x20cuter\x20maims\x20droll\x20cupid\x20mauls\x20sedge\x20papas\x20wheys\x20eking\x20loots\x20hilts\x20meows\x20beaus\x20dices\x20peppy\x20riper\x20fogey\x20gists\x20yogas\x20gilts\x20skews\x20cedes\x20zeals\x20alums\x20okays\x20elope\x20grump\x20wafts\x20soots\x20blimp\x20hefts\x20mulls\x20hosed\x20cress\x20doffs\x20ruder\x20pixie\x20waifs\x20ousts\x20pucks\x20biers\x20gulch\x20suets\x20hobos\x20lints\x20brans\x20teals\x20garbs\x20pewee\x20helms\x20turfs\x20quips\x20wends\x20banes\x20napes\x20icier\x20swats\x20bagel\x20hexed\x20ogres\x20goner\x20gilds\x20pyres\x20lards\x20bides\x20paged\x20talon\x20flout\x20medic\x20veals\x20putts\x20dirks\x20dotes\x20tippy\x20blurt\x20piths\x20acing\x20barer\x20whets\x20gaits\x20wools\x20dunks\x20heros\x20swabs\x20dirts\x20jutes\x20hemps\x20surfs\x20okapi\x20chows\x20shoos\x20dusks\x20parry\x20decal\x20furls\x20cilia\x20sears\x20novae\x20murks\x20warps\x20slues\x20lamer\x20saris\x20weans\x20purrs\x20dills\x20togas\x20newts\x20meany\x20bunts\x20razes\x20goons\x20wicks\x20ruses\x20vends\x20geode\x20drake\x20judos\x20lofts\x20pulps\x20lauds\x20mucks\x20vises\x20mocha\x20oiled\x20roman\x20ethyl\x20gotta\x20fugue\x20smack\x20gourd\x20bumpy\x20radix\x20fatty\x20borax\x20cubit\x20cacti\x20gamma\x20focal\x20avail\x20papal\x20golly\x20elite\x20versa\x20billy\x20adieu\x20annum\x20howdy\x20rhino\x20norms\x20bobby\x20axiom\x20setup\x20yolks\x20terns\x20mixer\x20genre\x20knoll\x20abode\x20junta\x20gorge\x20combo\x20alpha\x20overt\x20kinda\x20spelt\x20prick\x20nobly\x20ephod\x20audio\x20modal\x20veldt\x20warty\x20fluke\x20bonny\x20bream\x20rosin\x20bolls\x20doers\x20downs\x20beady\x20motif\x20humph\x20fella\x20mould\x20crepe\x20kerns\x20aloha\x20glyph\x20azure\x20riser\x20blest\x20locus\x20lumpy\x20beryl\x20wanna\x20brier\x20tuner\x20rowdy\x20mural\x20timer\x20canst\x20krill\x20quoth\x20lemme\x20triad\x20tenon\x20amply\x20deeps\x20padre\x20leant\x20pacer\x20octal\x20dolly\x20trans\x20sumac\x20foamy\x20lolly\x20giver\x20quipu\x20codex\x20manna\x20unwed\x20vodka\x20ferny\x20salon\x20duple\x20boron\x20revue\x20crier\x20alack\x20inter\x20dilly\x20whist\x20cults\x20spake\x20reset\x20loess\x20decor\x20mover\x20verve\x20ethic\x20gamut\x20lingo\x20dunno\x20align\x20sissy\x20incur\x20reedy\x20avant\x20piper\x20waxer\x20calyx\x20basil\x20coons\x20seine\x20piney\x20lemma\x20trams\x20winch\x20whirr\x20saith\x20ionic\x20heady\x20harem\x20tummy\x20sally\x20shied\x20dross\x20farad\x20saver\x20tilde\x20jingo\x20bower\x20serif\x20facto\x20belle\x20inset\x20bogus\x20caved\x20forte\x20sooty\x20bongo\x20toves\x20credo\x20basal\x20yella\x20aglow\x20glean\x20gusto\x20hymen\x20ethos\x20terra\x20brash\x20scrip\x20swash\x20aleph\x20tinny\x20itchy\x20wanta\x20trice\x20jowls\x20gongs\x20garde\x20boric\x20twill\x20sower\x20henry\x20awash\x20libel\x20spurn\x20sabre\x20rebut\x20penal\x20obese\x20sonny\x20quirt\x20mebbe\x20tacit\x20greek\x20xenon\x20hullo\x20pique\x20roger\x20negro\x20hadst\x20gecko\x20beget\x20uncut\x20aloes\x20louis\x20quint\x20clunk\x20raped\x20salvo\x20diode\x20matey\x20hertz\x20xylem\x20kiosk\x20apace\x20cawed\x20peter\x20wench\x20cohos\x20sorta\x20gamba\x20bytes\x20tango\x20nutty\x20axial\x20aleck\x20natal\x20clomp\x20gored\x20siree\x20bandy\x20gunny\x20runic\x20whizz\x20rupee\x20fated\x20wiper\x20bards\x20briny\x20staid\x20hocks\x20ochre\x20yummy\x20gents\x20soupy\x20roper\x20swath\x20cameo\x20edger\x20spate\x20gimme\x20ebbed\x20breve\x20theta\x20deems\x20dykes\x20servo\x20telly\x20tabby\x20tares\x20blocs\x20welch\x20ghoul\x20vitae\x20cumin\x20dinky\x20bronc\x20tabor\x20teeny\x20comer\x20borer\x20sired\x20privy\x20mammy\x20deary\x20gyros\x20sprit\x20conga\x20quire\x20thugs\x20furor\x20bloke\x20runes\x20bawdy\x20cadre\x20toxin\x20annul\x20egged\x20anion\x20nodes\x20picky\x20stein\x20jello\x20audit\x20echos\x20fagot\x20letup\x20eyrie\x20fount\x20caped\x20axons\x20amuck\x20banal\x20riled\x20petit\x20umber\x20miler\x20fibre\x20agave\x20bated\x20bilge\x20vitro\x20feint\x20pudgy\x20mater\x20manic\x20umped\x20pesky\x20strep\x20slurp\x20pylon\x20puree\x20caret\x20temps\x20newel\x20yawns\x20seedy\x20treed\x20coups\x20rangy\x20brads\x20mangy\x20loner\x20circa\x20tibia\x20afoul\x20mommy\x20titer\x20carne\x20kooky\x20motes\x20amity\x20suave\x20hippo\x20curvy\x20samba\x20newsy\x20anise\x20imams\x20tulle\x20aways\x20liven\x20hallo\x20wales\x20opted\x20canto\x20idyll\x20bodes\x20curio\x20wrack\x20hiker\x20chive\x20yokel\x20dotty\x20demur\x20cusps\x20specs\x20quads\x20laity\x20toner\x20decry\x20writs\x20saute\x20clack\x20aught\x20logos\x20tipsy\x20natty\x20ducal\x20bidet\x20bulgy\x20metre\x20lusts\x20unary\x20goeth\x20baler\x20sited\x20shies\x20hasps\x20brung\x20holed\x20swank\x20looky\x20melee\x20huffy\x20loamy\x20pimps\x20titan\x20binge\x20shunt\x20femur\x20libra\x20seder\x20honed\x20annas\x20coypu\x20shims\x20zowie\x20jihad\x20savvy\x20nadir\x20basso\x20monic\x20maned\x20mousy\x20omega\x20laver\x20prima\x20picas\x20folio\x20mecca\x20reals\x20troth\x20testy\x20balky\x20crimp\x20chink\x20abets\x20splat\x20abaci\x20vaunt\x20cutie\x20pasty\x20moray\x20levis\x20ratty\x20islet\x20joust\x20motet\x20viral\x20nukes\x20grads\x20comfy\x20voila\x20woozy\x20blued\x20whomp\x20sward\x20metro\x20skeet\x20chine\x20aerie\x20bowie\x20tubby\x20emirs\x20coati\x20unzip\x20slobs\x20trike\x20funky\x20ducat\x20dewey\x20skoal\x20wadis\x20oomph\x20taker\x20minim\x20getup\x20stoic\x20synod\x20runty\x20flyby\x20braze\x20inlay\x20venue\x20louts\x20peaty\x20orlon\x20humpy\x20radon\x20beaut\x20raspy\x20unfed\x20crick\x20nappy\x20vizor\x20yipes\x20rebus\x20divot\x20kiwis\x20vetch\x20squib\x20sitar\x20kiddo\x20dyers\x20cotta\x20matzo\x20lager\x20zebus\x20crass\x20dacha\x20kneed\x20dicta\x20fakir\x20knurl\x20runny\x20unpin\x20julep\x20globs\x20nudes\x20sushi\x20tacky\x20stoke\x20kaput\x20butch\x20hulas\x20croft\x20achoo\x20genii\x20nodal\x20outgo\x20spiel\x20viols\x20fetid\x20cagey\x20fudgy\x20epoxy\x20leggy\x20hanky\x20lapis\x20felon\x20beefy\x20coots\x20melba\x20caddy\x20segue\x20betel\x20frizz\x20drear\x20kooks\x20turbo\x20hoagy\x20moult\x20helix\x20zonal\x20arias\x20nosey\x20paean\x20lacey\x20banns\x20swain\x20fryer\x20retch\x20tenet\x20gigas\x20whiny\x20ogled\x20rumen\x20begot\x20cruse\x20abuts\x20riven\x20balks\x20sines\x20sigma\x20abase\x20ennui\x20gores\x20unset\x20augur\x20sated\x20odium\x20latin\x20dings\x20moire\x20scion\x20henna\x20kraut\x20dicks\x20lifer\x20prigs\x20bebop\x20gages\x20gazer\x20fanny\x20gibes\x20aural\x20tempi\x20hooch\x20rapes\x20snuck\x20harts\x20techs\x20emend\x20ninny\x20guava\x20scarp\x20liege\x20tufty\x20sepia\x20tomes\x20carob\x20emcee\x20prams\x20poser\x20verso\x20hubba\x20joule\x20baize\x20blips\x20scrim\x20cubby\x20clave\x20winos\x20rearm\x20liens\x20lumen\x20chump\x20nanny\x20trump\x20fichu\x20chomp\x20homos\x20purty\x20maser\x20woosh\x20patsy\x20shill\x20rusks\x20avast\x20swami\x20boded\x20ahhhh\x20lobed\x20natch\x20shish\x20tansy\x20snoot\x20payer\x20altho\x20sappy\x20laxer\x20hubby\x20aegis\x20riles\x20ditto\x20jazzy\x20dingo\x20quasi\x20septa\x20peaky\x20lorry\x20heerd\x20bitty\x20payee\x20seamy\x20apses\x20imbue\x20belie\x20chary\x20spoof\x20phyla\x20clime\x20babel\x20wacky\x20sumps\x20skids\x20khans\x20crypt\x20inure\x20nonce\x20outen\x20faire\x20hooey\x20anole\x20kazoo\x20calve\x20limbo\x20argot\x20ducky\x20faker\x20vibes\x20gassy\x20unlit\x20nervy\x20femme\x20biter\x20fiche\x20boors\x20gaffe\x20saxes\x20recap\x20synch\x20facie\x20dicey\x20ouija\x20hewer\x20legit\x20gurus\x20edify\x20tweak\x20caron\x20typos\x20rerun\x20polly\x20surds\x20hamza\x20nulls\x20hater\x20lefty\x20mogul\x20mafia\x20debug\x20pates\x20blabs\x20splay\x20talus\x20porno\x20moola\x20nixed\x20kilos\x20snide\x20horsy\x20gesso\x20jaggy\x20trove\x20nixes\x20creel\x20pater\x20iotas\x20cadge\x20skyed\x20hokum\x20furze\x20ankhs\x20curie\x20nutsy\x20hilum\x20remix\x20angst\x20burls\x20jimmy\x20veiny\x20tryst\x20codon\x20befog\x20gamed\x20flume\x20axman\x20doozy\x20lubes\x20rheas\x20bozos\x20butyl\x20kelly\x20mynah\x20jocks\x20donut\x20avian\x20wurst\x20chock\x20quash\x20quals\x20hayed\x20bombe\x20cushy\x20spacy\x20puked\x20leery\x20thews\x20prink\x20amens\x20tesla\x20intro\x20fiver\x20frump\x20capos\x20opine\x20coder\x20namer\x20jowly\x20pukes\x20haled\x20chard\x20duffs\x20bruin\x20reuse\x20whang\x20toons\x20frats\x20silty\x20telex\x20cutup\x20nisei\x20neato\x20decaf\x20softy\x20bimbo\x20adlib\x20loony\x20shoed\x20agues\x20peeve\x20noway\x20gamey\x20sarge\x20reran\x20epact\x20potty\x20coned\x20upend\x20narco\x20ikats\x20whorl\x20jinks\x20tizzy\x20weepy\x20posit\x20marge\x20vegan\x20clops\x20numbs\x20reeks\x20rubes\x20rower\x20biped\x20tiffs\x20hocus\x20hammy\x20bunco\x20fixit\x20tykes\x20chaws\x20yucky\x20hokey\x20resew\x20maven\x20adman\x20scuzz\x20slogs\x20souse\x20nacho\x20mimed\x20melds\x20boffo\x20debit\x20pinup\x20vagus\x20gulag\x20randy\x20bosun\x20educe\x20faxes\x20auras\x20pesto\x20antsy\x20betas\x20fizzy\x20dorky\x20snits\x20moxie\x20thane\x20mylar\x20nobby\x20gamin\x20gouty\x20esses\x20goyim\x20paned\x20druid\x20jades\x20rehab\x20gofer\x20tzars\x20octet\x20homed\x20socko\x20dorks\x20eared\x20anted\x20elide\x20fazes\x20oxbow\x20dowse\x20situs\x20macaw\x20scone\x20drily\x20hyper\x20salsa\x20mooch\x20gated\x20unjam\x20lipid\x20mitre\x20venal\x20knish\x20ritzy\x20divas\x20torus\x20mange\x20dimer\x20recut\x20meson\x20wined\x20fends\x20phage\x20fiats\x20caulk\x20cavil\x20panty\x20roans\x20bilks\x20hones\x20botch\x20estop\x20sully\x20sooth\x20gelds\x20ahold\x20raper\x20pager\x20fixer\x20infix\x20hicks\x20tuxes\x20plebe\x20twits\x20abash\x20twixt\x20wacko\x20primp\x20nabla\x20girts\x20miffs\x20emote\x20xerox\x20rebid\x20shahs\x20rutty\x20grout\x20grift\x20deify\x20biddy\x20kopek\x20semis\x20bries\x20acmes\x20piton\x20hussy\x20torts\x20disco\x20whore\x20boozy\x20gibed\x20vamps\x20amour\x20soppy\x20gonzo\x20durst\x20wader\x20tutus\x20perms\x20catty\x20glitz\x20brigs\x20nerds\x20barmy\x20gizmo\x20owlet\x20sayer\x20molls\x20shard\x20whops\x20comps\x20corer\x20colas\x20matte\x20droid\x20ploys\x20vapid\x20cairn\x20deism\x20mixup\x20yikes\x20prosy\x20raker\x20flubs\x20whish\x20reify\x20craps\x20shags\x20clone\x20hazed\x20macho\x20recto\x20refix\x20drams\x20biker\x20aquas\x20porky\x20doyen\x20exude\x20goofs\x20divvy\x20noels\x20jived\x20hulky\x20cager\x20harpy\x20oldie\x20vivas\x20admix\x20codas\x20zilch\x20deist\x20orcas\x20retro\x20pilaf\x20parse\x20rants\x20zingy\x20toddy\x20chiff\x20micro\x20veeps\x20girly\x20nexus\x20demos\x20bibbs\x20antes\x20lulus\x20gnarl\x20zippy\x20ivied\x20epees\x20wimps\x20tromp\x20grail\x20yoyos\x20poufs\x20hales\x20roust\x20cabal\x20rawer\x20pampa\x20mosey\x20kefir\x20burgs\x20unmet\x20cuspy\x20boobs\x20boons\x20hypes\x20dynes\x20nards\x20lanai\x20yogis\x20sepal\x20quark\x20toked\x20prate\x20ayins\x20hawed\x20swigs\x20vitas\x20toker\x20doper\x20bossa\x20linty\x20foist\x20mondo\x20stash\x20kayos\x20twerp\x20zesty\x20capon\x20wimpy\x20rewed\x20fungo\x20tarot\x20frosh\x20kabob\x20pinko\x20redid\x20mimeo\x20heist\x20tarps\x20lamas\x20sutra\x20dinar\x20whams\x20busty\x20spays\x20mambo\x20nabob\x20preps\x20odour\x20cabby\x20conks\x20sluff\x20dados\x20houri\x20swart\x20balms\x20gutsy\x20faxed\x20egads\x20pushy\x20retry\x20agora\x20drubs\x20daffy\x20chits\x20mufti\x20karma\x20lotto\x20toffs\x20burps\x20deuce\x20zings\x20kappa\x20clads\x20doggy\x20duper\x20scams\x20ogler\x20mimes\x20throe\x20zetas\x20waled\x20promo\x20blats\x20muffs\x20oinks\x20viand\x20coset\x20finks\x20faddy\x20minis\x20snafu\x20sauna\x20usury\x20muxes\x20craws\x20stats\x20condo\x20coxes\x20loopy\x20dorms\x20ascot\x20dippy\x20execs\x20dopey\x20envoi\x20umpty\x20gismo\x20fazed\x20strop\x20jives\x20slims\x20batik\x20pings\x20sonly\x20leggo\x20pekoe\x20prawn\x20luaus\x20campy\x20oodle\x20prexy\x20proms\x20touts\x20ogles\x20tweet\x20toady\x20naiad\x20hider\x20nuked\x20fatso\x20sluts\x20obits\x20narcs\x20tyros\x20delis\x20wooer\x20hyped\x20poset\x20byway\x20texas\x20scrod\x20avows\x20futon\x20torte\x20tuple\x20carom\x20kebab\x20tamps\x20jilts\x20duals\x20artsy\x20repro\x20modem\x20toped\x20psych\x20sicko\x20klutz\x20tarns\x20coxed\x20drays\x20cloys\x20anded\x20piker\x20aimer\x20suras\x20limos\x20flack\x20hapax\x20dutch\x20mucky\x20shire\x20klieg\x20staph\x20layup\x20tokes\x20axing\x20toper\x20duvet\x20cowry\x20profs\x20blahs\x20addle\x20sudsy\x20batty\x20coifs\x20suety\x20gabby\x20hafta\x20pitas\x20gouda\x20deice\x20taupe\x20topes\x20duchy\x20nitro\x20carny\x20limey\x20orals\x20hirer\x20taxer\x20roils\x20ruble\x20elate\x20dolor\x20wryer\x20snots\x20quais\x20coked\x20gimel\x20gorse\x20minas\x20goest\x20agape\x20manta\x20jings\x20iliac\x20admen\x20offen\x20cills\x20offal\x20lotta\x20bolas\x20thwap\x20alway\x20boggy\x20donna\x20locos\x20belay\x20gluey\x20bitsy\x20mimsy\x20hilar\x20outta\x20vroom\x20fetal\x20raths\x20renal\x20dyads\x20crocs\x20vires\x20culpa\x20kivas\x20feist\x20teats\x20thats\x20yawls\x20whens\x20abaca\x20ohhhh\x20aphis\x20fusty\x20eclat\x20perdu\x20mayst\x20exeat\x20molly\x20supra\x20wetly\x20plasm\x20buffa\x20semen\x20pukka\x20tagua\x20paras\x20stoat\x20secco\x20carte\x20haute\x20molal\x20shads\x20forma\x20ovoid\x20pions\x20modus\x20bueno\x20rheum\x20scurf\x20parer\x20ephah\x20doest\x20sprue\x20flams\x20molto\x20dieth\x20choos\x20miked\x20bronx\x20goopy\x20bally\x20plumy\x20moony\x20morts\x20yourn\x20bipod\x20spume\x20algal\x20ambit\x20mucho\x20spued\x20dozer\x20harum\x20groat\x20skint\x20laude\x20thrum\x20pappy\x20oncet\x20rimed\x20gigue\x20limed\x20plein\x20redly\x20humpf\x20lites\x20seest\x20grebe\x20absit\x20thanx\x20pshaw\x20yawps\x20plats\x20payed\x20areal\x20tilth\x20youse\x20gwine\x20thees\x20watsa\x20lento\x20spitz\x20yawed\x20gipsy\x20sprat\x20cornu\x20amahs\x20blowy\x20wahoo\x20lubra\x20mecum\x20whooo\x20coqui\x20sabra\x20edema\x20mrads\x20dicot\x20astro\x20kited\x20ouzel\x20didos\x20grata\x20bonne\x20axmen\x20klunk\x20summa\x20laves\x20purls\x20yawny\x20teary\x20masse\x20largo\x20bazar\x20pssst\x20sylph\x20lulab\x20toque\x20fugit\x20plunk\x20ortho\x20lucre\x20cooch\x20whipt\x20folky\x20tyres\x20wheee\x20corky\x20injun\x20solon\x20didot\x20kerfs\x20rayed\x20wassa\x20chile\x20begat\x20nippy\x20litre\x20magna\x20rebox\x20hydro\x20milch\x20brent\x20gyves\x20lazed\x20feued\x20mavis\x20inapt\x20baulk\x20casus\x20scrum\x20wised\x20fossa\x20dower\x20kyrie\x20bhoys\x20scuse\x20feuar\x20ohmic\x20juste\x20ukase\x20beaux\x20tusky\x20orate\x20musta\x20lardy\x20intra\x20quiff\x20epsom\x20neath\x20ocher\x20tared\x20homme\x20mezzo\x20corms\x20psoas\x20beaky\x20terry\x20infra\x20spivs\x20tuans\x20belli\x20bergs\x20anima\x20weirs\x20mahua\x20scops\x20manse\x20titre\x20curia\x20kebob\x20cycad\x20talky\x20fucks\x20tapis\x20amide\x20dolce\x20sloes\x20jakes\x20russe\x20blash\x20tutti\x20pruta\x20panga\x20blebs\x20tench\x20swarf\x20herem\x20missy\x20merse\x20pawky\x20limen\x20vivre\x20chert\x20unsee\x20tiros\x20brack\x20foots\x20welsh\x20fosse\x20knops\x20ileum\x20noire\x20firma\x20podgy\x20laird\x20thunk\x20shute\x20rowan\x20shoji\x20poesy\x20uncap\x20fames\x20glees\x20costa\x20turps\x20fores\x20solum\x20imago\x20byres\x20fondu\x20coney\x20polis\x20dictu\x20kraal\x20sherd\x20mumbo\x20wroth\x20chars\x20unbox\x20vacuo\x20slued\x20weest\x20hades\x20wiled\x20syncs\x20muser\x20excon\x20hoars\x20sibyl\x20passe\x20joeys\x20lotsa\x20lepta\x20shays\x20bocks\x20endue\x20darer\x20nones\x20ileus\x20plash\x20busby\x20wheal\x20buffo\x20yobbo\x20biles\x20poxes\x20rooty\x20licit\x20terce\x20bromo\x20hayey\x20dweeb\x20imbed\x20saran\x20bruit\x20punky\x20softs\x20biffs\x20loppy\x20agars\x20aquae\x20livre\x20biome\x20bunds\x20shews\x20diems\x20ginny\x20degum\x20polos\x20desex\x20unman\x20dungy\x20vitam\x20wedgy\x20glebe\x20apers\x20ridgy\x20roids\x20wifey\x20vapes\x20whoas\x20bunko\x20yolky\x20ulnas\x20reeky\x20bodge\x20brant\x20davit\x20deque\x20liker\x20jenny\x20tacts\x20fulls\x20treap\x20ligne\x20acked\x20refry\x20vower\x20aargh\x20churl\x20momma\x20gaols\x20whump\x20arras\x20marls\x20tiler\x20grogs\x20memes\x20midis\x20tided\x20haler\x20duces\x20twiny\x20poste\x20unrig\x20prise\x20drabs\x20quids\x20facer\x20spier\x20baric\x20geoid\x20remap\x20trier\x20gunks\x20steno\x20stoma\x20airer\x20ovate\x20torah\x20apian\x20smuts\x20pocks\x20yurts\x20exurb\x20defog\x20nuder\x20bosky\x20nimbi\x20mothy\x20joyed\x20labia\x20pards\x20jammy\x20bigly\x20faxer\x20hoppy\x20nurbs\x20cotes\x20dishy\x20vised\x20celeb\x20pismo\x20casas\x20withs\x20dodgy\x20scudi\x20mungs\x20muons\x20ureas\x20ioctl\x20unhip\x20krone\x20sager\x20verst\x20expat\x20gronk\x20uvula\x20shawm\x20bilgy\x20braes\x20cento\x20webby\x20lippy\x20gamic\x20lordy\x20mazed\x20tings\x20shoat\x20faery\x20wirer\x20diazo\x20carer\x20rater\x20greps\x20rente\x20zloty\x20viers\x20unapt\x20poops\x20fecal\x20kepis\x20taxon\x20eyers\x20wonts\x20spina\x20stoae\x20yenta\x20pooey\x20buret\x20japan\x20bedew\x20hafts\x20selfs\x20oared\x20herby\x20pryer\x20oakum\x20dinks\x20titty\x20sepoy\x20penes\x20fusee\x20winey\x20gimps\x20nihil\x20rille\x20giber\x20ousel\x20umiak\x20cuppy\x20hames\x20shits\x20azine\x20glads\x20tacet\x20bumph\x20coyer\x20honky\x20gamer\x20gooky\x20waspy\x20sedgy\x20bents\x20varia\x20djinn\x20junco\x20pubic\x20wilco\x20lazes\x20idyls\x20lupus\x20rives\x20snood\x20schmo\x20spazz\x20finis\x20noter\x20pavan\x20orbed\x20bates\x20pipet\x20baddy\x20goers\x20shako\x20stets\x20sebum\x20seeth\x20lobar\x20raver\x20ajuga\x20riced\x20velds\x20dribs\x20ville\x20dhows\x20unsew\x20halma\x20krona\x20limby\x20jiffs\x20treys\x20bauds\x20pffft\x20mimer\x20plebs\x20caner\x20jiber\x20cuppa\x20washy\x20chuff\x20unarm\x20yukky\x20styes\x20waker\x20flaks\x20maces\x20rimes\x20gimpy\x20guano\x20liras\x20kapok\x20scuds\x20bwana\x20oring\x20aider\x20prier\x20klugy\x20monte\x20golem\x20velar\x20firer\x20pieta\x20umbel\x20campo\x20unpeg\x20fovea\x20abeam\x20boson\x20asker\x20goths\x20vocab\x20vined\x20trows\x20tikis\x20loper\x20indie\x20boffs\x20spang\x20grapy\x20tater\x20ichor\x20kilty\x20lochs\x20supes\x20degas\x20flics\x20torsi\x20beths\x20weber\x20resaw\x20lawny\x20coven\x20mujik\x20relet\x20therm\x20heigh\x20shnor\x20trued\x20zayin\x20liest\x20barfs\x20bassi\x20qophs\x20roily\x20flabs\x20punny\x20okras\x20hanks\x20dipso\x20nerfs\x20fauns\x20calla\x20pseud\x20lurer\x20magus\x20obeah\x20atria\x20twink\x20palmy\x20pocky\x20pends\x20recta\x20plonk\x20slaws\x20keens\x20nicad\x20pones\x20inker\x20whews\x20groks\x20mosts\x20trews\x20ulnar\x20gyppy\x20cocas\x20expos\x20eruct\x20oiler\x20vacua\x20dreck\x20dater\x20arums\x20tubal\x20voxel\x20dixit\x20beery\x20assai\x20lades\x20actin\x20ghoti\x20buzzy\x20meads\x20grody\x20ribby\x20clews\x20creme\x20email\x20pyxie\x20kulak\x20bocci\x20rived\x20duddy\x20hoper\x20lapin\x20wonks\x20petri\x20phial\x20fugal\x20holon\x20boomy\x20duomo\x20musos\x20shier\x20hayer\x20porgy\x20hived\x20litho\x20fisty\x20stagy\x20luvya\x20maria\x20smogs\x20asana\x20yogic\x20slomo\x20fawny\x20amine\x20wefts\x20gonad\x20twirp\x20brava\x20plyer\x20fermi\x20loges\x20niter\x20revet\x20unate\x20gyved\x20totty\x20zappy\x20honer\x20giros\x20dicer\x20calks\x20luxes\x20monad\x20cruft\x20quoin\x20fumer\x20amped\x20shlep\x20vinca\x20yahoo\x20vulva\x20zooey\x20dryad\x20nixie\x20moper\x20iambs\x20lunes\x20nudie\x20limns\x20weals\x20nohow\x20miaow\x20gouts\x20mynas\x20mazer\x20kikes\x20oxeye\x20stoup\x20jujus\x20debar\x20pubes\x20taels\x20defun\x20rands\x20blear\x20paver\x20goosy\x20sprog\x20oleos\x20toffy\x20pawer\x20maced\x20crits\x20kluge\x20tubed\x20sahib\x20ganef\x20scats\x20sputa\x20vaned\x20acned\x20taxol\x20plink\x20oweth\x20tribs\x20resay\x20boule\x20thous\x20haply\x20glans\x20maxis\x20bezel\x20antis\x20porks\x20quoit\x20alkyd\x20glary\x20beamy\x20hexad\x20bonks\x20tecum\x20kerbs\x20filar\x20frier\x20redux\x20abuzz\x20fader\x20shoer\x20couth\x20trues\x20guyed\x20goony\x20booky\x20fuzes\x20hurly\x20genet\x20hodad\x20calix\x20filer\x20pawls\x20iodic\x20utero\x20henge\x20unsay\x20liers\x20piing\x20weald\x20sexed\x20folic\x20poxed\x20cunts\x20anile\x20kiths\x20becks\x20tatty\x20plena\x20rebar\x20abled\x20toyer\x20attar\x20teaks\x20aioli\x20awing\x20anent\x20feces\x20redip\x20wists\x20prats\x20mesne\x20muter\x20smurf\x20owest\x20bahts\x20lossy\x20ftped\x20hunky\x20hoers\x20slier\x20sicks\x20fatly\x20delft\x20hiver\x20himbo\x20pengo\x20busks\x20loxes\x20zonks\x20ilium\x20aport\x20ikons\x20mulct\x20reeve\x20civvy\x20canna\x20barfy\x20kaiak\x20scudo\x20knout\x20gaper\x20bhang\x20pease\x20uteri\x20lases\x20paten\x20rasae\x20axels\x20stoas\x20ombre\x20styli\x20gunky\x20hazer\x20kenaf\x20ahoys\x20ammos\x20weeny\x20urger\x20kudzu\x20paren\x20bolos\x20fetor\x20nitty\x20techy\x20lieth\x20somas\x20darky\x20villi\x20gluon\x20janes\x20cants\x20farts\x20socle\x20jinns\x20ruing\x20slily\x20ricer\x20hadda\x20wowee\x20rices\x20nerts\x20cauls\x20swive\x20lilty\x20micks\x20arity\x20pasha\x20finif\x20oinky\x20gutty\x20tetra\x20wises\x20wolds\x20balds\x20picot\x20whats\x20shiki\x20bungs\x20snarf\x20legos\x20dungs\x20stogy\x20berms\x20tangs\x20vails\x20roods\x20morel\x20sware\x20elans\x20latus\x20gules\x20razer\x20doxie\x20buena\x20overs\x20gutta\x20zincs\x20nates\x20kirks\x20tikes\x20donee\x20jerry\x20mohel\x20ceder\x20doges\x20unmap\x20folia\x20rawly\x20snark\x20topoi\x20ceils\x20immix\x20yores\x20diest\x20bubba\x20pomps\x20forky\x20turdy\x20lawzy\x20poohs\x20worts\x20gloms\x20beano\x20muley\x20barky\x20tunny\x20auric\x20funks\x20gaffs\x20cordy\x20curdy\x20lisle\x20toric\x20soyas\x20reman\x20mungy\x20carpy\x20apish\x20oaten\x20gappy\x20aurae\x20bract\x20rooky\x20axled\x20burry\x20sizer\x20proem\x20turfy\x20impro\x20mashy\x20miens\x20nonny\x20olios\x20grook\x20sates\x20agley\x20corgi\x20dashy\x20doser\x20dildo\x20apsos\x20xored\x20laker\x20playa\x20selah\x20malty\x20dulse\x20frigs\x20demit\x20whoso\x20rials\x20sawer\x20spics\x20bedim\x20snugs\x20fanin\x20azoic\x20icers\x20suers\x20wizen\x20koine\x20topos\x20shirr\x20rifer\x20feral\x20laded\x20lased\x20turds\x20swede\x20easts\x20cozen\x20unhit\x20pally\x20aitch\x20sedum\x20coper\x20ruche\x20geeks\x20swags\x20etext\x20algin\x20offed\x20ninja\x20holer\x20doter\x20toter\x20besot\x20dicut\x20macer\x20peens\x20pewit\x20redox\x20poler\x20yecch\x20fluky\x20doeth\x20twats\x20cruds\x20bebug\x20bider\x20stele\x20hexer\x20wests\x20gluer\x20pilau\x20abaft\x20whelm\x20lacer\x20inode\x20tabus\x20gator\x20cuing\x20refly\x20luted\x20cukes\x20bairn\x20bight\x20arses\x20crump\x20loggy\x20blini\x20spoor\x20toyon\x20harks\x20wazoo\x20fenny\x20naves\x20keyer\x20tufas\x20morph\x20rajas\x20typal\x20spiff\x20oxlip\x20unban\x20mussy\x20finny\x20rimer\x20login\x20molas\x20cirri\x20huzza\x20agone\x20unsex\x20unwon\x20peats\x20toile\x20zombi\x20dewed\x20nooky\x20alkyl\x20ixnay\x20dovey\x20holey\x20cuber\x20amyls\x20podia\x20chino\x20apnea\x20prims\x20lycra\x20johns\x20primo\x20fatwa\x20egger\x20hempy\x20snook\x20hying\x20fuzed\x20barms\x20crink\x20moots\x20yerba\x20rhumb\x20unarc\x20direr\x20munge\x20eland\x20nares\x20wrier\x20noddy\x20atilt\x20jukes\x20ender\x20thens\x20unfix\x20doggo\x20zooks\x20diddy\x20shmoo\x20brusk\x20prest\x20curer\x20pasts\x20kelpy\x20bocce\x20kicky\x20taros\x20lings\x20dicky\x20nerdy\x20abend\x20stela\x20biggy\x20laved\x20baldy\x20pubis\x20gooks\x20wonky\x20stied\x20hypos\x20assed\x20spumy\x20osier\x20roble\x20rumba\x20biffy\x20pupal'['split']('\x20'),_WORDS='aahed\x20aalii\x20aargh\x20aarti\x20abaca\x20abaci\x20aback\x20abacs\x20abaft\x20abaka\x20abamp\x20aband\x20abase\x20abash\x20abask\x20abate\x20abaya\x20abbas\x20abbed\x20abbes\x20abbey\x20abbot\x20abcee\x20abeam\x20abear\x20abele\x20abets\x20abhor\x20abide\x20abies\x20abled\x20abler\x20ables\x20ablet\x20ablow\x20abmho\x20abode\x20abohm\x20aboil\x20aboma\x20aboon\x20abord\x20abore\x20abort\x20about\x20above\x20abram\x20abray\x20abrim\x20abrin\x20abris\x20absey\x20absit\x20abuna\x20abune\x20abuse\x20abuts\x20abuzz\x20abyes\x20abysm\x20abyss\x20acais\x20acari\x20accas\x20accoy\x20acerb\x20acers\x20aceta\x20ached\x20aches\x20achoo\x20acids\x20acidy\x20acing\x20acini\x20ackee\x20acker\x20acmes\x20acmic\x20acned\x20acnes\x20acock\x20acold\x20acorn\x20acred\x20acres\x20acrid\x20acted\x20actin\x20acton\x20actor\x20acute\x20acyls\x20adage\x20adapt\x20adaws\x20adays\x20addax\x20added\x20adder\x20addio\x20addle\x20adeem\x20adept\x20adhan\x20adieu\x20adios\x20adits\x20adman\x20admen\x20admin\x20admit\x20admix\x20adobe\x20adobo\x20adopt\x20adore\x20adorn\x20adown\x20adoze\x20adrad\x20adred\x20adsum\x20aduki\x20adult\x20adunc\x20adust\x20advew\x20adyta\x20adzed\x20adzes\x20aecia\x20aedes\x20aegis\x20aeons\x20aerie\x20aeros\x20aesir\x20afald\x20afara\x20afars\x20afear\x20affix\x20afire\x20aflaj\x20afoot\x20afore\x20afoul\x20afrit\x20afros\x20after\x20again\x20agama\x20agami\x20agape\x20agars\x20agast\x20agate\x20agave\x20agaze\x20agene\x20agent\x20agers\x20agger\x20aggie\x20aggri\x20aggro\x20aggry\x20aghas\x20agila\x20agile\x20aging\x20agios\x20agism\x20agist\x20agita\x20aglee\x20aglet\x20agley\x20agloo\x20aglow\x20aglus\x20agmas\x20agoge\x20agone\x20agons\x20agony\x20agood\x20agora\x20agree\x20agria\x20agrin\x20agued\x20agues\x20aguti\x20ahead\x20aheap\x20ahent\x20ahigh\x20ahind\x20ahing\x20ahint\x20ahold\x20ahull\x20ahuru\x20aided\x20aider\x20aides\x20aidoi\x20aidos\x20aiery\x20aigas\x20ailed\x20aimed\x20aimer\x20ainee\x20ainga\x20aioli\x20aired\x20airer\x20airns\x20airth\x20airts\x20aisle\x20aitch\x20aitus\x20aiver\x20aizle\x20ajiva\x20ajuga\x20ajwan\x20akees\x20akela\x20akene\x20aking\x20akita\x20akkas\x20alaap\x20alack\x20alamo\x20aland\x20alane\x20alang\x20alans\x20alant\x20alapa\x20alaps\x20alarm\x20alary\x20alate\x20alays\x20albas\x20albee\x20album\x20alcid\x20alcos\x20aldea\x20alder\x20aldol\x20aleck\x20alecs\x20alefs\x20aleft\x20aleph\x20alert\x20alews\x20aleye\x20alfas\x20algae\x20algal\x20algas\x20algid\x20algin\x20algor\x20algum\x20alias\x20alibi\x20alien\x20alifs\x20align\x20alike\x20aline\x20alist\x20alive\x20aliya\x20alkie\x20alkos\x20alkyd\x20alkyl\x20allay\x20allee\x20allel\x20alley\x20allis\x20allod\x20allot\x20allow\x20alloy\x20allyl\x20almah\x20almas\x20almeh\x20almes\x20almud\x20almug\x20alods\x20aloed\x20aloes\x20aloft\x20aloha\x20aloin\x20alone\x20along\x20aloof\x20aloud\x20alowe\x20alpha\x20altar\x20alter\x20altho\x20altos\x20alula\x20alums\x20alure\x20alway\x20amahs\x20amain\x20amass\x20amate\x20amaut\x20amaze\x20amban\x20amber\x20ambit\x20amble\x20ambos\x20ambry\x20ameba\x20ameer\x20amend\x20amene\x20amens\x20ament\x20amias\x20amice\x20amici\x20amide\x20amido\x20amids\x20amies\x20amiga\x20amigo\x20amine\x20amino\x20amins\x20amirs\x20amiss\x20amity\x20amlas\x20amman\x20ammon\x20ammos\x20amnia\x20amnic\x20amnio\x20amoks\x20amole\x20among\x20amort\x20amour\x20amove\x20amowt\x20amped\x20ample\x20amply\x20ampul\x20amrit\x20amuck\x20amuse\x20amyls\x20anana\x20anata\x20ancho\x20ancle\x20ancon\x20andro\x20anear\x20anele\x20anent\x20angas\x20angel\x20anger\x20angle\x20anglo\x20angry\x20angst\x20anigh\x20anile\x20anils\x20anima\x20anime\x20animi\x20anion\x20anise\x20anker\x20ankhs\x20ankle\x20ankus\x20anlas\x20annal\x20annas\x20annat\x20annex\x20annoy\x20annul\x20anoas\x20anode\x20anole\x20anomy\x20ansae\x20antae\x20antar\x20antas\x20anted\x20antes\x20antic\x20antis\x20antra\x20antre\x20antsy\x20anvil\x20anyon\x20aorta\x20apace\x20apage\x20apaid\x20apart\x20apayd\x20apays\x20apeak\x20apeek\x20apers\x20apert\x20apery\x20apgar\x20aphid\x20aphis\x20apian\x20aping\x20apiol\x20apish\x20apism\x20apnea\x20apode\x20apods\x20apoop\x20aport\x20appal\x20appay\x20appel\x20apple\x20apply\x20appro\x20appui\x20appuy\x20apres\x20apron\x20apses\x20apsis\x20apsos\x20apted\x20apter\x20aptly\x20aquae\x20aquas\x20araba\x20araks\x20arame\x20arars\x20arbas\x20arbor\x20arced\x20arcus\x20ardeb\x20ardor\x20ardri\x20aread\x20areae\x20areal\x20arear\x20areas\x20areca\x20aredd\x20arede\x20arefy\x20areic\x20arena\x20arene\x20arepa\x20arere\x20arete\x20arets\x20arett\x20argal\x20argan\x20argil\x20argle\x20argol\x20argon\x20argot\x20argue\x20argus\x20arhat\x20arias\x20ariel\x20ariki\x20arils\x20ariot\x20arise\x20arish\x20arked\x20arled\x20arles\x20armed\x20armer\x20armet\x20armil\x20armor\x20arnas\x20arnut\x20aroba\x20aroha\x20aroid\x20aroma\x20arose\x20arpas\x20arpen\x20arrah\x20arras\x20array\x20arret\x20arris\x20arrow\x20arsed\x20arses\x20arsey\x20arsis\x20arson\x20artal\x20artel\x20artic\x20artis\x20artsy\x20aruhe\x20arums\x20arval\x20arvos\x20aryls\x20asana\x20ascot\x20ascus\x20asdic\x20ashed\x20ashen\x20ashes\x20ashet\x20aside\x20asked\x20asker\x20askew\x20askoi\x20askos\x20aspen\x20asper\x20aspic\x20aspis\x20aspro\x20assai\x20assam\x20assay\x20asset\x20assez\x20assot\x20aster\x20astir\x20astun\x20asway\x20aswim\x20asyla\x20ataps\x20ataxy\x20atigi\x20atilt\x20atimy\x20atlas\x20atman\x20atmas\x20atocs\x20atoke\x20atoks\x20atoll\x20atoms\x20atomy\x20atone\x20atony\x20atopy\x20atria\x20atrip\x20attap\x20attar\x20attic\x20atuas\x20audad\x20audio\x20audit\x20auger\x20aught\x20augur\x20aulas\x20aulic\x20auloi\x20aulos\x20aumil\x20aunes\x20aunts\x20aunty\x20aurae\x20aural\x20aurar\x20auras\x20aurei\x20aures\x20auric\x20auris\x20aurum\x20autos\x20auxin\x20avail\x20avale\x20avant\x20avast\x20avels\x20avens\x20avers\x20avert\x20avgas\x20avian\x20avine\x20avion\x20avise\x20aviso\x20avize\x20avoid\x20avows\x20avyze\x20await\x20awake\x20award\x20aware\x20awarn\x20awash\x20awato\x20awave\x20aways\x20awdls\x20aweel\x20aweto\x20awful\x20awing\x20awmry\x20awned\x20awner\x20awoke\x20awols\x20awork\x20axels\x20axial\x20axile\x20axils\x20axing\x20axiom\x20axion\x20axite\x20axled\x20axles\x20axman\x20axmen\x20axoid\x20axone\x20axons\x20ayahs\x20ayelp\x20aygre\x20ayins\x20ayont\x20ayres\x20ayrie\x20azans\x20azide\x20azido\x20azine\x20azlon\x20azoic\x20azole\x20azons\x20azote\x20azoth\x20azuki\x20azure\x20azurn\x20azury\x20azygy\x20azyme\x20azyms\x20baaed\x20baals\x20babas\x20babel\x20babes\x20babka\x20baboo\x20babul\x20babus\x20bacca\x20bacco\x20baccy\x20bacha\x20bachs\x20backs\x20bacon\x20baddy\x20badge\x20badly\x20baels\x20baffs\x20baffy\x20bafts\x20bagel\x20baggy\x20baghs\x20bagie\x20bahts\x20bahut\x20bails\x20bairn\x20baith\x20baits\x20baiza\x20baize\x20bajan\x20bajra\x20bajri\x20bajus\x20baked\x20baken\x20baker\x20bakes\x20bakra\x20balas\x20balds\x20baldy\x20baled\x20baler\x20bales\x20balks\x20balky\x20bally\x20balms\x20balmy\x20baloo\x20balsa\x20balti\x20balun\x20balus\x20bambi\x20banak\x20banal\x20banco\x20bancs\x20banda\x20bandh\x20bands\x20bandy\x20baned\x20banes\x20bangs\x20bania\x20banjo\x20banks\x20banns\x20bants\x20bantu\x20banty\x20bapus\x20barbe\x20barbs\x20barby\x20barca\x20barde\x20bardo\x20bards\x20bardy\x20bared\x20barer\x20bares\x20barfs\x20barge\x20baric\x20barks\x20barky\x20barms\x20barmy\x20barns\x20barny\x20baron\x20barps\x20barra\x20barre\x20barro\x20barry\x20barye\x20basal\x20basan\x20based\x20baser\x20bases\x20basho\x20basic\x20basil\x20basin\x20basis\x20basks\x20bason\x20basse\x20bassi\x20basso\x20bassy\x20basta\x20baste\x20basti\x20basto\x20basts\x20batch\x20bated\x20bates\x20bathe\x20baths\x20batik\x20baton\x20batta\x20batts\x20battu\x20batty\x20bauds\x20bauks\x20baulk\x20baurs\x20bavin\x20bawds\x20bawdy\x20bawls\x20bawns\x20bawrs\x20bawty\x20bayed\x20bayes\x20bayle\x20bayou\x20bayts\x20bazar\x20bazoo\x20beach\x20beads\x20beady\x20beaks\x20beaky\x20beams\x20beamy\x20beano\x20beans\x20beany\x20beard\x20beare\x20bears\x20beast\x20beath\x20beats\x20beaty\x20beaus\x20beaut\x20beaux\x20bebop\x20becap\x20becke\x20becks\x20bedad\x20bedel\x20bedes\x20bedew\x20bedim\x20bedye\x20beech\x20beedi\x20beefs\x20beefy\x20beeps\x20beers\x20beery\x20beets\x20befit\x20befog\x20begad\x20began\x20begar\x20begat\x20begem\x20beget\x20begin\x20begot\x20begum\x20begun\x20beige\x20beigy\x20being\x20bekah\x20belah\x20belar\x20belay\x20belch\x20belee\x20belga\x20belie\x20belle\x20bells\x20belly\x20belon\x20below\x20belts\x20bemad\x20bemas\x20bemix\x20bemud\x20bench\x20bends\x20bendy\x20benes\x20benet\x20benis\x20benne\x20benni\x20benny\x20bento\x20bents\x20benty\x20bepat\x20beray\x20beres\x20beret\x20bergs\x20berko\x20berks\x20berme\x20berms\x20berob\x20berry\x20berth\x20beryl\x20besat\x20besaw\x20besee\x20beses\x20beset\x20besit\x20besom\x20besot\x20besti\x20bests\x20betas\x20beted\x20betel\x20betes\x20beths\x20betid\x20beton\x20betta\x20betty\x20bevel\x20bever\x20bevor\x20bevue\x20bevvy\x20bewet\x20bewig\x20bezel\x20bezes\x20bezil\x20bhaji\x20bhang\x20bhels\x20bhoot\x20bhuna\x20bhuts\x20biali\x20bialy\x20bibbs\x20bible\x20biccy\x20bicep\x20bices\x20biddy\x20bided\x20bider\x20bides\x20bidet\x20bidis\x20bidon\x20bield\x20biers\x20biffo\x20biffs\x20biffy\x20bifid\x20bigae\x20biggs\x20biggy\x20bigha\x20bight\x20bigly\x20bigos\x20bigot\x20bijou\x20biked\x20biker\x20bikes\x20bikie\x20bilbo\x20bilby\x20biled\x20biles\x20bilge\x20bilgy\x20bilks\x20bills\x20billy\x20bimah\x20bimas\x20bimbo\x20binal\x20bindi\x20binds\x20biner\x20bines\x20binge\x20bingo\x20bings\x20bingy\x20binit\x20binks\x20bints\x20biogs\x20biome\x20biont\x20biota\x20biped\x20bipod\x20birch\x20birds\x20birks\x20birle\x20birls\x20biros\x20birrs\x20birse\x20birsy\x20birth\x20bises\x20bisks\x20bison\x20biter\x20bites\x20bitos\x20bitou\x20bitsy\x20bitte\x20bitts\x20bitty\x20bivia\x20bivvy\x20bizes\x20bizzo\x20bizzy\x20blabs\x20black\x20blade\x20blads\x20blady\x20blaer\x20blaes\x20blaff\x20blags\x20blahs\x20blain\x20blame\x20blams\x20bland\x20blank\x20blare\x20blart\x20blase\x20blash\x20blast\x20blate\x20blats\x20blatt\x20blaud\x20blawn\x20blaws\x20blays\x20blaze\x20bleak\x20blear\x20bleat\x20blebs\x20bleed\x20bleep\x20blees\x20blend\x20blent\x20blert\x20bless\x20blest\x20blets\x20bleys\x20blimp\x20blimy\x20blind\x20bling\x20blini\x20blink\x20blins\x20bliny\x20blips\x20bliss\x20blist\x20blite\x20blitz\x20blive\x20bloat\x20blobs\x20block\x20blocs\x20blogs\x20bloke\x20blond\x20blood\x20bloom\x20bloop\x20blore\x20blots\x20blown\x20blows\x20blowy\x20blubs\x20blude\x20bludy\x20blued\x20bluer\x20blues\x20bluet\x20bluey\x20bluff\x20bluid\x20blume\x20blunk\x20blunt\x20blurb\x20blurs\x20blurt\x20blush\x20blype\x20boabs\x20boaks\x20board\x20boars\x20boart\x20boast\x20boats\x20bobac\x20bobak\x20bobas\x20bobby\x20bobol\x20bocca\x20bocce\x20bocci\x20boche\x20bocks\x20boded\x20bodes\x20bodge\x20bodle\x20boeps\x20boets\x20boeuf\x20boffo\x20boffs\x20bogan\x20bogey\x20boggy\x20bogie\x20bogle\x20bogus\x20bohea\x20bohos\x20boils\x20boing\x20boink\x20boite\x20boked\x20bokes\x20bokos\x20bolar\x20bolas\x20bolds\x20boles\x20bolix\x20bolls\x20bolos\x20bolts\x20bolus\x20bomas\x20bombe\x20bombo\x20bombs\x20bonce\x20bonds\x20boned\x20bones\x20boney\x20bongo\x20bongs\x20bonie\x20bonks\x20bonne\x20bonny\x20bonus\x20bonza\x20bonze\x20booby\x20boody\x20booed\x20boofy\x20boogy\x20boohs\x20books\x20booky\x20bools\x20booms\x20boomy\x20boong\x20boons\x20boord\x20boors\x20boose\x20boost\x20booth\x20boots\x20booty\x20booze\x20boozy\x20borak\x20boral\x20boras\x20borax\x20borde\x20bords\x20bored\x20boree\x20borel\x20borer\x20bores\x20borgo\x20boric\x20borks\x20borms\x20borna\x20borne\x20boron\x20borts\x20borty\x20bortz\x20bosks\x20bosky\x20bosom\x20boson\x20bossy\x20bosun\x20botas\x20botch\x20botel\x20bothy\x20botte\x20botts\x20botty\x20bouge\x20bough\x20bouks\x20boule\x20boult\x20bound\x20bouns\x20bourd\x20bourg\x20bourn\x20bouse\x20bousy\x20bouts\x20bovid\x20bowat\x20bowed\x20bowel\x20bower\x20bowes\x20bowet\x20bowie\x20bowls\x20bowne\x20bowrs\x20bowse\x20boxed\x20boxen\x20boxer\x20boxes\x20boyar\x20boyau\x20boyed\x20boyfs\x20boygs\x20boyla\x20boyos\x20boysy\x20bozos\x20braai\x20brace\x20brach\x20brack\x20bract\x20brads\x20braes\x20brags\x20braid\x20brail\x20brain\x20brake\x20braks\x20braky\x20brame\x20brand\x20brank\x20brans\x20brant\x20brash\x20brass\x20brast\x20brats\x20brava\x20brave\x20bravi\x20bravo\x20brawl\x20brawn\x20braws\x20braxy\x20brays\x20braza\x20braze\x20bread\x20break\x20bream\x20brede\x20breds\x20breed\x20breem\x20breer\x20brees\x20breid\x20breis\x20breme\x20brens\x20brent\x20brere\x20brers\x20breve\x20brews\x20breys\x20briar\x20bribe\x20brick\x20bride\x20brief\x20brier\x20bries\x20brigs\x20briks\x20brill\x20brims\x20brine\x20bring\x20brink\x20brins\x20briny\x20brios\x20brise\x20brisk\x20briss\x20brith\x20brits\x20britt\x20brize\x20broad\x20broch\x20brock\x20brods\x20brogh\x20brogs\x20broil\x20broke\x20brome\x20bromo\x20bronc\x20brond\x20brood\x20brook\x20brool\x20broom\x20broos\x20brose\x20brosy\x20broth\x20brown\x20brows\x20brugh\x20bruin\x20bruit\x20brule\x20brume\x20brung\x20brunt\x20brush\x20brusk\x20brust\x20brute\x20bruts\x20buats\x20buaze\x20bubal\x20bubas\x20bubba\x20bubby\x20bubus\x20buchu\x20bucko\x20bucks\x20bucku\x20budas\x20buddy\x20budge\x20budis\x20budos\x20buffa\x20buffe\x20buffi\x20buffo\x20buffs\x20buffy\x20bufos\x20buggy\x20bugle\x20buhls\x20buhrs\x20buiks\x20build\x20built\x20buist\x20bukes\x20bulbs\x20bulge\x20bulgy\x20bulks\x20bulky\x20bulla\x20bulls\x20bully\x20bulse\x20bumbo\x20bumfs\x20bumph\x20bumps\x20bumpy\x20bunas\x20bunce\x20bunch\x20bunco\x20bunde\x20bundh\x20bunds\x20bundt\x20bundu\x20bundy\x20bungs\x20bungy\x20bunia\x20bunje\x20bunjy\x20bunko\x20bunks\x20bunns\x20bunny\x20bunts\x20bunty\x20bunya\x20buoys\x20buppy\x20buran\x20buras\x20burbs\x20burds\x20buret\x20burgh\x20burgs\x20burin\x20burka\x20burke\x20burks\x20burls\x20burly\x20burns\x20burnt\x20buroo\x20burps\x20burqa\x20burro\x20burrs\x20burry\x20bursa\x20burse\x20burst\x20busby\x20bused\x20buses\x20bushy\x20busks\x20busky\x20bussu\x20busti\x20busts\x20busty\x20butch\x20buteo\x20butes\x20butle\x20butte\x20butts\x20butty\x20butut\x20butyl\x20buxom\x20buyer\x20buzzy\x20bwana\x20bwazi\x20byded\x20bydes\x20byked\x20bykes\x20bylaw\x20byres\x20byrls\x20byssi\x20bytes\x20byway\x20caaed\x20cabal\x20cabas\x20cabby\x20caber\x20cabin\x20cable\x20cabob\x20caboc\x20cabre\x20cacao\x20cacas\x20cache\x20cacky\x20cacti\x20caddy\x20cadee\x20cades\x20cadet\x20cadge\x20cadgy\x20cadie\x20cadis\x20cadre\x20caeca\x20caese\x20cafes\x20caffs\x20caged\x20cager\x20cages\x20cagey\x20cagot\x20cahow\x20caids\x20cains\x20caird\x20cairn\x20cajon\x20cajun\x20caked\x20cakes\x20cakey\x20calfs\x20calid\x20calif\x20calix\x20calks\x20calla\x20calls\x20calms\x20calmy\x20calos\x20calpa\x20calps\x20calve\x20calyx\x20caman\x20camas\x20camel\x20cameo\x20cames\x20camis\x20camos\x20campi\x20campo\x20camps\x20campy\x20camus\x20canal\x20candy\x20caned\x20caneh\x20caner\x20canes\x20cangs\x20canid\x20canna\x20canns\x20canny\x20canoe\x20canon\x20canso\x20canst\x20canto\x20cants\x20canty\x20capas\x20caped\x20caper\x20capes\x20caphs\x20capiz\x20caple\x20capon\x20capos\x20capot\x20capul\x20caput\x20carap\x20carat\x20carbo\x20carbs\x20carby\x20cardi\x20cards\x20cardy\x20cared\x20carer\x20cares\x20caret\x20carex\x20cargo\x20carks\x20carle\x20carls\x20carns\x20carny\x20carob\x20carol\x20carom\x20carpi\x20carps\x20carrs\x20carry\x20carse\x20carta\x20carte\x20carts\x20carve\x20carvy\x20casas\x20casco\x20cased\x20cases\x20casks\x20casky\x20caste\x20casts\x20casus\x20catch\x20cater\x20cates\x20catty\x20cauda\x20cauks\x20cauld\x20caulk\x20cauls\x20caums\x20caups\x20causa\x20cause\x20cavas\x20caved\x20cavel\x20caver\x20caves\x20cavie\x20cavil\x20cawed\x20cawks\x20caxon\x20cease\x20ceaze\x20cebid\x20cecal\x20cecum\x20cedar\x20ceded\x20ceder\x20cedes\x20cedis\x20ceiba\x20ceili\x20ceils\x20celeb\x20cella\x20celli\x20cello\x20cells\x20celom\x20celts\x20cense\x20cento\x20cents\x20centu\x20ceorl\x20cepes\x20cerci\x20cered\x20ceres\x20cerge\x20ceria\x20ceric\x20cerne\x20ceros\x20certs\x20cesse\x20cesta\x20cesti\x20cetes\x20cetyl\x20chace\x20chack\x20chaco\x20chado\x20chads\x20chafe\x20chaff\x20chaft\x20chain\x20chair\x20chais\x20chalk\x20chals\x20champ\x20chams\x20chang\x20chank\x20chant\x20chaos\x20chape\x20chaps\x20chapt\x20chara\x20chard\x20chare\x20chark\x20charm\x20charr\x20chars\x20chart\x20chary\x20chase\x20chasm\x20chats\x20chave\x20chavs\x20chawk\x20chaws\x20chaya\x20chays\x20cheap\x20cheat\x20check\x20cheek\x20cheep\x20cheer\x20chefs\x20cheka\x20chela\x20chelp\x20chemo\x20chere\x20chert\x20chess\x20chest\x20cheth\x20chevy\x20chews\x20chewy\x20chiao\x20chias\x20chibs\x20chica\x20chich\x20chick\x20chico\x20chics\x20chide\x20chief\x20chiel\x20chiks\x20child\x20chile\x20chili\x20chill\x20chimb\x20chime\x20chimo\x20chimp\x20china\x20chine\x20chino\x20chins\x20chips\x20chirk\x20chirl\x20chirm\x20chiro\x20chirp\x20chirr\x20chirt\x20chiru\x20chits\x20chive\x20chivs\x20chivy\x20chizz\x20chock\x20choco\x20chocs\x20chode\x20chogs\x20choir\x20choke\x20choko\x20choky\x20chola\x20choli\x20cholo\x20chomp\x20chons\x20choof\x20chook\x20choom\x20chops\x20chord\x20chore\x20chose\x20chota\x20chott\x20chout\x20choux\x20chowk\x20chows\x20chubs\x20chuck\x20chufa\x20chuff\x20chugs\x20chump\x20chums\x20chunk\x20churl\x20churn\x20churr\x20chuse\x20chute\x20chyle\x20chyme\x20chynd\x20ciaos\x20cibol\x20cided\x20cider\x20cides\x20ciels\x20cigar\x20ciggy\x20cilia\x20cills\x20cimar\x20cimex\x20cinch\x20cinct\x20cines\x20cions\x20cippi\x20circa\x20circs\x20cires\x20cirls\x20cirri\x20cisco\x20cissy\x20cists\x20cital\x20cited\x20citer\x20cites\x20cives\x20civet\x20civic\x20civie\x20civil\x20civvy\x20clach\x20clack\x20clade\x20clads\x20claes\x20clags\x20claim\x20clame\x20clamp\x20clams\x20clang\x20clank\x20clans\x20claps\x20clapt\x20claro\x20clart\x20clary\x20clash\x20clasp\x20class\x20clast\x20clats\x20claut\x20clave\x20clavi\x20claws\x20clays\x20clean\x20clear\x20cleat\x20cleck\x20cleek\x20cleep\x20clefs\x20cleft\x20clegs\x20cleik\x20clems\x20clepe\x20clept\x20clerk\x20cleve\x20clews\x20click\x20clied\x20clies\x20cliff\x20clift\x20climb\x20clime\x20cline\x20cling\x20clink\x20clint\x20clipe\x20clips\x20clipt\x20cloak\x20cloam\x20clock\x20clods\x20cloff\x20clogs\x20cloke\x20clomb\x20clomp\x20clone\x20clonk\x20clons\x20cloop\x20cloot\x20clops\x20close\x20clote\x20cloth\x20clots\x20cloud\x20clour\x20clous\x20clout\x20clove\x20clown\x20clows\x20cloye\x20cloys\x20cloze\x20clubs\x20cluck\x20clued\x20clues\x20clump\x20clung\x20clunk\x20clype\x20cnida\x20coach\x20coact\x20coala\x20coals\x20coaly\x20coapt\x20coarb\x20coast\x20coate\x20coati\x20coats\x20cobbs\x20cobby\x20cobia\x20coble\x20cobra\x20cobza\x20cocas\x20cocci\x20cocco\x20cocky\x20cocoa\x20cocos\x20codas\x20codec\x20coded\x20coden\x20coder\x20codes\x20codex\x20codon\x20coeds\x20coffs\x20cogie\x20cogon\x20cogue\x20cohab\x20cohoe\x20cohog\x20cohos\x20coifs\x20coign\x20coils\x20coins\x20coirs\x20coits\x20coked\x20cokes\x20colas\x20colby\x20colds\x20coled\x20coles\x20coley\x20colic\x20colin\x20colls\x20colly\x20colog\x20colon\x20color\x20colts\x20colza\x20comae\x20comal\x20comas\x20combe\x20combi\x20combo\x20combs\x20comby\x20comer\x20comes\x20comet\x20comfy\x20comic\x20comix\x20comma\x20commo\x20comms\x20commy\x20compo\x20comps\x20compt\x20comte\x20comus\x20conch\x20condo\x20coned\x20cones\x20coney\x20confs\x20conga\x20conge\x20congo\x20conia\x20conic\x20conin\x20conks\x20conky\x20conne\x20conns\x20conte\x20conto\x20conus\x20convo\x20cooch\x20cooed\x20cooee\x20cooer\x20cooey\x20coofs\x20cooks\x20cooky\x20cools\x20cooly\x20coomb\x20cooms\x20coomy\x20coons\x20coops\x20coopt\x20coost\x20coots\x20cooze\x20copal\x20copay\x20coped\x20copen\x20coper\x20copes\x20coppy\x20copra\x20copse\x20copsy\x20coral\x20coram\x20corbe\x20corby\x20cords\x20cored\x20corer\x20cores\x20corey\x20corgi\x20coria\x20corks\x20corky\x20corms\x20corni\x20corno\x20corns\x20cornu\x20corny\x20corps\x20corse\x20corso\x20cosec\x20cosed\x20coses\x20coset\x20cosey\x20cosie\x20costa\x20coste\x20costs\x20cotan\x20coted\x20cotes\x20coths\x20cotta\x20cotts\x20couch\x20coude\x20cough\x20could\x20count\x20coupe\x20coups\x20courb\x20courd\x20coure\x20cours\x20court\x20couth\x20coved\x20coven\x20cover\x20coves\x20covet\x20covey\x20covin\x20cowal\x20cowan\x20cowed\x20cower\x20cowks\x20cowls\x20cowps\x20cowry\x20coxae\x20coxal\x20coxed\x20coxes\x20coyed\x20coyer\x20coyly\x20coypu\x20cozed\x20cozen\x20cozes\x20cozey\x20cozie\x20craal\x20crabs\x20crack\x20craft\x20crags\x20craic\x20craig\x20crake\x20crame\x20cramp\x20crams\x20crane\x20crank\x20crans\x20crape\x20craps\x20crapy\x20crare\x20crash\x20crass\x20crate\x20crave\x20crawl\x20craws\x20crays\x20craze\x20crazy\x20creak\x20cream\x20credo\x20creds\x20creed\x20creek\x20creel\x20creep\x20crees\x20creme\x20crems\x20crena\x20crepe\x20crept\x20crepy\x20cress\x20crest\x20crewe\x20crews\x20cribs\x20crick\x20cried\x20crier\x20cries\x20crime\x20crimp\x20crims\x20crine\x20crios\x20cripe\x20crise\x20crisp\x20crith\x20crits\x20croak\x20croci\x20crock\x20crocs\x20croft\x20crogs\x20cromb\x20crome\x20crone\x20cronk\x20crony\x20crook\x20crool\x20croon\x20crops\x20crore\x20cross\x20crost\x20croup\x20crout\x20crowd\x20crown\x20crows\x20croze\x20cruck\x20crude\x20cruds\x20crudy\x20cruel\x20crues\x20cruet\x20crumb\x20crump\x20cruor\x20crura\x20cruse\x20crush\x20crust\x20crusy\x20cruve\x20crwth\x20crypt\x20ctene\x20cubby\x20cubeb\x20cubed\x20cuber\x20cubes\x20cubic\x20cubit\x20cuddy\x20cuffo\x20cuffs\x20cuifs\x20cuing\x20cuish\x20cuits\x20cukes\x20culch\x20culet\x20culex\x20culls\x20cully\x20culms\x20culpa\x20culti\x20cults\x20culty\x20cumec\x20cumin\x20cundy\x20cunei\x20cupel\x20cupid\x20cuppa\x20cuppy\x20curat\x20curbs\x20curch\x20curds\x20curdy\x20cured\x20curer\x20cures\x20curet\x20curfs\x20curia\x20curie\x20curio\x20curli\x20curls\x20curly\x20curns\x20curny\x20currs\x20curry\x20curse\x20cursi\x20curst\x20curve\x20curvy\x20cusec\x20cushy\x20cusks\x20cusps\x20cusso\x20cutch\x20cuter\x20cutes\x20cutey\x20cutie\x20cutin\x20cutis\x20cutto\x20cutty\x20cutup\x20cuvee\x20cwtch\x20cyano\x20cyans\x20cyber\x20cycad\x20cycas\x20cycle\x20cyclo\x20cyder\x20cylix\x20cymae\x20cymar\x20cymas\x20cymes\x20cymol\x20cynic\x20cysts\x20cytes\x20cyton\x20czars\x20dabba\x20daces\x20dacha\x20dacks\x20dadah\x20dadas\x20daddy\x20dados\x20daffs\x20daffy\x20dagga\x20daggy\x20dagos\x20dahls\x20daily\x20daine\x20daint\x20dairy\x20daisy\x20daker\x20daled\x20dales\x20dalis\x20dalle\x20dally\x20dalts\x20daman\x20damar\x20dames\x20damme\x20damns\x20damps\x20dampy\x20dance\x20dandy\x20dangs\x20danio\x20danks\x20danny\x20dants\x20daraf\x20darbs\x20darcy\x20dared\x20darer\x20dares\x20darga\x20dargs\x20daric\x20daris\x20darks\x20darky\x20darns\x20darre\x20darts\x20darzi\x20dashi\x20dashy\x20datal\x20dated\x20dater\x20dates\x20datos\x20datto\x20datum\x20daube\x20daubs\x20dauby\x20dauds\x20dault\x20daunt\x20daurs\x20dauts\x20daven\x20davit\x20dawah\x20dawds\x20dawed\x20dawen\x20dawks\x20dawns\x20dawts\x20dayan\x20daych\x20daynt\x20dazed\x20dazer\x20dazes\x20deads\x20deair\x20deals\x20dealt\x20deans\x20deare\x20dearn\x20dears\x20deary\x20deash\x20death\x20deave\x20deaws\x20deawy\x20debag\x20debar\x20debby\x20debel\x20debes\x20debit\x20debts\x20debud\x20debug\x20debus\x20debut\x20debye\x20decad\x20decaf\x20decal\x20decay\x20decko\x20decks\x20decor\x20decos\x20decoy\x20decry\x20dedal\x20deeds\x20deedy\x20deely\x20deems\x20deens\x20deeps\x20deere\x20deers\x20deets\x20deeve\x20deevs\x20defat\x20defer\x20deffo\x20defis\x20defog\x20degas\x20degum\x20deice\x20deids\x20deify\x20deign\x20deils\x20deism\x20deist\x20deity\x20deked\x20dekes\x20dekko\x20delay\x20deled\x20deles\x20delfs\x20delft\x20delis\x20dells\x20delly\x20delos\x20delph\x20delta\x20delts\x20delve\x20deman\x20demes\x20demic\x20demit\x20demob\x20demon\x20demos\x20dempt\x20demur\x20denar\x20denay\x20denes\x20denet\x20denim\x20denis\x20dense\x20dents\x20deoxy\x20depot\x20depth\x20derat\x20deray\x20derby\x20dered\x20deres\x20derig\x20derma\x20derms\x20derns\x20deros\x20derro\x20derry\x20derth\x20dervs\x20desex\x20deshi\x20desks\x20desse\x20deter\x20detox\x20deuce\x20devas\x20devel\x20devil\x20devon\x20devot\x20dewan\x20dewar\x20dewax\x20dewed\x20dexes\x20dexie\x20dhaks\x20dhals\x20dhobi\x20dhole\x20dholl\x20dhols\x20dhoti\x20dhows\x20dhuti\x20diact\x20dials\x20diary\x20diazo\x20dibbs\x20diced\x20dicer\x20dices\x20dicey\x20dicht\x20dicks\x20dicky\x20dicot\x20dicta\x20dicts\x20dicty\x20diddy\x20didie\x20didos\x20didst\x20diebs\x20diene\x20diets\x20diffs\x20dight\x20digit\x20dikas\x20diked\x20diker\x20dikes\x20dikey\x20dilli\x20dills\x20dilly\x20dimer\x20dimes\x20dimly\x20dimps\x20dinar\x20dined\x20diner\x20dines\x20dinge\x20dingo\x20dings\x20dingy\x20dinic\x20dinky\x20dinna\x20dinos\x20dints\x20diode\x20diols\x20diota\x20dippy\x20dipso\x20diram\x20direr\x20dirge\x20dirke\x20dirks\x20dirls\x20dirts\x20dirty\x20disas\x20disci\x20disco\x20discs\x20dishy\x20disks\x20disme\x20dital\x20ditas\x20ditch\x20dited\x20dites\x20ditsy\x20ditto\x20ditts\x20ditty\x20ditzy\x20divan\x20divas\x20dived\x20diver\x20dives\x20divis\x20divot\x20divvy\x20diwan\x20dixie\x20dixit\x20dizen\x20dizzy\x20djinn\x20djins\x20doabs\x20doats\x20dobby\x20dobie\x20dobla\x20dobra\x20dobro\x20docht\x20docks\x20docos\x20doddy\x20dodge\x20dodgy\x20dodos\x20doeks\x20doers\x20doest\x20doeth\x20doffs\x20doges\x20dogey\x20doggo\x20doggy\x20dogie\x20dogma\x20dohyo\x20doilt\x20doily\x20doing\x20doits\x20dojos\x20dolce\x20dolci\x20doled\x20doles\x20dolia\x20dolls\x20dolly\x20dolma\x20dolor\x20dolos\x20dolts\x20domal\x20domed\x20domes\x20domic\x20donah\x20donas\x20donee\x20doner\x20donga\x20dongs\x20donko\x20donna\x20donne\x20donny\x20donor\x20donsy\x20donut\x20doobs\x20doody\x20dooks\x20doole\x20dools\x20dooly\x20dooms\x20doomy\x20doona\x20doorn\x20doors\x20doozy\x20dopas\x20doped\x20doper\x20dopes\x20dopey\x20dorad\x20dorba\x20dorbs\x20doree\x20doric\x20doris\x20dorks\x20dorky\x20dorms\x20dormy\x20dorps\x20dorrs\x20dorsa\x20dorse\x20dorts\x20dorty\x20dosed\x20doseh\x20doser\x20doses\x20dotal\x20doted\x20doter\x20dotes\x20dotty\x20douar\x20doubt\x20douce\x20doucs\x20dough\x20douks\x20doula\x20douma\x20doums\x20doups\x20doura\x20douse\x20douts\x20doved\x20doven\x20dover\x20doves\x20dovie\x20dowar\x20dowds\x20dowdy\x20dowed\x20dowel\x20dower\x20dowie\x20dowle\x20dowls\x20dowly\x20downa\x20downs\x20downy\x20dowps\x20dowry\x20dowse\x20dowts\x20doxie\x20doyen\x20doyly\x20dozed\x20dozen\x20dozer\x20dozes\x20drabs\x20drack\x20draco\x20draff\x20draft\x20drags\x20drail\x20drain\x20drake\x20drama\x20drams\x20drank\x20drant\x20drape\x20draps\x20drats\x20drave\x20drawl\x20drawn\x20draws\x20drays\x20dread\x20dream\x20drear\x20dreck\x20dreed\x20drees\x20dregs\x20dreks\x20drent\x20drere\x20dress\x20drest\x20dreys\x20dribs\x20drice\x20dried\x20drier\x20dries\x20drift\x20drill\x20drily\x20drink\x20drips\x20dript\x20drive\x20droid\x20droil\x20droit\x20drole\x20droll\x20drome\x20drone\x20drony\x20droob\x20droog\x20drook\x20drool\x20droop\x20drops\x20dropt\x20dross\x20drouk\x20drove\x20drown\x20drows\x20drubs\x20drugs\x20druid\x20drums\x20drunk\x20drupe\x20druse\x20drusy\x20druxy\x20dryad\x20dryer\x20dryly\x20dsobo\x20dsomo\x20duads\x20duals\x20duans\x20duars\x20dubbo\x20ducal\x20ducat\x20duces\x20duchy\x20ducks\x20ducky\x20ducts\x20duddy\x20duded\x20dudes\x20duels\x20duets\x20duett\x20duffs\x20dufus\x20duing\x20duits\x20dukas\x20duked\x20dukes\x20dukka\x20dules\x20dulia\x20dulls\x20dully\x20dulse\x20dumas\x20dumbo\x20dumbs\x20dumka\x20dumky\x20dummy\x20dumps\x20dumpy\x20dunam\x20dunce\x20dunch\x20dunes\x20dungs\x20dungy\x20dunks\x20dunno\x20dunny\x20dunsh\x20dunts\x20duomi\x20duomo\x20duped\x20duper\x20dupes\x20duple\x20duply\x20duppy\x20dural\x20duras\x20dured\x20dures\x20durgy\x20durns\x20duroc\x20duros\x20duroy\x20durra\x20durrs\x20durry\x20durst\x20durum\x20durzi\x20dusks\x20dusky\x20dusts\x20dusty\x20dutch\x20duvet\x20duxes\x20dwaal\x20dwale\x20dwalm\x20dwams\x20dwang\x20dwarf\x20dwaum\x20dweeb\x20dwell\x20dwelt\x20dwile\x20dwine\x20dyads\x20dyers\x20dying\x20dyked\x20dykes\x20dykey\x20dynel\x20dynes\x20dzhos\x20eager\x20eagle\x20eagre\x20eales\x20eaned\x20eards\x20eared\x20earls\x20early\x20earns\x20earst\x20earth\x20eased\x20easel\x20easer\x20eases\x20easle\x20easts\x20eaten\x20eater\x20eathe\x20eaved\x20eaves\x20ebbed\x20ebbet\x20ebons\x20ebony\x20ebook\x20ecads\x20eched\x20eches\x20echos\x20eclat\x20ecrus\x20edema\x20edged\x20edger\x20edges\x20edict\x20edify\x20edile\x20edits\x20educe\x20educt\x20eejit\x20eerie\x20eeven\x20eevns\x20effed\x20egads\x20egers\x20egest\x20eggar\x20egged\x20egger\x20egmas\x20egret\x20ehing\x20eider\x20eidos\x20eight\x20eigne\x20eiked\x20eikon\x20eilds\x20eisel\x20eject\x20eking\x20ekkas\x20elain\x20eland\x20elans\x20elate\x20elbow\x20elchi\x20elder\x20eldin\x20elect\x20elegy\x20elemi\x20elfed\x20elfin\x20eliad\x20elide\x20elint\x20elite\x20elmen\x20eloge\x20elogy\x20eloin\x20elope\x20elops\x20elpee\x20elsin\x20elude\x20elute\x20elvan\x20elver\x20elves\x20emacs\x20email\x20embar\x20embay\x20embed\x20ember\x20embog\x20embow\x20embox\x20embus\x20emcee\x20emeer\x20emend\x20emery\x20emeus\x20emirs\x20emits\x20emmas\x20emmer\x20emmet\x20emmew\x20emmys\x20emong\x20emote\x20emove\x20empts\x20empty\x20emule\x20emure\x20emyde\x20emyds\x20enact\x20enarm\x20enate\x20ended\x20ender\x20endew\x20endow\x20endue\x20enema\x20enemy\x20enews\x20enfix\x20eniac\x20enjoy\x20enlit\x20enmew\x20ennog\x20ennui\x20enoki\x20enols\x20enorm\x20enows\x20enrol\x20ensew\x20ensky\x20ensue\x20enter\x20entia\x20entry\x20enure\x20envoi\x20envoy\x20enzym\x20eorls\x20eosin\x20epact\x20epees\x20ephah\x20ephas\x20ephod\x20ephor\x20epics\x20epoch\x20epode\x20epopt\x20epoxy\x20epris\x20eprom\x20equal\x20equid\x20equip\x20erase\x20erbia\x20erect\x20erevs\x20ergon\x20ergos\x20ergot\x20erica\x20erick\x20erics\x20ering\x20erned\x20ernes\x20erode\x20erose\x20erred\x20error\x20erses\x20eruct\x20erugo\x20erupt\x20eruvs\x20erven\x20ervil\x20escar\x20escot\x20esile\x20eskar\x20esker\x20esnes\x20essay\x20esses\x20ester\x20estoc\x20estop\x20estro\x20etage\x20etape\x20etats\x20etens\x20ethal\x20ether\x20ethic\x20ethos\x20ethyl\x20etnas\x20ettin\x20ettle\x20etude\x20etuis\x20etwee\x20etyma\x20eughs\x20euked\x20eupad\x20euros\x20eusol\x20evade\x20evens\x20event\x20evert\x20every\x20evets\x20evhoe\x20evict\x20evils\x20evite\x20evohe\x20evoke\x20ewers\x20ewest\x20ewhow\x20ewked\x20exact\x20exalt\x20exams\x20excel\x20exeat\x20execs\x20exeem\x20exeme\x20exert\x20exies\x20exile\x20exine\x20exing\x20exist\x20exits\x20exode\x20exons\x20expat\x20expel\x20expos\x20extol\x20extra\x20exude\x20exuls\x20exult\x20exurb\x20eyass\x20eyers\x20eying\x20eyots\x20eyras\x20eyres\x20eyrie\x20eyrir\x20fable\x20faced\x20facer\x20faces\x20facet\x20facia\x20facts\x20faddy\x20faded\x20fader\x20fades\x20fadge\x20fados\x20faena\x20faery\x20faffs\x20faggy\x20fagin\x20faiks\x20fails\x20faine\x20fains\x20faint\x20fairs\x20fairy\x20faith\x20faked\x20faker\x20fakes\x20fakey\x20fakir\x20falaj\x20falls\x20false\x20famed\x20fames\x20fanal\x20fancy\x20fands\x20fanes\x20fanga\x20fango\x20fangs\x20fanks\x20fanon\x20fanos\x20fanum\x20faqir\x20farad\x20farce\x20farci\x20farcy\x20fards\x20fared\x20farer\x20fares\x20farle\x20farls\x20farms\x20faros\x20farse\x20farts\x20fasci\x20fasti\x20fasts\x20fatal\x20fated\x20fates\x20fatly\x20fatso\x20fatty\x20fatwa\x20faugh\x20fauld\x20fault\x20fauna\x20fauns\x20faurd\x20fauts\x20fauve\x20favas\x20favel\x20faver\x20faves\x20favor\x20favus\x20fawns\x20fawny\x20faxed\x20faxes\x20fayed\x20fayer\x20fayne\x20fayre\x20fazed\x20fazes\x20feals\x20feare\x20fears\x20fease\x20feast\x20feats\x20feaze\x20fecal\x20feces\x20fecht\x20fecit\x20fecks\x20fedex\x20feebs\x20feeds\x20feels\x20feens\x20feers\x20feese\x20feeze\x20fehme\x20feign\x20feint\x20feist\x20felid\x20fella\x20fells\x20felly\x20felon\x20felts\x20felty\x20femal\x20femes\x20femme\x20femmy\x20femur\x20fence\x20fends\x20fendy\x20fenis\x20fenks\x20fenny\x20fents\x20feods\x20feoff\x20feral\x20ferer\x20feres\x20feria\x20ferly\x20fermi\x20ferms\x20ferns\x20ferny\x20ferry\x20fesse\x20festa\x20fests\x20festy\x20fetal\x20fetas\x20fetch\x20feted\x20fetes\x20fetid\x20fetor\x20fetta\x20fetts\x20fetus\x20fetwa\x20feuar\x20feuds\x20feued\x20fever\x20fewer\x20feyed\x20feyer\x20feyly\x20fezes\x20fezzy\x20fiars\x20fiats\x20fiber\x20fibre\x20fibro\x20fices\x20fiche\x20fichu\x20ficin\x20ficos\x20ficus\x20fidge\x20fidos\x20fiefs\x20field\x20fiend\x20fient\x20fiere\x20fiers\x20fiery\x20fiest\x20fifed\x20fifer\x20fifes\x20fifth\x20fifty\x20fight\x20figos\x20fiked\x20fikes\x20filar\x20filch\x20filed\x20filer\x20files\x20filet\x20fille\x20fillo\x20fills\x20filly\x20filmi\x20films\x20filmy\x20filos\x20filth\x20filum\x20final\x20finca\x20finch\x20finds\x20fined\x20finer\x20fines\x20finis\x20finks\x20finny\x20finos\x20fiord\x20fique\x20fired\x20firer\x20fires\x20firie\x20firks\x20firms\x20firns\x20firry\x20first\x20firth\x20fiscs\x20fishy\x20fisks\x20fists\x20fisty\x20fitch\x20fitly\x20fitna\x20fitte\x20fitts\x20fiver\x20fives\x20fixed\x20fixer\x20fixes\x20fixit\x20fizzy\x20fjeld\x20fjord\x20flabs\x20flack\x20flaff\x20flags\x20flail\x20flair\x20flake\x20flaks\x20flaky\x20flame\x20flamm\x20flams\x20flamy\x20flank\x20flans\x20flaps\x20flare\x20flary\x20flash\x20flask\x20flats\x20flawn\x20flaws\x20flawy\x20flaxy\x20flays\x20fleam\x20fleas\x20fleck\x20fleer\x20flees\x20fleet\x20flegs\x20fleme\x20flesh\x20flews\x20flexo\x20fleys\x20flick\x20flics\x20flied\x20flier\x20flies\x20flimp\x20flims\x20fling\x20flint\x20flips\x20flirs\x20flirt\x20flisk\x20flite\x20flits\x20flitt\x20float\x20flock\x20flocs\x20floes\x20flogs\x20flong\x20flood\x20floor\x20flops\x20flora\x20flors\x20flory\x20flosh\x20floss\x20flota\x20flote\x20flour\x20flout\x20flown\x20flows\x20flubs\x20flued\x20flues\x20fluey\x20fluff\x20fluid\x20fluke\x20fluky\x20flume\x20flump\x20flung\x20flunk\x20fluor\x20flurr\x20flush\x20flute\x20fluty\x20fluyt\x20flyby\x20flyer\x20flype\x20flyte\x20foals\x20foams\x20foamy\x20focal\x20focus\x20foehn\x20fogey\x20foggy\x20fogie\x20fogle\x20fohns\x20foids\x20foils\x20foins\x20foist\x20folds\x20foley\x20folia\x20folic\x20folie\x20folio\x20folks\x20folky\x20folly\x20fomes\x20fonda\x20fonds\x20fondu\x20fonly\x20fonts\x20foods\x20foody\x20fools\x20foots\x20footy\x20foram\x20foray\x20forbs\x20forby\x20force\x20fordo\x20fords\x20forel\x20fores\x20forex\x20forge\x20forgo\x20forks\x20forky\x20forme\x20forms\x20forte\x20forth\x20forts\x20forty\x20forum\x20forza\x20forze\x20fossa\x20fosse\x20fouat\x20fouds\x20fouer\x20fouet\x20foule\x20fouls\x20found\x20fount\x20fours\x20fouth\x20fovea\x20fowls\x20fowth\x20foxed\x20foxes\x20foxie\x20foyer\x20foyle\x20foyne\x20frabs\x20frack\x20fract\x20frags\x20frail\x20fraim\x20frame\x20franc\x20frank\x20frape\x20fraps\x20frass\x20frate\x20frati\x20frats\x20fraud\x20fraus\x20frays\x20freak\x20freed\x20freer\x20frees\x20freet\x20freit\x20fremd\x20frena\x20freon\x20frere\x20fresh\x20frets\x20friar\x20fribs\x20fried\x20frier\x20fries\x20frigs\x20frill\x20frise\x20frisk\x20frist\x20frith\x20frits\x20fritt\x20fritz\x20frize\x20frizz\x20frock\x20froes\x20frogs\x20frond\x20frons\x20front\x20frore\x20frorn\x20frory\x20frosh\x20frost\x20froth\x20frown\x20frows\x20frowy\x20froze\x20frugs\x20fruit\x20frump\x20frush\x20frust\x20fryer\x20fubar\x20fubby\x20fubsy\x20fucus\x20fuddy\x20fudge\x20fuels\x20fuero\x20fuffs\x20fuffy\x20fugal\x20fuggy\x20fugie\x20fugio\x20fugle\x20fugly\x20fugue\x20fugus\x20fujis\x20fulls\x20fully\x20fumed\x20fumer\x20fumes\x20fumet\x20fundi\x20funds\x20fundy\x20fungi\x20fungo\x20fungs\x20funks\x20funky\x20funny\x20fural\x20furan\x20furca\x20furls\x20furol\x20furor\x20furrs\x20furry\x20furth\x20furze\x20furzy\x20fused\x20fusee\x20fusel\x20fuses\x20fusil\x20fussy\x20fusts\x20fusty\x20futon\x20fuzed\x20fuzee\x20fuzes\x20fuzil\x20fuzzy\x20fyces\x20fyked\x20fykes\x20fyles\x20fyrds\x20fytte\x20gabby\x20gable\x20gaddi\x20gades\x20gadge\x20gadid\x20gadis\x20gadje\x20gadjo\x20gadso\x20gaffe\x20gaffs\x20gaged\x20gager\x20gages\x20gaids\x20gaily\x20gains\x20gairs\x20gaits\x20gaitt\x20gajos\x20galah\x20galas\x20galax\x20galea\x20gales\x20galls\x20gally\x20galop\x20galut\x20galvo\x20gamas\x20gamay\x20gamba\x20gambe\x20gambo\x20gambs\x20gamed\x20gamer\x20games\x20gamey\x20gamic\x20gamin\x20gamma\x20gamme\x20gammy\x20gamps\x20gamut\x20ganch\x20gandy\x20ganef\x20ganev\x20gangs\x20ganja\x20ganof\x20gants\x20gaols\x20gaped\x20gaper\x20gapes\x20gapos\x20gappy\x20garbe\x20garbo\x20garbs\x20garda\x20garis\x20garni\x20garre\x20garth\x20garum\x20gases\x20gasps\x20gaspy\x20gassy\x20gasts\x20gated\x20gater\x20gates\x20gaths\x20gator\x20gaucy\x20gauds\x20gaudy\x20gauge\x20gauje\x20gault\x20gaums\x20gaumy\x20gaunt\x20gaups\x20gaurs\x20gauss\x20gauze\x20gauzy\x20gavel\x20gavot\x20gawcy\x20gawds\x20gawks\x20gawky\x20gawps\x20gawsy\x20gayal\x20gayer\x20gayly\x20gazal\x20gazar\x20gazed\x20gazer\x20gazes\x20gazon\x20gazoo\x20geals\x20geans\x20geare\x20gears\x20geats\x20gebur\x20gecko\x20gecks\x20geeks\x20geeky\x20geeps\x20geese\x20geest\x20geist\x20geits\x20gelds\x20gelee\x20gelid\x20gelly\x20gelts\x20gemel\x20gemma\x20gemmy\x20gemot\x20genal\x20genas\x20genes\x20genet\x20genic\x20genie\x20genii\x20genip\x20genny\x20genoa\x20genom\x20genre\x20genro\x20gents\x20genty\x20genua\x20genus\x20geode\x20geoid\x20gerah\x20gerbe\x20geres\x20gerle\x20germs\x20germy\x20gerne\x20gesse\x20gesso\x20geste\x20gests\x20getas\x20getup\x20geums\x20geyan\x20geyer\x20ghast\x20ghats\x20ghaut\x20ghazi\x20ghees\x20ghest\x20ghost\x20ghoul\x20ghyll\x20giant\x20gibed\x20gibel\x20giber\x20gibes\x20gibli\x20gibus\x20giddy\x20gifts\x20gigas\x20gighe\x20gigot\x20gigue\x20gilas\x20gilds\x20gilet\x20gills\x20gilly\x20gilpy\x20gilts\x20gimel\x20gimme\x20gimps\x20gimpy\x20ginge\x20gings\x20ginks\x20ginny\x20ginzo\x20gipon\x20gippo\x20gippy\x20gipsy\x20girds\x20girls\x20girly\x20girns\x20giron\x20giros\x20girrs\x20girsh\x20girth\x20girts\x20gismo\x20gisms\x20gists\x20gites\x20giust\x20gived\x20given\x20giver\x20gives\x20gizmo\x20glace\x20glade\x20glads\x20glady\x20glaik\x20glair\x20glams\x20gland\x20glans\x20glare\x20glary\x20glass\x20glaum\x20glaur\x20glaze\x20glazy\x20gleam\x20glean\x20gleba\x20glebe\x20gleby\x20glede\x20gleds\x20gleed\x20gleek\x20glees\x20gleet\x20gleis\x20glens\x20glent\x20gleys\x20glial\x20glias\x20glibs\x20glide\x20gliff\x20glift\x20glike\x20glime\x20glims\x20glint\x20glisk\x20glits\x20glitz\x20gloam\x20gloat\x20globe\x20globi\x20globs\x20globy\x20glode\x20glogg\x20gloms\x20gloom\x20gloop\x20glops\x20glory\x20gloss\x20glost\x20glout\x20glove\x20glows\x20gloze\x20glued\x20gluer\x20glues\x20gluey\x20glugs\x20glume\x20glums\x20gluon\x20glute\x20gluts\x20glyph\x20gnarl\x20gnarr\x20gnars\x20gnash\x20gnats\x20gnawn\x20gnaws\x20gnome\x20gnows\x20goads\x20goafs\x20goals\x20goary\x20goats\x20goaty\x20goban\x20gobbi\x20gobbo\x20gobby\x20gobos\x20godet\x20godly\x20godso\x20goels\x20goers\x20goety\x20gofer\x20goffs\x20gogga\x20gogos\x20goier\x20going\x20golds\x20goldy\x20golem\x20goles\x20golfs\x20golly\x20golpe\x20golps\x20gombo\x20gomer\x20gompa\x20gonad\x20gonef\x20goner\x20gongs\x20gonia\x20gonif\x20gonks\x20gonna\x20gonof\x20gonys\x20gonzo\x20gooby\x20goods\x20goody\x20gooey\x20goofs\x20goofy\x20googs\x20gooks\x20gooky\x20goold\x20gools\x20gooly\x20goons\x20goony\x20goops\x20goopy\x20goors\x20goory\x20goose\x20goosy\x20gopak\x20gopik\x20goral\x20goras\x20gored\x20gores\x20gorge\x20goris\x20gorms\x20gormy\x20gorps\x20gorse\x20gorsy\x20gosht\x20gosse\x20goths\x20gotta\x20gouge\x20gouks\x20goura\x20gourd\x20gouts\x20gouty\x20gowan\x20gowds\x20gowfs\x20gowks\x20gowls\x20gowns\x20goxes\x20goyim\x20graal\x20grabs\x20grace\x20grade\x20grads\x20graff\x20graft\x20grail\x20grain\x20graip\x20grama\x20grame\x20gramp\x20grams\x20grana\x20grand\x20grans\x20grant\x20grape\x20graph\x20grapy\x20grasp\x20grass\x20grate\x20grave\x20gravs\x20gravy\x20grays\x20graze\x20great\x20grebe\x20grece\x20greed\x20greek\x20green\x20grees\x20greet\x20grege\x20grego\x20grein\x20grens\x20grenz\x20grese\x20greve\x20grews\x20greys\x20grice\x20gride\x20grids\x20grief\x20griff\x20grift\x20grigs\x20grike\x20grill\x20grime\x20grimy\x20grind\x20grins\x20griot\x20gripe\x20grips\x20gript\x20gripy\x20grise\x20grist\x20grisy\x20grith\x20grits\x20grize\x20groan\x20groat\x20grody\x20grogs\x20groin\x20groks\x20groma\x20grone\x20groof\x20groom\x20grope\x20gross\x20grosz\x20grots\x20grouf\x20group\x20grout\x20grove\x20growl\x20grown\x20grows\x20grubs\x20grued\x20gruel\x20grues\x20grufe\x20gruff\x20grume\x20grump\x20grunt\x20gryce\x20gryde\x20gryke\x20grype\x20grypt\x20guaco\x20guana\x20guano\x20guans\x20guard\x20guars\x20guava\x20gucks\x20gucky\x20gudes\x20guess\x20guest\x20guffs\x20gugas\x20guide\x20guids\x20guild\x20guile\x20guilt\x20guimp\x20guiro\x20guise\x20gulag\x20gular\x20gulas\x20gulch\x20gules\x20gulfs\x20gulfy\x20gulls\x20gully\x20gulph\x20gulps\x20gulpy\x20gumbo\x20gumma\x20gummy\x20gumps\x20gundy\x20gunge\x20gungy\x20gunks\x20gunky\x20gunny\x20guppy\x20gurge\x20gurls\x20gurly\x20gurns\x20gurry\x20gursh\x20gurus\x20gushy\x20gusla\x20gusle\x20gusli\x20gussy\x20gusto\x20gusts\x20gusty\x20gutsy\x20gutta\x20gutty\x20guyed\x20guyle\x20guyot\x20guyse\x20gwine\x20gyals\x20gybed\x20gybes\x20gyeld\x20gymps\x20gynae\x20gynie\x20gynny\x20gyoza\x20gyppo\x20gyppy\x20gypsy\x20gyral\x20gyred\x20gyres\x20gyron\x20gyros\x20gyrus\x20gytes\x20gyved\x20gyves\x20haafs\x20haars\x20habit\x20hable\x20habus\x20hacek\x20hacks\x20hadal\x20haded\x20hades\x20hadji\x20hadst\x20haems\x20haets\x20haffs\x20hafiz\x20hafts\x20haggs\x20hahas\x20haick\x20haika\x20haiks\x20haiku\x20hails\x20haily\x20hains\x20haint\x20hairs\x20hairy\x20haith\x20hajes\x20hajis\x20hajji\x20hakam\x20hakas\x20hakea\x20hakes\x20hakim\x20hakus\x20halal\x20haled\x20haler\x20hales\x20halfa\x20halfs\x20halid\x20hallo\x20halls\x20halma\x20halms\x20halon\x20halos\x20halse\x20halts\x20halva\x20halve\x20hamal\x20hamba\x20hamed\x20hames\x20hammy\x20hamza\x20hanap\x20hance\x20hanch\x20hands\x20handy\x20hangi\x20hangs\x20hanks\x20hanky\x20hansa\x20hanse\x20hants\x20haole\x20haoma\x20hapax\x20haply\x20happy\x20hapus\x20haram\x20hards\x20hardy\x20hared\x20harem\x20hares\x20harim\x20harks\x20harls\x20harms\x20harns\x20haros\x20harps\x20harpy\x20harry\x20harsh\x20harts\x20hashy\x20hasks\x20hasps\x20hasta\x20haste\x20hasty\x20hatch\x20hated\x20hater\x20hates\x20hatha\x20hauds\x20haufs\x20haugh\x20hauld\x20haulm\x20hauls\x20hault\x20haunt\x20hause\x20haute\x20haven\x20haver\x20haves\x20havoc\x20hawed\x20hawks\x20hawms\x20hawse\x20hayed\x20hayer\x20hayey\x20hayle\x20hazan\x20hazed\x20hazel\x20hazer\x20hazes\x20heads\x20heady\x20heald\x20heals\x20heame\x20heaps\x20heapy\x20heard\x20heare\x20hears\x20heart\x20heast\x20heath\x20heats\x20heave\x20heavy\x20heben\x20hebes\x20hecht\x20hecks\x20heder\x20hedge\x20hedgy\x20heeds\x20heedy\x20heels\x20heeze\x20hefte\x20hefts\x20hefty\x20heids\x20heigh\x20heils\x20heirs\x20heist\x20hejab\x20hejra\x20heled\x20heles\x20helio\x20helix\x20hello\x20hells\x20helms\x20helos\x20helot\x20helps\x20helve\x20hemal\x20hemes\x20hemic\x20hemin\x20hemps\x20hempy\x20hence\x20hends\x20henge\x20henna\x20henny\x20henry\x20hents\x20hepar\x20herbs\x20herby\x20herds\x20heres\x20herls\x20herma\x20herms\x20herns\x20heroe\x20heron\x20heros\x20herry\x20herse\x20hertz\x20herye\x20hesps\x20hests\x20hetes\x20heths\x20heuch\x20heugh\x20hevea\x20hewed\x20hewer\x20hewgh\x20hexad\x20hexed\x20hexer\x20hexes\x20hexyl\x20heyed\x20hiant\x20hicks\x20hided\x20hider\x20hides\x20hiems\x20highs\x20hight\x20hijab\x20hijra\x20hiked\x20hiker\x20hikes\x20hikoi\x20hilar\x20hilch\x20hillo\x20hills\x20hilly\x20hilts\x20hilum\x20hilus\x20himbo\x20hinau\x20hinds\x20hinge\x20hings\x20hinky\x20hinny\x20hints\x20hiois\x20hiply\x20hippo\x20hippy\x20hired\x20hiree\x20hirer\x20hires\x20hissy\x20hists\x20hitch\x20hithe\x20hived\x20hiver\x20hives\x20hizen\x20hoaed\x20hoagy\x20hoard\x20hoars\x20hoary\x20hoast\x20hobby\x20hobos\x20hocks\x20hocus\x20hodad\x20hodja\x20hoers\x20hogan\x20hogen\x20hoggs\x20hoghs\x20hohed\x20hoick\x20hoiks\x20hoing\x20hoise\x20hoist\x20hoked\x20hokes\x20hokey\x20hokis\x20hokku\x20hokum\x20holds\x20holed\x20holes\x20holey\x20holks\x20holla\x20hollo\x20holly\x20holms\x20holon\x20holts\x20homas\x20homed\x20homer\x20homes\x20homey\x20homie\x20homme\x20homos\x20honan\x20honda\x20honds\x20honed\x20honer\x20hones\x20honey\x20hongi\x20hongs\x20honks\x20honky\x20honor\x20hooch\x20hoods\x20hoody\x20hooey\x20hoofs\x20hooka\x20hooks\x20hooky\x20hooly\x20hoons\x20hoops\x20hoord\x20hoosh\x20hoots\x20hooty\x20hoove\x20hoped\x20hoper\x20hopes\x20hoppy\x20horah\x20horal\x20horas\x20horde\x20horis\x20horme\x20horns\x20horse\x20horst\x20horsy\x20hosed\x20hosel\x20hosen\x20hoser\x20hoses\x20hosey\x20hosta\x20hosts\x20hotch\x20hotel\x20hoten\x20hotly\x20hotty\x20houff\x20houfs\x20hough\x20hound\x20houri\x20hours\x20house\x20houts\x20hovea\x20hoved\x20hovel\x20hoven\x20hover\x20hoves\x20howbe\x20howdy\x20howes\x20howff\x20howfs\x20howks\x20howls\x20howre\x20howso\x20hoxed\x20hoxes\x20hoyas\x20hoyed\x20hoyle\x20hubby\x20hucks\x20hudna\x20hudud\x20huers\x20huffs\x20huffy\x20huger\x20huggy\x20huhus\x20huias\x20hulas\x20hules\x20hulks\x20hulky\x20hullo\x20hulls\x20hully\x20human\x20humas\x20humfs\x20humic\x20humid\x20humor\x20humph\x20humps\x20humpy\x20humus\x20hunch\x20hunks\x20hunky\x20hunts\x20hurds\x20hurls\x20hurly\x20hurra\x20hurry\x20hurst\x20hurts\x20hushy\x20husks\x20husky\x20husos\x20hussy\x20hutch\x20hutia\x20huzza\x20huzzy\x20hwyls\x20hydra\x20hydro\x20hyena\x20hyens\x20hying\x20hykes\x20hylas\x20hyleg\x20hyles\x20hylic\x20hymen\x20hymns\x20hynde\x20hyoid\x20hyped\x20hyper\x20hypes\x20hypha\x20hypos\x20hyrax\x20hyson\x20hythe\x20iambi\x20iambs\x20icers\x20iched\x20iches\x20ichor\x20icier\x20icily\x20icing\x20icker\x20ickle\x20icons\x20ictal\x20ictic\x20ictus\x20idant\x20ideal\x20ideas\x20idees\x20ident\x20idiom\x20idiot\x20idled\x20idler\x20idles\x20idola\x20idols\x20idyll\x20idyls\x20iftar\x20igapo\x20igged\x20igloo\x20iglus\x20ihram\x20ikans\x20ikats\x20ikons\x20ileac\x20ileal\x20ileum\x20ileus\x20iliac\x20iliad\x20ilial\x20ilium\x20iller\x20illth\x20image\x20imago\x20imams\x20imari\x20imaum\x20imbar\x20imbed\x20imbue\x20imide\x20imido\x20imids\x20imine\x20imino\x20immew\x20immit\x20immix\x20imped\x20impel\x20impis\x20imply\x20impot\x20imshi\x20imshy\x20inane\x20inapt\x20inarm\x20inbye\x20incle\x20incog\x20incur\x20incus\x20incut\x20indew\x20index\x20indie\x20indol\x20indow\x20indri\x20indue\x20inept\x20inerm\x20inert\x20infer\x20infix\x20infos\x20infra\x20ingan\x20ingle\x20ingot\x20inion\x20inked\x20inker\x20inkle\x20inlay\x20inlet\x20inned\x20inner\x20inorb\x20input\x20inrun\x20inset\x20intel\x20inter\x20intil\x20intis\x20intra\x20intro\x20inula\x20inure\x20inurn\x20inust\x20invar\x20inwit\x20iodic\x20iodid\x20iodin\x20ionic\x20iotas\x20ippon\x20irade\x20irate\x20irids\x20iring\x20irked\x20iroko\x20irone\x20irons\x20irony\x20isbas\x20ishes\x20isled\x20isles\x20islet\x20isnae\x20issei\x20issue\x20istle\x20itchy\x20items\x20ither\x20ivied\x20ivies\x20ivory\x20ixias\x20ixora\x20ixtle\x20izard\x20izars\x20izzat\x20jaaps\x20jabot\x20jacal\x20jacks\x20jacky\x20jaded\x20jades\x20jafas\x20jagas\x20jager\x20jaggs\x20jaggy\x20jagir\x20jagra\x20jails\x20jakes\x20jakey\x20jalap\x20jalop\x20jambe\x20jambo\x20jambs\x20jambu\x20james\x20jammy\x20janes\x20janns\x20janny\x20janty\x20japan\x20japed\x20japer\x20japes\x20jarks\x20jarls\x20jarps\x20jarta\x20jarul\x20jasey\x20jaspe\x20jasps\x20jatos\x20jauks\x20jaunt\x20jaups\x20javas\x20javel\x20jawan\x20jawed\x20jaxie\x20jazzy\x20jeans\x20jeats\x20jebel\x20jedis\x20jeels\x20jeely\x20jeeps\x20jeers\x20jefes\x20jeffs\x20jehad\x20jehus\x20jelab\x20jello\x20jells\x20jelly\x20jembe\x20jemmy\x20jenny\x20jerid\x20jerks\x20jerky\x20jerry\x20jesse\x20jests\x20jesus\x20jetes\x20jeton\x20jetty\x20jeune\x20jewed\x20jewel\x20jewie\x20jhala\x20jiaos\x20jibbs\x20jibed\x20jiber\x20jibes\x20jiffs\x20jiffy\x20jiggy\x20jigot\x20jihad\x20jills\x20jilts\x20jimmy\x20jimpy\x20jingo\x20jinks\x20jinne\x20jinni\x20jinns\x20jirds\x20jirga\x20jirre\x20jisms\x20jived\x20jiver\x20jives\x20jivey\x20jnana\x20jobed\x20jobes\x20jocko\x20jocks\x20jodel\x20joeys\x20johns\x20joins\x20joint\x20joist\x20joked\x20joker\x20jokes\x20jokey\x20jokol\x20joled\x20joles\x20jolls\x20jolly\x20jolts\x20jolty\x20jomon\x20jomos\x20jones\x20jongs\x20jonty\x20jooks\x20joram\x20jorum\x20jotas\x20jotty\x20jotun\x20joual\x20jougs\x20jouks\x20joule\x20jours\x20joust\x20jowar\x20jowed\x20jowls\x20jowly\x20joyed\x20jubas\x20jubes\x20jucos\x20judas\x20judge\x20judos\x20jugal\x20jugum\x20juice\x20juicy\x20jujus\x20juked\x20jukes\x20jukus\x20julep\x20jumar\x20jumbo\x20jumby\x20jumps\x20jumpy\x20junco\x20junks\x20junky\x20junta\x20junto\x20jupes\x20jupon\x20jural\x20jurat\x20jurel\x20juror\x20justs\x20jutes\x20jutty\x20juves\x20kaama\x20kabab\x20kabar\x20kabob\x20kacha\x20kades\x20kadis\x20kafir\x20kagos\x20kagus\x20kahal\x20kaiak\x20kaids\x20kaies\x20kaifs\x20kaika\x20kaiks\x20kails\x20kaims\x20kaing\x20kains\x20kakas\x20kakis\x20kalam\x20kales\x20kalif\x20kalis\x20kalpa\x20kamas\x20kames\x20kamik\x20kamis\x20kamme\x20kanae\x20kanas\x20kandy\x20kaneh\x20kanes\x20kanga\x20kangs\x20kanji\x20kants\x20kanzu\x20kaons\x20kapas\x20kaphs\x20kapok\x20kappa\x20kaput\x20karas\x20karat\x20karks\x20karma\x20karns\x20karoo\x20karri\x20karst\x20karsy\x20karts\x20karzy\x20kasha\x20kasme\x20katas\x20katis\x20katti\x20kaugh\x20kauri\x20kauru\x20kaury\x20kavas\x20kawas\x20kawau\x20kawed\x20kayak\x20kayle\x20kayos\x20kazis\x20kazoo\x20kbars\x20kebab\x20kebar\x20kebob\x20kecks\x20kedge\x20kedgy\x20keech\x20keefs\x20keeks\x20keels\x20keeno\x20keens\x20keeps\x20keets\x20keeve\x20kefir\x20kehua\x20keirs\x20kelep\x20kelim\x20kells\x20kelly\x20kelps\x20kelpy\x20kelts\x20kelty\x20kembo\x20kembs\x20kemps\x20kempt\x20kempy\x20kenaf\x20kench\x20kendo\x20kenos\x20kente\x20kents\x20kepis\x20kerbs\x20kerel\x20kerfs\x20kerky\x20kerma\x20kerne\x20kerns\x20keros\x20kerry\x20kerve\x20kesar\x20kests\x20ketas\x20ketch\x20ketol\x20kevel\x20kevil\x20kexes\x20keyed\x20khadi\x20khafs\x20khaki\x20khans\x20khaph\x20khats\x20khaya\x20khazi\x20kheda\x20kheth\x20khets\x20khoja\x20khors\x20khoum\x20khuds\x20kiaat\x20kiang\x20kibbe\x20kibbi\x20kibei\x20kibes\x20kibla\x20kicks\x20kicky\x20kiddo\x20kiddy\x20kidel\x20kidge\x20kiefs\x20kiers\x20kieve\x20kight\x20kikes\x20kikoi\x20kiley\x20kilim\x20kills\x20kilns\x20kilos\x20kilps\x20kilts\x20kilty\x20kimbo\x20kinas\x20kinda\x20kinds\x20kindy\x20kines\x20kings\x20kinin\x20kinks\x20kinky\x20kinos\x20kiore\x20kiosk\x20kipes\x20kippa\x20kipps\x20kirby\x20kirks\x20kirns\x20kirri\x20kisan\x20kissy\x20kists\x20kited\x20kiter\x20kites\x20kithe\x20kiths\x20kitty\x20kivas\x20kiwis\x20klang\x20klaps\x20klett\x20klick\x20klieg\x20kliks\x20klong\x20kloof\x20kluge\x20klutz\x20knack\x20knags\x20knaps\x20knarl\x20knars\x20knaur\x20knave\x20knawe\x20knead\x20kneed\x20kneel\x20knees\x20knell\x20knelt\x20knife\x20knish\x20knits\x20knive\x20knobs\x20knock\x20knoll\x20knops\x20knosp\x20knots\x20knout\x20knowe\x20known\x20knows\x20knubs\x20knurl\x20knurr\x20knurs\x20knuts\x20koala\x20koans\x20koaps\x20koban\x20kobos\x20koels\x20koffs\x20kofta\x20kohas\x20kohls\x20koine\x20kojis\x20koker\x20kokra\x20kokum\x20kolas\x20kolos\x20kombu\x20konbu\x20kondo\x20konks\x20kooks\x20kooky\x20koori\x20kopek\x20kophs\x20kopje\x20koppa\x20korai\x20koras\x20korat\x20kores\x20korma\x20korun\x20korus\x20koses\x20kotch\x20kotos\x20kotow\x20koura\x20kraal\x20krabs\x20kraft\x20krait\x20krang\x20krans\x20kranz\x20kraut\x20kreep\x20kreng\x20krewe\x20krill\x20krona\x20krone\x20kroon\x20krubi\x20ksars\x20kudos\x20kudus\x20kudzu\x20kufis\x20kugel\x20kuias\x20kukri\x20kukus\x20kulak\x20kulan\x20kulas\x20kulfi\x20kumys\x20kuris\x20kurre\x20kurta\x20kurus\x20kusso\x20kutas\x20kutch\x20kutis\x20kutus\x20kuzus\x20kvass\x20kvell\x20kwela\x20kyack\x20kyaks\x20kyang\x20kyars\x20kyats\x20kybos\x20kydst\x20kyles\x20kylie\x20kylin\x20kylix\x20kyloe\x20kynde\x20kynds\x20kypes\x20kyrie\x20kytes\x20kythe\x20laari\x20labda\x20label\x20labis\x20labor\x20labra\x20laced\x20lacer\x20laces\x20lacet\x20lacey\x20lacks\x20laded\x20laden\x20lader\x20lades\x20ladle\x20laers\x20laevo\x20lagan\x20lager\x20lahar\x20laich\x20laics\x20laids\x20laigh\x20laika\x20laiks\x20laird\x20lairs\x20lairy\x20laith\x20laity\x20laked\x20laker\x20lakes\x20lakhs\x20lakin\x20laksa\x20laldy\x20lalls\x20lamas\x20lambs\x20lamby\x20lamed\x20lamer\x20lames\x20lamia\x20lammy\x20lamps\x20lanai\x20lanas\x20lance\x20lanch\x20lande\x20lands\x20lanes\x20lanks\x20lanky\x20lants\x20lapel\x20lapin\x20lapis\x20lapje\x20lapse\x20larch\x20lards\x20lardy\x20laree\x20lares\x20large\x20largo\x20laris\x20larks\x20larky\x20larns\x20larum\x20larva\x20lased\x20laser\x20lases\x20lassi\x20lasso\x20lassu\x20lasts\x20latah\x20latch\x20lated\x20laten\x20later\x20latex\x20lathe\x20lathi\x20laths\x20lathy\x20latke\x20latte\x20lauan\x20lauch\x20lauds\x20laufs\x20laugh\x20laund\x20laura\x20lavas\x20laved\x20laver\x20laves\x20lavra\x20lawed\x20lawer\x20lawin\x20lawks\x20lawns\x20lawny\x20laxer\x20laxes\x20laxly\x20layed\x20layer\x20layin\x20layup\x20lazar\x20lazed\x20lazes\x20lazos\x20lazzi\x20lazzo\x20leach\x20leads\x20leady\x20leafs\x20leafy\x20leaks\x20leaky\x20leams\x20leans\x20leant\x20leany\x20leaps\x20leapt\x20leare\x20learn\x20lears\x20leary\x20lease\x20leash\x20least\x20leats\x20leave\x20leavy\x20leaze\x20leben\x20leccy\x20ledge\x20ledgy\x20ledum\x20leear\x20leech\x20leeks\x20leeps\x20leers\x20leery\x20leese\x20leets\x20lefte\x20lefts\x20lefty\x20legal\x20leger\x20leges\x20legge\x20leggy\x20legit\x20lehrs\x20lehua\x20leirs\x20leish\x20leman\x20lemed\x20lemel\x20lemes\x20lemma\x20lemon\x20lemur\x20lends\x20lenes\x20lengs\x20lenis\x20lenos\x20lense\x20lenti\x20lento\x20leone\x20leper\x20lepid\x20lepra\x20lepta\x20lered\x20leres\x20lerps\x20lesbo\x20leses\x20lests\x20letch\x20lethe\x20letup\x20leuch\x20leuco\x20leuds\x20leugh\x20levee\x20level\x20lever\x20levin\x20levis\x20lewis\x20lexes\x20lexis\x20lezes\x20lezza\x20lezzy\x20liana\x20liane\x20liang\x20liard\x20liars\x20liart\x20libel\x20liber\x20libra\x20libri\x20lichi\x20licht\x20licit\x20licks\x20lidar\x20lidos\x20liefs\x20liege\x20liens\x20liers\x20lieus\x20lieve\x20lifer\x20lifes\x20lifts\x20ligan\x20liger\x20ligge\x20light\x20ligne\x20liked\x20liken\x20liker\x20likes\x20likin\x20lilac\x20lills\x20lilos\x20lilts\x20liman\x20limas\x20limax\x20limba\x20limbi\x20limbo\x20limbs\x20limby\x20limed\x20limen\x20limes\x20limey\x20limit\x20limma\x20limns\x20limos\x20limpa\x20limps\x20linac\x20linch\x20linds\x20lindy\x20lined\x20linen\x20liner\x20lines\x20liney\x20linga\x20lingo\x20lings\x20lingy\x20linin\x20links\x20linky\x20linns\x20linny\x20linos\x20lints\x20linty\x20linum\x20linux\x20lions\x20lipid\x20lipin\x20lipos\x20lippy\x20liras\x20lirks\x20lirot\x20lisks\x20lisle\x20lisps\x20lists\x20litai\x20litas\x20lited\x20liter\x20lites\x20lithe\x20litho\x20liths\x20litre\x20lived\x20liven\x20liver\x20lives\x20livid\x20livor\x20livre\x20llama\x20llano\x20loach\x20loads\x20loafs\x20loams\x20loamy\x20loans\x20loast\x20loath\x20loave\x20lobar\x20lobby\x20lobed\x20lobes\x20lobos\x20lobus\x20local\x20lochs\x20locks\x20locos\x20locum\x20locus\x20loden\x20lodes\x20lodge\x20loess\x20lofts\x20lofty\x20logan\x20loges\x20loggy\x20logia\x20logic\x20logie\x20login\x20logoi\x20logon\x20logos\x20lohan\x20loids\x20loins\x20loipe\x20loirs\x20lokes\x20lolls\x20lolly\x20lolog\x20lomas\x20lomed\x20lomes\x20loner\x20longa\x20longe\x20longs\x20looby\x20looed\x20looey\x20loofa\x20loofs\x20looie\x20looks\x20looms\x20loons\x20loony\x20loops\x20loopy\x20loord\x20loose\x20loots\x20loped\x20loper\x20lopes\x20loppy\x20loral\x20loran\x20lords\x20lordy\x20lorel\x20lores\x20loric\x20loris\x20lorry\x20losed\x20losel\x20losen\x20loser\x20loses\x20lossy\x20lotah\x20lotas\x20lotes\x20lotic\x20lotos\x20lotte\x20lotto\x20lotus\x20loued\x20lough\x20louie\x20louis\x20louma\x20lound\x20louns\x20loupe\x20loups\x20loure\x20lours\x20loury\x20louse\x20lousy\x20louts\x20lovat\x20loved\x20lover\x20loves\x20lovey\x20lowan\x20lowed\x20lower\x20lowes\x20lowly\x20lownd\x20lowne\x20lowns\x20lowps\x20lowry\x20lowse\x20lowts\x20loxed\x20loxes\x20loyal\x20lozen\x20luach\x20luaus\x20lubed\x20lubes\x20lubra\x20luces\x20lucid\x20lucks\x20lucky\x20lucre\x20ludes\x20ludic\x20ludos\x20luffa\x20luffs\x20luged\x20luger\x20luges\x20lulls\x20lulus\x20lumas\x20lumen\x20lumme\x20lummy\x20lumps\x20lumpy\x20lunar\x20lunas\x20lunch\x20lunes\x20lunet\x20lunge\x20lungi\x20lungs\x20lunks\x20lunts\x20lupin\x20lupus\x20lurch\x20lured\x20lurer\x20lures\x20lurex\x20lurgi\x20lurgy\x20lurid\x20lurks\x20lurry\x20lurve\x20luser\x20lushy\x20lusks\x20lusts\x20lusty\x20lusus\x20lutea\x20luted\x20luter\x20lutes\x20luvvy\x20luxes\x20lweis\x20lyams\x20lyard\x20lyart\x20lyase\x20lycea\x20lycee\x20lycra\x20lying\x20lymes\x20lymph\x20lynch\x20lynes\x20lyres\x20lyric\x20lysed\x20lyses\x20lysin\x20lysis\x20lysol\x20lyssa\x20lyted\x20lytes\x20lythe\x20lytic\x20lytta\x20maaed\x20maare\x20maars\x20mabes\x20macaw\x20maced\x20macer\x20maces\x20mache\x20machi\x20macho\x20machs\x20macks\x20macle\x20macon\x20macro\x20madam\x20madge\x20madid\x20madly\x20madre\x20mafia\x20mafic\x20mages\x20maggs\x20magic\x20magma\x20magot\x20magus\x20mahoe\x20mahua\x20mahwa\x20maids\x20maiko\x20maiks\x20maile\x20maill\x20mails\x20maims\x20mains\x20maire\x20mairs\x20maise\x20maist\x20maize\x20major\x20makar\x20maker\x20makes\x20makis\x20makos\x20malam\x20malar\x20malas\x20malax\x20males\x20malic\x20malik\x20malis\x20malls\x20malms\x20malmy\x20malts\x20malty\x20malva\x20malwa\x20mamas\x20mamba\x20mambo\x20mamee\x20mamey\x20mamie\x20mamma\x20mammy\x20manas\x20manat\x20mandi\x20maned\x20maneh\x20manes\x20manet\x20manga\x20mange\x20mango\x20mangs\x20mangy\x20mania\x20manic\x20manis\x20manky\x20manly\x20manna\x20manor\x20manos\x20manse\x20manta\x20manto\x20manty\x20manul\x20manus\x20mapau\x20maple\x20maqui\x20marae\x20marah\x20maras\x20march\x20marcs\x20mardy\x20mares\x20marge\x20margs\x20maria\x20marid\x20marka\x20marks\x20marle\x20marls\x20marly\x20marms\x20maron\x20maror\x20marri\x20marry\x20marse\x20marsh\x20marts\x20marvy\x20masas\x20mased\x20maser\x20mases\x20mashy\x20masks\x20mason\x20massa\x20masse\x20massy\x20masts\x20masty\x20masus\x20matai\x20match\x20mated\x20mater\x20mates\x20matey\x20maths\x20matin\x20matlo\x20matte\x20matts\x20matza\x20matzo\x20mauby\x20mauds\x20mauls\x20maund\x20mauri\x20mauts\x20mauve\x20maven\x20mavie\x20mavin\x20mavis\x20mawed\x20mawks\x20mawky\x20mawrs\x20maxed\x20maxes\x20maxim\x20maxis\x20mayan\x20mayas\x20maybe\x20mayed\x20mayor\x20mayos\x20mayst\x20mazed\x20mazer\x20mazes\x20mazey\x20mazut\x20mbira\x20meads\x20meals\x20mealy\x20meane\x20means\x20meant\x20meany\x20meare\x20mease\x20meath\x20meats\x20meaty\x20mebos\x20mecca\x20mecks\x20medal\x20media\x20medic\x20medii\x20medle\x20meeds\x20meers\x20meets\x20meffs\x20meins\x20meint\x20meiny\x20meith\x20mekka\x20melas\x20melds\x20melee\x20melic\x20melik\x20mells\x20melon\x20melts\x20melty\x20memes\x20memos\x20menad\x20mends\x20mened\x20menes\x20menge\x20mengs\x20mensa\x20mense\x20mensh\x20menta\x20mento\x20menus\x20meous\x20meows\x20merch\x20mercs\x20mercy\x20merde\x20mered\x20merel\x20merer\x20meres\x20merge\x20meril\x20meris\x20merit\x20merks\x20merle\x20merls\x20merry\x20merse\x20mesal\x20mesas\x20mesel\x20meses\x20meshy\x20mesic\x20mesne\x20meson\x20messy\x20mesto\x20metal\x20meted\x20meter\x20metes\x20metho\x20meths\x20metic\x20metif\x20metis\x20metol\x20metre\x20metro\x20meuse\x20meved\x20meves\x20mewed\x20mewls\x20meynt\x20mezes\x20mezze\x20mezzo\x20mhorr\x20miaou\x20miaow\x20miasm\x20miaul\x20micas\x20miche\x20micht\x20micks\x20micky\x20micos\x20micra\x20micro\x20middy\x20midge\x20midgy\x20midis\x20midst\x20miens\x20mieve\x20miffs\x20miffy\x20mifty\x20miggs\x20might\x20mihis\x20miked\x20mikes\x20mikra\x20milch\x20milds\x20miler\x20miles\x20milia\x20milko\x20milks\x20milky\x20mille\x20mills\x20milor\x20milos\x20milpa\x20milts\x20milty\x20miltz\x20mimed\x20mimeo\x20mimer\x20mimes\x20mimic\x20mimsy\x20minae\x20minar\x20minas\x20mince\x20mincy\x20minds\x20mined\x20miner\x20mines\x20minge\x20mings\x20mingy\x20minim\x20minis\x20minke\x20minks\x20minny\x20minor\x20minos\x20mints\x20minty\x20minus\x20mired\x20mires\x20mirex\x20mirin\x20mirks\x20mirky\x20mirly\x20mirth\x20mirvs\x20mirza\x20misch\x20misdo\x20miser\x20mises\x20misgo\x20misos\x20missa\x20missy\x20mists\x20misty\x20mitch\x20miter\x20mites\x20mitis\x20mitre\x20mitts\x20mixed\x20mixen\x20mixer\x20mixes\x20mixte\x20mixup\x20mizen\x20mizzy\x20mneme\x20moans\x20moats\x20mobby\x20mobes\x20mobie\x20moble\x20mocha\x20mochs\x20mochy\x20mocks\x20modal\x20model\x20modem\x20moder\x20modes\x20modge\x20modii\x20modus\x20moers\x20mofos\x20moggy\x20mogul\x20mohel\x20mohrs\x20mohua\x20mohur\x20moils\x20moira\x20moire\x20moist\x20moits\x20mojos\x20mokes\x20mokis\x20mokos\x20molal\x20molar\x20molas\x20molds\x20moldy\x20moles\x20molla\x20molls\x20molly\x20molto\x20molts\x20momes\x20momma\x20mommy\x20momus\x20monad\x20monal\x20monas\x20monde\x20mondo\x20moner\x20money\x20mongo\x20mongs\x20monie\x20monks\x20monos\x20monte\x20month\x20monty\x20mooch\x20moods\x20moody\x20mooed\x20mooks\x20moola\x20mooli\x20mools\x20mooly\x20moons\x20moony\x20moops\x20moors\x20moory\x20moose\x20moots\x20moove\x20moped\x20moper\x20mopes\x20mopey\x20moppy\x20mopsy\x20mopus\x20morae\x20moral\x20moras\x20morat\x20moray\x20morel\x20mores\x20moria\x20morne\x20morns\x20moron\x20morph\x20morra\x20morro\x20morse\x20morts\x20mosed\x20moses\x20mosey\x20mosks\x20mosso\x20mossy\x20moste\x20mosts\x20moted\x20motel\x20moten\x20motes\x20motet\x20motey\x20moths\x20mothy\x20motif\x20motis\x20motor\x20motte\x20motto\x20motts\x20motty\x20motus\x20motza\x20mouch\x20moues\x20mould\x20mouls\x20moult\x20mound\x20mount\x20moups\x20mourn\x20mouse\x20moust\x20mousy\x20mouth\x20moved\x20mover\x20moves\x20movie\x20mowas\x20mowed\x20mower\x20mowra\x20moxas\x20moxie\x20moyas\x20moyle\x20moyls\x20mozed\x20mozes\x20mozos\x20mpret\x20mucho\x20mucic\x20mucid\x20mucin\x20mucks\x20mucky\x20mucor\x20mucro\x20mucus\x20muddy\x20mudge\x20mudir\x20mudra\x20muffs\x20mufti\x20mugga\x20muggs\x20muggy\x20muhly\x20muids\x20muils\x20muirs\x20muist\x20mujik\x20mulch\x20mulct\x20muled\x20mules\x20muley\x20mulga\x20mulla\x20mulls\x20mulse\x20mulsh\x20mumms\x20mummy\x20mumps\x20mumsy\x20mumus\x20munch\x20munga\x20mungo\x20mungs\x20munis\x20munts\x20muntu\x20muons\x20mural\x20muras\x20mured\x20mures\x20murex\x20murid\x20murks\x20murky\x20murls\x20murly\x20murra\x20murre\x20murri\x20murrs\x20murry\x20murti\x20murva\x20musar\x20musca\x20mused\x20muser\x20muses\x20muset\x20musha\x20mushy\x20music\x20musit\x20musks\x20musky\x20musos\x20musse\x20mussy\x20musth\x20musts\x20musty\x20mutch\x20muted\x20muter\x20mutes\x20mutis\x20muton\x20mutts\x20muxed\x20muxes\x20muzzy\x20mvule\x20myall\x20mylar\x20mynah\x20mynas\x20myoid\x20myoma\x20myope\x20myops\x20myopy\x20myrrh\x20mysid\x20mythi\x20myths\x20mythy\x20myxos\x20mzees\x20naams\x20naans\x20nabes\x20nabis\x20nabks\x20nabla\x20nabob\x20nache\x20nacho\x20nacre\x20nadas\x20nadir\x20naeve\x20naevi\x20naffs\x20nagas\x20naggy\x20nagor\x20nahal\x20naiad\x20naifs\x20naiks\x20nails\x20naira\x20nairu\x20naive\x20naked\x20naker\x20nakfa\x20nalas\x20naled\x20nalla\x20named\x20namer\x20names\x20namma\x20nanas\x20nance\x20nancy\x20nandu\x20nanna\x20nanny\x20nanua\x20napas\x20naped\x20napes\x20napoo\x20nappa\x20nappe\x20nappy\x20naras\x20narco\x20narcs\x20nards\x20nares\x20naric\x20naris\x20narks\x20narky\x20narre\x20nasal\x20nashi\x20nasty\x20natal\x20natch\x20nates\x20natis\x20natty\x20nauch\x20naunt\x20naval\x20navar\x20navel\x20naves\x20navew\x20navvy\x20nawab\x20nazes\x20nazir\x20nazis\x20neafe\x20neals\x20neaps\x20nears\x20neath\x20neats\x20nebek\x20nebel\x20necks\x20neddy\x20needs\x20needy\x20neeld\x20neele\x20neemb\x20neems\x20neeps\x20neese\x20neeze\x20negro\x20negus\x20neifs\x20neigh\x20neist\x20neive\x20nelis\x20nelly\x20nemas\x20nemns\x20nempt\x20nenes\x20neons\x20neper\x20nepit\x20neral\x20nerds\x20nerdy\x20nerka\x20nerks\x20nerol\x20nerts\x20nertz\x20nerve\x20nervy\x20nests\x20netes\x20netop\x20netts\x20netty\x20neuks\x20neume\x20neums\x20nevel\x20never\x20neves\x20nevus\x20newed\x20newel\x20newer\x20newie\x20newly\x20newsy\x20newts\x20nexts\x20nexus\x20ngaio\x20ngana\x20ngati\x20ngoma\x20ngwee\x20nicad\x20nicer\x20niche\x20nicht\x20nicks\x20nicky\x20nicol\x20nidal\x20nided\x20nides\x20nidor\x20nidus\x20niece\x20niefs\x20nieve\x20nifes\x20niffs\x20niffy\x20nifty\x20niger\x20nighs\x20night\x20nihil\x20nikau\x20nills\x20nimbi\x20nimbs\x20nimps\x20nines\x20ninja\x20ninny\x20ninon\x20ninth\x20nipas\x20nippy\x20niqab\x20nirls\x20nirly\x20nisei\x20nisse\x20nisus\x20niter\x20nites\x20nitid\x20niton\x20nitre\x20nitro\x20nitry\x20nitty\x20nival\x20nixed\x20nixer\x20nixes\x20nixie\x20nizam\x20nkosi\x20noahs\x20nobby\x20noble\x20nobly\x20nocks\x20nodal\x20noddy\x20nodes\x20nodus\x20noels\x20noggs\x20nohow\x20noils\x20noily\x20noint\x20noirs\x20noise\x20noisy\x20noles\x20nolls\x20nolos\x20nomad\x20nomas\x20nomen\x20nomes\x20nomic\x20nomoi\x20nomos\x20nonas\x20nonce\x20nones\x20nonet\x20nongs\x20nonis\x20nonny\x20nonyl\x20nooit\x20nooks\x20nooky\x20noons\x20noops\x20noose\x20nopal\x20noria\x20noris\x20norks\x20norma\x20norms\x20north\x20nosed\x20noser\x20noses\x20nosey\x20notal\x20notch\x20noted\x20noter\x20notes\x20notum\x20nould\x20noule\x20nouls\x20nouns\x20nouny\x20noups\x20novae\x20novas\x20novel\x20novum\x20noway\x20nowed\x20nowls\x20nowts\x20nowty\x20noxal\x20noxes\x20noyau\x20noyed\x20noyes\x20nubby\x20nubia\x20nucha\x20nuddy\x20nuder\x20nudes\x20nudge\x20nudie\x20nudzh\x20nuffs\x20nugae\x20nuked\x20nukes\x20nulla\x20nulls\x20numbs\x20numen\x20nunny\x20nurds\x20nurdy\x20nurls\x20nurrs\x20nurse\x20nutso\x20nutsy\x20nutty\x20nyaff\x20nyala\x20nying\x20nylon\x20nymph\x20nyssa\x20oaked\x20oaken\x20oaker\x20oakum\x20oared\x20oases\x20oasis\x20oasts\x20oaten\x20oater\x20oaths\x20oaves\x20obang\x20obeah\x20obeli\x20obese\x20obeys\x20obias\x20obied\x20obiit\x20obits\x20objet\x20oboes\x20obole\x20oboli\x20obols\x20occam\x20occur\x20ocean\x20ocher\x20oches\x20ochre\x20ochry\x20ocker\x20ocrea\x20octad\x20octal\x20octan\x20octas\x20octet\x20octyl\x20oculi\x20odahs\x20odals\x20odder\x20oddly\x20odeon\x20odeum\x20odism\x20odist\x20odium\x20odors\x20odour\x20odsos\x20odyle\x20odyls\x20ofays\x20offal\x20offed\x20offer\x20oflag\x20often\x20ofter\x20ogams\x20ogees\x20oggin\x20ogham\x20ogive\x20ogled\x20ogler\x20ogles\x20ogmic\x20ogres\x20ohias\x20ohing\x20ohmic\x20ohone\x20oidia\x20oiled\x20oiler\x20oinks\x20oints\x20ojime\x20okapi\x20okays\x20okehs\x20okras\x20oktas\x20olden\x20older\x20oldie\x20oleic\x20olein\x20olent\x20oleos\x20oleum\x20olios\x20olive\x20ollas\x20ollav\x20oller\x20ollie\x20ology\x20olpae\x20olpes\x20omasa\x20omber\x20ombre\x20ombus\x20omega\x20omens\x20omers\x20omits\x20omlah\x20omovs\x20omrah\x20oncer\x20onces\x20oncet\x20oncus\x20onely\x20oners\x20onery\x20onion\x20onium\x20onkus\x20onlay\x20onned\x20onset\x20ontic\x20oobit\x20oohed\x20oomph\x20oonts\x20ooped\x20oorie\x20ooses\x20ootid\x20oozed\x20oozes\x20opahs\x20opals\x20opens\x20opepe\x20opera\x20opine\x20oping\x20opium\x20oppos\x20opsin\x20opted\x20opter\x20optic\x20orach\x20oracy\x20orals\x20orang\x20orant\x20orate\x20orbed\x20orbit\x20orcas\x20orcin\x20order\x20ordos\x20oread\x20orfes\x20organ\x20orgia\x20orgic\x20orgue\x20oribi\x20oriel\x20orixa\x20orles\x20orlon\x20orlop\x20ormer\x20ornis\x20orpin\x20orris\x20ortho\x20orval\x20orzos\x20oscar\x20oshac\x20osier\x20osmic\x20osmol\x20ossia\x20ostia\x20otaku\x20otary\x20other\x20ottar\x20otter\x20ottos\x20oubit\x20oucht\x20ought\x20ouija\x20oulks\x20oumas\x20ounce\x20oundy\x20oupas\x20ouped\x20ouphe\x20ouphs\x20ourie\x20ousel\x20ousts\x20outby\x20outdo\x20outed\x20outer\x20outgo\x20outre\x20outro\x20ouzel\x20ouzos\x20ovals\x20ovary\x20ovate\x20ovels\x20ovens\x20overs\x20overt\x20ovine\x20ovist\x20ovoid\x20ovoli\x20ovolo\x20ovule\x20owche\x20owing\x20owled\x20owler\x20owlet\x20owned\x20owner\x20owres\x20owrie\x20owsen\x20oxbow\x20oxers\x20oxeye\x20oxide\x20oxids\x20oxime\x20oxims\x20oxlip\x20oxter\x20oyers\x20ozeki\x20ozone\x20ozzie\x20paals\x20pacas\x20paced\x20pacer\x20paces\x20pacey\x20pacha\x20packs\x20pacos\x20pacta\x20pacts\x20paddy\x20padis\x20padle\x20padma\x20padre\x20padri\x20paean\x20paeon\x20pagan\x20paged\x20pager\x20pages\x20pagle\x20pagod\x20pagri\x20paiks\x20pails\x20pains\x20paint\x20paire\x20pairs\x20paisa\x20paise\x20pakka\x20palas\x20palay\x20palea\x20paled\x20paler\x20pales\x20palet\x20palki\x20palla\x20palls\x20pally\x20palms\x20palmy\x20palpi\x20palps\x20palsy\x20pampa\x20panax\x20pance\x20panda\x20pands\x20pandy\x20paned\x20panel\x20panes\x20panga\x20pangs\x20panic\x20panim\x20panne\x20pansy\x20panto\x20pants\x20panty\x20paoli\x20paolo\x20papal\x20papas\x20papaw\x20paper\x20papes\x20pappi\x20pappy\x20parae\x20paras\x20parch\x20pardi\x20pards\x20pardy\x20pared\x20pareo\x20parer\x20pares\x20pareu\x20parev\x20parge\x20pargo\x20paris\x20parka\x20parki\x20parks\x20parky\x20parle\x20parly\x20parol\x20parps\x20parra\x20parrs\x20parry\x20parse\x20parti\x20parts\x20party\x20parve\x20parvo\x20paseo\x20pases\x20pasha\x20pashm\x20paspy\x20passe\x20pasta\x20paste\x20pasts\x20pasty\x20patch\x20pated\x20paten\x20pater\x20pates\x20paths\x20patin\x20patio\x20patly\x20patsy\x20patte\x20patty\x20patus\x20pauas\x20pauls\x20pause\x20pavan\x20paved\x20paven\x20paver\x20paves\x20pavid\x20pavin\x20pavis\x20pawas\x20pawaw\x20pawed\x20pawer\x20pawks\x20pawky\x20pawls\x20pawns\x20paxes\x20payed\x20payee\x20payer\x20payor\x20paysd\x20peace\x20peach\x20peage\x20peags\x20peaks\x20peaky\x20peals\x20peans\x20peare\x20pearl\x20pears\x20peart\x20pease\x20peats\x20peaty\x20peavy\x20peaze\x20pebas\x20pecan\x20pechs\x20pecke\x20pecks\x20pecky\x20pedal\x20pedes\x20pedro\x20peece\x20peeks\x20peels\x20peens\x20peeoy\x20peepe\x20peeps\x20peers\x20peery\x20peeve\x20peggy\x20peghs\x20peins\x20peise\x20peize\x20pekan\x20pekes\x20pekin\x20pekoe\x20pelas\x20peles\x20pelfs\x20pells\x20pelma\x20pelon\x20pelta\x20pelts\x20penal\x20pence\x20pends\x20pendu\x20pened\x20penes\x20pengo\x20penie\x20penks\x20penna\x20penne\x20penni\x20penny\x20pents\x20peons\x20peony\x20pepla\x20pepos\x20peppy\x20perai\x20perce\x20perch\x20perdu\x20perdy\x20perea\x20peres\x20peril\x20peris\x20perks\x20perky\x20perms\x20perns\x20perps\x20perry\x20perse\x20perst\x20perts\x20perve\x20pervs\x20pesky\x20pesos\x20pesto\x20pests\x20pesty\x20petal\x20petar\x20peter\x20petit\x20petre\x20petti\x20petto\x20petty\x20pewee\x20pewit\x20peyse\x20phage\x20phang\x20phare\x20phase\x20pheer\x20phene\x20pheon\x20phese\x20phial\x20phlox\x20phoca\x20phohs\x20phone\x20phono\x20phons\x20phony\x20photo\x20phots\x20phpht\x20phuts\x20phyla\x20phyle\x20piano\x20pians\x20pibal\x20pical\x20picas\x20piccy\x20picks\x20picky\x20picot\x20picra\x20picul\x20piece\x20piend\x20piers\x20piert\x20pieta\x20piets\x20piety\x20piezo\x20piggy\x20pight\x20pigmy\x20piing\x20pikas\x20pikau\x20piked\x20piker\x20pikes\x20pikey\x20pikis\x20pikul\x20pilaf\x20pilao\x20pilar\x20pilau\x20pilaw\x20pilch\x20pilea\x20piled\x20pilei\x20piler\x20piles\x20pilis\x20pills\x20pilot\x20pilow\x20pilum\x20pilus\x20pimas\x20pimps\x20pinas\x20pinch\x20pined\x20pines\x20piney\x20pingo\x20pings\x20pinko\x20pinks\x20pinky\x20pinna\x20pinny\x20pinon\x20pinot\x20pinta\x20pinto\x20pints\x20pinup\x20pions\x20piony\x20pious\x20pioye\x20pioys\x20pipal\x20pipas\x20piped\x20piper\x20pipes\x20pipet\x20pipis\x20pipit\x20pippy\x20pipul\x20pique\x20pirai\x20pirls\x20pirns\x20pirog\x20pisco\x20pises\x20pisky\x20pisos\x20piste\x20pitas\x20pitch\x20piths\x20pithy\x20piton\x20pitta\x20piums\x20pivot\x20pixel\x20pixes\x20pixie\x20pized\x20pizes\x20pizza\x20plaas\x20place\x20plack\x20plage\x20plaid\x20plain\x20plait\x20plane\x20plank\x20plans\x20plant\x20plaps\x20plash\x20plasm\x20plast\x20plate\x20plats\x20platy\x20playa\x20plays\x20plaza\x20plead\x20pleas\x20pleat\x20plebe\x20plebs\x20plena\x20pleon\x20plesh\x20plews\x20plica\x20plied\x20plier\x20plies\x20plims\x20pling\x20plink\x20ploat\x20plods\x20plong\x20plonk\x20plook\x20plops\x20plots\x20plotz\x20plouk\x20plows\x20ploys\x20pluck\x20plues\x20pluff\x20plugs\x20plumb\x20plume\x20plump\x20plums\x20plumy\x20plunk\x20plush\x20plyer\x20poach\x20poaka\x20poake\x20poboy\x20pocks\x20pocky\x20podal\x20poddy\x20podex\x20podge\x20podgy\x20podia\x20poems\x20poeps\x20poesy\x20poets\x20pogey\x20pogge\x20pogos\x20poilu\x20poind\x20point\x20poise\x20pokal\x20poked\x20poker\x20pokes\x20pokey\x20pokie\x20polar\x20poled\x20poler\x20poles\x20poley\x20polio\x20polis\x20polje\x20polka\x20polks\x20polls\x20polly\x20polos\x20polts\x20polyp\x20polys\x20pombe\x20pomes\x20pommy\x20pomos\x20pomps\x20ponce\x20poncy\x20ponds\x20pones\x20poney\x20ponga\x20pongo\x20pongs\x20pongy\x20ponks\x20ponts\x20ponty\x20ponzu\x20pooch\x20poods\x20pooed\x20poofs\x20poofy\x20poohs\x20pooja\x20pooka\x20pooks\x20pools\x20poons\x20poops\x20poori\x20poort\x20poots\x20poove\x20poovy\x20popes\x20poppa\x20poppy\x20popsy\x20porae\x20poral\x20porch\x20pored\x20porer\x20pores\x20porge\x20porgy\x20porks\x20porky\x20porns\x20porny\x20porta\x20ports\x20porty\x20posed\x20poser\x20poses\x20posey\x20posho\x20posit\x20posse\x20posts\x20potae\x20potch\x20poted\x20potes\x20potin\x20potoo\x20potsy\x20potto\x20potts\x20potty\x20pouch\x20pouff\x20poufs\x20pouke\x20pouks\x20poule\x20poulp\x20poult\x20pound\x20poupe\x20poupt\x20pours\x20pouts\x20pouty\x20powan\x20power\x20powin\x20pownd\x20powns\x20powny\x20powre\x20poxed\x20poxes\x20poynt\x20poyou\x20poyse\x20pozzy\x20praam\x20prads\x20prahu\x20prams\x20prana\x20prang\x20prank\x20praos\x20prase\x20prate\x20prats\x20pratt\x20praty\x20praus\x20prawn\x20prays\x20predy\x20preed\x20preen\x20prees\x20preif\x20prems\x20premy\x20prent\x20preop\x20preps\x20presa\x20prese\x20press\x20prest\x20preve\x20prexy\x20preys\x20prial\x20price\x20pricy\x20pride\x20pried\x20prief\x20prier\x20pries\x20prigs\x20prill\x20prima\x20prime\x20primi\x20primo\x20primp\x20prims\x20primy\x20prink\x20print\x20prion\x20prior\x20prise\x20prism\x20priss\x20privy\x20prize\x20proas\x20probe\x20probs\x20prods\x20proem\x20profs\x20progs\x20proin\x20proke\x20prole\x20proll\x20promo\x20proms\x20prone\x20prong\x20pronk\x20proof\x20props\x20prore\x20prose\x20proso\x20pross\x20prost\x20prosy\x20proud\x20proul\x20prove\x20prowl\x20prows\x20proxy\x20proyn\x20prude\x20prune\x20prunt\x20pruta\x20pryer\x20pryse\x20psalm\x20pseud\x20pshaw\x20psion\x20psoae\x20psoai\x20psoas\x20psora\x20psych\x20psyop\x20pubes\x20pubic\x20pubis\x20pucan\x20pucer\x20puces\x20pucka\x20pucks\x20puddy\x20pudge\x20pudgy\x20pudic\x20pudor\x20pudsy\x20pudus\x20puers\x20puffs\x20puffy\x20puggy\x20pugil\x20puhas\x20pujah\x20pujas\x20puked\x20puker\x20pukes\x20pukka\x20pukus\x20pulao\x20pulas\x20puled\x20puler\x20pules\x20pulik\x20pulis\x20pulka\x20pulks\x20pulli\x20pulls\x20pulmo\x20pulps\x20pulpy\x20pulse\x20pulus\x20pumas\x20pumie\x20pumps\x20punas\x20punce\x20punch\x20punga\x20pungs\x20punji\x20punka\x20punks\x20punky\x20punny\x20punto\x20punts\x20punty\x20pupae\x20pupal\x20pupas\x20pupil\x20puppy\x20pupus\x20purda\x20pured\x20puree\x20purer\x20pures\x20purge\x20purim\x20purin\x20puris\x20purls\x20purpy\x20purrs\x20purse\x20pursy\x20purty\x20puses\x20pushy\x20pusle\x20putid\x20puton\x20putti\x20putto\x20putts\x20putty\x20puzel\x20pyats\x20pyets\x20pygal\x20pygmy\x20pyins\x20pylon\x20pyned\x20pynes\x20pyoid\x20pyots\x20pyral\x20pyran\x20pyres\x20pyrex\x20pyric\x20pyros\x20pyxed\x20pyxes\x20pyxie\x20pyxis\x20pzazz\x20qadis\x20qaids\x20qanat\x20qibla\x20qophs\x20qorma\x20quack\x20quads\x20quaff\x20quags\x20quail\x20quair\x20quais\x20quake\x20quaky\x20quale\x20qualm\x20quant\x20quare\x20quark\x20quart\x20quash\x20quasi\x20quass\x20quate\x20quats\x20quayd\x20quays\x20qubit\x20quean\x20queen\x20queer\x20quell\x20queme\x20quena\x20quern\x20query\x20quest\x20queue\x20queyn\x20queys\x20quich\x20quick\x20quids\x20quiet\x20quiff\x20quill\x20quilt\x20quims\x20quina\x20quine\x20quino\x20quins\x20quint\x20quipo\x20quips\x20quipu\x20quire\x20quirk\x20quirt\x20quist\x20quite\x20quits\x20quoad\x20quods\x20quoif\x20quoin\x20quoit\x20quoll\x20quonk\x20quops\x20quota\x20quote\x20quoth\x20qursh\x20quyte\x20rabat\x20rabbi\x20rabic\x20rabid\x20rabis\x20raced\x20racer\x20races\x20rache\x20racks\x20racon\x20radar\x20radge\x20radii\x20radio\x20radix\x20radon\x20raffs\x20rafts\x20ragas\x20ragde\x20raged\x20ragee\x20rager\x20rages\x20ragga\x20raggs\x20raggy\x20ragis\x20rahed\x20rahui\x20raias\x20raids\x20raiks\x20raile\x20rails\x20raine\x20rains\x20rainy\x20raird\x20raise\x20raita\x20raits\x20rajah\x20rajas\x20rajes\x20raked\x20rakee\x20raker\x20rakes\x20rakis\x20rakus\x20rales\x20rally\x20ralph\x20ramal\x20ramee\x20ramen\x20ramet\x20ramie\x20ramin\x20ramis\x20rammy\x20ramps\x20ramus\x20ranas\x20rance\x20ranch\x20rands\x20randy\x20ranee\x20range\x20rangi\x20rangy\x20ranid\x20ranis\x20ranke\x20ranks\x20rants\x20raped\x20raper\x20rapes\x20raphe\x20rapid\x20rappe\x20rared\x20raree\x20rarer\x20rares\x20rarks\x20rased\x20raser\x20rases\x20rasps\x20raspy\x20rasse\x20rasta\x20ratal\x20ratan\x20ratas\x20ratch\x20rated\x20ratel\x20rater\x20rates\x20ratha\x20rathe\x20raths\x20ratio\x20ratoo\x20ratos\x20ratty\x20ratus\x20rauns\x20raupo\x20raved\x20ravel\x20raven\x20raver\x20raves\x20ravin\x20rawer\x20rawin\x20rawly\x20rawns\x20raxed\x20raxes\x20rayah\x20rayas\x20rayed\x20rayle\x20rayne\x20rayon\x20razed\x20razee\x20razer\x20razes\x20razoo\x20razor\x20reach\x20react\x20readd\x20reads\x20ready\x20reaks\x20realm\x20realo\x20reals\x20reame\x20reams\x20reamy\x20reans\x20reaps\x20rearm\x20rears\x20reast\x20reata\x20reate\x20reave\x20rebar\x20rebbe\x20rebec\x20rebel\x20rebid\x20rebit\x20rebop\x20rebus\x20rebut\x20rebuy\x20recal\x20recap\x20recce\x20recco\x20reccy\x20recit\x20recks\x20recon\x20recta\x20recti\x20recto\x20recur\x20recut\x20redan\x20redds\x20reddy\x20reded\x20redes\x20redia\x20redid\x20redip\x20redly\x20redon\x20redos\x20redox\x20redry\x20redub\x20redux\x20redye\x20reech\x20reede\x20reeds\x20reedy\x20reefs\x20reefy\x20reeks\x20reeky\x20reels\x20reens\x20reest\x20reeve\x20refed\x20refel\x20refer\x20reffo\x20refit\x20refix\x20refly\x20refry\x20regal\x20regar\x20reges\x20reggo\x20regie\x20regma\x20regna\x20regos\x20regur\x20rehab\x20rehem\x20reifs\x20reify\x20reign\x20reiki\x20reiks\x20reink\x20reins\x20reird\x20reist\x20reive\x20rejig\x20rejon\x20reked\x20rekes\x20rekey\x20relax\x20relay\x20relet\x20relic\x20relie\x20relit\x20reman\x20remap\x20remen\x20remet\x20remex\x20remit\x20remix\x20renal\x20renay\x20rends\x20renew\x20reney\x20renga\x20renig\x20renin\x20renne\x20rente\x20rents\x20reoil\x20repay\x20repeg\x20repel\x20repin\x20repla\x20reply\x20repos\x20repot\x20repps\x20repro\x20reran\x20rerig\x20rerun\x20resat\x20resaw\x20resay\x20resee\x20reses\x20reset\x20resew\x20resid\x20resin\x20resit\x20resod\x20resow\x20resto\x20rests\x20resty\x20retag\x20retax\x20retch\x20retem\x20retes\x20retia\x20retie\x20retro\x20retry\x20reuse\x20revel\x20revet\x20revie\x20revue\x20rewan\x20rewax\x20rewed\x20rewet\x20rewin\x20rewon\x20rewth\x20rexes\x20rheas\x20rheme\x20rheum\x20rhies\x20rhime\x20rhine\x20rhino\x20rhody\x20rhomb\x20rhone\x20rhumb\x20rhyme\x20rhyne\x20rhyta\x20rials\x20riant\x20riata\x20ribas\x20ribby\x20ribes\x20riced\x20ricer\x20rices\x20ricey\x20richt\x20ricin\x20ricks\x20rider\x20rides\x20ridge\x20ridgy\x20riels\x20riems\x20rieve\x20rifer\x20riffs\x20rifle\x20rifte\x20rifts\x20rifty\x20riggs\x20right\x20rigid\x20rigol\x20rigor\x20riled\x20riles\x20riley\x20rille\x20rills\x20rimae\x20rimed\x20rimer\x20rimes\x20rimus\x20rinds\x20rindy\x20rines\x20rings\x20rinks\x20rinse\x20rioja\x20riots\x20riped\x20ripen\x20riper\x20ripes\x20ripps\x20risen\x20riser\x20rises\x20rishi\x20risks\x20risky\x20risps\x20risus\x20rites\x20ritts\x20ritzy\x20rival\x20rivas\x20rived\x20rivel\x20riven\x20river\x20rives\x20rivet\x20rivos\x20riyal\x20rizas\x20roach\x20roads\x20roams\x20roans\x20roars\x20roary\x20roast\x20roate\x20robed\x20robes\x20robin\x20roble\x20robot\x20rocks\x20rocky\x20roded\x20rodeo\x20rodes\x20roger\x20rogue\x20roguy\x20roils\x20roily\x20roins\x20roist\x20rojak\x20rojis\x20roked\x20roker\x20rokes\x20rolag\x20roles\x20rolfs\x20rolls\x20romal\x20roman\x20romas\x20romeo\x20romps\x20ronde\x20rondo\x20roneo\x20rones\x20ronin\x20ronne\x20ronte\x20ronts\x20roods\x20roofs\x20roofy\x20rooks\x20rooky\x20rooms\x20roomy\x20roons\x20roops\x20roopy\x20roosa\x20roose\x20roost\x20roots\x20rooty\x20roped\x20roper\x20ropes\x20ropey\x20roque\x20roral\x20rores\x20roric\x20rorid\x20rorie\x20rorts\x20rorty\x20rosed\x20roses\x20roset\x20roshi\x20rosin\x20rosit\x20rosti\x20rosts\x20rotal\x20rotan\x20rotas\x20rotch\x20roted\x20rotes\x20rotis\x20rotls\x20roton\x20rotor\x20rotos\x20rotte\x20rouen\x20roues\x20rouge\x20rough\x20roule\x20rouls\x20roums\x20round\x20roups\x20roupy\x20rouse\x20roust\x20route\x20routh\x20routs\x20roved\x20roven\x20rover\x20roves\x20rowan\x20rowdy\x20rowed\x20rowel\x20rowen\x20rower\x20rowme\x20rownd\x20rowth\x20rowts\x20royal\x20royne\x20royst\x20rozet\x20rozit\x20ruana\x20rubai\x20rubby\x20rubel\x20rubes\x20rubin\x20ruble\x20rubus\x20ruche\x20rucks\x20rudas\x20rudds\x20ruddy\x20ruder\x20rudes\x20rudie\x20ruers\x20ruffe\x20ruffs\x20rugae\x20rugal\x20rugby\x20ruggy\x20ruing\x20ruins\x20rukhs\x20ruled\x20ruler\x20rules\x20rumal\x20rumba\x20rumbo\x20rumen\x20rumes\x20rumly\x20rummy\x20rumor\x20rumpo\x20rumps\x20rumpy\x20runch\x20runds\x20runed\x20runes\x20rungs\x20runic\x20runny\x20runts\x20runty\x20rupee\x20rupia\x20rural\x20rurps\x20rurus\x20rusas\x20ruses\x20rushy\x20rusks\x20rusma\x20russe\x20rusts\x20rusty\x20ruths\x20rutin\x20rutty\x20ryals\x20rybat\x20ryked\x20rykes\x20rymme\x20rynds\x20ryots\x20ryper\x20sabal\x20sabed\x20saber\x20sabes\x20sabin\x20sabir\x20sable\x20sabot\x20sabra\x20sabre\x20sacks\x20sacra\x20saddo\x20sades\x20sadhe\x20sadhu\x20sadis\x20sadly\x20sados\x20sadza\x20safed\x20safer\x20safes\x20sagas\x20sager\x20sages\x20saggy\x20sagos\x20sagum\x20saheb\x20sahib\x20saice\x20saick\x20saics\x20saids\x20saiga\x20sails\x20saims\x20saine\x20sains\x20saint\x20sairs\x20saist\x20saith\x20sajou\x20sakai\x20saker\x20sakes\x20sakia\x20sakis\x20salad\x20salal\x20salep\x20sales\x20salet\x20salic\x20salix\x20salle\x20sally\x20salmi\x20salol\x20salon\x20salop\x20salpa\x20salps\x20salsa\x20salse\x20salto\x20salts\x20salty\x20salue\x20salve\x20salvo\x20saman\x20samas\x20samba\x20sambo\x20samek\x20samel\x20samen\x20sames\x20samey\x20samfu\x20sammy\x20sampi\x20samps\x20sands\x20sandy\x20saned\x20saner\x20sanes\x20sanga\x20sangh\x20sango\x20sangs\x20sanko\x20sansa\x20santo\x20sants\x20sapan\x20sapid\x20sapor\x20sappy\x20saran\x20sards\x20sared\x20saree\x20sarge\x20sargo\x20sarin\x20saris\x20sarks\x20sarky\x20sarod\x20saros\x20sarus\x20saser\x20sasin\x20sasse\x20sassy\x20satai\x20satay\x20sated\x20satem\x20sates\x20satin\x20satis\x20satyr\x20sauba\x20sauce\x20sauch\x20saucy\x20saugh\x20sauls\x20sault\x20sauna\x20saunt\x20saury\x20saute\x20sauts\x20saved\x20saver\x20saves\x20savey\x20savin\x20savor\x20savoy\x20savvy\x20sawah\x20sawed\x20sawer\x20saxes\x20sayed\x20sayer\x20sayid\x20sayne\x20sayon\x20sayst\x20sazes\x20scabs\x20scads\x20scaff\x20scags\x20scail\x20scala\x20scald\x20scale\x20scall\x20scalp\x20scaly\x20scamp\x20scams\x20scand\x20scans\x20scant\x20scapa\x20scape\x20scapi\x20scare\x20scarf\x20scarp\x20scars\x20scart\x20scary\x20scath\x20scats\x20scatt\x20scaud\x20scaup\x20scaur\x20scaws\x20sceat\x20scena\x20scend\x20scene\x20scent\x20schav\x20schmo\x20schul\x20schwa\x20scion\x20sclim\x20scody\x20scoff\x20scogs\x20scold\x20scone\x20scoog\x20scoop\x20scoot\x20scopa\x20scope\x20scops\x20score\x20scorn\x20scots\x20scoug\x20scoup\x20scour\x20scout\x20scowl\x20scowp\x20scows\x20scrab\x20scrae\x20scrag\x20scram\x20scran\x20scrap\x20scrat\x20scraw\x20scray\x20scree\x20screw\x20scrim\x20scrip\x20scrod\x20scrog\x20scrow\x20scrub\x20scrum\x20scuba\x20scudi\x20scudo\x20scuds\x20scuff\x20scuft\x20scugs\x20sculk\x20scull\x20sculp\x20sculs\x20scums\x20scups\x20scurf\x20scurs\x20scuse\x20scuta\x20scute\x20scuts\x20scuzz\x20scyes\x20sdayn\x20sdein\x20seals\x20seame\x20seams\x20seamy\x20seans\x20seare\x20sears\x20sease\x20seats\x20seaze\x20sebum\x20secco\x20sechs\x20sects\x20sedan\x20seder\x20sedes\x20sedge\x20sedgy\x20sedum\x20seeds\x20seedy\x20seeks\x20seeld\x20seels\x20seely\x20seems\x20seeps\x20seepy\x20seers\x20sefer\x20segar\x20segni\x20segno\x20segol\x20segos\x20segue\x20seifs\x20seils\x20seine\x20seirs\x20seise\x20seism\x20seity\x20seize\x20sekos\x20sekts\x20selah\x20seles\x20selfs\x20sella\x20selle\x20sells\x20selva\x20semee\x20semes\x20semie\x20semis\x20senas\x20sends\x20sengi\x20senna\x20senor\x20sensa\x20sense\x20sensi\x20sente\x20senti\x20sents\x20senvy\x20senza\x20sepad\x20sepal\x20sepia\x20sepic\x20sepoy\x20septa\x20septs\x20serac\x20serai\x20seral\x20sered\x20serer\x20seres\x20serfs\x20serge\x20seric\x20serif\x20serin\x20serks\x20seron\x20serow\x20serra\x20serre\x20serrs\x20serry\x20serum\x20serve\x20servo\x20sesey\x20sessa\x20setae\x20setal\x20seton\x20setts\x20setup\x20seven\x20sever\x20sewan\x20sewar\x20sewed\x20sewel\x20sewen\x20sewer\x20sewin\x20sexed\x20sexer\x20sexes\x20sexto\x20sexts\x20seyen\x20shack\x20shade\x20shads\x20shady\x20shaft\x20shags\x20shahs\x20shake\x20shako\x20shakt\x20shaky\x20shale\x20shall\x20shalm\x20shalt\x20shaly\x20shama\x20shame\x20shams\x20shand\x20shank\x20shans\x20shape\x20shaps\x20shard\x20share\x20shark\x20sharn\x20sharp\x20shash\x20shaul\x20shave\x20shawl\x20shawm\x20shawn\x20shaws\x20shaya\x20shays\x20shchi\x20sheaf\x20sheal\x20shear\x20sheas\x20sheds\x20sheel\x20sheen\x20sheep\x20sheer\x20sheet\x20sheik\x20shelf\x20shell\x20shend\x20shent\x20sheol\x20sherd\x20shere\x20shets\x20sheva\x20shewn\x20shews\x20shiai\x20shied\x20shiel\x20shier\x20shies\x20shift\x20shill\x20shily\x20shims\x20shine\x20shins\x20shiny\x20ships\x20shire\x20shirk\x20shirr\x20shirs\x20shirt\x20shish\x20shiso\x20shist\x20shiur\x20shiva\x20shive\x20shivs\x20shlep\x20shlub\x20shmek\x20shoal\x20shoat\x20shock\x20shoed\x20shoer\x20shoes\x20shogi\x20shogs\x20shoji\x20shola\x20shone\x20shook\x20shool\x20shoon\x20shoos\x20shoot\x20shope\x20shops\x20shore\x20shorl\x20shorn\x20short\x20shote\x20shots\x20shott\x20shout\x20shove\x20showd\x20shown\x20shows\x20showy\x20shoyu\x20shred\x20shrew\x20shris\x20shrow\x20shrub\x20shrug\x20shtik\x20shtum\x20shtup\x20shuck\x20shule\x20shuln\x20shuls\x20shuns\x20shunt\x20shura\x20shush\x20shute\x20shuts\x20shwas\x20shyer\x20shyly\x20sials\x20sibbs\x20sibyl\x20sices\x20sicht\x20sicko\x20sicks\x20sidas\x20sided\x20sider\x20sides\x20sidha\x20sidhe\x20sidle\x20siege\x20sield\x20siens\x20sient\x20sieth\x20sieur\x20sieve\x20sifts\x20sighs\x20sight\x20sigil\x20sigla\x20sigma\x20signa\x20signs\x20sijos\x20sikas\x20siker\x20sikes\x20silds\x20siled\x20silen\x20siler\x20siles\x20silex\x20silks\x20silky\x20sills\x20silly\x20silos\x20silts\x20silty\x20silva\x20simar\x20simas\x20simba\x20simis\x20simps\x20simul\x20since\x20sinds\x20sined\x20sines\x20sinew\x20singe\x20sings\x20sinhs\x20sinks\x20sinky\x20sinus\x20siped\x20sipes\x20sippy\x20sired\x20siree\x20siren\x20sires\x20sirih\x20siris\x20siroc\x20sirra\x20sirup\x20sisal\x20sises\x20sissy\x20sists\x20sitar\x20sited\x20sites\x20sithe\x20sitka\x20situp\x20situs\x20siver\x20sixer\x20sixes\x20sixmo\x20sixte\x20sixth\x20sixty\x20sizar\x20sized\x20sizel\x20sizer\x20sizes\x20skags\x20skail\x20skald\x20skart\x20skate\x20skats\x20skatt\x20skaws\x20skean\x20skear\x20skeed\x20skeef\x20skeen\x20skeer\x20skees\x20skeet\x20skegg\x20skegs\x20skein\x20skelf\x20skell\x20skelm\x20skelp\x20skene\x20skens\x20skeos\x20skeps\x20skers\x20skets\x20skews\x20skids\x20skied\x20skier\x20skies\x20skiey\x20skiff\x20skill\x20skimo\x20skimp\x20skims\x20skink\x20skins\x20skint\x20skios\x20skips\x20skirl\x20skirr\x20skirt\x20skite\x20skits\x20skive\x20skivy\x20sklim\x20skoal\x20skoff\x20skols\x20skool\x20skort\x20skosh\x20skran\x20skrik\x20skuas\x20skugs\x20skulk\x20skull\x20skunk\x20skyed\x20skyer\x20skyey\x20skyfs\x20skyre\x20skyrs\x20skyte\x20slabs\x20slack\x20slade\x20slaes\x20slags\x20slaid\x20slain\x20slake\x20slams\x20slane\x20slang\x20slank\x20slant\x20slaps\x20slart\x20slash\x20slate\x20slats\x20slaty\x20slave\x20slaws\x20slays\x20sleds\x20sleek\x20sleep\x20sleer\x20sleet\x20slept\x20slews\x20sleys\x20slice\x20slick\x20slide\x20slier\x20slily\x20slime\x20slims\x20slimy\x20sling\x20slink\x20slipe\x20slips\x20slipt\x20slish\x20slits\x20slive\x20sloan\x20slobs\x20sloes\x20slogs\x20sloid\x20slojd\x20sloom\x20sloop\x20sloot\x20slope\x20slops\x20slopy\x20slorm\x20slosh\x20sloth\x20slots\x20slove\x20slows\x20sloyd\x20slubb\x20slubs\x20slued\x20slues\x20sluff\x20slugs\x20sluit\x20slump\x20slums\x20slung\x20slunk\x20slurb\x20slurp\x20slurs\x20sluse\x20slush\x20slyer\x20slyly\x20slype\x20smaak\x20smack\x20smaik\x20small\x20smalm\x20smalt\x20smarm\x20smart\x20smash\x20smaze\x20smear\x20smeek\x20smees\x20smell\x20smelt\x20smerk\x20smews\x20smile\x20smirk\x20smirr\x20smirs\x20smite\x20smith\x20smits\x20smock\x20smogs\x20smoke\x20smoko\x20smoky\x20smolt\x20smoor\x20smoot\x20smore\x20smote\x20smout\x20smowt\x20smugs\x20smurs\x20smush\x20smuts\x20snabs\x20snack\x20snafu\x20snags\x20snail\x20snake\x20snaky\x20snaps\x20snare\x20snarf\x20snark\x20snarl\x20snars\x20snary\x20snash\x20snath\x20snaws\x20snead\x20sneak\x20sneap\x20snebs\x20sneck\x20sneds\x20sneed\x20sneer\x20snees\x20snell\x20snibs\x20snick\x20snide\x20snies\x20sniff\x20snift\x20snigs\x20snipe\x20snips\x20snipy\x20snirt\x20snits\x20snobs\x20snods\x20snoek\x20snoep\x20snogs\x20snoke\x20snood\x20snook\x20snool\x20snoop\x20snoot\x20snore\x20snort\x20snots\x20snout\x20snowk\x20snows\x20snowy\x20snubs\x20snuck\x20snuff\x20snugs\x20snush\x20snyes\x20soaks\x20soaps\x20soapy\x20soare\x20soars\x20soave\x20sobas\x20sober\x20socas\x20socko\x20socks\x20socle\x20sodas\x20soddy\x20sodic\x20sodom\x20sofar\x20sofas\x20softa\x20softs\x20softy\x20soger\x20soggy\x20soils\x20soily\x20sojas\x20sokah\x20soken\x20sokes\x20sokol\x20solah\x20solan\x20solar\x20solas\x20solde\x20soldi\x20soldo\x20solds\x20soled\x20solei\x20soler\x20soles\x20solid\x20solon\x20solos\x20solum\x20solus\x20solve\x20soman\x20somas\x20sonar\x20sonce\x20sonde\x20sones\x20songs\x20sonic\x20sonly\x20sonne\x20sonny\x20sonse\x20sonsy\x20sooey\x20sooks\x20soole\x20sools\x20sooms\x20soops\x20soote\x20sooth\x20soots\x20sooty\x20sophs\x20sophy\x20sopor\x20soppy\x20sopra\x20soral\x20soras\x20sorbo\x20sorbs\x20sorda\x20sordo\x20sords\x20sored\x20soree\x20sorel\x20sorer\x20sores\x20sorex\x20sorgo\x20sorns\x20sorra\x20sorry\x20sorta\x20sorts\x20sorus\x20soths\x20sotol\x20souce\x20souct\x20sough\x20souks\x20souls\x20soums\x20sound\x20soups\x20soupy\x20sours\x20souse\x20south\x20souts\x20sowar\x20sowce\x20sowed\x20sower\x20sowff\x20sowfs\x20sowle\x20sowls\x20sowms\x20sownd\x20sowne\x20sowps\x20sowse\x20sowth\x20soyas\x20soyle\x20soyuz\x20sozin\x20space\x20spacy\x20spade\x20spado\x20spaed\x20spaer\x20spaes\x20spags\x20spahi\x20spail\x20spain\x20spait\x20spake\x20spald\x20spale\x20spall\x20spalt\x20spams\x20spane\x20spang\x20spank\x20spans\x20spard\x20spare\x20spark\x20spars\x20spart\x20spasm\x20spate\x20spats\x20spaul\x20spawl\x20spawn\x20spaws\x20spayd\x20spays\x20spaza\x20spazz\x20speak\x20speal\x20spean\x20spear\x20speat\x20speck\x20specs\x20speed\x20speel\x20speer\x20speil\x20speir\x20speks\x20speld\x20spelk\x20spell\x20spelt\x20spend\x20spent\x20speos\x20sperm\x20spets\x20speug\x20spews\x20spewy\x20spial\x20spica\x20spice\x20spick\x20spics\x20spicy\x20spide\x20spied\x20spiel\x20spier\x20spies\x20spiff\x20spifs\x20spike\x20spiks\x20spiky\x20spile\x20spill\x20spilt\x20spims\x20spina\x20spine\x20spink\x20spins\x20spiny\x20spire\x20spirt\x20spiry\x20spite\x20spits\x20spitz\x20spivs\x20splat\x20splay\x20split\x20spode\x20spods\x20spoil\x20spoke\x20spoof\x20spook\x20spool\x20spoom\x20spoon\x20spoor\x20spoot\x20spore\x20sport\x20sposh\x20spots\x20spout\x20sprad\x20sprag\x20sprat\x20spray\x20spred\x20spree\x20sprew\x20sprig\x20sprit\x20sprod\x20sprog\x20sprue\x20sprug\x20spuds\x20spued\x20spuer\x20spues\x20spugs\x20spule\x20spume\x20spumy\x20spurn\x20spurs\x20spurt\x20sputa\x20spyal\x20spyre\x20squab\x20squad\x20squat\x20squaw\x20squeg\x20squib\x20squid\x20squit\x20squiz\x20stabs\x20stack\x20stade\x20staff\x20stage\x20stags\x20stagy\x20staid\x20staig\x20stain\x20stair\x20stake\x20stale\x20stalk\x20stall\x20stamp\x20stand\x20stane\x20stang\x20stank\x20staph\x20staps\x20stare\x20stark\x20starn\x20starr\x20stars\x20start\x20stash\x20state\x20stats\x20staun\x20stave\x20staws\x20stays\x20stead\x20steak\x20steal\x20steam\x20stean\x20stear\x20stedd\x20stede\x20steds\x20steed\x20steek\x20steel\x20steem\x20steen\x20steep\x20steer\x20steil\x20stein\x20stela\x20stele\x20stell\x20steme\x20stems\x20stend\x20steno\x20stens\x20stent\x20steps\x20stept\x20stere\x20stern\x20stets\x20stews\x20stewy\x20stich\x20stick\x20stied\x20sties\x20stiff\x20stilb\x20stile\x20still\x20stilt\x20stime\x20stims\x20stimy\x20sting\x20stink\x20stint\x20stipa\x20stipe\x20stire\x20stirk\x20stirp\x20stirs\x20stive\x20stivy\x20stoae\x20stoai\x20stoas\x20stoat\x20stobs\x20stock\x20stoep\x20stogy\x20stoic\x20stoit\x20stoke\x20stole\x20stoln\x20stoma\x20stomp\x20stond\x20stone\x20stong\x20stonk\x20stonn\x20stony\x20stood\x20stook\x20stool\x20stoop\x20stoor\x20stope\x20stops\x20stopt\x20store\x20stork\x20storm\x20story\x20stoss\x20stots\x20stott\x20stoun\x20stoup\x20stour\x20stout\x20stove\x20stown\x20stowp\x20stows\x20strad\x20strae\x20strag\x20strap\x20straw\x20stray\x20strep\x20strew\x20stria\x20strig\x20strip\x20strop\x20strow\x20stroy\x20strum\x20strut\x20stubs\x20stuck\x20studs\x20study\x20stuff\x20stull\x20stulm\x20stumm\x20stump\x20stums\x20stung\x20stunk\x20stuns\x20stunt\x20stupa\x20stupe\x20sture\x20sturt\x20styed\x20styes\x20style\x20styli\x20stylo\x20styme\x20stymy\x20styre\x20styte\x20suave\x20subah\x20subas\x20subby\x20suber\x20subha\x20succi\x20sucks\x20sucky\x20sucre\x20sudds\x20sudor\x20sudsy\x20suede\x20suent\x20suers\x20suets\x20suety\x20sugan\x20sugar\x20sughs\x20suids\x20suing\x20suint\x20suite\x20suits\x20sujee\x20sukhs\x20sulci\x20sulfa\x20sulfo\x20sulks\x20sulky\x20sully\x20sulus\x20sumac\x20summa\x20sumos\x20sumph\x20sumps\x20sunks\x20sunna\x20sunns\x20sunny\x20sunup\x20super\x20supes\x20supra\x20surah\x20sural\x20suras\x20surat\x20surds\x20sured\x20surer\x20sures\x20surfs\x20surfy\x20surge\x20surgy\x20surly\x20surra\x20suses\x20sushi\x20susus\x20sutor\x20sutra\x20sutta\x20swabs\x20swack\x20swads\x20swage\x20swags\x20swail\x20swain\x20swale\x20swaly\x20swami\x20swamp\x20swamy\x20swang\x20swank\x20swans\x20swaps\x20swapt\x20sward\x20sware\x20swarf\x20swarm\x20swart\x20swash\x20swath\x20swats\x20swayl\x20sways\x20sweal\x20swear\x20sweat\x20swede\x20sweed\x20sweel\x20sweep\x20sweer\x20swees\x20sweet\x20sweir\x20swell\x20swelt\x20swept\x20swerf\x20sweys\x20swies\x20swift\x20swigs\x20swill\x20swims\x20swine\x20swing\x20swink\x20swipe\x20swire\x20swirl\x20swish\x20swiss\x20swith\x20swits\x20swive\x20swizz\x20swobs\x20swoln\x20swone\x20swoon\x20swoop\x20swops\x20swopt\x20sword\x20swore\x20sworn\x20swots\x20swoun\x20swung\x20sybbe\x20sybil\x20syboe\x20sybow\x20sycee\x20syces\x20syens\x20syker\x20sykes\x20sylis\x20sylph\x20sylva\x20symar\x20synch\x20syncs\x20synds\x20syned\x20synes\x20synod\x20synth\x20syped\x20sypes\x20syphs\x20syrah\x20syren\x20syrup\x20sysop\x20sythe\x20syver\x20taals\x20taata\x20tabby\x20taber\x20tabes\x20tabid\x20tabis\x20tabla\x20table\x20taboo\x20tabor\x20tabun\x20tabus\x20tacan\x20taces\x20tacet\x20tache\x20tacho\x20tachs\x20tacit\x20tacks\x20tacky\x20tacos\x20tacts\x20taels\x20taffy\x20tafia\x20taggy\x20tagma\x20tahas\x20tahou\x20tahrs\x20taiga\x20taigs\x20tails\x20tains\x20taint\x20taira\x20taish\x20taits\x20tajes\x20takas\x20taken\x20taker\x20takes\x20takhi\x20takin\x20takis\x20talak\x20talaq\x20talar\x20talas\x20talcs\x20talcy\x20talea\x20taler\x20tales\x20talks\x20talky\x20talls\x20tally\x20talma\x20talon\x20talpa\x20taluk\x20talus\x20tamal\x20tamed\x20tamer\x20tames\x20tamin\x20tamis\x20tammy\x20tamps\x20tanas\x20tanga\x20tangi\x20tango\x20tangs\x20tangy\x20tanhs\x20tanka\x20tanks\x20tanky\x20tanna\x20tansy\x20tanti\x20tanto\x20tapas\x20taped\x20tapen\x20taper\x20tapes\x20tapet\x20tapir\x20tapis\x20tappa\x20tapus\x20taras\x20tardo\x20tardy\x20tared\x20tares\x20targe\x20tarns\x20taroc\x20tarok\x20taros\x20tarot\x20tarps\x20tarre\x20tarry\x20tarsi\x20tarts\x20tarty\x20tasar\x20taser\x20tasks\x20tasse\x20taste\x20tasty\x20tatar\x20tater\x20tates\x20taths\x20tatie\x20tatou\x20tatts\x20tatty\x20tatus\x20taube\x20tauld\x20taunt\x20tauon\x20taupe\x20tauts\x20tavah\x20tavas\x20taver\x20tawai\x20tawas\x20tawed\x20tawer\x20tawie\x20tawny\x20tawse\x20tawts\x20taxed\x20taxer\x20taxes\x20taxis\x20taxol\x20taxon\x20taxor\x20taxus\x20tayra\x20tazza\x20tazze\x20teach\x20teade\x20teads\x20teaed\x20teaks\x20teals\x20teams\x20tears\x20teary\x20tease\x20teats\x20teaze\x20techs\x20techy\x20tecta\x20teddy\x20teels\x20teems\x20teend\x20teene\x20teens\x20teeny\x20teers\x20teeth\x20teffs\x20teggs\x20tegua\x20tegus\x20tehrs\x20teiid\x20teils\x20teind\x20telae\x20telco\x20teles\x20telex\x20telia\x20telic\x20tells\x20telly\x20teloi\x20telos\x20temed\x20temes\x20tempi\x20tempo\x20temps\x20tempt\x20temse\x20tench\x20tends\x20tendu\x20tenes\x20tenet\x20tenge\x20tenia\x20tenne\x20tenno\x20tenny\x20tenon\x20tenor\x20tense\x20tenth\x20tents\x20tenty\x20tenue\x20tepal\x20tepas\x20tepee\x20tepid\x20tepoy\x20terai\x20teras\x20terce\x20terek\x20teres\x20terfe\x20terfs\x20terga\x20terms\x20terne\x20terns\x20terra\x20terry\x20terse\x20terts\x20tesla\x20testa\x20teste\x20tests\x20testy\x20tetes\x20teths\x20tetra\x20tetri\x20teuch\x20teugh\x20tewed\x20tewel\x20tewit\x20texas\x20texes\x20texts\x20thack\x20thagi\x20thaim\x20thali\x20thana\x20thane\x20thank\x20thans\x20tharm\x20thars\x20thaws\x20thawy\x20thebe\x20theca\x20theed\x20theek\x20thees\x20theft\x20thegn\x20theic\x20thein\x20their\x20thelf\x20thema\x20theme\x20thens\x20theow\x20there\x20therm\x20these\x20thesp\x20theta\x20thete\x20thews\x20thewy\x20thick\x20thief\x20thigh\x20thigs\x20thilk\x20thill\x20thine\x20thing\x20think\x20thins\x20thiol\x20third\x20thirl\x20thoft\x20thole\x20tholi\x20thong\x20thorn\x20thoro\x20thorp\x20those\x20thous\x20thowl\x20thrae\x20thraw\x20three\x20threw\x20thrid\x20thrip\x20throb\x20throe\x20throw\x20thrum\x20thuds\x20thugs\x20thuja\x20thumb\x20thump\x20thunk\x20thurl\x20thuya\x20thyme\x20thymi\x20thymy\x20tiara\x20tiars\x20tibia\x20tical\x20ticca\x20ticed\x20tices\x20tichy\x20ticks\x20ticky\x20tidal\x20tiddy\x20tided\x20tides\x20tiers\x20tiffs\x20tifts\x20tiger\x20tiges\x20tight\x20tigon\x20tikas\x20tikes\x20tikis\x20tikka\x20tilak\x20tilde\x20tiled\x20tiler\x20tiles\x20tills\x20tilly\x20tilth\x20tilts\x20timbo\x20timed\x20timer\x20times\x20timid\x20timon\x20timps\x20tinct\x20tinds\x20tinea\x20tined\x20tines\x20tinge\x20tings\x20tinks\x20tinny\x20tints\x20tinty\x20tipis\x20tippy\x20tipsy\x20tired\x20tires\x20tirls\x20tiros\x20tirrs\x20titan\x20titch\x20titer\x20tithe\x20titis\x20title\x20titre\x20titty\x20titup\x20tizzy\x20toads\x20toady\x20toast\x20toaze\x20tocks\x20tocky\x20tocos\x20today\x20todde\x20toddy\x20toeas\x20toffs\x20toffy\x20tofts\x20tofus\x20togae\x20togas\x20toged\x20toges\x20togue\x20tohos\x20toile\x20toils\x20toing\x20toise\x20toits\x20tokay\x20toked\x20token\x20toker\x20tokes\x20tokos\x20tolan\x20tolar\x20tolas\x20toled\x20toles\x20tolls\x20tolly\x20tolts\x20tolus\x20tolyl\x20toman\x20tombs\x20tomes\x20tomia\x20tommy\x20tomos\x20tonal\x20tondi\x20tondo\x20toned\x20toner\x20tones\x20toney\x20tonga\x20tongs\x20tonic\x20tonka\x20tonks\x20tonne\x20tonus\x20tools\x20tooms\x20toons\x20tooth\x20toots\x20topaz\x20toped\x20topee\x20topek\x20toper\x20topes\x20tophe\x20tophi\x20tophs\x20topic\x20topis\x20topoi\x20topos\x20toque\x20torah\x20toran\x20toras\x20torch\x20torcs\x20tores\x20toric\x20torii\x20toros\x20torot\x20torrs\x20torse\x20torsi\x20torsk\x20torso\x20torta\x20torte\x20torts\x20torus\x20tosas\x20tosed\x20toses\x20toshy\x20tossy\x20total\x20toted\x20totem\x20toter\x20totes\x20totty\x20touch\x20tough\x20touks\x20touns\x20tours\x20touse\x20tousy\x20touts\x20touze\x20touzy\x20towed\x20towel\x20tower\x20towie\x20towns\x20towny\x20towse\x20towsy\x20towts\x20towze\x20towzy\x20toxic\x20toxin\x20toyed\x20toyer\x20toyon\x20toyos\x20tozed\x20tozes\x20tozie\x20trabs\x20trace\x20track\x20tract\x20trade\x20trads\x20tragi\x20traik\x20trail\x20train\x20trait\x20tramp\x20trams\x20trank\x20tranq\x20trans\x20trant\x20trape\x20traps\x20trapt\x20trash\x20trass\x20trats\x20tratt\x20trave\x20trawl\x20trays\x20tread\x20treat\x20treck\x20treed\x20treen\x20trees\x20trefa\x20treif\x20treks\x20trema\x20trend\x20tress\x20trest\x20trets\x20trews\x20treys\x20triac\x20triad\x20trial\x20tribe\x20trice\x20trick\x20tride\x20tried\x20trier\x20tries\x20triff\x20trigo\x20trigs\x20trike\x20trild\x20trill\x20trims\x20trine\x20trins\x20triol\x20trior\x20trios\x20tripe\x20trips\x20tripy\x20trist\x20trite\x20troad\x20troak\x20troat\x20trock\x20trode\x20trods\x20trogs\x20trois\x20troke\x20troll\x20tromp\x20trona\x20tronc\x20trone\x20tronk\x20trons\x20troop\x20trooz\x20trope\x20troth\x20trots\x20trout\x20trove\x20trows\x20troys\x20truce\x20truck\x20trued\x20truer\x20trues\x20trugo\x20trugs\x20trull\x20truly\x20trump\x20trunk\x20truss\x20trust\x20truth\x20tryer\x20tryke\x20tryma\x20tryps\x20tryst\x20tsade\x20tsadi\x20tsars\x20tsked\x20tsuba\x20tuans\x20tuart\x20tuath\x20tubae\x20tubal\x20tubar\x20tubas\x20tubby\x20tubed\x20tuber\x20tubes\x20tucks\x20tufas\x20tuffe\x20tuffs\x20tufts\x20tufty\x20tugra\x20tuina\x20tuism\x20tuktu\x20tules\x20tulip\x20tulle\x20tulpa\x20tumid\x20tummy\x20tumor\x20tumps\x20tumpy\x20tunas\x20tunds\x20tuned\x20tuner\x20tunes\x20tungs\x20tunic\x20tunny\x20tupek\x20tupik\x20tuple\x20tuque\x20turbo\x20turds\x20turfs\x20turfy\x20turks\x20turme\x20turms\x20turns\x20turps\x20tushy\x20tusks\x20tusky\x20tutee\x20tutor\x20tutti\x20tutty\x20tutus\x20tuxes\x20tuyer\x20twaes\x20twain\x20twals\x20twang\x20twank\x20twats\x20tways\x20tweak\x20tweed\x20tweel\x20tween\x20tweer\x20tweet\x20twerp\x20twice\x20twier\x20twigs\x20twill\x20twilt\x20twine\x20twink\x20twins\x20twiny\x20twire\x20twirl\x20twirp\x20twist\x20twite\x20twits\x20twixt\x20twoer\x20twyer\x20tyees\x20tyers\x20tying\x20tyiyn\x20tykes\x20tyler\x20tymps\x20tynde\x20tyned\x20tynes\x20typal\x20typed\x20types\x20typey\x20typic\x20typos\x20typps\x20typto\x20tyran\x20tyred\x20tyres\x20tyros\x20tythe\x20tzars\x20udals\x20udder\x20udons\x20ugali\x20ugged\x20uhlan\x20uhuru\x20ukase\x20ulama\x20ulans\x20ulcer\x20ulema\x20ulmin\x20ulnad\x20ulnae\x20ulnar\x20ulnas\x20ulpan\x20ultra\x20ulvas\x20ulyie\x20ulzie\x20umami\x20umbel\x20umber\x20umble\x20umbos\x20umbra\x20umbre\x20umiac\x20umiak\x20umiaq\x20umped\x20umpie\x20umpty\x20unais\x20unapt\x20unarm\x20unary\x20unaus\x20unbag\x20unban\x20unbar\x20unbed\x20unbid\x20unbox\x20uncap\x20unces\x20uncia\x20uncle\x20uncos\x20uncoy\x20uncus\x20uncut\x20undam\x20undee\x20under\x20undid\x20undue\x20undug\x20uneth\x20unfed\x20unfit\x20unfix\x20ungag\x20unget\x20ungod\x20ungot\x20ungum\x20unhat\x20unhip\x20unify\x20union\x20unite\x20units\x20unity\x20unjam\x20unked\x20unket\x20unkid\x20unlaw\x20unlay\x20unled\x20unlet\x20unlid\x20unlit\x20unman\x20unmet\x20unmew\x20unmix\x20unpay\x20unpeg\x20unpen\x20unpin\x20unred\x20unrid\x20unrig\x20unrip\x20unsay\x20unset\x20unsew\x20unsex\x20unsod\x20untax\x20untie\x20until\x20untin\x20unwed\x20unwet\x20unwit\x20unwon\x20unzip\x20upbow\x20upbye\x20updos\x20updry\x20upend\x20upjet\x20uplay\x20upled\x20uplit\x20upped\x20upper\x20upran\x20uprun\x20upsee\x20upset\x20upsey\x20uptak\x20upter\x20uptie\x20uraei\x20urali\x20uraos\x20urare\x20urari\x20urase\x20urate\x20urban\x20urbia\x20urdee\x20ureal\x20ureas\x20uredo\x20ureic\x20urena\x20urent\x20urged\x20urger\x20urges\x20urial\x20urine\x20urite\x20urman\x20urnal\x20urned\x20urped\x20ursae\x20ursid\x20urson\x20urubu\x20urvas\x20usage\x20users\x20usher\x20using\x20usnea\x20usque\x20usual\x20usure\x20usurp\x20usury\x20uteri\x20utile\x20utter\x20uveal\x20uveas\x20uvula\x20vacua\x20vaded\x20vades\x20vagal\x20vague\x20vagus\x20vails\x20vaire\x20vairs\x20vairy\x20vakil\x20vales\x20valet\x20valid\x20valis\x20valor\x20valse\x20value\x20valve\x20vamps\x20vampy\x20vanda\x20vaned\x20vanes\x20vangs\x20vants\x20vapid\x20vapor\x20varan\x20varas\x20vardy\x20varec\x20vares\x20varia\x20varix\x20varna\x20varus\x20varve\x20vasal\x20vases\x20vasts\x20vasty\x20vatic\x20vatus\x20vauch\x20vault\x20vaunt\x20vaute\x20vauts\x20vawte\x20veale\x20veals\x20vealy\x20veena\x20veeps\x20veers\x20veery\x20vegan\x20vegas\x20veges\x20vegie\x20vegos\x20vehme\x20veils\x20veily\x20veins\x20veiny\x20velar\x20velds\x20veldt\x20veles\x20vells\x20velum\x20venae\x20venal\x20vends\x20veney\x20venge\x20venin\x20venom\x20vents\x20venue\x20venus\x20verbs\x20verge\x20verra\x20verry\x20verse\x20verso\x20verst\x20verts\x20vertu\x20verve\x20vespa\x20vesta\x20vests\x20vetch\x20vexed\x20vexer\x20vexes\x20vexil\x20vezir\x20vials\x20viand\x20vibes\x20vibex\x20vibey\x20vicar\x20viced\x20vices\x20vichy\x20video\x20viers\x20views\x20viewy\x20vifda\x20vigas\x20vigia\x20vigil\x20vigor\x20vilde\x20viler\x20villa\x20villi\x20vills\x20vimen\x20vinal\x20vinas\x20vinca\x20vined\x20viner\x20vines\x20vinew\x20vinic\x20vinos\x20vints\x20vinyl\x20viola\x20viold\x20viols\x20viper\x20viral\x20vired\x20vireo\x20vires\x20virga\x20virge\x20virid\x20virls\x20virtu\x20virus\x20visas\x20vised\x20vises\x20visie\x20visit\x20visne\x20vison\x20visor\x20vista\x20visto\x20vitae\x20vital\x20vitas\x20vitex\x20vitta\x20vivas\x20vivat\x20vivda\x20viver\x20vives\x20vivid\x20vixen\x20vizir\x20vizor\x20vleis\x20vlies\x20voars\x20vocab\x20vocal\x20voces\x20vodka\x20vodou\x20vodun\x20voema\x20vogie\x20vogue\x20voice\x20voids\x20voila\x20voile\x20volae\x20volar\x20voled\x20voles\x20volet\x20volks\x20volta\x20volte\x20volti\x20volts\x20volva\x20volve\x20vomer\x20vomit\x20voted\x20voter\x20votes\x20vouch\x20vouge\x20voulu\x20vowed\x20vowel\x20vower\x20voxel\x20vozhd\x20vraic\x20vrils\x20vroom\x20vrous\x20vrouw\x20vrows\x20vuggs\x20vuggy\x20vughs\x20vughy\x20vulgo\x20vulns\x20vutty\x20vying\x20waacs\x20wacke\x20wacko\x20wacks\x20wacky\x20wadds\x20waddy\x20waded\x20wader\x20wades\x20wadis\x20wadts\x20wafer\x20waffs\x20wafts\x20waged\x20wager\x20wages\x20wagga\x20wagon\x20wahoo\x20waide\x20waifs\x20waift\x20wails\x20wains\x20wairs\x20waist\x20waite\x20waits\x20waive\x20wakas\x20waked\x20waken\x20waker\x20wakes\x20wakfs\x20waldo\x20walds\x20waled\x20waler\x20wales\x20walis\x20walks\x20walla\x20walls\x20wally\x20walty\x20waltz\x20wamed\x20wames\x20wamus\x20wands\x20waned\x20wanes\x20waney\x20wangs\x20wanks\x20wanle\x20wanly\x20wanna\x20wants\x20wanty\x20wanze\x20waqfs\x20warbs\x20warby\x20wards\x20wared\x20wares\x20warez\x20warks\x20warms\x20warns\x20warps\x20warre\x20warst\x20warts\x20warty\x20wases\x20washy\x20wasms\x20wasps\x20waspy\x20waste\x20wasts\x20watap\x20watch\x20water\x20watts\x20wauff\x20waugh\x20wauks\x20waulk\x20wauls\x20waurs\x20waved\x20waver\x20waves\x20wavey\x20wawas\x20wawes\x20wawls\x20waxed\x20waxen\x20waxer\x20waxes\x20wayed\x20wazir\x20wazoo\x20weald\x20weals\x20weamb\x20weans\x20wears\x20weary\x20weave\x20webby\x20weber\x20wecht\x20wedel\x20wedge\x20wedgy\x20weeds\x20weedy\x20weeke\x20weeks\x20weels\x20weems\x20weens\x20weeny\x20weeps\x20weepy\x20weest\x20weete\x20weets\x20wefte\x20wefts\x20weids\x20weigh\x20weils\x20weird\x20weirs\x20weise\x20weize\x20wekas\x20welch\x20welds\x20welke\x20welks\x20welkt\x20wells\x20welly\x20welsh\x20welts\x20wembs\x20wench\x20wends\x20wenge\x20wenny\x20wents\x20weros\x20wersh\x20wests\x20wetas\x20wetly\x20wexed\x20wexes\x20whack\x20whale\x20whamo\x20whams\x20whang\x20whaps\x20whare\x20wharf\x20whata\x20whats\x20whaup\x20whaur\x20wheal\x20whear\x20wheat\x20wheel\x20wheen\x20wheep\x20wheft\x20whelk\x20whelm\x20whelp\x20whens\x20where\x20whets\x20whews\x20wheys\x20which\x20whids\x20whiff\x20whift\x20whigs\x20while\x20whilk\x20whims\x20whine\x20whins\x20whiny\x20whips\x20whipt\x20whirl\x20whirr\x20whirs\x20whish\x20whisk\x20whiss\x20whist\x20white\x20whits\x20whity\x20whizz\x20whole\x20whomp\x20whoof\x20whoop\x20whoot\x20whops\x20whorl\x20whort\x20whose\x20whoso\x20whump\x20whups\x20wicca\x20wicks\x20wicky\x20widdy\x20widen\x20wider\x20wides\x20widow\x20width\x20wield\x20wiels\x20wifed\x20wifes\x20wifey\x20wifie\x20wifty\x20wigan\x20wigga\x20wiggy\x20wight\x20wilco\x20wilds\x20wiled\x20wiles\x20wilga\x20wilis\x20wilja\x20wills\x20wilts\x20wimps\x20wimpy\x20wince\x20winch\x20winds\x20windy\x20wined\x20wines\x20winey\x20winge\x20wings\x20wingy\x20winks\x20winna\x20winns\x20winos\x20winze\x20wiped\x20wiper\x20wipes\x20wired\x20wirer\x20wires\x20wirra\x20wised\x20wiser\x20wises\x20wisha\x20wisht\x20wisps\x20wispy\x20wists\x20witan\x20witch\x20wited\x20wites\x20withe\x20withs\x20withy\x20witty\x20wived\x20wiver\x20wives\x20wizen\x20wizes\x20woads\x20woald\x20wocks\x20wodge\x20woful\x20woken\x20wokka\x20wolds\x20wolfs\x20wolly\x20wolve\x20woman\x20wombs\x20womby\x20women\x20womyn\x20wonga\x20wongi\x20wonks\x20wonky\x20wonts\x20woods\x20woody\x20wooed\x20wooer\x20woofs\x20woofy\x20woold\x20wools\x20wooly\x20woons\x20woops\x20woose\x20woosh\x20wootz\x20woozy\x20words\x20wordy\x20works\x20world\x20worms\x20wormy\x20worry\x20worse\x20worst\x20worth\x20worts\x20would\x20wound\x20woven\x20wowed\x20wowee\x20woxen\x20wrack\x20wrang\x20wraps\x20wrapt\x20wrast\x20wrate\x20wrath\x20wrawl\x20wreak\x20wreck\x20wrens\x20wrest\x20wrick\x20wried\x20wrier\x20wries\x20wring\x20wrist\x20write\x20writs\x20wroke\x20wrong\x20wroot\x20wrote\x20wroth\x20wrung\x20wryer\x20wryly\x20wudus\x20wulls\x20wurst\x20wuses\x20wushu\x20wussy\x20wuxia\x20wyled\x20wyles\x20wynds\x20wynns\x20wyted\x20wytes\x20xebec\x20xenia\x20xenic\x20xenon\x20xeric\x20xerox\x20xerus\x20xoana\x20xylan\x20xylem\x20xylic\x20xylol\x20xylyl\x20xysti\x20xysts\x20yaars\x20yabba\x20yabby\x20yacca\x20yacht\x20yacka\x20yacks\x20yaffs\x20yager\x20yagis\x20yahoo\x20yaird\x20yakka\x20yakow\x20yales\x20yamen\x20yampy\x20yamun\x20yangs\x20yanks\x20yapok\x20yapon\x20yapps\x20yappy\x20yarco\x20yards\x20yarer\x20yarfa\x20yarks\x20yarns\x20yarrs\x20yarta\x20yarto\x20yates\x20yauds\x20yauld\x20yaups\x20yawed\x20yawey\x20yawls\x20yawns\x20yawny\x20yawps\x20ybore\x20yclad\x20ycled\x20ycond\x20ydrad\x20ydred\x20yeads\x20yeahs\x20yealm\x20yeans\x20yeard\x20yearn\x20years\x20yeast\x20yecch\x20yechs\x20yechy\x20yedes\x20yeeds\x20yeggs\x20yelks\x20yells\x20yelms\x20yelps\x20yelts\x20yenta\x20yente\x20yerba\x20yerds\x20yerks\x20yeses\x20yesks\x20yests\x20yesty\x20yetis\x20yetts\x20yeuks\x20yeuky\x20yeven\x20yeves\x20yewen\x20yexed\x20yexes\x20yfere\x20yield\x20yiked\x20yikes\x20yills\x20yince\x20yipes\x20yippy\x20yirds\x20yirks\x20yirrs\x20yirth\x20yites\x20yitie\x20ylems\x20ylike\x20ylkes\x20ymolt\x20ympes\x20yobbo\x20yocks\x20yodel\x20yodhs\x20yodle\x20yogas\x20yogee\x20yoghs\x20yogic\x20yogin\x20yogis\x20yoick\x20yojan\x20yoked\x20yokel\x20yoker\x20yokes\x20yokul\x20yolks\x20yolky\x20yomim\x20yomps\x20yonic\x20yonis\x20yonks\x20yoofs\x20yoops\x20yores\x20yorks\x20yorps\x20youks\x20young\x20yourn\x20yours\x20yourt\x20youse\x20youth\x20yowed\x20yowes\x20yowie\x20yowls\x20yrapt\x20yrent\x20yrivd\x20yrneh\x20ysame\x20ytost\x20yuans\x20yucas\x20yucca\x20yucch\x20yucko\x20yucks\x20yucky\x20yufts\x20yugas\x20yuked\x20yukes\x20yukky\x20yukos\x20yulan\x20yules\x20yummo\x20yummy\x20yumps\x20yupon\x20yuppy\x20yurta\x20yurts\x20yuzus\x20zabra\x20zacks\x20zaire\x20zakat\x20zaman\x20zambo\x20zamia\x20zanja\x20zante\x20zanza\x20zanze\x20zappy\x20zarfs\x20zatis\x20zaxes\x20zayin\x20zazen\x20zeals\x20zebec\x20zebra\x20zebub\x20zebus\x20zeins\x20zerda\x20zerks\x20zeros\x20zests\x20zesty\x20zetas\x20zexes\x20zezes\x20zhomo\x20zibet\x20ziffs\x20zigan\x20zilas\x20zilch\x20zilla\x20zills\x20zimbi\x20zimbs\x20zinco\x20zincs\x20zincy\x20zineb\x20zines\x20zings\x20zingy\x20zinke\x20zinky\x20zippo\x20zippy\x20ziram\x20zitis\x20zizel\x20zizit\x20zlote\x20zloty\x20zoaea\x20zobos\x20zobus\x20zocco\x20zoeae\x20zoeal\x20zoeas\x20zoism\x20zoist\x20zombi\x20zonae\x20zonal\x20zonda\x20zoned\x20zoner\x20zones\x20zonks\x20zooea\x20zooey\x20zooid\x20zooks\x20zooms\x20zoons\x20zooty\x20zoppa\x20zoppo\x20zoril\x20zoris\x20zorro\x20zouks\x20zowie\x20zulus\x20zupan\x20zupas\x20zurfs\x20zuzim\x20zygal\x20zygon\x20zymes\x20zymic'['split']('\x20'),_SETTINGS={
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
'Enabled':!0x1,'Duration':0x5,'Width':0x12c,'Height':0xfa,'Rotation':{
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
},'RewardedAds':{
'Enabled':!0x0
},'Versioning':{
'Version':'1.0.0','Build':'12','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x225126=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x1c32d3=_0x225126['MobileAdInGamePreroll'],_0x396f9e=_0x1c32d3+_0x225126['MobileAdInGamePreroll2'],_0x225126=_0x396f9e+_0x225126['MobileAdInGamePreroll3'],_0x454cc5=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x454cc5),_0x454cc5<=_0x1c32d3?this['selectedOverlayName']='MobileAdInGamePreroll':_0x454cc5<=_0x396f9e?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x454cc5<=_0x225126&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x218933){
var _0x4d0e06=_0x218933,_0x585305=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x4d0e06+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x4d0e06--,0x0>_0x4d0e06&&(clearInterval(_0x585305),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x5e0628=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x28246b=_0x5e0628['MobileAdInGameHeader'],_0x278003=_0x28246b+_0x5e0628['MobileAdInGameHeader2'],_0x5e0628=_0x278003+_0x5e0628['MobileAdInGameHeader3'],_0x4d3824=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4d3824),_0x4d3824<=_0x28246b?this['selectedOverlayName']='MobileAdInGameHeader':_0x4d3824<=_0x278003?this['selectedOverlayName']='MobileAdInGameHeader2':_0x4d3824<=_0x5e0628&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x29d625){
var _0x49735a=setInterval(function(){
_0x29d625--,0x0>_0x29d625&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x49735a));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x1717dd=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x31de6a=_0x1717dd['MobileAdInGameFooter'],_0x2c78bf=_0x31de6a+_0x1717dd['MobileAdInGameFooter2'],_0x1717dd=_0x2c78bf+_0x1717dd['MobileAdInGameFooter3'],_0x252d52=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x252d52),_0x252d52<=_0x31de6a?this['selectedOverlayName']='MobileAdInGameFooter':_0x252d52<=_0x2c78bf?this['selectedOverlayName']='MobileAdInGameFooter2':_0x252d52<=_0x1717dd&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x25399f){
var _0x3306e4=setInterval(function(){
_0x25399f--,0x0>_0x25399f&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x3306e4));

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
var _0x4af2c9=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x422973=_0x4af2c9['MobileAdInGameEnd'],_0x43a7c9=_0x422973+_0x4af2c9['MobileAdInGameEnd2'],_0x4af2c9=_0x43a7c9+_0x4af2c9['MobileAdInGameEnd3'],_0xca82dd=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xca82dd),_0xca82dd<=_0x422973?this['selectedOverlayName']='MobileAdInGameEnd':_0xca82dd<=_0x43a7c9?this['selectedOverlayName']='MobileAdInGameEnd2':_0xca82dd<=_0x4af2c9&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xfd7f07){
var _0x246f09=_0xfd7f07,_0x492d2a=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x246f09+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x246f09--,0x0>_0x246f09&&(clearInterval(_0x492d2a),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x32bc81,_0x23f5fb){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x32bc81['document']?_0x23f5fb(_0x32bc81,!0x0):function(_0x219737){
if(!_0x219737['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x23f5fb(_0x219737);

}:_0x23f5fb(_0x32bc81);

}('undefined'!=typeof window?window:this,function(_0xe96316,_0x3c9a00){
function _0x3144c5(_0x1901f6,_0x3b8fc1){
_0x3b8fc1=_0x3b8fc1||_0x245dd1;
var _0x3a3971=_0x3b8fc1['createElement']('script');
_0x3a3971['text']=_0x1901f6,_0x3b8fc1['head']['appendChild'](_0x3a3971)['parentNode']['removeChild'](_0x3a3971);

}function _0x4774d5(_0x31c43a){
var _0x30334c=!!_0x31c43a&&'length'in _0x31c43a&&_0x31c43a['length'],_0x4e7337=_0x79c859['type'](_0x31c43a);
return'function'!==_0x4e7337&&!_0x79c859['isWindow'](_0x31c43a)&&('array'===_0x4e7337||0x0===_0x30334c||'number'==typeof _0x30334c&&0x0<_0x30334c&&_0x30334c-0x1 in _0x31c43a);

}function _0x215380(_0x4b2613,_0x2fc5e4){
return _0x4b2613['nodeName']&&_0x4b2613['nodeName']['toLowerCase']()===_0x2fc5e4['toLowerCase']();

}function _0x5598c0(_0x1922cd,_0x406f60,_0x5817f8){
return _0x79c859['isFunction'](_0x406f60)?_0x79c859['grep'](_0x1922cd,function(_0x4c3c86,_0x513d42){
return!!_0x406f60['call'](_0x4c3c86,_0x513d42,_0x4c3c86)!==_0x5817f8;

}):_0x406f60['nodeType']?_0x79c859['grep'](_0x1922cd,function(_0x17b49f){
return _0x17b49f===_0x406f60!==_0x5817f8;

}):'string'!=typeof _0x406f60?_0x79c859['grep'](_0x1922cd,function(_0x2e1c6c){
return-0x1<_0xf0d29e['call'](_0x406f60,_0x2e1c6c)!==_0x5817f8;

}):_0x249e75['test'](_0x406f60)?_0x79c859['filter'](_0x406f60,_0x1922cd,_0x5817f8):(_0x406f60=_0x79c859['filter'](_0x406f60,_0x1922cd),_0x79c859['grep'](_0x1922cd,function(_0x4a9f2d){
return-0x1<_0xf0d29e['call'](_0x406f60,_0x4a9f2d)!==_0x5817f8&&0x1===_0x4a9f2d['nodeType'];

}));

}function _0x2ee12d(_0x16aec9,_0x19e023){
for(;
(_0x16aec9=_0x16aec9[_0x19e023])&&0x1!==_0x16aec9['nodeType'];
);
return _0x16aec9;

}function _0x1dfe9c(_0x5dc311){
return _0x5dc311;

}function _0x5b906(_0x5526bd){
throw _0x5526bd;

}function _0xdb16b(_0x12e795,_0x3f1ba3,_0x3e6b6f,_0x52ab03){
var _0x144f63;
try{
_0x12e795&&_0x79c859['isFunction'](_0x144f63=_0x12e795['promise'])?_0x144f63['call'](_0x12e795)['done'](_0x3f1ba3)['fail'](_0x3e6b6f):_0x12e795&&_0x79c859['isFunction'](_0x144f63=_0x12e795['then'])?_0x144f63['call'](_0x12e795,_0x3f1ba3,_0x3e6b6f):_0x3f1ba3['apply'](void 0x0,[_0x12e795]['slice'](_0x52ab03));

}catch(_0xd3bf9e){
_0x3e6b6f['apply'](void 0x0,[_0xd3bf9e]);

}
}function _0x5502e6(){
_0x245dd1['removeEventListener']('DOMContentLoaded',_0x5502e6),_0xe96316['removeEventListener']('load',_0x5502e6),_0x79c859['ready']();

}function _0x512c0e(){
this['expando']=_0x79c859['expando']+_0x512c0e['uid']++;

}function _0x639d47(_0x3c6f76,_0x109712,_0x5ae6f4){
var _0x3aa966;
if(void 0x0===_0x5ae6f4&&0x1===_0x3c6f76['nodeType']){
if(_0x3aa966='data-'+_0x109712['replace'](_0x290e9c,'-$&')['toLowerCase'](),_0x5ae6f4=_0x3c6f76['getAttribute'](_0x3aa966),'string'==typeof _0x5ae6f4){
try{
_0x5ae6f4='true'===_0x5ae6f4||'false'!==_0x5ae6f4&&('null'===_0x5ae6f4?null:_0x5ae6f4===+_0x5ae6f4+''?+_0x5ae6f4:_0x450f4d['test'](_0x5ae6f4)?JSON['parse'](_0x5ae6f4):_0x5ae6f4);

}catch(_0x11f1e8){

}_0x3a6bcb['set'](_0x3c6f76,_0x109712,_0x5ae6f4);

}else _0x5ae6f4=void 0x0;

}return _0x5ae6f4;

}function _0x3f0df1(_0x1b34d9,_0x45ee66,_0x513b54,_0x172c9b){
var _0x26edd6,_0x42b7e4=0x1,_0x3a7528=0x14,_0x5f4177=_0x172c9b?function(){
return _0x172c9b['cur']();

}:function(){
return _0x79c859['css'](_0x1b34d9,_0x45ee66,'');

},_0x1bb76f=_0x5f4177(),_0x58803f=_0x513b54&&_0x513b54[0x3]||(_0x79c859['cssNumber'][_0x45ee66]?'':'px'),_0x345409=(_0x79c859['cssNumber'][_0x45ee66]||'px'!==_0x58803f&&+_0x1bb76f)&&_0x4bd91f['exec'](_0x79c859['css'](_0x1b34d9,_0x45ee66));
if(_0x345409&&_0x345409[0x3]!==_0x58803f){
_0x58803f=_0x58803f||_0x345409[0x3],_0x513b54=_0x513b54||[],_0x345409=+_0x1bb76f||0x1;
do _0x42b7e4=_0x42b7e4||'.5',_0x345409/=_0x42b7e4,_0x79c859['style'](_0x1b34d9,_0x45ee66,_0x345409+_0x58803f);
while(_0x42b7e4!==(_0x42b7e4=_0x5f4177()/_0x1bb76f)&&0x1!==_0x42b7e4&&--_0x3a7528);

}return _0x513b54&&(_0x345409=+_0x345409||+_0x1bb76f||0x0,_0x26edd6=_0x513b54[0x1]?_0x345409+(_0x513b54[0x1]+0x1)*_0x513b54[0x2]:+_0x513b54[0x2],_0x172c9b&&(_0x172c9b['unit']=_0x58803f,_0x172c9b['start']=_0x345409,_0x172c9b['end']=_0x26edd6)),_0x26edd6;

}function _0x54c835(_0x18b394,_0x16b0e7){
for(var _0x4fbc6d,_0x11fbfa,_0x469c42=[],_0x2c70b9=0x0,_0xbac34c=_0x18b394['length'];
_0x2c70b9<_0xbac34c;
_0x2c70b9++)if(_0x11fbfa=_0x18b394[_0x2c70b9],_0x11fbfa['style']){
if(_0x4fbc6d=_0x11fbfa['style']['display'],_0x16b0e7){
if('none'===_0x4fbc6d&&(_0x469c42[_0x2c70b9]=_0x351453['get'](_0x11fbfa,'display')||null,_0x469c42[_0x2c70b9]||(_0x11fbfa['style']['display']='')),''===_0x11fbfa['style']['display']&&_0x525e0c(_0x11fbfa)){
_0x4fbc6d=_0x469c42;
var _0x2c883e=_0x2c70b9,_0x52daee,_0x2e6764=void 0x0;
_0x52daee=_0x11fbfa['ownerDocument'];
var _0xceef77=_0x11fbfa['nodeName'];
_0x52daee=(_0x11fbfa=_0x527e88[_0xceef77])?_0x11fbfa:(_0x2e6764=_0x52daee['body']['appendChild'](_0x52daee['createElement'](_0xceef77)),_0x11fbfa=_0x79c859['css'](_0x2e6764,'display'),_0x2e6764['parentNode']['removeChild'](_0x2e6764),'none'===_0x11fbfa&&(_0x11fbfa='block'),_0x527e88[_0xceef77]=_0x11fbfa,_0x11fbfa),_0x4fbc6d[_0x2c883e]=_0x52daee;

}
}else'none'!==_0x4fbc6d&&(_0x469c42[_0x2c70b9]='none',_0x351453['set'](_0x11fbfa,'display',_0x4fbc6d));

}for(_0x2c70b9=0x0;
_0x2c70b9<_0xbac34c;
_0x2c70b9++)null!=_0x469c42[_0x2c70b9]&&(_0x18b394[_0x2c70b9]['style']['display']=_0x469c42[_0x2c70b9]);
return _0x18b394;

}function _0x77c65e(_0x11769b,_0x19efc7){
var _0x575b0f;
return _0x575b0f='undefined'!=typeof _0x11769b['getElementsByTagName']?_0x11769b['getElementsByTagName'](_0x19efc7||'*'):'undefined'!=typeof _0x11769b['querySelectorAll']?_0x11769b['querySelectorAll'](_0x19efc7||'*'):[],void 0x0===_0x19efc7||_0x19efc7&&_0x215380(_0x11769b,_0x19efc7)?_0x79c859['merge']([_0x11769b],_0x575b0f):_0x575b0f;

}function _0x3acb8b(_0x39ed2b,_0x2db26b){
for(var _0x51b606=0x0,_0x3a9f87=_0x39ed2b['length'];
_0x51b606<_0x3a9f87;
_0x51b606++)_0x351453['set'](_0x39ed2b[_0x51b606],'globalEval',!_0x2db26b||_0x351453['get'](_0x2db26b[_0x51b606],'globalEval'));

}function _0x11748e(_0x4851b9,_0x34d0da,_0x4b704b,_0x232d18,_0x5e85fa){
for(var _0x421bab,_0x2c5ae5,_0x37bef9,_0x3895ed,_0xeee45b=_0x34d0da['createDocumentFragment'](),_0x2b9aa4=[],_0x278057=0x0,_0x3d6646=_0x4851b9['length'];
_0x278057<_0x3d6646;
_0x278057++)if(_0x421bab=_0x4851b9[_0x278057],_0x421bab||0x0===_0x421bab){
if('object'===_0x79c859['type'](_0x421bab))_0x79c859['merge'](_0x2b9aa4,_0x421bab['nodeType']?[_0x421bab]:_0x421bab);
else{
if(_0x94a420['test'](_0x421bab)){
_0x2c5ae5=_0x2c5ae5||_0xeee45b['appendChild'](_0x34d0da['createElement']('div')),_0x37bef9=(_0x1c7ad9['exec'](_0x421bab)||['',''])[0x1]['toLowerCase'](),_0x37bef9=_0x469b1d[_0x37bef9]||_0x469b1d['_default'],_0x2c5ae5['innerHTML']=_0x37bef9[0x1]+_0x79c859['htmlPrefilter'](_0x421bab)+_0x37bef9[0x2];
for(_0x37bef9=_0x37bef9[0x0];
_0x37bef9--;
)_0x2c5ae5=_0x2c5ae5['lastChild'];
_0x79c859['merge'](_0x2b9aa4,_0x2c5ae5['childNodes']),_0x2c5ae5=_0xeee45b['firstChild'],_0x2c5ae5['textContent']='';

}else _0x2b9aa4['push'](_0x34d0da['createTextNode'](_0x421bab));

}
}_0xeee45b['textContent']='';
for(_0x278057=0x0;
_0x421bab=_0x2b9aa4[_0x278057++];
)if(_0x232d18&&-0x1<_0x79c859['inArray'](_0x421bab,_0x232d18))_0x5e85fa&&_0x5e85fa['push'](_0x421bab);
else{
if(_0x3895ed=_0x79c859['contains'](_0x421bab['ownerDocument'],_0x421bab),_0x2c5ae5=_0x77c65e(_0xeee45b['appendChild'](_0x421bab),'script'),_0x3895ed&&_0x3acb8b(_0x2c5ae5),_0x4b704b){
for(_0x37bef9=0x0;
_0x421bab=_0x2c5ae5[_0x37bef9++];
)_0x44fa71['test'](_0x421bab['type']||'')&&_0x4b704b['push'](_0x421bab);

}
}return _0xeee45b;

}function _0x10fc07(){
return!0x0;

}function _0x360c9e(){
return!0x1;

}function _0x10779e(){
try{
return _0x245dd1['activeElement'];

}catch(_0x442d6e){

}
}function _0x13d644(_0x183ff5,_0x26707a,_0x4938af,_0x15cd21,_0x599fb1,_0x5dbd1b){
var _0x3f42f8,_0x288e6e;
if('object'==typeof _0x26707a){
'string'!=typeof _0x4938af&&(_0x15cd21=_0x15cd21||_0x4938af,_0x4938af=void 0x0);
for(_0x288e6e in _0x26707a)_0x13d644(_0x183ff5,_0x288e6e,_0x4938af,_0x15cd21,_0x26707a[_0x288e6e],_0x5dbd1b);
return _0x183ff5;

}if(null==_0x15cd21&&null==_0x599fb1?(_0x599fb1=_0x4938af,_0x15cd21=_0x4938af=void 0x0):null==_0x599fb1&&('string'==typeof _0x4938af?(_0x599fb1=_0x15cd21,_0x15cd21=void 0x0):(_0x599fb1=_0x15cd21,_0x15cd21=_0x4938af,_0x4938af=void 0x0)),!0x1===_0x599fb1)_0x599fb1=_0x360c9e;
else{
if(!_0x599fb1)return _0x183ff5;

}return 0x1===_0x5dbd1b&&(_0x3f42f8=_0x599fb1,_0x599fb1=function(_0x107dc6){
return _0x79c859()['off'](_0x107dc6),_0x3f42f8['apply'](this,arguments);

},_0x599fb1['guid']=_0x3f42f8['guid']||(_0x3f42f8['guid']=_0x79c859['guid']++)),_0x183ff5['each'](function(){
_0x79c859['event']['add'](this,_0x26707a,_0x599fb1,_0x15cd21,_0x4938af);

});

}function _0x593f11(_0xbbb48e,_0x334173){
return _0x215380(_0xbbb48e,'table')&&_0x215380(0xb!==_0x334173['nodeType']?_0x334173:_0x334173['firstChild'],'tr')?_0x79c859('>tbody',_0xbbb48e)[0x0]||_0xbbb48e:_0xbbb48e;

}function _0x96b047(_0x43f7a7){
return _0x43f7a7['type']=(null!==_0x43f7a7['getAttribute']('type'))+'/'+_0x43f7a7['type'],_0x43f7a7;

}function _0x2d7dc7(_0xd0259d){
var _0x42e6e7=_0x82758d['exec'](_0xd0259d['type']);
return _0x42e6e7?_0xd0259d['type']=_0x42e6e7[0x1]:_0xd0259d['removeAttribute']('type'),_0xd0259d;

}function _0x211176(_0x1b0227,_0x12127e){
var _0xfc37e8,_0x3e8e10,_0x159342,_0x26620c,_0xc3552b,_0x567833;
if(0x1===_0x12127e['nodeType']){
if(_0x351453['hasData'](_0x1b0227)&&(_0xfc37e8=_0x351453['access'](_0x1b0227),_0x3e8e10=_0x351453['set'](_0x12127e,_0xfc37e8),_0x567833=_0xfc37e8['events']))for(_0x159342 in(delete _0x3e8e10['handle'],_0x3e8e10['events']={

},_0x567833)){
_0xfc37e8=0x0;
for(_0x3e8e10=_0x567833[_0x159342]['length'];
_0xfc37e8<_0x3e8e10;
_0xfc37e8++)_0x79c859['event']['add'](_0x12127e,_0x159342,_0x567833[_0x159342][_0xfc37e8]);

}_0x3a6bcb['hasData'](_0x1b0227)&&(_0x26620c=_0x3a6bcb['access'](_0x1b0227),_0xc3552b=_0x79c859['extend']({

},_0x26620c),_0x3a6bcb['set'](_0x12127e,_0xc3552b));

}
}function _0x11acbb(_0x21c67f,_0x3d29d9,_0x330cd9,_0x130abb){
_0x3d29d9=_0x5b9e81['apply']([],_0x3d29d9);
var _0x121a82,_0x2ed4a5,_0x2d07f5,_0x2e648f,_0x3cadea=0x0,_0x9bc579=_0x21c67f['length'],_0x18f084=_0x9bc579-0x1,_0x71b77=_0x3d29d9[0x0],_0x203840=_0x79c859['isFunction'](_0x71b77);
if(_0x203840||0x1<_0x9bc579&&'string'==typeof _0x71b77&&!_0x3a0baf['checkClone']&&_0x4b7d80['test'](_0x71b77))return _0x21c67f['each'](function(_0x1a5212){
var _0x146659=_0x21c67f['eq'](_0x1a5212);
_0x203840&&(_0x3d29d9[0x0]=_0x71b77['call'](this,_0x1a5212,_0x146659['html']())),_0x11acbb(_0x146659,_0x3d29d9,_0x330cd9,_0x130abb);

});
if(_0x9bc579&&(_0x121a82=_0x11748e(_0x3d29d9,_0x21c67f[0x0]['ownerDocument'],!0x1,_0x21c67f,_0x130abb),_0x2ed4a5=_0x121a82['firstChild'],0x1===_0x121a82['childNodes']['length']&&(_0x121a82=_0x2ed4a5),_0x2ed4a5||_0x130abb)){
_0x2ed4a5=_0x79c859['map'](_0x77c65e(_0x121a82,'script'),_0x96b047);
for(_0x2d07f5=_0x2ed4a5['length'];
_0x3cadea<_0x9bc579;
_0x3cadea++)_0x2e648f=_0x121a82,_0x3cadea!==_0x18f084&&(_0x2e648f=_0x79c859['clone'](_0x2e648f,!0x0,!0x0),_0x2d07f5&&_0x79c859['merge'](_0x2ed4a5,_0x77c65e(_0x2e648f,'script'))),_0x330cd9['call'](_0x21c67f[_0x3cadea],_0x2e648f,_0x3cadea);
if(_0x2d07f5){
_0x121a82=_0x2ed4a5[_0x2ed4a5['length']-0x1]['ownerDocument'],_0x79c859['map'](_0x2ed4a5,_0x2d7dc7);
for(_0x3cadea=0x0;
_0x3cadea<_0x2d07f5;
_0x3cadea++)_0x2e648f=_0x2ed4a5[_0x3cadea],_0x44fa71['test'](_0x2e648f['type']||'')&&!_0x351453['access'](_0x2e648f,'globalEval')&&_0x79c859['contains'](_0x121a82,_0x2e648f)&&(_0x2e648f['src']?_0x79c859['_evalUrl']&&_0x79c859['_evalUrl'](_0x2e648f['src']):_0x3144c5(_0x2e648f['textContent']['replace'](_0x242d09,''),_0x121a82));

}
}return _0x21c67f;

}function _0x2d2d01(_0x1e595e,_0x49c2b8,_0x3d2967){
for(var _0x440c5c=_0x49c2b8?_0x79c859['filter'](_0x49c2b8,_0x1e595e):_0x1e595e,_0x55f8df=0x0;
null!=(_0x49c2b8=_0x440c5c[_0x55f8df]);
_0x55f8df++)_0x3d2967||0x1!==_0x49c2b8['nodeType']||_0x79c859['cleanData'](_0x77c65e(_0x49c2b8)),_0x49c2b8['parentNode']&&(_0x3d2967&&_0x79c859['contains'](_0x49c2b8['ownerDocument'],_0x49c2b8)&&_0x3acb8b(_0x77c65e(_0x49c2b8,'script')),_0x49c2b8['parentNode']['removeChild'](_0x49c2b8));
return _0x1e595e;

}function _0x225789(_0x228148,_0x366741,_0x17ceb8){
var _0x554751,_0x459034,_0x4a0b6e,_0x40e96c,_0x3ee1bd=_0x228148['style'];
return _0x17ceb8=_0x17ceb8||_0x3beb1c(_0x228148),_0x17ceb8&&(_0x40e96c=_0x17ceb8['getPropertyValue'](_0x366741)||_0x17ceb8[_0x366741],''!==_0x40e96c||_0x79c859['contains'](_0x228148['ownerDocument'],_0x228148)||(_0x40e96c=_0x79c859['style'](_0x228148,_0x366741)),!_0x3a0baf['pixelMarginRight']()&&_0x18f4ad['test'](_0x40e96c)&&_0x5f5d4e['test'](_0x366741)&&(_0x554751=_0x3ee1bd['width'],_0x459034=_0x3ee1bd['minWidth'],_0x4a0b6e=_0x3ee1bd['maxWidth'],_0x3ee1bd['minWidth']=_0x3ee1bd['maxWidth']=_0x3ee1bd['width']=_0x40e96c,_0x40e96c=_0x17ceb8['width'],_0x3ee1bd['width']=_0x554751,_0x3ee1bd['minWidth']=_0x459034,_0x3ee1bd['maxWidth']=_0x4a0b6e)),void 0x0!==_0x40e96c?_0x40e96c+'':_0x40e96c;

}function _0x477e61(_0x49d8d1,_0x3944f1){
return{
'get':function(){
return _0x49d8d1()?void delete this['get']:(this['get']=_0x3944f1)['apply'](this,arguments);

}
};

}function _0x26c5a6(_0x565590){
var _0x4c23e4=_0x79c859['cssProps'][_0x565590];
if(!_0x4c23e4){
var _0x4c23e4=_0x79c859['cssProps'],_0x23701f;
_0x35c4ff:if(_0x23701f=_0x565590,!(_0x23701f in _0x424c19)){
for(var _0x2d6926=_0x23701f[0x0]['toUpperCase']()+_0x23701f['slice'](0x1),_0x425896=_0x84aae6['length'];
_0x425896--;
)if(_0x23701f=_0x84aae6[_0x425896]+_0x2d6926,_0x23701f in _0x424c19)break _0x35c4ff;
_0x23701f=void 0x0;

}_0x4c23e4=_0x4c23e4[_0x565590]=_0x23701f||_0x565590;

}return _0x4c23e4;

}function _0x30141a(_0x4e2f87,_0x564c5f,_0x4bb792){
return(_0x4e2f87=_0x4bd91f['exec'](_0x564c5f))?Math['max'](0x0,_0x4e2f87[0x2]-(_0x4bb792||0x0))+(_0x4e2f87[0x3]||'px'):_0x564c5f;

}function _0x3791ba(_0x3cf406,_0x44ca73,_0x52165c,_0x1597c1,_0x24a9af){
var _0x186ef3=0x0;
for(_0x44ca73=_0x52165c===(_0x1597c1?'border':'content')?0x4:'width'===_0x44ca73?0x1:0x0;
0x4>_0x44ca73;
_0x44ca73+=0x2)'margin'===_0x52165c&&(_0x186ef3+=_0x79c859['css'](_0x3cf406,_0x52165c+_0x39eb90[_0x44ca73],!0x0,_0x24a9af)),_0x1597c1?('content'===_0x52165c&&(_0x186ef3-=_0x79c859['css'](_0x3cf406,'padding'+_0x39eb90[_0x44ca73],!0x0,_0x24a9af)),'margin'!==_0x52165c&&(_0x186ef3-=_0x79c859['css'](_0x3cf406,'border'+_0x39eb90[_0x44ca73]+'Width',!0x0,_0x24a9af))):(_0x186ef3+=_0x79c859['css'](_0x3cf406,'padding'+_0x39eb90[_0x44ca73],!0x0,_0x24a9af),'padding'!==_0x52165c&&(_0x186ef3+=_0x79c859['css'](_0x3cf406,'border'+_0x39eb90[_0x44ca73]+'Width',!0x0,_0x24a9af)));
return _0x186ef3;

}function _0x55309a(_0xcd1721,_0x5cf882,_0x3488fe){
var _0x384b82,_0x40ec5e=_0x3beb1c(_0xcd1721),_0x80025a=_0x225789(_0xcd1721,_0x5cf882,_0x40ec5e),_0x5ce7b0='border-box'===_0x79c859['css'](_0xcd1721,'boxSizing',!0x1,_0x40ec5e);
return _0x18f4ad['test'](_0x80025a)?_0x80025a:(_0x384b82=_0x5ce7b0&&(_0x3a0baf['boxSizingReliable']()||_0x80025a===_0xcd1721['style'][_0x5cf882]),'auto'===_0x80025a&&(_0x80025a=_0xcd1721['offset'+_0x5cf882[0x0]['toUpperCase']()+_0x5cf882['slice'](0x1)]),_0x80025a=parseFloat(_0x80025a)||0x0,_0x80025a+_0x3791ba(_0xcd1721,_0x5cf882,_0x3488fe||(_0x5ce7b0?'border':'content'),_0x384b82,_0x40ec5e)+'px');

}function _0x40946(_0x38e0ce,_0x49a88c,_0x504172,_0x3819b0,_0x14ac69){
return new _0x40946['prototype']['init'](_0x38e0ce,_0x49a88c,_0x504172,_0x3819b0,_0x14ac69);

}function _0x122d00(){
_0x4c5bce&&(!0x1===_0x245dd1['hidden']&&_0xe96316['requestAnimationFrame']?_0xe96316['requestAnimationFrame'](_0x122d00):_0xe96316['setTimeout'](_0x122d00,_0x79c859['fx']['interval']),_0x79c859['fx']['tick']());

}function _0xf30d35(){
return _0xe96316['setTimeout'](function(){
_0x9676a2=void 0x0;

}),_0x9676a2=_0x79c859['now']();

}function _0x296464(_0xf7ea7a,_0x6918b){
var _0x574910,_0x1f49a9=0x0,_0x29ae5c={
'height':_0xf7ea7a
};
for(_0x6918b=_0x6918b?0x1:0x0;
0x4>_0x1f49a9;
_0x1f49a9+=0x2-_0x6918b)_0x574910=_0x39eb90[_0x1f49a9],_0x29ae5c['margin'+_0x574910]=_0x29ae5c['padding'+_0x574910]=_0xf7ea7a;
return _0x6918b&&(_0x29ae5c['opacity']=_0x29ae5c['width']=_0xf7ea7a),_0x29ae5c;

}function _0x23903e(_0x562fa7,_0x207f7f,_0x5566d1){
for(var _0x5d2b74,_0x4f2732=(_0x10a421['tweeners'][_0x207f7f]||[])['concat'](_0x10a421['tweeners']['*']),_0x3220ab=0x0,_0x2bb792=_0x4f2732['length'];
_0x3220ab<_0x2bb792;
_0x3220ab++)if(_0x5d2b74=_0x4f2732[_0x3220ab]['call'](_0x5566d1,_0x207f7f,_0x562fa7))return _0x5d2b74;

}function _0x10a421(_0x131b52,_0x484511,_0x1e28b5){
var _0x5f029a,_0x4e1e2c,_0x6c87bf=0x0,_0x330954=_0x10a421['prefilters']['length'],_0x419a17=_0x79c859['Deferred']()['always'](function(){
delete _0x3d7f99['elem'];

}),_0x3d7f99=function(){
if(_0x4e1e2c)return!0x1;
for(var _0x585665=_0x9676a2||_0xf30d35(),_0x585665=Math['max'](0x0,_0x57b4dc['startTime']+_0x57b4dc['duration']-_0x585665),_0x422a89=0x1-(_0x585665/_0x57b4dc['duration']||0x0),_0x54e731=0x0,_0x27aa40=_0x57b4dc['tweens']['length'];
_0x54e731<_0x27aa40;
_0x54e731++)_0x57b4dc['tweens'][_0x54e731]['run'](_0x422a89);
return _0x419a17['notifyWith'](_0x131b52,[_0x57b4dc,_0x422a89,_0x585665]),0x1>_0x422a89&&_0x27aa40?_0x585665:(_0x27aa40||_0x419a17['notifyWith'](_0x131b52,[_0x57b4dc,0x1,0x0]),_0x419a17['resolveWith'](_0x131b52,[_0x57b4dc]),!0x1);

},_0x57b4dc=_0x419a17['promise']({
'elem':_0x131b52,'props':_0x79c859['extend']({

},_0x484511),'opts':_0x79c859['extend'](!0x0,{
'specialEasing':{

},'easing':_0x79c859['easing']['_default']
},_0x1e28b5),'originalProperties':_0x484511,'originalOptions':_0x1e28b5,'startTime':_0x9676a2||_0xf30d35(),'duration':_0x1e28b5['duration'],'tweens':[],'createTween':function(_0x47759d,_0x1890cf){
var _0x508a85=_0x79c859['Tween'](_0x131b52,_0x57b4dc['opts'],_0x47759d,_0x1890cf,_0x57b4dc['opts']['specialEasing'][_0x47759d]||_0x57b4dc['opts']['easing']);
return _0x57b4dc['tweens']['push'](_0x508a85),_0x508a85;

},'stop':function(_0x409f2c){
var _0x366f41=0x0,_0x411496=_0x409f2c?_0x57b4dc['tweens']['length']:0x0;
if(_0x4e1e2c)return this;
for(_0x4e1e2c=!0x0;
_0x366f41<_0x411496;
_0x366f41++)_0x57b4dc['tweens'][_0x366f41]['run'](0x1);
return _0x409f2c?(_0x419a17['notifyWith'](_0x131b52,[_0x57b4dc,0x1,0x0]),_0x419a17['resolveWith'](_0x131b52,[_0x57b4dc,_0x409f2c])):_0x419a17['rejectWith'](_0x131b52,[_0x57b4dc,_0x409f2c]),this;

}
});
_0x484511=_0x57b4dc['props'],_0x1e28b5=_0x57b4dc['opts']['specialEasing'];
var _0x5667a4,_0x2820f7,_0x364910,_0x520111;
for(_0x5f029a in _0x484511)if(_0x5667a4=_0x79c859['camelCase'](_0x5f029a),_0x2820f7=_0x1e28b5[_0x5667a4],_0x364910=_0x484511[_0x5f029a],Array['isArray'](_0x364910)&&(_0x2820f7=_0x364910[0x1],_0x364910=_0x484511[_0x5f029a]=_0x364910[0x0]),_0x5f029a!==_0x5667a4&&(_0x484511[_0x5667a4]=_0x364910,delete _0x484511[_0x5f029a]),_0x520111=_0x79c859['cssHooks'][_0x5667a4],_0x520111&&'expand'in _0x520111){
for(_0x5f029a in(_0x364910=_0x520111['expand'](_0x364910),delete _0x484511[_0x5667a4],_0x364910))_0x5f029a in _0x484511||(_0x484511[_0x5f029a]=_0x364910[_0x5f029a],_0x1e28b5[_0x5f029a]=_0x2820f7);

}else _0x1e28b5[_0x5667a4]=_0x2820f7;
for(;
_0x6c87bf<_0x330954;
_0x6c87bf++)if(_0x5f029a=_0x10a421['prefilters'][_0x6c87bf]['call'](_0x57b4dc,_0x131b52,_0x484511,_0x57b4dc['opts']))return _0x79c859['isFunction'](_0x5f029a['stop'])&&(_0x79c859['_queueHooks'](_0x57b4dc['elem'],_0x57b4dc['opts']['queue'])['stop']=_0x79c859['proxy'](_0x5f029a['stop'],_0x5f029a)),_0x5f029a;
return _0x79c859['map'](_0x484511,_0x23903e,_0x57b4dc),_0x79c859['isFunction'](_0x57b4dc['opts']['start'])&&_0x57b4dc['opts']['start']['call'](_0x131b52,_0x57b4dc),_0x57b4dc['progress'](_0x57b4dc['opts']['progress'])['done'](_0x57b4dc['opts']['done'],_0x57b4dc['opts']['complete'])['fail'](_0x57b4dc['opts']['fail'])['always'](_0x57b4dc['opts']['always']),_0x79c859['fx']['timer'](_0x79c859['extend'](_0x3d7f99,{
'elem':_0x131b52,'anim':_0x57b4dc,'queue':_0x57b4dc['opts']['queue']
})),_0x57b4dc;

}function _0xcf70e2(_0x2941d4){
return(_0x2941d4['match'](_0x395ce7)||[])['join']('\x20');

}function _0x2b0f49(_0x3c3489){
return _0x3c3489['getAttribute']&&_0x3c3489['getAttribute']('class')||'';

}function _0x23b846(_0x809fd9,_0x22157e,_0x48a99c,_0x455f61){
var _0x5753be;
if(Array['isArray'](_0x22157e))_0x79c859['each'](_0x22157e,function(_0x551ffe,_0x5c99c3){
_0x48a99c||_0x21c310['test'](_0x809fd9)?_0x455f61(_0x809fd9,_0x5c99c3):_0x23b846(_0x809fd9+'['+('object'==typeof _0x5c99c3&&null!=_0x5c99c3?_0x551ffe:'')+']',_0x5c99c3,_0x48a99c,_0x455f61);

});
else{
if(_0x48a99c||'object'!==_0x79c859['type'](_0x22157e))_0x455f61(_0x809fd9,_0x22157e);
else{
for(_0x5753be in _0x22157e)_0x23b846(_0x809fd9+'['+_0x5753be+']',_0x22157e[_0x5753be],_0x48a99c,_0x455f61);

}
}
}function _0xc87af5(_0x2ebe3e){
return function(_0x18bf17,_0x388e5f){
'string'!=typeof _0x18bf17&&(_0x388e5f=_0x18bf17,_0x18bf17='*');
var _0x3d11d1,_0x411625=0x0,_0x19c8e2=_0x18bf17['toLowerCase']()['match'](_0x395ce7)||[];
if(_0x79c859['isFunction'](_0x388e5f)){
for(;
_0x3d11d1=_0x19c8e2[_0x411625++];
)'+'===_0x3d11d1[0x0]?(_0x3d11d1=_0x3d11d1['slice'](0x1)||'*',(_0x2ebe3e[_0x3d11d1]=_0x2ebe3e[_0x3d11d1]||[])['unshift'](_0x388e5f)):(_0x2ebe3e[_0x3d11d1]=_0x2ebe3e[_0x3d11d1]||[])['push'](_0x388e5f);

}
};

}function _0x17f79a(_0x5c0d6c,_0x4f433f,_0x5dd38f,_0x5bd21f){
function _0x3c7ff4(_0x128dfd){
var _0x4ca380;
return _0x4ab981[_0x128dfd]=!0x0,_0x79c859['each'](_0x5c0d6c[_0x128dfd]||[],function(_0x505380,_0x46e251){
var _0x5ccad5=_0x46e251(_0x4f433f,_0x5dd38f,_0x5bd21f);
return'string'!=typeof _0x5ccad5||_0x549805||_0x4ab981[_0x5ccad5]?_0x549805?!(_0x4ca380=_0x5ccad5):void 0x0:(_0x4f433f['dataTypes']['unshift'](_0x5ccad5),_0x3c7ff4(_0x5ccad5),!0x1);

}),_0x4ca380;

}var _0x4ab981={

},_0x549805=_0x5c0d6c===_0x59e15f;
return _0x3c7ff4(_0x4f433f['dataTypes'][0x0])||!_0x4ab981['*']&&_0x3c7ff4('*');

}function _0x35ec36(_0xc29d96,_0x3176a8){
var _0x18568a,_0x192194,_0x1289f4=_0x79c859['ajaxSettings']['flatOptions']||{

};
for(_0x18568a in _0x3176a8)void 0x0!==_0x3176a8[_0x18568a]&&((_0x1289f4[_0x18568a]?_0xc29d96:_0x192194||(_0x192194={

}))[_0x18568a]=_0x3176a8[_0x18568a]);
return _0x192194&&_0x79c859['extend'](!0x0,_0xc29d96,_0x192194),_0xc29d96;

}var _0x13d3eb=[],_0x245dd1=_0xe96316['document'],_0x4d6947=Object['getPrototypeOf'],_0x2128b3=_0x13d3eb['slice'],_0x5b9e81=_0x13d3eb['concat'],_0x2aa494=_0x13d3eb['push'],_0xf0d29e=_0x13d3eb['indexOf'],_0x5506c4={

},_0x27994d=_0x5506c4['toString'],_0xe0e366=_0x5506c4['hasOwnProperty'],_0x24211f=_0xe0e366['toString'],_0x432e7b=_0x24211f['call'](Object),_0x3a0baf={

},_0x79c859=function(_0x2feeb7,_0x5a5965){
return new _0x79c859['fn']['init'](_0x2feeb7,_0x5a5965);

},_0x182924=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x9bba6a=/^-ms-/,_0x73f8e2=/-([a-z])/g,_0x10a23b=function(_0x1d84ac,_0x4ced5c){
return _0x4ced5c['toUpperCase']();

};
_0x79c859['fn']=_0x79c859['prototype']={
'jquery':'3.2.1','constructor':_0x79c859,'length':0x0,'toArray':function(){
return _0x2128b3['call'](this);

},'get':function(_0x25ca4e){
return null==_0x25ca4e?_0x2128b3['call'](this):0x0>_0x25ca4e?this[_0x25ca4e+this['length']]:this[_0x25ca4e];

},'pushStack':function(_0xc7488d){
return _0xc7488d=_0x79c859['merge'](this['constructor'](),_0xc7488d),(_0xc7488d['prevObject']=this,_0xc7488d);

},'each':function(_0x5f016e){
return _0x79c859['each'](this,_0x5f016e);

},'map':function(_0x569555){
return this['pushStack'](_0x79c859['map'](this,function(_0x1f7819,_0x2a1deb){
return _0x569555['call'](_0x1f7819,_0x2a1deb,_0x1f7819);

}));

},'slice':function(){
return this['pushStack'](_0x2128b3['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x341fec){
var _0x4e6b56=this['length'];
return _0x341fec=+_0x341fec+(0x0>_0x341fec?_0x4e6b56:0x0),this['pushStack'](0x0<=_0x341fec&&_0x341fec<_0x4e6b56?[this[_0x341fec]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x2aa494,'sort':_0x13d3eb['sort'],'splice':_0x13d3eb['splice']
},_0x79c859['extend']=_0x79c859['fn']['extend']=function(){
var _0x3f5ce3,_0x1a9155,_0x57fe49,_0x23607d,_0x271661,_0x3664e7,_0x37a6d3=arguments[0x0]||{

},_0x354841=0x1,_0xd99f9e=arguments['length'],_0x4401d0=!0x1;
'boolean'==typeof _0x37a6d3&&(_0x4401d0=_0x37a6d3,_0x37a6d3=arguments[_0x354841]||{

},_0x354841++),'object'==typeof _0x37a6d3||_0x79c859['isFunction'](_0x37a6d3)||(_0x37a6d3={

});
for(_0x354841===_0xd99f9e&&(_0x37a6d3=this,_0x354841--);
_0x354841<_0xd99f9e;
_0x354841++)if(null!=(_0x3f5ce3=arguments[_0x354841])){
for(_0x1a9155 in _0x3f5ce3)_0x57fe49=_0x37a6d3[_0x1a9155],_0x23607d=_0x3f5ce3[_0x1a9155],_0x37a6d3!==_0x23607d&&(_0x4401d0&&_0x23607d&&(_0x79c859['isPlainObject'](_0x23607d)||(_0x271661=Array['isArray'](_0x23607d)))?(_0x271661?(_0x271661=!0x1,_0x3664e7=_0x57fe49&&Array['isArray'](_0x57fe49)?_0x57fe49:[]):_0x3664e7=_0x57fe49&&_0x79c859['isPlainObject'](_0x57fe49)?_0x57fe49:{

},_0x37a6d3[_0x1a9155]=_0x79c859['extend'](_0x4401d0,_0x3664e7,_0x23607d)):void 0x0!==_0x23607d&&(_0x37a6d3[_0x1a9155]=_0x23607d));

}return _0x37a6d3;

},_0x79c859['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x484e93){
throw Error(_0x484e93);

},'noop':function(){

},'isFunction':function(_0x125a0b){
return'function'===_0x79c859['type'](_0x125a0b);

},'isWindow':function(_0x2d8f06){
return null!=_0x2d8f06&&_0x2d8f06===_0x2d8f06['window'];

},'isNumeric':function(_0x35f3b9){
var _0x31620c=_0x79c859['type'](_0x35f3b9);
return('number'===_0x31620c||'string'===_0x31620c)&&!isNaN(_0x35f3b9-parseFloat(_0x35f3b9));

},'isPlainObject':function(_0x5c6966){
var _0x4f13e2,_0x19c5c6;
return!(!_0x5c6966||'[object\x20Object]'!==_0x27994d['call'](_0x5c6966))&&(!(_0x4f13e2=_0x4d6947(_0x5c6966))||(_0x19c5c6=_0xe0e366['call'](_0x4f13e2,'constructor')&&_0x4f13e2['constructor'],'function'==typeof _0x19c5c6&&_0x24211f['call'](_0x19c5c6)===_0x432e7b));

},'isEmptyObject':function(_0xb7cba3){
for(var _0x37140d in _0xb7cba3)return!0x1;
return!0x0;

},'type':function(_0x25afc8){
return null==_0x25afc8?_0x25afc8+'':'object'==typeof _0x25afc8||'function'==typeof _0x25afc8?_0x5506c4[_0x27994d['call'](_0x25afc8)]||'object':typeof _0x25afc8;

},'globalEval':function(_0x50429c){
_0x3144c5(_0x50429c);

},'camelCase':function(_0x511681){
return _0x511681['replace'](_0x9bba6a,'ms-')['replace'](_0x73f8e2,_0x10a23b);

},'each':function(_0x4786de,_0x3741b9){
var _0x504261,_0xa36180=0x0;
if(_0x4774d5(_0x4786de)){
for(_0x504261=_0x4786de['length'];
_0xa36180<_0x504261&&!0x1!==_0x3741b9['call'](_0x4786de[_0xa36180],_0xa36180,_0x4786de[_0xa36180]);
_0xa36180++);

}else{
for(_0xa36180 in _0x4786de)if(!0x1===_0x3741b9['call'](_0x4786de[_0xa36180],_0xa36180,_0x4786de[_0xa36180]))break;

}return _0x4786de;

},'trim':function(_0x4e1fb5){
return null==_0x4e1fb5?'':(_0x4e1fb5+'')['replace'](_0x182924,'');

},'makeArray':function(_0x3432ef,_0x5cff6a){
var _0x258913=_0x5cff6a||[];
return null!=_0x3432ef&&(_0x4774d5(Object(_0x3432ef))?_0x79c859['merge'](_0x258913,'string'==typeof _0x3432ef?[_0x3432ef]:_0x3432ef):_0x2aa494['call'](_0x258913,_0x3432ef)),_0x258913;

},'inArray':function(_0x506322,_0x5d4a04,_0x4a9c5b){
return null==_0x5d4a04?-0x1:_0xf0d29e['call'](_0x5d4a04,_0x506322,_0x4a9c5b);

},'merge':function(_0x37a158,_0x123dc1){
for(var _0x13e9c2=+_0x123dc1['length'],_0x4fca83=0x0,_0x52855c=_0x37a158['length'];
_0x4fca83<_0x13e9c2;
_0x4fca83++)_0x37a158[_0x52855c++]=_0x123dc1[_0x4fca83];
return _0x37a158['length']=_0x52855c,_0x37a158;

},'grep':function(_0x40cd75,_0xdc2ae3,_0x35965e){
for(var _0xecc654=[],_0x8090f=0x0,_0x3b388c=_0x40cd75['length'],_0x29c52e=!_0x35965e;
_0x8090f<_0x3b388c;
_0x8090f++)_0x35965e=!_0xdc2ae3(_0x40cd75[_0x8090f],_0x8090f),_0x35965e!==_0x29c52e&&_0xecc654['push'](_0x40cd75[_0x8090f]);
return _0xecc654;

},'map':function(_0x48aa3a,_0x1692f1,_0x1a87c8){
var _0x43917e,_0x5929de,_0x5855f3=0x0,_0x17d353=[];
if(_0x4774d5(_0x48aa3a)){
for(_0x43917e=_0x48aa3a['length'];
_0x5855f3<_0x43917e;
_0x5855f3++)_0x5929de=_0x1692f1(_0x48aa3a[_0x5855f3],_0x5855f3,_0x1a87c8),null!=_0x5929de&&_0x17d353['push'](_0x5929de);

}else{
for(_0x5855f3 in _0x48aa3a)_0x5929de=_0x1692f1(_0x48aa3a[_0x5855f3],_0x5855f3,_0x1a87c8),null!=_0x5929de&&_0x17d353['push'](_0x5929de);

}return _0x5b9e81['apply']([],_0x17d353);

},'guid':0x1,'proxy':function(_0x2df7fd,_0x18c936){
var _0x101ee1,_0x1fb426,_0x9bb31a;
if('string'==typeof _0x18c936&&(_0x101ee1=_0x2df7fd[_0x18c936],_0x18c936=_0x2df7fd,_0x2df7fd=_0x101ee1),_0x79c859['isFunction'](_0x2df7fd))return _0x1fb426=_0x2128b3['call'](arguments,0x2),_0x9bb31a=function(){
return _0x2df7fd['apply'](_0x18c936||this,_0x1fb426['concat'](_0x2128b3['call'](arguments)));

},_0x9bb31a['guid']=_0x2df7fd['guid']=_0x2df7fd['guid']||_0x79c859['guid']++,_0x9bb31a;

},'now':Date['now'],'support':_0x3a0baf
}),'function'==typeof Symbol&&(_0x79c859['fn'][Symbol['iterator']]=_0x13d3eb[Symbol['iterator']]),_0x79c859['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x539a82,_0x18455a){
_0x5506c4['[object\x20'+_0x18455a+']']=_0x18455a['toLowerCase']();

});
var _0x51022b,_0x39920b=_0xe96316,_0x325eb5=function(_0x5bf275,_0x5a82c4,_0x3fc4db,_0x415836){
var _0xf8e8fe,_0x104be6,_0x17b912,_0x348092,_0x2474cd,_0x290e31=_0x5a82c4&&_0x5a82c4['ownerDocument'],_0x48a5b1=_0x5a82c4?_0x5a82c4['nodeType']:0x9;
if(_0x3fc4db=_0x3fc4db||[],'string'!=typeof _0x5bf275||!_0x5bf275||0x1!==_0x48a5b1&&0x9!==_0x48a5b1&&0xb!==_0x48a5b1)return _0x3fc4db;
if(!_0x415836&&((_0x5a82c4?_0x5a82c4['ownerDocument']||_0x5a82c4:_0x2d5b9b)!==_0x35f0a0&&_0x1e7175(_0x5a82c4),_0x5a82c4=_0x5a82c4||_0x35f0a0,_0x320957)){
if(0xb!==_0x48a5b1&&(_0x348092=_0x444a43['exec'](_0x5bf275))){
if(_0xf8e8fe=_0x348092[0x1]){
if(0x9===_0x48a5b1){
if(!(_0x104be6=_0x5a82c4['getElementById'](_0xf8e8fe)))return _0x3fc4db;
if(_0x104be6['id']===_0xf8e8fe)return _0x3fc4db['push'](_0x104be6),_0x3fc4db;

}else{
if(_0x290e31&&(_0x104be6=_0x290e31['getElementById'](_0xf8e8fe))&&_0x2cc8e1(_0x5a82c4,_0x104be6)&&_0x104be6['id']===_0xf8e8fe)return _0x3fc4db['push'](_0x104be6),_0x3fc4db;

}
}else{
if(_0x348092[0x2])return _0x55fd10['apply'](_0x3fc4db,_0x5a82c4['getElementsByTagName'](_0x5bf275)),_0x3fc4db;
if((_0xf8e8fe=_0x348092[0x3])&&_0x435c70['getElementsByClassName']&&_0x5a82c4['getElementsByClassName'])return _0x55fd10['apply'](_0x3fc4db,_0x5a82c4['getElementsByClassName'](_0xf8e8fe)),_0x3fc4db;

}
}if(_0x435c70['qsa']&&!_0x1dbfcd[_0x5bf275+'\x20']&&(!_0x2a4362||!_0x2a4362['test'](_0x5bf275))){
if(0x1!==_0x48a5b1)_0x290e31=_0x5a82c4,_0x2474cd=_0x5bf275;
else{
if('object'!==_0x5a82c4['nodeName']['toLowerCase']()){
(_0x17b912=_0x5a82c4['getAttribute']('id'))?_0x17b912=_0x17b912['replace'](_0xf4b74f,_0x343dfe):_0x5a82c4['setAttribute']('id',_0x17b912=_0x4e1cb0),_0x104be6=_0x37eb3b(_0x5bf275);
for(_0xf8e8fe=_0x104be6['length'];
_0xf8e8fe--;
)_0x104be6[_0xf8e8fe]='#'+_0x17b912+'\x20'+_0xd1dc62(_0x104be6[_0xf8e8fe]);
_0x2474cd=_0x104be6['join'](','),_0x290e31=_0xc831bf['test'](_0x5bf275)&&_0x3bbcbc(_0x5a82c4['parentNode'])||_0x5a82c4;

}
}if(_0x2474cd)try{
return _0x55fd10['apply'](_0x3fc4db,_0x290e31['querySelectorAll'](_0x2474cd)),_0x3fc4db;

}catch(_0x1f2563){

}finally{
_0x17b912===_0x4e1cb0&&_0x5a82c4['removeAttribute']('id');

}
}
}return _0x42baf4(_0x5bf275['replace'](_0x1d4f56,'$1'),_0x5a82c4,_0x3fc4db,_0x415836);

},_0x2e475e=function(){
function _0x26a648(_0x422dd6,_0x3a3f94){
return _0xc4c3a8['push'](_0x422dd6+'\x20')>_0x4b71e1['cacheLength']&&delete _0x26a648[_0xc4c3a8['shift']()],_0x26a648[_0x422dd6+'\x20']=_0x3a3f94;

}var _0xc4c3a8=[];
return _0x26a648;

},_0x5854a9=function(_0x425966){
return _0x425966[_0x4e1cb0]=!0x0,_0x425966;

},_0x1ee944=function(_0x290cb2){
var _0x5dd861=_0x35f0a0['createElement']('fieldset');
try{
return!!_0x290cb2(_0x5dd861);

}catch(_0x2af463){
return!0x1;

}finally{
_0x5dd861['parentNode']&&_0x5dd861['parentNode']['removeChild'](_0x5dd861);

}
},_0x2447f4=function(_0x37c754,_0x5e89c5){
for(var _0x1e694b=_0x37c754['split']('|'),_0x3a4945=_0x1e694b['length'];
_0x3a4945--;
)_0x4b71e1['attrHandle'][_0x1e694b[_0x3a4945]]=_0x5e89c5;

},_0x160ec0=function(_0x12e5b0,_0xb083f1){
var _0x63fadc=_0xb083f1&&_0x12e5b0,_0x3f81ad=_0x63fadc&&0x1===_0x12e5b0['nodeType']&&0x1===_0xb083f1['nodeType']&&_0x12e5b0['sourceIndex']-_0xb083f1['sourceIndex'];
if(_0x3f81ad)return _0x3f81ad;
if(_0x63fadc){
for(;
_0x63fadc=_0x63fadc['nextSibling'];
)if(_0x63fadc===_0xb083f1)return-0x1;

}return _0x12e5b0?0x1:-0x1;

},_0x359dc1=function(_0xc632b9){
return function(_0xb22447){
return'input'===_0xb22447['nodeName']['toLowerCase']()&&_0xb22447['type']===_0xc632b9;

};

},_0x2442c4=function(_0x37ee59){
return function(_0x960a90){
var _0x16b7d3=_0x960a90['nodeName']['toLowerCase']();
return('input'===_0x16b7d3||'button'===_0x16b7d3)&&_0x960a90['type']===_0x37ee59;

};

},_0x439234=function(_0x1b272e){
return function(_0x49bde2){
return'form'in _0x49bde2?_0x49bde2['parentNode']&&!0x1===_0x49bde2['disabled']?'label'in _0x49bde2?'label'in _0x49bde2['parentNode']?_0x49bde2['parentNode']['disabled']===_0x1b272e:_0x49bde2['disabled']===_0x1b272e:_0x49bde2['isDisabled']===_0x1b272e||_0x49bde2['isDisabled']!==!_0x1b272e&&_0x4d856d(_0x49bde2)===_0x1b272e:_0x49bde2['disabled']===_0x1b272e:'label'in _0x49bde2&&_0x49bde2['disabled']===_0x1b272e;

};

},_0x4c0206=function(_0x174ec7){
return _0x5854a9(function(_0x328d91){
return _0x328d91=+_0x328d91,_0x5854a9(function(_0x1ab329,_0x115c7d){
for(var _0x19d99a,_0x2fcc6c=_0x174ec7([],_0x1ab329['length'],_0x328d91),_0x594c15=_0x2fcc6c['length'];
_0x594c15--;
)_0x1ab329[_0x19d99a=_0x2fcc6c[_0x594c15]]&&(_0x1ab329[_0x19d99a]=!(_0x115c7d[_0x19d99a]=_0x1ab329[_0x19d99a]));

});

});

},_0x3bbcbc=function(_0x3968d7){
return _0x3968d7&&'undefined'!=typeof _0x3968d7['getElementsByTagName']&&_0x3968d7;

},_0x216c18=function(){

},_0xd1dc62=function(_0x3afc28){
for(var _0x55420b=0x0,_0x5c7a89=_0x3afc28['length'],_0x3deae0='';
_0x55420b<_0x5c7a89;
_0x55420b++)_0x3deae0+=_0x3afc28[_0x55420b]['value'];
return _0x3deae0;

},_0x3cf8be=function(_0x535dde,_0xcead7,_0x57d9f2){
var _0x345d73=_0xcead7['dir'],_0x5113c1=_0xcead7['next'],_0x53221d=_0x5113c1||_0x345d73,_0x536b81=_0x57d9f2&&'parentNode'===_0x53221d,_0x16a8e5=_0x19340a++;
return _0xcead7['first']?function(_0x53ff9d,_0x18c892,_0x107e54){
for(;
_0x53ff9d=_0x53ff9d[_0x345d73];
)if(0x1===_0x53ff9d['nodeType']||_0x536b81)return _0x535dde(_0x53ff9d,_0x18c892,_0x107e54);
return!0x1;

}:function(_0x1423ab,_0x3795ad,_0x5134f7){
var _0x5380b9,_0x246b3b,_0x2a3c5e,_0x17dc9e=[_0x542bf5,_0x16a8e5];
if(_0x5134f7)for(;
_0x1423ab=_0x1423ab[_0x345d73];
){
if((0x1===_0x1423ab['nodeType']||_0x536b81)&&_0x535dde(_0x1423ab,_0x3795ad,_0x5134f7))return!0x0;

}else{
for(;
_0x1423ab=_0x1423ab[_0x345d73];
)if(0x1===_0x1423ab['nodeType']||_0x536b81){
if(_0x2a3c5e=_0x1423ab[_0x4e1cb0]||(_0x1423ab[_0x4e1cb0]={

}),_0x246b3b=_0x2a3c5e[_0x1423ab['uniqueID']]||(_0x2a3c5e[_0x1423ab['uniqueID']]={

}),_0x5113c1&&_0x5113c1===_0x1423ab['nodeName']['toLowerCase']())_0x1423ab=_0x1423ab[_0x345d73]||_0x1423ab;
else{
if((_0x5380b9=_0x246b3b[_0x53221d])&&_0x5380b9[0x0]===_0x542bf5&&_0x5380b9[0x1]===_0x16a8e5)return _0x17dc9e[0x2]=_0x5380b9[0x2];
if(_0x246b3b[_0x53221d]=_0x17dc9e,_0x17dc9e[0x2]=_0x535dde(_0x1423ab,_0x3795ad,_0x5134f7))return!0x0;

}
}
}return!0x1;

};

},_0x4789a6=function(_0x44f22d){
return 0x1<_0x44f22d['length']?function(_0x4ddda5,_0x4f1ba8,_0x19d272){
for(var _0x28fc18=_0x44f22d['length'];
_0x28fc18--;
)if(!_0x44f22d[_0x28fc18](_0x4ddda5,_0x4f1ba8,_0x19d272))return!0x1;
return!0x0;

}:_0x44f22d[0x0];

},_0x5218bd=function(_0x205b3c,_0x11d0a6,_0x171518,_0x352496,_0x170134){
for(var _0x121444,_0x540075=[],_0x484ef2=0x0,_0xe3f8d1=_0x205b3c['length'],_0x2e4f1b=null!=_0x11d0a6;
_0x484ef2<_0xe3f8d1;
_0x484ef2++)(_0x121444=_0x205b3c[_0x484ef2])&&(_0x171518&&!_0x171518(_0x121444,_0x352496,_0x170134)||(_0x540075['push'](_0x121444),_0x2e4f1b&&_0x11d0a6['push'](_0x484ef2)));
return _0x540075;

},_0x1a476b=function(_0x37bcf5,_0x38f718,_0x434df7,_0xc44677,_0x263b13,_0x1fef53){
return _0xc44677&&!_0xc44677[_0x4e1cb0]&&(_0xc44677=_0x1a476b(_0xc44677)),_0x263b13&&!_0x263b13[_0x4e1cb0]&&(_0x263b13=_0x1a476b(_0x263b13,_0x1fef53)),_0x5854a9(function(_0x4c5be5,_0x31d5bd,_0x59dc54,_0x110c99){
var _0xfc81cb,_0x1dbdcf,_0x19be69=[],_0x5e0e05=[],_0x181359=_0x31d5bd['length'],_0x31dfc3;
if(!(_0x31dfc3=_0x4c5be5)){
_0x31dfc3=_0x38f718||'*';
for(var _0x282ac5=_0x59dc54['nodeType']?[_0x59dc54]:_0x59dc54,_0xab2959=[],_0x26208c=0x0,_0x517e7d=_0x282ac5['length'];
_0x26208c<_0x517e7d;
_0x26208c++)_0x325eb5(_0x31dfc3,_0x282ac5[_0x26208c],_0xab2959);
_0x31dfc3=_0xab2959;

}_0x31dfc3=!_0x37bcf5||!_0x4c5be5&&_0x38f718?_0x31dfc3:_0x5218bd(_0x31dfc3,_0x19be69,_0x37bcf5,_0x59dc54,_0x110c99),_0x282ac5=_0x434df7?_0x263b13||(_0x4c5be5?_0x37bcf5:_0x181359||_0xc44677)?[]:_0x31d5bd:_0x31dfc3;
if(_0x434df7&&_0x434df7(_0x31dfc3,_0x282ac5,_0x59dc54,_0x110c99),_0xc44677){
_0xfc81cb=_0x5218bd(_0x282ac5,_0x5e0e05),_0xc44677(_0xfc81cb,[],_0x59dc54,_0x110c99);
for(_0x59dc54=_0xfc81cb['length'];
_0x59dc54--;
)(_0x1dbdcf=_0xfc81cb[_0x59dc54])&&(_0x282ac5[_0x5e0e05[_0x59dc54]]=!(_0x31dfc3[_0x5e0e05[_0x59dc54]]=_0x1dbdcf));

}if(_0x4c5be5){
if(_0x263b13||_0x37bcf5){
if(_0x263b13){
_0xfc81cb=[];
for(_0x59dc54=_0x282ac5['length'];
_0x59dc54--;
)(_0x1dbdcf=_0x282ac5[_0x59dc54])&&_0xfc81cb['push'](_0x31dfc3[_0x59dc54]=_0x1dbdcf);
_0x263b13(null,_0x282ac5=[],_0xfc81cb,_0x110c99);

}for(_0x59dc54=_0x282ac5['length'];
_0x59dc54--;
)(_0x1dbdcf=_0x282ac5[_0x59dc54])&&-0x1<(_0xfc81cb=_0x263b13?_0x1c6f55(_0x4c5be5,_0x1dbdcf):_0x19be69[_0x59dc54])&&(_0x4c5be5[_0xfc81cb]=!(_0x31d5bd[_0xfc81cb]=_0x1dbdcf));

}
}else _0x282ac5=_0x5218bd(_0x282ac5===_0x31d5bd?_0x282ac5['splice'](_0x181359,_0x282ac5['length']):_0x282ac5),_0x263b13?_0x263b13(null,_0x31d5bd,_0x282ac5,_0x110c99):_0x55fd10['apply'](_0x31d5bd,_0x282ac5);

});

},_0x6268b6=function(_0xe4c9c9){
var _0x45e183,_0x2f4e5b,_0x35f74b,_0x58b48e=_0xe4c9c9['length'],_0x594dec=_0x4b71e1['relative'][_0xe4c9c9[0x0]['type']];
_0x2f4e5b=_0x594dec||_0x4b71e1['relative']['\x20'];
for(var _0x5c6b4c=_0x594dec?0x1:0x0,_0x4d3fcb=_0x3cf8be(function(_0x2949a8){
return _0x2949a8===_0x45e183;

},_0x2f4e5b,!0x0),_0x16b5d2=_0x3cf8be(function(_0x604562){
return-0x1<_0x1c6f55(_0x45e183,_0x604562);

},_0x2f4e5b,!0x0),_0x523707=[function(_0x4e2d37,_0x3c7611,_0x49864a){
return _0x4e2d37=!_0x594dec&&(_0x49864a||_0x3c7611!==_0x31fe78)||((_0x45e183=_0x3c7611)['nodeType']?_0x4d3fcb(_0x4e2d37,_0x3c7611,_0x49864a):_0x16b5d2(_0x4e2d37,_0x3c7611,_0x49864a)),(_0x45e183=null,_0x4e2d37);

}];
_0x5c6b4c<_0x58b48e;
_0x5c6b4c++)if(_0x2f4e5b=_0x4b71e1['relative'][_0xe4c9c9[_0x5c6b4c]['type']])_0x523707=[_0x3cf8be(_0x4789a6(_0x523707),_0x2f4e5b)];
else{
if(_0x2f4e5b=_0x4b71e1['filter'][_0xe4c9c9[_0x5c6b4c]['type']]['apply'](null,_0xe4c9c9[_0x5c6b4c]['matches']),_0x2f4e5b[_0x4e1cb0]){
for(_0x35f74b=++_0x5c6b4c;
_0x35f74b<_0x58b48e&&!_0x4b71e1['relative'][_0xe4c9c9[_0x35f74b]['type']];
_0x35f74b++);
return _0x1a476b(0x1<_0x5c6b4c&&_0x4789a6(_0x523707),0x1<_0x5c6b4c&&_0xd1dc62(_0xe4c9c9['slice'](0x0,_0x5c6b4c-0x1)['concat']({
'value':'\x20'===_0xe4c9c9[_0x5c6b4c-0x2]['type']?'*':''
}))['replace'](_0x1d4f56,'$1'),_0x2f4e5b,_0x5c6b4c<_0x35f74b&&_0x6268b6(_0xe4c9c9['slice'](_0x5c6b4c,_0x35f74b)),_0x35f74b<_0x58b48e&&_0x6268b6(_0xe4c9c9=_0xe4c9c9['slice'](_0x35f74b)),_0x35f74b<_0x58b48e&&_0xd1dc62(_0xe4c9c9));

}_0x523707['push'](_0x2f4e5b);

}return _0x4789a6(_0x523707);

},_0x4fc837,_0x435c70,_0x4b71e1,_0x436895,_0x5e7eb7,_0x37eb3b,_0x3193ff,_0x42baf4,_0x31fe78,_0x355ac8,_0x438ad5,_0x1e7175,_0x35f0a0,_0x4a0748,_0x320957,_0x2a4362,_0x3afb44,_0x437013,_0x2cc8e1,_0x4e1cb0='sizzle'+0x1*new Date(),_0x2d5b9b=_0x39920b['document'],_0x542bf5=0x0,_0x19340a=0x0,_0x338c93=_0x2e475e(),_0x2b50d5=_0x2e475e(),_0x1dbfcd=_0x2e475e(),_0x1c92a0=function(_0x3796a5,_0x1f3b60){
return _0x3796a5===_0x1f3b60&&(_0x438ad5=!0x0),0x0;

},_0x4615cf={

}['hasOwnProperty'],_0x2ab17e=[],_0x285afd=_0x2ab17e['pop'],_0x180dd1=_0x2ab17e['push'],_0x55fd10=_0x2ab17e['push'],_0x4ab389=_0x2ab17e['slice'],_0x1c6f55=function(_0x4c9018,_0x4e0a48){
for(var _0x3667e5=0x0,_0x4a36f3=_0x4c9018['length'];
_0x3667e5<_0x4a36f3;
_0x3667e5++)if(_0x4c9018[_0x3667e5]===_0x4e0a48)return _0x3667e5;
return-0x1;

},_0x112093=/[\x20\t\r\n\f]+/g,_0x1d4f56=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x506114=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x44b9a8=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x32f6b9=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x58d695=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x21c807=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x4acc2d={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x37304a=/^(?:input|select|textarea|button)$/i,_0x30d7a8=/^h\d$/i,_0x51af9c=/^[^{
]+\{
\s*\[native \w/,_0x444a43=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0xc831bf=/[+~]/,_0x5518cc=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x445e9f=function(_0x477261,_0x1ede7f,_0x127c4c){
return _0x477261='0x'+_0x1ede7f-0x10000,_0x477261!==_0x477261||_0x127c4c?_0x1ede7f:0x0>_0x477261?String['fromCharCode'](_0x477261+0x10000):String['fromCharCode'](_0x477261>>0xa|0xd800,0x3ff&_0x477261|0xdc00);

},_0xf4b74f=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x343dfe=function(_0x328860,_0x5c2e49){
return _0x5c2e49?'\x00'===_0x328860?'�':_0x328860['slice'](0x0,-0x1)+'\x5c'+_0x328860['charCodeAt'](_0x328860['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x328860;

},_0x2b1c35=function(){
_0x1e7175();

},_0x4d856d=_0x3cf8be(function(_0x254fe4){
return!0x0===_0x254fe4['disabled']&&('form'in _0x254fe4||'label'in _0x254fe4);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x55fd10['apply'](_0x2ab17e=_0x4ab389['call'](_0x2d5b9b['childNodes']),_0x2d5b9b['childNodes']),_0x2ab17e[_0x2d5b9b['childNodes']['length']]['nodeType'];

}catch(_0x5a5b54){
_0x55fd10={
'apply':_0x2ab17e['length']?function(_0x3e3b9c,_0x3209cc){
_0x180dd1['apply'](_0x3e3b9c,_0x4ab389['call'](_0x3209cc));

}:function(_0x3bb9aa,_0xa2e35a){
for(var _0x17bd8f=_0x3bb9aa['length'],_0x1643ad=0x0;
_0x3bb9aa[_0x17bd8f++]=_0xa2e35a[_0x1643ad++];
);
_0x3bb9aa['length']=_0x17bd8f-0x1;

}
};

}_0x435c70=_0x325eb5['support']={

},_0x5e7eb7=_0x325eb5['isXML']=function(_0x10e9d7){
return _0x10e9d7=_0x10e9d7&&(_0x10e9d7['ownerDocument']||_0x10e9d7)['documentElement'],!!_0x10e9d7&&'HTML'!==_0x10e9d7['nodeName'];

},_0x1e7175=_0x325eb5['setDocument']=function(_0x3a76bb){
var _0x2a45da,_0x3610cb;
return _0x3a76bb=_0x3a76bb?_0x3a76bb['ownerDocument']||_0x3a76bb:_0x2d5b9b,_0x3a76bb!==_0x35f0a0&&0x9===_0x3a76bb['nodeType']&&_0x3a76bb['documentElement']?(_0x35f0a0=_0x3a76bb,_0x4a0748=_0x35f0a0['documentElement'],_0x320957=!_0x5e7eb7(_0x35f0a0),_0x2d5b9b!==_0x35f0a0&&(_0x3610cb=_0x35f0a0['defaultView'])&&_0x3610cb['top']!==_0x3610cb&&(_0x3610cb['addEventListener']?_0x3610cb['addEventListener']('unload',_0x2b1c35,!0x1):_0x3610cb['attachEvent']&&_0x3610cb['attachEvent']('onunload',_0x2b1c35)),_0x435c70['attributes']=_0x1ee944(function(_0x26732a){
return _0x26732a['className']='i',!_0x26732a['getAttribute']('className');

}),_0x435c70['getElementsByTagName']=_0x1ee944(function(_0x32454d){
return _0x32454d['appendChild'](_0x35f0a0['createComment']('')),!_0x32454d['getElementsByTagName']('*')['length'];

}),_0x435c70['getElementsByClassName']=_0x51af9c['test'](_0x35f0a0['getElementsByClassName']),_0x435c70['getById']=_0x1ee944(function(_0x5c3d0d){
return _0x4a0748['appendChild'](_0x5c3d0d)['id']=_0x4e1cb0,!_0x35f0a0['getElementsByName']||!_0x35f0a0['getElementsByName'](_0x4e1cb0)['length'];

}),_0x435c70['getById']?(_0x4b71e1['filter']['ID']=function(_0x2ca8f7){
var _0x1c5c65=_0x2ca8f7['replace'](_0x5518cc,_0x445e9f);
return function(_0x56562a){
return _0x56562a['getAttribute']('id')===_0x1c5c65;

};

},_0x4b71e1['find']['ID']=function(_0x108895,_0x5d620f){
if('undefined'!=typeof _0x5d620f['getElementById']&&_0x320957){
var _0x4bec08=_0x5d620f['getElementById'](_0x108895);
return _0x4bec08?[_0x4bec08]:[];

}
}):(_0x4b71e1['filter']['ID']=function(_0xa4f346){
var _0x27e2ff=_0xa4f346['replace'](_0x5518cc,_0x445e9f);
return function(_0x3c6ffe){
return(_0x3c6ffe='undefined'!=typeof _0x3c6ffe['getAttributeNode']&&_0x3c6ffe['getAttributeNode']('id'))&&_0x3c6ffe['value']===_0x27e2ff;

};

},_0x4b71e1['find']['ID']=function(_0x3c3237,_0x2b4349){
if('undefined'!=typeof _0x2b4349['getElementById']&&_0x320957){
var _0x728d46,_0x46b8d0,_0x5d2183,_0x4ed968=_0x2b4349['getElementById'](_0x3c3237);
if(_0x4ed968){
if(_0x728d46=_0x4ed968['getAttributeNode']('id'),_0x728d46&&_0x728d46['value']===_0x3c3237)return[_0x4ed968];
_0x5d2183=_0x2b4349['getElementsByName'](_0x3c3237);
for(_0x46b8d0=0x0;
_0x4ed968=_0x5d2183[_0x46b8d0++];
)if(_0x728d46=_0x4ed968['getAttributeNode']('id'),_0x728d46&&_0x728d46['value']===_0x3c3237)return[_0x4ed968];

}return[];

}
}),_0x4b71e1['find']['TAG']=_0x435c70['getElementsByTagName']?function(_0x28e1cf,_0x4c7b29){
return'undefined'!=typeof _0x4c7b29['getElementsByTagName']?_0x4c7b29['getElementsByTagName'](_0x28e1cf):_0x435c70['qsa']?_0x4c7b29['querySelectorAll'](_0x28e1cf):void 0x0;

}:function(_0x8566a4,_0x18b415){
var _0x227c0e,_0x470949=[],_0x2f2ef9=0x0,_0x58d468=_0x18b415['getElementsByTagName'](_0x8566a4);
if('*'===_0x8566a4){
for(;
_0x227c0e=_0x58d468[_0x2f2ef9++];
)0x1===_0x227c0e['nodeType']&&_0x470949['push'](_0x227c0e);
return _0x470949;

}return _0x58d468;

},_0x4b71e1['find']['CLASS']=_0x435c70['getElementsByClassName']&&function(_0x801b1d,_0x5f10bf){
if('undefined'!=typeof _0x5f10bf['getElementsByClassName']&&_0x320957)return _0x5f10bf['getElementsByClassName'](_0x801b1d);

},_0x3afb44=[],_0x2a4362=[],(_0x435c70['qsa']=_0x51af9c['test'](_0x35f0a0['querySelectorAll']))&&(_0x1ee944(function(_0x4f89d4){
_0x4a0748['appendChild'](_0x4f89d4)['innerHTML']='<a\x20id=\x27'+_0x4e1cb0+'\x27></a><select\x20id=\x27'+_0x4e1cb0+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x4f89d4['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2a4362['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x4f89d4['querySelectorAll']('[selected]')['length']||_0x2a4362['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x4f89d4['querySelectorAll']('[id~='+_0x4e1cb0+'-]')['length']||_0x2a4362['push']('~='),_0x4f89d4['querySelectorAll'](':checked')['length']||_0x2a4362['push'](':checked'),_0x4f89d4['querySelectorAll']('a#'+_0x4e1cb0+'+*')['length']||_0x2a4362['push']('.#.+[+~]');

}),_0x1ee944(function(_0x1b6416){
_0x1b6416['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x4b1b39=_0x35f0a0['createElement']('input');
_0x4b1b39['setAttribute']('type','hidden'),_0x1b6416['appendChild'](_0x4b1b39)['setAttribute']('name','D'),_0x1b6416['querySelectorAll']('[name=d]')['length']&&_0x2a4362['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x1b6416['querySelectorAll'](':enabled')['length']&&_0x2a4362['push'](':enabled',':disabled'),_0x4a0748['appendChild'](_0x1b6416)['disabled']=!0x0,0x2!==_0x1b6416['querySelectorAll'](':disabled')['length']&&_0x2a4362['push'](':enabled',':disabled'),_0x1b6416['querySelectorAll']('*,:x'),_0x2a4362['push'](',.*:');

})),(_0x435c70['matchesSelector']=_0x51af9c['test'](_0x437013=_0x4a0748['matches']||_0x4a0748['webkitMatchesSelector']||_0x4a0748['mozMatchesSelector']||_0x4a0748['oMatchesSelector']||_0x4a0748['msMatchesSelector']))&&_0x1ee944(function(_0x3172bb){
_0x435c70['disconnectedMatch']=_0x437013['call'](_0x3172bb,'*'),_0x437013['call'](_0x3172bb,'[s!=\x27\x27]:x'),_0x3afb44['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2a4362=_0x2a4362['length']&&RegExp(_0x2a4362['join']('|')),_0x3afb44=_0x3afb44['length']&&RegExp(_0x3afb44['join']('|')),_0x2a45da=_0x51af9c['test'](_0x4a0748['compareDocumentPosition']),_0x2cc8e1=_0x2a45da||_0x51af9c['test'](_0x4a0748['contains'])?function(_0x1665cb,_0x134e78){
var _0x27e0fb=0x9===_0x1665cb['nodeType']?_0x1665cb['documentElement']:_0x1665cb,_0x2629a9=_0x134e78&&_0x134e78['parentNode'];
return _0x1665cb===_0x2629a9||!(!_0x2629a9||0x1!==_0x2629a9['nodeType']||!(_0x27e0fb['contains']?_0x27e0fb['contains'](_0x2629a9):_0x1665cb['compareDocumentPosition']&&0x10&_0x1665cb['compareDocumentPosition'](_0x2629a9)));

}:function(_0x3ce374,_0x205939){
if(_0x205939){
for(;
_0x205939=_0x205939['parentNode'];
)if(_0x205939===_0x3ce374)return!0x0;

}return!0x1;

},_0x1c92a0=_0x2a45da?function(_0x126552,_0x616f08){
if(_0x126552===_0x616f08)return _0x438ad5=!0x0,0x0;
var _0x54de62=!_0x126552['compareDocumentPosition']-!_0x616f08['compareDocumentPosition'];
return _0x54de62?_0x54de62:(_0x54de62=(_0x126552['ownerDocument']||_0x126552)===(_0x616f08['ownerDocument']||_0x616f08)?_0x126552['compareDocumentPosition'](_0x616f08):0x1,0x1&_0x54de62||!_0x435c70['sortDetached']&&_0x616f08['compareDocumentPosition'](_0x126552)===_0x54de62?_0x126552===_0x35f0a0||_0x126552['ownerDocument']===_0x2d5b9b&&_0x2cc8e1(_0x2d5b9b,_0x126552)?-0x1:_0x616f08===_0x35f0a0||_0x616f08['ownerDocument']===_0x2d5b9b&&_0x2cc8e1(_0x2d5b9b,_0x616f08)?0x1:_0x355ac8?_0x1c6f55(_0x355ac8,_0x126552)-_0x1c6f55(_0x355ac8,_0x616f08):0x0:0x4&_0x54de62?-0x1:0x1);

}:function(_0x36aaf6,_0x260ccb){
if(_0x36aaf6===_0x260ccb)return _0x438ad5=!0x0,0x0;
var _0x509610,_0x54886e=0x0;
_0x509610=_0x36aaf6['parentNode'];
var _0xfc0539=_0x260ccb['parentNode'],_0x339bd8=[_0x36aaf6],_0x35d7f9=[_0x260ccb];
if(!_0x509610||!_0xfc0539)return _0x36aaf6===_0x35f0a0?-0x1:_0x260ccb===_0x35f0a0?0x1:_0x509610?-0x1:_0xfc0539?0x1:_0x355ac8?_0x1c6f55(_0x355ac8,_0x36aaf6)-_0x1c6f55(_0x355ac8,_0x260ccb):0x0;
if(_0x509610===_0xfc0539)return _0x160ec0(_0x36aaf6,_0x260ccb);
for(_0x509610=_0x36aaf6;
_0x509610=_0x509610['parentNode'];
)_0x339bd8['unshift'](_0x509610);
for(_0x509610=_0x260ccb;
_0x509610=_0x509610['parentNode'];
)_0x35d7f9['unshift'](_0x509610);
for(;
_0x339bd8[_0x54886e]===_0x35d7f9[_0x54886e];
)_0x54886e++;
return _0x54886e?_0x160ec0(_0x339bd8[_0x54886e],_0x35d7f9[_0x54886e]):_0x339bd8[_0x54886e]===_0x2d5b9b?-0x1:_0x35d7f9[_0x54886e]===_0x2d5b9b?0x1:0x0;

},_0x35f0a0):_0x35f0a0;

},_0x325eb5['matches']=function(_0x448a4c,_0x432505){
return _0x325eb5(_0x448a4c,null,null,_0x432505);

},_0x325eb5['matchesSelector']=function(_0x125865,_0x3be295){
if((_0x125865['ownerDocument']||_0x125865)!==_0x35f0a0&&_0x1e7175(_0x125865),_0x3be295=_0x3be295['replace'](_0x32f6b9,'=\x27$1\x27]'),_0x435c70['matchesSelector']&&_0x320957&&!_0x1dbfcd[_0x3be295+'\x20']&&(!_0x3afb44||!_0x3afb44['test'](_0x3be295))&&(!_0x2a4362||!_0x2a4362['test'](_0x3be295)))try{
var _0x1417ef=_0x437013['call'](_0x125865,_0x3be295);
if(_0x1417ef||_0x435c70['disconnectedMatch']||_0x125865['document']&&0xb!==_0x125865['document']['nodeType'])return _0x1417ef;

}catch(_0x35944b){

}return 0x0<_0x325eb5(_0x3be295,_0x35f0a0,null,[_0x125865])['length'];

},_0x325eb5['contains']=function(_0x6f6ba6,_0x11628e){
return(_0x6f6ba6['ownerDocument']||_0x6f6ba6)!==_0x35f0a0&&_0x1e7175(_0x6f6ba6),_0x2cc8e1(_0x6f6ba6,_0x11628e);

},_0x325eb5['attr']=function(_0xd792a2,_0xb934e9){
(_0xd792a2['ownerDocument']||_0xd792a2)!==_0x35f0a0&&_0x1e7175(_0xd792a2);
var _0x1cb5bb=_0x4b71e1['attrHandle'][_0xb934e9['toLowerCase']()],_0x1cb5bb=_0x1cb5bb&&_0x4615cf['call'](_0x4b71e1['attrHandle'],_0xb934e9['toLowerCase']())?_0x1cb5bb(_0xd792a2,_0xb934e9,!_0x320957):void 0x0;
return void 0x0!==_0x1cb5bb?_0x1cb5bb:_0x435c70['attributes']||!_0x320957?_0xd792a2['getAttribute'](_0xb934e9):(_0x1cb5bb=_0xd792a2['getAttributeNode'](_0xb934e9))&&_0x1cb5bb['specified']?_0x1cb5bb['value']:null;

},_0x325eb5['escape']=function(_0x2a4111){
return(_0x2a4111+'')['replace'](_0xf4b74f,_0x343dfe);

},_0x325eb5['error']=function(_0x2c7409){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x2c7409);

},_0x325eb5['uniqueSort']=function(_0x57ac81){
var _0x2d14a8,_0x3d873a=[],_0x2c46ae=0x0,_0x135071=0x0;
if(_0x438ad5=!_0x435c70['detectDuplicates'],_0x355ac8=!_0x435c70['sortStable']&&_0x57ac81['slice'](0x0),_0x57ac81['sort'](_0x1c92a0),_0x438ad5){
for(;
_0x2d14a8=_0x57ac81[_0x135071++];
)_0x2d14a8===_0x57ac81[_0x135071]&&(_0x2c46ae=_0x3d873a['push'](_0x135071));
for(;
_0x2c46ae--;
)_0x57ac81['splice'](_0x3d873a[_0x2c46ae],0x1);

}return _0x355ac8=null,_0x57ac81;

},_0x436895=_0x325eb5['getText']=function(_0x3098ec){
var _0x3ce848,_0x5adad7='',_0x436735=0x0;
if(_0x3ce848=_0x3098ec['nodeType']){
if(0x1===_0x3ce848||0x9===_0x3ce848||0xb===_0x3ce848){
if('string'==typeof _0x3098ec['textContent'])return _0x3098ec['textContent'];
for(_0x3098ec=_0x3098ec['firstChild'];
_0x3098ec;
_0x3098ec=_0x3098ec['nextSibling'])_0x5adad7+=_0x436895(_0x3098ec);

}else{
if(0x3===_0x3ce848||0x4===_0x3ce848)return _0x3098ec['nodeValue'];

}
}else{
for(;
_0x3ce848=_0x3098ec[_0x436735++];
)_0x5adad7+=_0x436895(_0x3ce848);

}return _0x5adad7;

},_0x4b71e1=_0x325eb5['selectors']={
'cacheLength':0x32,'createPseudo':_0x5854a9,'match':_0x4acc2d,'attrHandle':{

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
'ATTR':function(_0xab3b7e){
return _0xab3b7e[0x1]=_0xab3b7e[0x1]['replace'](_0x5518cc,_0x445e9f),_0xab3b7e[0x3]=(_0xab3b7e[0x3]||_0xab3b7e[0x4]||_0xab3b7e[0x5]||'')['replace'](_0x5518cc,_0x445e9f),'~='===_0xab3b7e[0x2]&&(_0xab3b7e[0x3]='\x20'+_0xab3b7e[0x3]+'\x20'),_0xab3b7e['slice'](0x0,0x4);

},'CHILD':function(_0x1332f3){
return _0x1332f3[0x1]=_0x1332f3[0x1]['toLowerCase'](),'nth'===_0x1332f3[0x1]['slice'](0x0,0x3)?(_0x1332f3[0x3]||_0x325eb5['error'](_0x1332f3[0x0]),_0x1332f3[0x4]=+(_0x1332f3[0x4]?_0x1332f3[0x5]+(_0x1332f3[0x6]||0x1):0x2*('even'===_0x1332f3[0x3]||'odd'===_0x1332f3[0x3])),_0x1332f3[0x5]=+(_0x1332f3[0x7]+_0x1332f3[0x8]||'odd'===_0x1332f3[0x3])):_0x1332f3[0x3]&&_0x325eb5['error'](_0x1332f3[0x0]),_0x1332f3;

},'PSEUDO':function(_0x30b54d){
var _0x21e87e,_0x2e9816=!_0x30b54d[0x6]&&_0x30b54d[0x2];
return _0x4acc2d['CHILD']['test'](_0x30b54d[0x0])?null:(_0x30b54d[0x3]?_0x30b54d[0x2]=_0x30b54d[0x4]||_0x30b54d[0x5]||'':_0x2e9816&&_0x58d695['test'](_0x2e9816)&&(_0x21e87e=_0x37eb3b(_0x2e9816,!0x0))&&(_0x21e87e=_0x2e9816['indexOf'](')',_0x2e9816['length']-_0x21e87e)-_0x2e9816['length'])&&(_0x30b54d[0x0]=_0x30b54d[0x0]['slice'](0x0,_0x21e87e),_0x30b54d[0x2]=_0x2e9816['slice'](0x0,_0x21e87e)),_0x30b54d['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x457a6b){
var _0x232fea=_0x457a6b['replace'](_0x5518cc,_0x445e9f)['toLowerCase']();
return'*'===_0x457a6b?function(){
return!0x0;

}:function(_0x2b8fdc){
return _0x2b8fdc['nodeName']&&_0x2b8fdc['nodeName']['toLowerCase']()===_0x232fea;

};

},'CLASS':function(_0x35c839){
var _0x4d38bb=_0x338c93[_0x35c839+'\x20'];
return _0x4d38bb||(_0x4d38bb=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x35c839+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x338c93(_0x35c839,function(_0x388726){
return _0x4d38bb['test']('string'==typeof _0x388726['className']&&_0x388726['className']||'undefined'!=typeof _0x388726['getAttribute']&&_0x388726['getAttribute']('class')||'');

});

},'ATTR':function(_0x4bca1b,_0x5305e8,_0x187c4a){
return function(_0x4c52ba){
return _0x4c52ba=_0x325eb5['attr'](_0x4c52ba,_0x4bca1b),null==_0x4c52ba?'!='===_0x5305e8:!_0x5305e8||(_0x4c52ba+='','='===_0x5305e8?_0x4c52ba===_0x187c4a:'!='===_0x5305e8?_0x4c52ba!==_0x187c4a:'^='===_0x5305e8?_0x187c4a&&0x0===_0x4c52ba['indexOf'](_0x187c4a):'*='===_0x5305e8?_0x187c4a&&-0x1<_0x4c52ba['indexOf'](_0x187c4a):'$='===_0x5305e8?_0x187c4a&&_0x4c52ba['slice'](-_0x187c4a['length'])===_0x187c4a:'~='===_0x5305e8?-0x1<('\x20'+_0x4c52ba['replace'](_0x112093,'\x20')+'\x20')['indexOf'](_0x187c4a):'|='===_0x5305e8&&(_0x4c52ba===_0x187c4a||_0x4c52ba['slice'](0x0,_0x187c4a['length']+0x1)===_0x187c4a+'-'));

};

},'CHILD':function(_0x1653f5,_0xa58a2f,_0x422840,_0x12358a,_0x3642d0){
var _0xdb00bc='nth'!==_0x1653f5['slice'](0x0,0x3),_0x2d58b0='last'!==_0x1653f5['slice'](-0x4),_0x2a5113='of-type'===_0xa58a2f;
return 0x1===_0x12358a&&0x0===_0x3642d0?function(_0x47c3c3){
return!!_0x47c3c3['parentNode'];

}:function(_0x15a3e4,_0x205130,_0x1e4e80){
var _0x178d6f,_0x35685d,_0x4526d7,_0x2cf5e3,_0x2f23db,_0x151230;
_0x205130=_0xdb00bc!==_0x2d58b0?'nextSibling':'previousSibling';
var _0x55db28=_0x15a3e4['parentNode'],_0x14056e=_0x2a5113&&_0x15a3e4['nodeName']['toLowerCase']();
_0x1e4e80=!_0x1e4e80&&!_0x2a5113;
var _0x2948e7=!0x1;
if(_0x55db28){
if(_0xdb00bc){
for(;
_0x205130;
){
for(_0x2cf5e3=_0x15a3e4;
_0x2cf5e3=_0x2cf5e3[_0x205130];
)if(_0x2a5113?_0x2cf5e3['nodeName']['toLowerCase']()===_0x14056e:0x1===_0x2cf5e3['nodeType'])return!0x1;
_0x151230=_0x205130='only'===_0x1653f5&&!_0x151230&&'nextSibling';

}return!0x0;

}if(_0x151230=[_0x2d58b0?_0x55db28['firstChild']:_0x55db28['lastChild']],_0x2d58b0&&_0x1e4e80){
_0x2cf5e3=_0x55db28,_0x4526d7=_0x2cf5e3[_0x4e1cb0]||(_0x2cf5e3[_0x4e1cb0]={

}),_0x35685d=_0x4526d7[_0x2cf5e3['uniqueID']]||(_0x4526d7[_0x2cf5e3['uniqueID']]={

}),_0x178d6f=_0x35685d[_0x1653f5]||[],_0x2948e7=(_0x2f23db=_0x178d6f[0x0]===_0x542bf5&&_0x178d6f[0x1])&&_0x178d6f[0x2];
for(_0x2cf5e3=_0x2f23db&&_0x55db28['childNodes'][_0x2f23db];
_0x2cf5e3=++_0x2f23db&&_0x2cf5e3&&_0x2cf5e3[_0x205130]||(_0x2948e7=_0x2f23db=0x0)||_0x151230['pop']();
)if(0x1===_0x2cf5e3['nodeType']&&++_0x2948e7&&_0x2cf5e3===_0x15a3e4){
_0x35685d[_0x1653f5]=[_0x542bf5,_0x2f23db,_0x2948e7];
break;

}
}else{
if(_0x1e4e80&&(_0x2cf5e3=_0x15a3e4,_0x4526d7=_0x2cf5e3[_0x4e1cb0]||(_0x2cf5e3[_0x4e1cb0]={

}),_0x35685d=_0x4526d7[_0x2cf5e3['uniqueID']]||(_0x4526d7[_0x2cf5e3['uniqueID']]={

}),_0x178d6f=_0x35685d[_0x1653f5]||[],_0x2f23db=_0x178d6f[0x0]===_0x542bf5&&_0x178d6f[0x1],_0x2948e7=_0x2f23db),!0x1===_0x2948e7){
for(;
(_0x2cf5e3=++_0x2f23db&&_0x2cf5e3&&_0x2cf5e3[_0x205130]||(_0x2948e7=_0x2f23db=0x0)||_0x151230['pop']())&&(!(_0x2a5113?_0x2cf5e3['nodeName']['toLowerCase']()===_0x14056e:0x1===_0x2cf5e3['nodeType'])||!++_0x2948e7||!(_0x1e4e80&&(_0x4526d7=_0x2cf5e3[_0x4e1cb0]||(_0x2cf5e3[_0x4e1cb0]={

}),_0x35685d=_0x4526d7[_0x2cf5e3['uniqueID']]||(_0x4526d7[_0x2cf5e3['uniqueID']]={

}),_0x35685d[_0x1653f5]=[_0x542bf5,_0x2948e7]),_0x2cf5e3===_0x15a3e4));
);

}
}return _0x2948e7-=_0x3642d0,_0x2948e7===_0x12358a||0x0===_0x2948e7%_0x12358a&&0x0<=_0x2948e7/_0x12358a;

}
};

},'PSEUDO':function(_0x2530c9,_0x5eac76){
var _0x30ae23,_0x23fbf0=_0x4b71e1['pseudos'][_0x2530c9]||_0x4b71e1['setFilters'][_0x2530c9['toLowerCase']()]||_0x325eb5['error']('unsupported\x20pseudo:\x20'+_0x2530c9);
return _0x23fbf0[_0x4e1cb0]?_0x23fbf0(_0x5eac76):0x1<_0x23fbf0['length']?(_0x30ae23=[_0x2530c9,_0x2530c9,'',_0x5eac76],_0x4b71e1['setFilters']['hasOwnProperty'](_0x2530c9['toLowerCase']())?_0x5854a9(function(_0x4777ee,_0x46a1e1){
for(var _0x1d5204,_0x8559aa=_0x23fbf0(_0x4777ee,_0x5eac76),_0x1bd507=_0x8559aa['length'];
_0x1bd507--;
)_0x1d5204=_0x1c6f55(_0x4777ee,_0x8559aa[_0x1bd507]),_0x4777ee[_0x1d5204]=!(_0x46a1e1[_0x1d5204]=_0x8559aa[_0x1bd507]);

}):function(_0x87a0a0){
return _0x23fbf0(_0x87a0a0,0x0,_0x30ae23);

}):_0x23fbf0;

}
},'pseudos':{
'not':_0x5854a9(function(_0x5164ec){
var _0x218cfd=[],_0x4bf6fd=[],_0x5472d2=_0x3193ff(_0x5164ec['replace'](_0x1d4f56,'$1'));
return _0x5472d2[_0x4e1cb0]?_0x5854a9(function(_0x42067b,_0x583f47,_0x1e0b74,_0x444353){
var _0x33bdfc;
_0x1e0b74=_0x5472d2(_0x42067b,null,_0x444353,[]);
for(_0x444353=_0x42067b['length'];
_0x444353--;
)(_0x33bdfc=_0x1e0b74[_0x444353])&&(_0x42067b[_0x444353]=!(_0x583f47[_0x444353]=_0x33bdfc));

}):function(_0x2d2af3,_0x5f310c,_0x18b541){
return _0x218cfd[0x0]=_0x2d2af3,_0x5472d2(_0x218cfd,null,_0x18b541,_0x4bf6fd),_0x218cfd[0x0]=null,!_0x4bf6fd['pop']();

};

}),'has':_0x5854a9(function(_0x5386a7){
return function(_0x51a19a){
return 0x0<_0x325eb5(_0x5386a7,_0x51a19a)['length'];

};

}),'contains':_0x5854a9(function(_0xa6ffdb){
return _0xa6ffdb=_0xa6ffdb['replace'](_0x5518cc,_0x445e9f),function(_0x3b76f8){
return-0x1<(_0x3b76f8['textContent']||_0x3b76f8['innerText']||_0x436895(_0x3b76f8))['indexOf'](_0xa6ffdb);

};

}),'lang':_0x5854a9(function(_0x49a98a){
return _0x21c807['test'](_0x49a98a||'')||_0x325eb5['error']('unsupported\x20lang:\x20'+_0x49a98a),_0x49a98a=_0x49a98a['replace'](_0x5518cc,_0x445e9f)['toLowerCase'](),function(_0x4b4bdd){
var _0x55af6b;
do if(_0x55af6b=_0x320957?_0x4b4bdd['lang']:_0x4b4bdd['getAttribute']('xml:lang')||_0x4b4bdd['getAttribute']('lang'))return _0x55af6b=_0x55af6b['toLowerCase'](),_0x55af6b===_0x49a98a||0x0===_0x55af6b['indexOf'](_0x49a98a+'-');
while((_0x4b4bdd=_0x4b4bdd['parentNode'])&&0x1===_0x4b4bdd['nodeType']);
return!0x1;

};

}),'target':function(_0x32451b){
var _0x1c8016=_0x39920b['location']&&_0x39920b['location']['hash'];
return _0x1c8016&&_0x1c8016['slice'](0x1)===_0x32451b['id'];

},'root':function(_0x4b69e0){
return _0x4b69e0===_0x4a0748;

},'focus':function(_0x1aa042){
return _0x1aa042===_0x35f0a0['activeElement']&&(!_0x35f0a0['hasFocus']||_0x35f0a0['hasFocus']())&&!(!_0x1aa042['type']&&!_0x1aa042['href']&&!~_0x1aa042['tabIndex']);

},'enabled':_0x439234(!0x1),'disabled':_0x439234(!0x0),'checked':function(_0x1ee5c4){
var _0x61f70=_0x1ee5c4['nodeName']['toLowerCase']();
return'input'===_0x61f70&&!!_0x1ee5c4['checked']||'option'===_0x61f70&&!!_0x1ee5c4['selected'];

},'selected':function(_0x501683){
return _0x501683['parentNode']&&_0x501683['parentNode']['selectedIndex'],!0x0===_0x501683['selected'];

},'empty':function(_0x2229da){
for(_0x2229da=_0x2229da['firstChild'];
_0x2229da;
_0x2229da=_0x2229da['nextSibling'])if(0x6>_0x2229da['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0xbcdfbe){
return!_0x4b71e1['pseudos']['empty'](_0xbcdfbe);

},'header':function(_0x3abcbb){
return _0x30d7a8['test'](_0x3abcbb['nodeName']);

},'input':function(_0x2a5f7c){
return _0x37304a['test'](_0x2a5f7c['nodeName']);

},'button':function(_0x285cf4){
var _0x1d81ee=_0x285cf4['nodeName']['toLowerCase']();
return'input'===_0x1d81ee&&'button'===_0x285cf4['type']||'button'===_0x1d81ee;

},'text':function(_0x2e966c){
var _0x9424ab;
return'input'===_0x2e966c['nodeName']['toLowerCase']()&&'text'===_0x2e966c['type']&&(null==(_0x9424ab=_0x2e966c['getAttribute']('type'))||'text'===_0x9424ab['toLowerCase']());

},'first':_0x4c0206(function(){
return[0x0];

}),'last':_0x4c0206(function(_0x5ef275,_0x310630){
return[_0x310630-0x1];

}),'eq':_0x4c0206(function(_0x1f5041,_0x5f7858,_0x351890){
return[0x0>_0x351890?_0x351890+_0x5f7858:_0x351890];

}),'even':_0x4c0206(function(_0x153fc8,_0x318a26){
for(var _0x455232=0x0;
_0x455232<_0x318a26;
_0x455232+=0x2)_0x153fc8['push'](_0x455232);
return _0x153fc8;

}),'odd':_0x4c0206(function(_0x5068e4,_0x386f21){
for(var _0x546039=0x1;
_0x546039<_0x386f21;
_0x546039+=0x2)_0x5068e4['push'](_0x546039);
return _0x5068e4;

}),'lt':_0x4c0206(function(_0x1d7a36,_0x33d7ca,_0x2c2cef){
for(_0x33d7ca=0x0>_0x2c2cef?_0x2c2cef+_0x33d7ca:_0x2c2cef;
0x0<=--_0x33d7ca;
)_0x1d7a36['push'](_0x33d7ca);
return _0x1d7a36;

}),'gt':_0x4c0206(function(_0x51177f,_0x32b8dd,_0x404523){
for(_0x404523=0x0>_0x404523?_0x404523+_0x32b8dd:_0x404523;
++_0x404523<_0x32b8dd;
)_0x51177f['push'](_0x404523);
return _0x51177f;

})
}
},_0x4b71e1['pseudos']['nth']=_0x4b71e1['pseudos']['eq'];
for(_0x4fc837 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x4b71e1['pseudos'][_0x4fc837]=_0x359dc1(_0x4fc837);
for(_0x4fc837 in{
'submit':!0x0,'reset':!0x0
})_0x4b71e1['pseudos'][_0x4fc837]=_0x2442c4(_0x4fc837);
_0x216c18['prototype']=_0x4b71e1['filters']=_0x4b71e1['pseudos'],_0x4b71e1['setFilters']=new _0x216c18(),_0x37eb3b=_0x325eb5['tokenize']=function(_0x4a0573,_0x516cd7){
var _0x3118db,_0x50d4bd,_0x5896bd,_0x208a83,_0x16b2da,_0x3a95b8,_0x1a5066;
if(_0x16b2da=_0x2b50d5[_0x4a0573+'\x20'])return _0x516cd7?0x0:_0x16b2da['slice'](0x0);
_0x16b2da=_0x4a0573,_0x3a95b8=[];
for(_0x1a5066=_0x4b71e1['preFilter'];
_0x16b2da;
){
_0x3118db&&!(_0x50d4bd=_0x506114['exec'](_0x16b2da))||(_0x50d4bd&&(_0x16b2da=_0x16b2da['slice'](_0x50d4bd[0x0]['length'])||_0x16b2da),_0x3a95b8['push'](_0x5896bd=[])),_0x3118db=!0x1,(_0x50d4bd=_0x44b9a8['exec'](_0x16b2da))&&(_0x3118db=_0x50d4bd['shift'](),_0x5896bd['push']({
'value':_0x3118db,'type':_0x50d4bd[0x0]['replace'](_0x1d4f56,'\x20')
}),_0x16b2da=_0x16b2da['slice'](_0x3118db['length']));
for(_0x208a83 in _0x4b71e1['filter'])!(_0x50d4bd=_0x4acc2d[_0x208a83]['exec'](_0x16b2da))||_0x1a5066[_0x208a83]&&!(_0x50d4bd=_0x1a5066[_0x208a83](_0x50d4bd))||(_0x3118db=_0x50d4bd['shift'](),_0x5896bd['push']({
'value':_0x3118db,'type':_0x208a83,'matches':_0x50d4bd
}),_0x16b2da=_0x16b2da['slice'](_0x3118db['length']));
if(!_0x3118db)break;

}return _0x516cd7?_0x16b2da['length']:_0x16b2da?_0x325eb5['error'](_0x4a0573):_0x2b50d5(_0x4a0573,_0x3a95b8)['slice'](0x0);

},_0x51022b=(_0x3193ff=_0x325eb5['compile']=function(_0x427b32,_0x52cd1c){
var _0x2dada5,_0x50ca3b=[],_0x1a081b=[],_0x101f5e=_0x1dbfcd[_0x427b32+'\x20'];
if(!_0x101f5e){
_0x52cd1c||(_0x52cd1c=_0x37eb3b(_0x427b32));
for(_0x2dada5=_0x52cd1c['length'];
_0x2dada5--;
)_0x101f5e=_0x6268b6(_0x52cd1c[_0x2dada5]),_0x101f5e[_0x4e1cb0]?_0x50ca3b['push'](_0x101f5e):_0x1a081b['push'](_0x101f5e);
_0x2dada5=_0x1dbfcd;
var _0x122c9d=0x0<_0x50ca3b['length'],_0x1137f7=0x0<_0x1a081b['length'],_0x101f5e=function(_0x364e70,_0x838cc1,_0x226157,_0x3b5f15,_0x21ac8b){
var _0x6bce11,_0x5de36e,_0x2e3db,_0x4f1848=0x0,_0x2391b4='0',_0x49a1ae=_0x364e70&&[],_0x34f969=[],_0x52ce2a=_0x31fe78,_0x115658=_0x364e70||_0x1137f7&&_0x4b71e1['find']['TAG']('*',_0x21ac8b),_0x1f2456=_0x542bf5+=null==_0x52ce2a?0x1:Math['random']()||0.1,_0xd19479=_0x115658['length'];
for(_0x21ac8b&&(_0x31fe78=_0x838cc1===_0x35f0a0||_0x838cc1||_0x21ac8b);
_0x2391b4!==_0xd19479&&null!=(_0x6bce11=_0x115658[_0x2391b4]);
_0x2391b4++){
if(_0x1137f7&&_0x6bce11){
_0x5de36e=0x0;
for(_0x838cc1||_0x6bce11['ownerDocument']===_0x35f0a0||(_0x1e7175(_0x6bce11),_0x226157=!_0x320957);
_0x2e3db=_0x1a081b[_0x5de36e++];
)if(_0x2e3db(_0x6bce11,_0x838cc1||_0x35f0a0,_0x226157)){
_0x3b5f15['push'](_0x6bce11);
break;

}_0x21ac8b&&(_0x542bf5=_0x1f2456);

}_0x122c9d&&((_0x6bce11=!_0x2e3db&&_0x6bce11)&&_0x4f1848--,_0x364e70&&_0x49a1ae['push'](_0x6bce11));

}if(_0x4f1848+=_0x2391b4,_0x122c9d&&_0x2391b4!==_0x4f1848){
for(_0x5de36e=0x0;
_0x2e3db=_0x50ca3b[_0x5de36e++];
)_0x2e3db(_0x49a1ae,_0x34f969,_0x838cc1,_0x226157);
if(_0x364e70){
if(0x0<_0x4f1848){
for(;
_0x2391b4--;
)_0x49a1ae[_0x2391b4]||_0x34f969[_0x2391b4]||(_0x34f969[_0x2391b4]=_0x285afd['call'](_0x3b5f15));

}_0x34f969=_0x5218bd(_0x34f969);

}_0x55fd10['apply'](_0x3b5f15,_0x34f969),_0x21ac8b&&!_0x364e70&&0x0<_0x34f969['length']&&0x1<_0x4f1848+_0x50ca3b['length']&&_0x325eb5['uniqueSort'](_0x3b5f15);

}return _0x21ac8b&&(_0x542bf5=_0x1f2456,_0x31fe78=_0x52ce2a),_0x49a1ae;

},_0x101f5e=_0x122c9d?_0x5854a9(_0x101f5e):_0x101f5e,_0x101f5e=_0x2dada5(_0x427b32,_0x101f5e);
_0x101f5e['selector']=_0x427b32;

}return _0x101f5e;

},_0x42baf4=_0x325eb5['select']=function(_0x3ee5dc,_0x183af3,_0x4cb3ea,_0x179db0){
var _0x1b0235,_0x3e842d,_0x34a9c8,_0x4546e2,_0x2a9412,_0x1e42e0='function'==typeof _0x3ee5dc&&_0x3ee5dc,_0x2e3aa6=!_0x179db0&&_0x37eb3b(_0x3ee5dc=_0x1e42e0['selector']||_0x3ee5dc);
if(_0x4cb3ea=_0x4cb3ea||[],0x1===_0x2e3aa6['length']){
if(_0x3e842d=_0x2e3aa6[0x0]=_0x2e3aa6[0x0]['slice'](0x0),0x2<_0x3e842d['length']&&'ID'===(_0x34a9c8=_0x3e842d[0x0])['type']&&0x9===_0x183af3['nodeType']&&_0x320957&&_0x4b71e1['relative'][_0x3e842d[0x1]['type']]){
if(_0x183af3=(_0x4b71e1['find']['ID'](_0x34a9c8['matches'][0x0]['replace'](_0x5518cc,_0x445e9f),_0x183af3)||[])[0x0],!_0x183af3)return _0x4cb3ea;
_0x1e42e0&&(_0x183af3=_0x183af3['parentNode']),_0x3ee5dc=_0x3ee5dc['slice'](_0x3e842d['shift']()['value']['length']);

}for(_0x1b0235=_0x4acc2d['needsContext']['test'](_0x3ee5dc)?0x0:_0x3e842d['length'];
_0x1b0235--&&!(_0x34a9c8=_0x3e842d[_0x1b0235],_0x4b71e1['relative'][_0x4546e2=_0x34a9c8['type']]);
)if((_0x2a9412=_0x4b71e1['find'][_0x4546e2])&&(_0x179db0=_0x2a9412(_0x34a9c8['matches'][0x0]['replace'](_0x5518cc,_0x445e9f),_0xc831bf['test'](_0x3e842d[0x0]['type'])&&_0x3bbcbc(_0x183af3['parentNode'])||_0x183af3))){
if(_0x3e842d['splice'](_0x1b0235,0x1),_0x3ee5dc=_0x179db0['length']&&_0xd1dc62(_0x3e842d),!_0x3ee5dc)return _0x55fd10['apply'](_0x4cb3ea,_0x179db0),_0x4cb3ea;
break;

}
}return(_0x1e42e0||_0x3193ff(_0x3ee5dc,_0x2e3aa6))(_0x179db0,_0x183af3,!_0x320957,_0x4cb3ea,!_0x183af3||_0xc831bf['test'](_0x3ee5dc)&&_0x3bbcbc(_0x183af3['parentNode'])||_0x183af3),_0x4cb3ea;

},_0x435c70['sortStable']=_0x4e1cb0['split']('')['sort'](_0x1c92a0)['join']('')===_0x4e1cb0,_0x435c70['detectDuplicates']=!!_0x438ad5,_0x1e7175(),_0x435c70['sortDetached']=_0x1ee944(function(_0x25f23b){
return 0x1&_0x25f23b['compareDocumentPosition'](_0x35f0a0['createElement']('fieldset'));

}),_0x1ee944(function(_0x57c7fe){
return _0x57c7fe['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x57c7fe['firstChild']['getAttribute']('href');

})||_0x2447f4('type|href|height|width',function(_0x547f0,_0x478f6d,_0x429376){
if(!_0x429376)return _0x547f0['getAttribute'](_0x478f6d,'type'===_0x478f6d['toLowerCase']()?0x1:0x2);

}),_0x435c70['attributes']&&_0x1ee944(function(_0xa8bc15){
return _0xa8bc15['innerHTML']='<input/>',_0xa8bc15['firstChild']['setAttribute']('value',''),''===_0xa8bc15['firstChild']['getAttribute']('value');

})||_0x2447f4('value',function(_0x1e3c8f,_0x3e54bb,_0x60ef34){
if(!_0x60ef34&&'input'===_0x1e3c8f['nodeName']['toLowerCase']())return _0x1e3c8f['defaultValue'];

}),_0x1ee944(function(_0x7eeaf9){
return null==_0x7eeaf9['getAttribute']('disabled');

})||_0x2447f4('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x49d0b3,_0xf9b743,_0x23159e){
var _0x458119;
if(!_0x23159e)return!0x0===_0x49d0b3[_0xf9b743]?_0xf9b743['toLowerCase']():(_0x458119=_0x49d0b3['getAttributeNode'](_0xf9b743))&&_0x458119['specified']?_0x458119['value']:null;

}),_0x325eb5),_0x79c859['find']=_0x51022b,_0x79c859['expr']=_0x51022b['selectors'],_0x79c859['expr'][':']=_0x79c859['expr']['pseudos'],_0x79c859['uniqueSort']=_0x79c859['unique']=_0x51022b['uniqueSort'],_0x79c859['text']=_0x51022b['getText'],_0x79c859['isXMLDoc']=_0x51022b['isXML'],_0x79c859['contains']=_0x51022b['contains'],_0x79c859['escapeSelector']=_0x51022b['escape'];
var _0x51c693=function(_0xf4ed33,_0x286a54,_0x3cde1d){
for(var _0x1db889=[],_0x23ca87=void 0x0!==_0x3cde1d;
(_0xf4ed33=_0xf4ed33[_0x286a54])&&0x9!==_0xf4ed33['nodeType'];
)if(0x1===_0xf4ed33['nodeType']){
if(_0x23ca87&&_0x79c859(_0xf4ed33)['is'](_0x3cde1d))break;
_0x1db889['push'](_0xf4ed33);

}return _0x1db889;

},_0x2645a9=function(_0x505656,_0x33fa32){
for(var _0x263ef8=[];
_0x505656;
_0x505656=_0x505656['nextSibling'])0x1===_0x505656['nodeType']&&_0x505656!==_0x33fa32&&_0x263ef8['push'](_0x505656);
return _0x263ef8;

},_0x37cef8=_0x79c859['expr']['match']['needsContext'],_0xa01937=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x249e75=/^.[^:#\[\.,]*$/;
_0x79c859['filter']=function(_0x150825,_0x4bf2dc,_0x76e494){
var _0x549304=_0x4bf2dc[0x0];
return _0x76e494&&(_0x150825=':not('+_0x150825+')'),0x1===_0x4bf2dc['length']&&0x1===_0x549304['nodeType']?_0x79c859['find']['matchesSelector'](_0x549304,_0x150825)?[_0x549304]:[]:_0x79c859['find']['matches'](_0x150825,_0x79c859['grep'](_0x4bf2dc,function(_0x1a1f03){
return 0x1===_0x1a1f03['nodeType'];

}));

},_0x79c859['fn']['extend']({
'find':function(_0x224833){
var _0x39e5b3,_0x1a48fb,_0x252aba=this['length'],_0x1c1721=this;
if('string'!=typeof _0x224833)return this['pushStack'](_0x79c859(_0x224833)['filter'](function(){
for(_0x39e5b3=0x0;
_0x39e5b3<_0x252aba;
_0x39e5b3++)if(_0x79c859['contains'](_0x1c1721[_0x39e5b3],this))return!0x0;

}));
_0x1a48fb=this['pushStack']([]);
for(_0x39e5b3=0x0;
_0x39e5b3<_0x252aba;
_0x39e5b3++)_0x79c859['find'](_0x224833,_0x1c1721[_0x39e5b3],_0x1a48fb);
return 0x1<_0x252aba?_0x79c859['uniqueSort'](_0x1a48fb):_0x1a48fb;

},'filter':function(_0x4146b6){
return this['pushStack'](_0x5598c0(this,_0x4146b6||[],!0x1));

},'not':function(_0xeeb0f9){
return this['pushStack'](_0x5598c0(this,_0xeeb0f9||[],!0x0));

},'is':function(_0x4d6203){
return!!_0x5598c0(this,'string'==typeof _0x4d6203&&_0x37cef8['test'](_0x4d6203)?_0x79c859(_0x4d6203):_0x4d6203||[],!0x1)['length'];

}
});
var _0x2e55d6,_0x255825=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x79c859['fn']['init']=function(_0x23882a,_0x214280,_0x5e58eb){
var _0x4b46af,_0xdb148;
if(!_0x23882a)return this;
if(_0x5e58eb=_0x5e58eb||_0x2e55d6,'string'==typeof _0x23882a){
if(_0x4b46af='<'===_0x23882a[0x0]&&'>'===_0x23882a[_0x23882a['length']-0x1]&&0x3<=_0x23882a['length']?[null,_0x23882a,null]:_0x255825['exec'](_0x23882a),!_0x4b46af||!_0x4b46af[0x1]&&_0x214280)return!_0x214280||_0x214280['jquery']?(_0x214280||_0x5e58eb)['find'](_0x23882a):this['constructor'](_0x214280)['find'](_0x23882a);
if(_0x4b46af[0x1]){
if(_0x214280=_0x214280 instanceof _0x79c859?_0x214280[0x0]:_0x214280,_0x79c859['merge'](this,_0x79c859['parseHTML'](_0x4b46af[0x1],_0x214280&&_0x214280['nodeType']?_0x214280['ownerDocument']||_0x214280:_0x245dd1,!0x0)),_0xa01937['test'](_0x4b46af[0x1])&&_0x79c859['isPlainObject'](_0x214280)){
for(_0x4b46af in _0x214280)_0x79c859['isFunction'](this[_0x4b46af])?this[_0x4b46af](_0x214280[_0x4b46af]):this['attr'](_0x4b46af,_0x214280[_0x4b46af]);

}return this;

}return _0xdb148=_0x245dd1['getElementById'](_0x4b46af[0x2]),_0xdb148&&(this[0x0]=_0xdb148,this['length']=0x1),this;

}return _0x23882a['nodeType']?(this[0x0]=_0x23882a,this['length']=0x1,this):_0x79c859['isFunction'](_0x23882a)?void 0x0!==_0x5e58eb['ready']?_0x5e58eb['ready'](_0x23882a):_0x23882a(_0x79c859):_0x79c859['makeArray'](_0x23882a,this);

})['prototype']=_0x79c859['fn'],_0x2e55d6=_0x79c859(_0x245dd1);
var _0x19468c=/^(?:parents|prev(?:Until|All))/,_0x410fa6={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x79c859['fn']['extend']({
'has':function(_0x4c53ed){
var _0x477ee6=_0x79c859(_0x4c53ed,this),_0x19a125=_0x477ee6['length'];
return this['filter'](function(){
for(var _0x284641=0x0;
_0x284641<_0x19a125;
_0x284641++)if(_0x79c859['contains'](this,_0x477ee6[_0x284641]))return!0x0;

});

},'closest':function(_0x4f6f33,_0x10bf96){
var _0x53eafe,_0x49fca7=0x0,_0x20c8da=this['length'],_0x599326=[],_0x420954='string'!=typeof _0x4f6f33&&_0x79c859(_0x4f6f33);
if(!_0x37cef8['test'](_0x4f6f33)){
for(;
_0x49fca7<_0x20c8da;
_0x49fca7++)for(_0x53eafe=this[_0x49fca7];
_0x53eafe&&_0x53eafe!==_0x10bf96;
_0x53eafe=_0x53eafe['parentNode'])if(0xb>_0x53eafe['nodeType']&&(_0x420954?-0x1<_0x420954['index'](_0x53eafe):0x1===_0x53eafe['nodeType']&&_0x79c859['find']['matchesSelector'](_0x53eafe,_0x4f6f33))){
_0x599326['push'](_0x53eafe);
break;

}
}return this['pushStack'](0x1<_0x599326['length']?_0x79c859['uniqueSort'](_0x599326):_0x599326);

},'index':function(_0x57c6d0){
return _0x57c6d0?'string'==typeof _0x57c6d0?_0xf0d29e['call'](_0x79c859(_0x57c6d0),this[0x0]):_0xf0d29e['call'](this,_0x57c6d0['jquery']?_0x57c6d0[0x0]:_0x57c6d0):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x45a74f,_0x41df3b){
return this['pushStack'](_0x79c859['uniqueSort'](_0x79c859['merge'](this['get'](),_0x79c859(_0x45a74f,_0x41df3b))));

},'addBack':function(_0x3fc8d0){
return this['add'](null==_0x3fc8d0?this['prevObject']:this['prevObject']['filter'](_0x3fc8d0));

}
}),_0x79c859['each']({
'parent':function(_0x32b683){
return(_0x32b683=_0x32b683['parentNode'])&&0xb!==_0x32b683['nodeType']?_0x32b683:null;

},'parents':function(_0x2844c7){
return _0x51c693(_0x2844c7,'parentNode');

},'parentsUntil':function(_0x59358b,_0x30c8b9,_0x19e336){
return _0x51c693(_0x59358b,'parentNode',_0x19e336);

},'next':function(_0x57822e){
return _0x2ee12d(_0x57822e,'nextSibling');

},'prev':function(_0x48ed74){
return _0x2ee12d(_0x48ed74,'previousSibling');

},'nextAll':function(_0x433abf){
return _0x51c693(_0x433abf,'nextSibling');

},'prevAll':function(_0x3ea822){
return _0x51c693(_0x3ea822,'previousSibling');

},'nextUntil':function(_0x9e3a72,_0x24f514,_0x565d08){
return _0x51c693(_0x9e3a72,'nextSibling',_0x565d08);

},'prevUntil':function(_0x37c4de,_0x1db80d,_0x131c74){
return _0x51c693(_0x37c4de,'previousSibling',_0x131c74);

},'siblings':function(_0x4c7eb5){
return _0x2645a9((_0x4c7eb5['parentNode']||{

})['firstChild'],_0x4c7eb5);

},'children':function(_0x426347){
return _0x2645a9(_0x426347['firstChild']);

},'contents':function(_0x8c69a){
return _0x215380(_0x8c69a,'iframe')?_0x8c69a['contentDocument']:(_0x215380(_0x8c69a,'template')&&(_0x8c69a=_0x8c69a['content']||_0x8c69a),_0x79c859['merge']([],_0x8c69a['childNodes']));

}
},function(_0x39553c,_0x549f24){
_0x79c859['fn'][_0x39553c]=function(_0x18bc83,_0x54dd31){
var _0x114991=_0x79c859['map'](this,_0x549f24,_0x18bc83);
return'Until'!==_0x39553c['slice'](-0x5)&&(_0x54dd31=_0x18bc83),_0x54dd31&&'string'==typeof _0x54dd31&&(_0x114991=_0x79c859['filter'](_0x54dd31,_0x114991)),0x1<this['length']&&(_0x410fa6[_0x39553c]||_0x79c859['uniqueSort'](_0x114991),_0x19468c['test'](_0x39553c)&&_0x114991['reverse']()),this['pushStack'](_0x114991);

};

});
var _0x395ce7=/[^\x20\t\r\n\f]+/g;
_0x79c859['Callbacks']=function(_0x283ecc){
var _0x23df91;
if('string'==typeof _0x283ecc){
var _0x33360b={

};
_0x23df91=(_0x79c859['each'](_0x283ecc['match'](_0x395ce7)||[],function(_0x371f51,_0x2e1f42){
_0x33360b[_0x2e1f42]=!0x0;

}),_0x33360b);

}else _0x23df91=_0x79c859['extend']({

},_0x283ecc);
_0x283ecc=_0x23df91;
var _0x5c6e23,_0x5ec498,_0x166165,_0x5c6619,_0x1f5182=[],_0x362c7b=[],_0x32f9df=-0x1,_0x3a41dd=function(){
_0x5c6619=_0x5c6619||_0x283ecc['once'];
for(_0x166165=_0x5c6e23=!0x0;
_0x362c7b['length'];
_0x32f9df=-0x1)for(_0x5ec498=_0x362c7b['shift']();
++_0x32f9df<_0x1f5182['length'];
)!0x1===_0x1f5182[_0x32f9df]['apply'](_0x5ec498[0x0],_0x5ec498[0x1])&&_0x283ecc['stopOnFalse']&&(_0x32f9df=_0x1f5182['length'],_0x5ec498=!0x1);
_0x283ecc['memory']||(_0x5ec498=!0x1),_0x5c6e23=!0x1,_0x5c6619&&(_0x1f5182=_0x5ec498?[]:'');

},_0x130ee1={
'add':function(){
return _0x1f5182&&(_0x5ec498&&!_0x5c6e23&&(_0x32f9df=_0x1f5182['length']-0x1,_0x362c7b['push'](_0x5ec498)),function _0x355275(_0x271eba){
_0x79c859['each'](_0x271eba,function(_0xdd5196,_0x2b4069){
_0x79c859['isFunction'](_0x2b4069)?_0x283ecc['unique']&&_0x130ee1['has'](_0x2b4069)||_0x1f5182['push'](_0x2b4069):_0x2b4069&&_0x2b4069['length']&&'string'!==_0x79c859['type'](_0x2b4069)&&_0x355275(_0x2b4069);

});

}(arguments),_0x5ec498&&!_0x5c6e23&&_0x3a41dd()),this;

},'remove':function(){
return _0x79c859['each'](arguments,function(_0x5177c6,_0x51f21e){
for(var _0x1bd4aa;
-0x1<(_0x1bd4aa=_0x79c859['inArray'](_0x51f21e,_0x1f5182,_0x1bd4aa));
)_0x1f5182['splice'](_0x1bd4aa,0x1),_0x1bd4aa<=_0x32f9df&&_0x32f9df--;

}),this;

},'has':function(_0x1d5ecb){
return _0x1d5ecb?-0x1<_0x79c859['inArray'](_0x1d5ecb,_0x1f5182):0x0<_0x1f5182['length'];

},'empty':function(){
return _0x1f5182&&(_0x1f5182=[]),this;

},'disable':function(){
return _0x5c6619=_0x362c7b=[],_0x1f5182=_0x5ec498='',this;

},'disabled':function(){
return!_0x1f5182;

},'lock':function(){
return _0x5c6619=_0x362c7b=[],_0x5ec498||_0x5c6e23||(_0x1f5182=_0x5ec498=''),this;

},'locked':function(){
return!!_0x5c6619;

},'fireWith':function(_0x1e5af1,_0x3f7421){
return _0x5c6619||(_0x3f7421=_0x3f7421||[],_0x3f7421=[_0x1e5af1,_0x3f7421['slice']?_0x3f7421['slice']():_0x3f7421],_0x362c7b['push'](_0x3f7421),_0x5c6e23||_0x3a41dd()),this;

},'fire':function(){
return _0x130ee1['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x166165;

}
};
return _0x130ee1;

},_0x79c859['extend']({
'Deferred':function(_0x228bd4){
var _0x210715=[['notify','progress',_0x79c859['Callbacks']('memory'),_0x79c859['Callbacks']('memory'),0x2],['resolve','done',_0x79c859['Callbacks']('once\x20memory'),_0x79c859['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x79c859['Callbacks']('once\x20memory'),_0x79c859['Callbacks']('once\x20memory'),0x1,'rejected']],_0x21e9fb='pending',_0x3e585e={
'state':function(){
return _0x21e9fb;

},'always':function(){
return _0x19edf7['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x16dc11){
return _0x3e585e['then'](null,_0x16dc11);

},'pipe':function(){
var _0x133f6d=arguments;
return _0x79c859['Deferred'](function(_0x430258){
_0x79c859['each'](_0x210715,function(_0xed13bc,_0x228523){
var _0x35f87a=_0x79c859['isFunction'](_0x133f6d[_0x228523[0x4]])&&_0x133f6d[_0x228523[0x4]];
_0x19edf7[_0x228523[0x1]](function(){
var _0x126463=_0x35f87a&&_0x35f87a['apply'](this,arguments);
_0x126463&&_0x79c859['isFunction'](_0x126463['promise'])?_0x126463['promise']()['progress'](_0x430258['notify'])['done'](_0x430258['resolve'])['fail'](_0x430258['reject']):_0x430258[_0x228523[0x0]+'With'](this,_0x35f87a?[_0x126463]:arguments);

});

}),_0x133f6d=null;

})['promise']();

},'then':function(_0x15e0e3,_0x127312,_0xe70b2c){
function _0x2256b1(_0x17e383,_0x318348,_0x1536ad,_0x384d1d){
return function(){
var _0x281ad1=this,_0x2e7eb6=arguments,_0x17600d=function(){
var _0x4cfef9,_0x50e79d;
if(!(_0x17e383<_0xf52c55)){
if(_0x4cfef9=_0x1536ad['apply'](_0x281ad1,_0x2e7eb6),_0x4cfef9===_0x318348['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x50e79d=_0x4cfef9&&('object'==typeof _0x4cfef9||'function'==typeof _0x4cfef9)&&_0x4cfef9['then'],_0x79c859['isFunction'](_0x50e79d)?_0x384d1d?_0x50e79d['call'](_0x4cfef9,_0x2256b1(_0xf52c55,_0x318348,_0x1dfe9c,_0x384d1d),_0x2256b1(_0xf52c55,_0x318348,_0x5b906,_0x384d1d)):(_0xf52c55++,_0x50e79d['call'](_0x4cfef9,_0x2256b1(_0xf52c55,_0x318348,_0x1dfe9c,_0x384d1d),_0x2256b1(_0xf52c55,_0x318348,_0x5b906,_0x384d1d),_0x2256b1(_0xf52c55,_0x318348,_0x1dfe9c,_0x318348['notifyWith']))):(_0x1536ad!==_0x1dfe9c&&(_0x281ad1=void 0x0,_0x2e7eb6=[_0x4cfef9]),(_0x384d1d||_0x318348['resolveWith'])(_0x281ad1,_0x2e7eb6));

}
},_0x57a129=_0x384d1d?_0x17600d:function(){
try{
_0x17600d();

}catch(_0x4d2fd7){
_0x79c859['Deferred']['exceptionHook']&&_0x79c859['Deferred']['exceptionHook'](_0x4d2fd7,_0x57a129['stackTrace']),_0x17e383+0x1>=_0xf52c55&&(_0x1536ad!==_0x5b906&&(_0x281ad1=void 0x0,_0x2e7eb6=[_0x4d2fd7]),_0x318348['rejectWith'](_0x281ad1,_0x2e7eb6));

}
};
_0x17e383?_0x57a129():(_0x79c859['Deferred']['getStackHook']&&(_0x57a129['stackTrace']=_0x79c859['Deferred']['getStackHook']()),_0xe96316['setTimeout'](_0x57a129));

};

}var _0xf52c55=0x0;
return _0x79c859['Deferred'](function(_0x1bbee7){
_0x210715[0x0][0x3]['add'](_0x2256b1(0x0,_0x1bbee7,_0x79c859['isFunction'](_0xe70b2c)?_0xe70b2c:_0x1dfe9c,_0x1bbee7['notifyWith'])),_0x210715[0x1][0x3]['add'](_0x2256b1(0x0,_0x1bbee7,_0x79c859['isFunction'](_0x15e0e3)?_0x15e0e3:_0x1dfe9c)),_0x210715[0x2][0x3]['add'](_0x2256b1(0x0,_0x1bbee7,_0x79c859['isFunction'](_0x127312)?_0x127312:_0x5b906));

})['promise']();

},'promise':function(_0x30df15){
return null!=_0x30df15?_0x79c859['extend'](_0x30df15,_0x3e585e):_0x3e585e;

}
},_0x19edf7={

};
return _0x79c859['each'](_0x210715,function(_0x640fed,_0x33e98e){
var _0x40b9d5=_0x33e98e[0x2],_0x4d0981=_0x33e98e[0x5];
_0x3e585e[_0x33e98e[0x1]]=_0x40b9d5['add'],_0x4d0981&&_0x40b9d5['add'](function(){
_0x21e9fb=_0x4d0981;

},_0x210715[0x3-_0x640fed][0x2]['disable'],_0x210715[0x0][0x2]['lock']),_0x40b9d5['add'](_0x33e98e[0x3]['fire']),_0x19edf7[_0x33e98e[0x0]]=function(){
return _0x19edf7[_0x33e98e[0x0]+'With'](this===_0x19edf7?void 0x0:this,arguments),this;

},_0x19edf7[_0x33e98e[0x0]+'With']=_0x40b9d5['fireWith'];

}),_0x3e585e['promise'](_0x19edf7),_0x228bd4&&_0x228bd4['call'](_0x19edf7,_0x19edf7),_0x19edf7;

},'when':function(_0x1d7b92){
var _0x583f94=arguments['length'],_0x2d1455=_0x583f94,_0x46846c=Array(_0x2d1455),_0x5c3ffd=_0x2128b3['call'](arguments),_0x5b05a2=_0x79c859['Deferred'](),_0x49443f=function(_0xf3160f){
return function(_0x1468f5){
_0x46846c[_0xf3160f]=this,_0x5c3ffd[_0xf3160f]=0x1<arguments['length']?_0x2128b3['call'](arguments):_0x1468f5,--_0x583f94||_0x5b05a2['resolveWith'](_0x46846c,_0x5c3ffd);

};

};
if(0x1>=_0x583f94&&(_0xdb16b(_0x1d7b92,_0x5b05a2['done'](_0x49443f(_0x2d1455))['resolve'],_0x5b05a2['reject'],!_0x583f94),'pending'===_0x5b05a2['state']()||_0x79c859['isFunction'](_0x5c3ffd[_0x2d1455]&&_0x5c3ffd[_0x2d1455]['then'])))return _0x5b05a2['then']();
for(;
_0x2d1455--;
)_0xdb16b(_0x5c3ffd[_0x2d1455],_0x49443f(_0x2d1455),_0x5b05a2['reject']);
return _0x5b05a2['promise']();

}
});
var _0x2c3858=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x79c859['Deferred']['exceptionHook']=function(_0x3af685,_0x20d39b){
_0xe96316['console']&&_0xe96316['console']['warn']&&_0x3af685&&_0x2c3858['test'](_0x3af685['name'])&&_0xe96316['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x3af685['message'],_0x3af685['stack'],_0x20d39b);

},_0x79c859['readyException']=function(_0x497347){
_0xe96316['setTimeout'](function(){
throw _0x497347;

});

};
var _0x1e82e5=_0x79c859['Deferred']();
_0x79c859['fn']['ready']=function(_0x3b217c){
return _0x1e82e5['then'](_0x3b217c)['catch'](function(_0x45210a){
_0x79c859['readyException'](_0x45210a);

}),this;

},_0x79c859['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x3705b7){
(!0x0===_0x3705b7?--_0x79c859['readyWait']:_0x79c859['isReady'])||(_0x79c859['isReady']=!0x0,!0x0!==_0x3705b7&&0x0<--_0x79c859['readyWait']||_0x1e82e5['resolveWith'](_0x245dd1,[_0x79c859]));

}
}),_0x79c859['ready']['then']=_0x1e82e5['then'],'complete'===_0x245dd1['readyState']||'loading'!==_0x245dd1['readyState']&&!_0x245dd1['documentElement']['doScroll']?_0xe96316['setTimeout'](_0x79c859['ready']):(_0x245dd1['addEventListener']('DOMContentLoaded',_0x5502e6),_0xe96316['addEventListener']('load',_0x5502e6));
var _0x238fc6=function(_0x1a3268,_0x27f037,_0x176f71,_0x5c9bd,_0x239dbe,_0x270f30,_0x3b4e73){
var _0x368442=0x0,_0x2717a5=_0x1a3268['length'],_0xd29184=null==_0x176f71;
if('object'===_0x79c859['type'](_0x176f71)){
for(_0x368442 in(_0x239dbe=!0x0,_0x176f71))_0x238fc6(_0x1a3268,_0x27f037,_0x368442,_0x176f71[_0x368442],!0x0,_0x270f30,_0x3b4e73);

}else{
if(void 0x0!==_0x5c9bd&&(_0x239dbe=!0x0,_0x79c859['isFunction'](_0x5c9bd)||(_0x3b4e73=!0x0),_0xd29184&&(_0x3b4e73?(_0x27f037['call'](_0x1a3268,_0x5c9bd),_0x27f037=null):(_0xd29184=_0x27f037,_0x27f037=function(_0x433a62,_0x5cf87c,_0x2a4e9e){
return _0xd29184['call'](_0x79c859(_0x433a62),_0x2a4e9e);

})),_0x27f037)){
for(;
_0x368442<_0x2717a5;
_0x368442++)_0x27f037(_0x1a3268[_0x368442],_0x176f71,_0x3b4e73?_0x5c9bd:_0x5c9bd['call'](_0x1a3268[_0x368442],_0x368442,_0x27f037(_0x1a3268[_0x368442],_0x176f71)));

}
}return _0x239dbe?_0x1a3268:_0xd29184?_0x27f037['call'](_0x1a3268):_0x2717a5?_0x27f037(_0x1a3268[0x0],_0x176f71):_0x270f30;

},_0x19695b=function(_0x5ac863){
return 0x1===_0x5ac863['nodeType']||0x9===_0x5ac863['nodeType']||!+_0x5ac863['nodeType'];

};
_0x512c0e['uid']=0x1,_0x512c0e['prototype']={
'cache':function(_0x24964c){
var _0x4e0a14=_0x24964c[this['expando']];
return _0x4e0a14||(_0x4e0a14={

},_0x19695b(_0x24964c)&&(_0x24964c['nodeType']?_0x24964c[this['expando']]=_0x4e0a14:Object['defineProperty'](_0x24964c,this['expando'],{
'value':_0x4e0a14,'configurable':!0x0
}))),_0x4e0a14;

},'set':function(_0x1e4a4a,_0x2e1e04,_0x2ec10c){
var _0x43d12b;
_0x1e4a4a=this['cache'](_0x1e4a4a);
if('string'==typeof _0x2e1e04)_0x1e4a4a[_0x79c859['camelCase'](_0x2e1e04)]=_0x2ec10c;
else{
for(_0x43d12b in _0x2e1e04)_0x1e4a4a[_0x79c859['camelCase'](_0x43d12b)]=_0x2e1e04[_0x43d12b];

}return _0x1e4a4a;

},'get':function(_0x54e219,_0x42d2d1){
return void 0x0===_0x42d2d1?this['cache'](_0x54e219):_0x54e219[this['expando']]&&_0x54e219[this['expando']][_0x79c859['camelCase'](_0x42d2d1)];

},'access':function(_0x14c081,_0x14a843,_0x4ebd54){
return void 0x0===_0x14a843||_0x14a843&&'string'==typeof _0x14a843&&void 0x0===_0x4ebd54?this['get'](_0x14c081,_0x14a843):(this['set'](_0x14c081,_0x14a843,_0x4ebd54),void 0x0!==_0x4ebd54?_0x4ebd54:_0x14a843);

},'remove':function(_0x145cb6,_0x4bec2b){
var _0x43fae8,_0x57a3e6=_0x145cb6[this['expando']];
if(void 0x0!==_0x57a3e6){
if(void 0x0!==_0x4bec2b){
Array['isArray'](_0x4bec2b)?_0x4bec2b=_0x4bec2b['map'](_0x79c859['camelCase']):(_0x4bec2b=_0x79c859['camelCase'](_0x4bec2b),_0x4bec2b=_0x4bec2b in _0x57a3e6?[_0x4bec2b]:_0x4bec2b['match'](_0x395ce7)||[]);
for(_0x43fae8=_0x4bec2b['length'];
_0x43fae8--;
)delete _0x57a3e6[_0x4bec2b[_0x43fae8]];

}(void 0x0===_0x4bec2b||_0x79c859['isEmptyObject'](_0x57a3e6))&&(_0x145cb6['nodeType']?_0x145cb6[this['expando']]=void 0x0:delete _0x145cb6[this['expando']]);

}
},'hasData':function(_0x29ffb1){
return _0x29ffb1=_0x29ffb1[this['expando']],void 0x0!==_0x29ffb1&&!_0x79c859['isEmptyObject'](_0x29ffb1);

}
};
var _0x351453=new _0x512c0e(),_0x3a6bcb=new _0x512c0e(),_0x450f4d=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x290e9c=/[A-Z]/g;
_0x79c859['extend']({
'hasData':function(_0xdcac87){
return _0x3a6bcb['hasData'](_0xdcac87)||_0x351453['hasData'](_0xdcac87);

},'data':function(_0x36b5f1,_0x3fcc6d,_0x45fee8){
return _0x3a6bcb['access'](_0x36b5f1,_0x3fcc6d,_0x45fee8);

},'removeData':function(_0x275d54,_0x5aadff){
_0x3a6bcb['remove'](_0x275d54,_0x5aadff);

},'_data':function(_0x1c1855,_0x1818e9,_0x3b020d){
return _0x351453['access'](_0x1c1855,_0x1818e9,_0x3b020d);

},'_removeData':function(_0x4b586c,_0x2691c5){
_0x351453['remove'](_0x4b586c,_0x2691c5);

}
}),_0x79c859['fn']['extend']({
'data':function(_0xed5c63,_0x2e98f7){
var _0x4bef70,_0x4adacb,_0x54d782,_0x19e568=this[0x0],_0x5148bf=_0x19e568&&_0x19e568['attributes'];
if(void 0x0===_0xed5c63){
if(this['length']&&(_0x54d782=_0x3a6bcb['get'](_0x19e568),0x1===_0x19e568['nodeType']&&!_0x351453['get'](_0x19e568,'hasDataAttrs'))){
for(_0x4bef70=_0x5148bf['length'];
_0x4bef70--;
)_0x5148bf[_0x4bef70]&&(_0x4adacb=_0x5148bf[_0x4bef70]['name'],0x0===_0x4adacb['indexOf']('data-')&&(_0x4adacb=_0x79c859['camelCase'](_0x4adacb['slice'](0x5)),_0x639d47(_0x19e568,_0x4adacb,_0x54d782[_0x4adacb])));
_0x351453['set'](_0x19e568,'hasDataAttrs',!0x0);

}return _0x54d782;

}return'object'==typeof _0xed5c63?this['each'](function(){
_0x3a6bcb['set'](this,_0xed5c63);

}):_0x238fc6(this,function(_0x17b1a1){
var _0x59c4e1;
if(_0x19e568&&void 0x0===_0x17b1a1){
if((_0x59c4e1=_0x3a6bcb['get'](_0x19e568,_0xed5c63),void 0x0!==_0x59c4e1)||(_0x59c4e1=_0x639d47(_0x19e568,_0xed5c63),void 0x0!==_0x59c4e1))return _0x59c4e1;

}else this['each'](function(){
_0x3a6bcb['set'](this,_0xed5c63,_0x17b1a1);

});

},null,_0x2e98f7,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x466fd5){
return this['each'](function(){
_0x3a6bcb['remove'](this,_0x466fd5);

});

}
}),_0x79c859['extend']({
'queue':function(_0x5e01b0,_0x1569d4,_0x1f80b4){
var _0x5506bc;
if(_0x5e01b0)return _0x1569d4=(_0x1569d4||'fx')+'queue',_0x5506bc=_0x351453['get'](_0x5e01b0,_0x1569d4),_0x1f80b4&&(!_0x5506bc||Array['isArray'](_0x1f80b4)?_0x5506bc=_0x351453['access'](_0x5e01b0,_0x1569d4,_0x79c859['makeArray'](_0x1f80b4)):_0x5506bc['push'](_0x1f80b4)),_0x5506bc||[];

},'dequeue':function(_0x423e5d,_0x24edf){
_0x24edf=_0x24edf||'fx';
var _0xcc0a98=_0x79c859['queue'](_0x423e5d,_0x24edf),_0x1b27ad=_0xcc0a98['length'],_0xa63893=_0xcc0a98['shift'](),_0x35060d=_0x79c859['_queueHooks'](_0x423e5d,_0x24edf),_0x130e6d=function(){
_0x79c859['dequeue'](_0x423e5d,_0x24edf);

};
'inprogress'===_0xa63893&&(_0xa63893=_0xcc0a98['shift'](),_0x1b27ad--),_0xa63893&&('fx'===_0x24edf&&_0xcc0a98['unshift']('inprogress'),delete _0x35060d['stop'],_0xa63893['call'](_0x423e5d,_0x130e6d,_0x35060d)),!_0x1b27ad&&_0x35060d&&_0x35060d['empty']['fire']();

},'_queueHooks':function(_0x55a151,_0x186f7b){
var _0x358fd2=_0x186f7b+'queueHooks';
return _0x351453['get'](_0x55a151,_0x358fd2)||_0x351453['access'](_0x55a151,_0x358fd2,{
'empty':_0x79c859['Callbacks']('once\x20memory')['add'](function(){
_0x351453['remove'](_0x55a151,[_0x186f7b+'queue',_0x358fd2]);

})
});

}
}),_0x79c859['fn']['extend']({
'queue':function(_0x330d9e,_0x3e96ed){
var _0x4cf8d1=0x2;
return'string'!=typeof _0x330d9e&&(_0x3e96ed=_0x330d9e,_0x330d9e='fx',_0x4cf8d1--),arguments['length']<_0x4cf8d1?_0x79c859['queue'](this[0x0],_0x330d9e):void 0x0===_0x3e96ed?this:this['each'](function(){
var _0x3bdeca=_0x79c859['queue'](this,_0x330d9e,_0x3e96ed);
_0x79c859['_queueHooks'](this,_0x330d9e),'fx'===_0x330d9e&&'inprogress'!==_0x3bdeca[0x0]&&_0x79c859['dequeue'](this,_0x330d9e);

});

},'dequeue':function(_0x2bb572){
return this['each'](function(){
_0x79c859['dequeue'](this,_0x2bb572);

});

},'clearQueue':function(_0x5b0724){
return this['queue'](_0x5b0724||'fx',[]);

},'promise':function(_0x2bd9d4,_0x98bf7f){
var _0x1f2a6d,_0x3a5460=0x1,_0x123a5b=_0x79c859['Deferred'](),_0x283e1c=this,_0x491614=this['length'],_0xdd84f6=function(){
--_0x3a5460||_0x123a5b['resolveWith'](_0x283e1c,[_0x283e1c]);

};
'string'!=typeof _0x2bd9d4&&(_0x98bf7f=_0x2bd9d4,_0x2bd9d4=void 0x0);
for(_0x2bd9d4=_0x2bd9d4||'fx';
_0x491614--;
)(_0x1f2a6d=_0x351453['get'](_0x283e1c[_0x491614],_0x2bd9d4+'queueHooks'))&&_0x1f2a6d['empty']&&(_0x3a5460++,_0x1f2a6d['empty']['add'](_0xdd84f6));
return _0xdd84f6(),_0x123a5b['promise'](_0x98bf7f);

}
});
var _0x50bf14=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x4bd91f=RegExp('^(?:([+-])=|)('+_0x50bf14+')([a-z%]*)$','i'),_0x39eb90=['Top','Right','Bottom','Left'],_0x525e0c=function(_0xcd1dab,_0x3349b7){
return _0xcd1dab=_0x3349b7||_0xcd1dab,'none'===_0xcd1dab['style']['display']||''===_0xcd1dab['style']['display']&&_0x79c859['contains'](_0xcd1dab['ownerDocument'],_0xcd1dab)&&'none'===_0x79c859['css'](_0xcd1dab,'display');

},_0x1fb9a5=function(_0x206a85,_0x439ff0,_0x1d63b4,_0x4facb4){
var _0xb389b7,_0x4279d4={

};
for(_0xb389b7 in _0x439ff0)_0x4279d4[_0xb389b7]=_0x206a85['style'][_0xb389b7],_0x206a85['style'][_0xb389b7]=_0x439ff0[_0xb389b7];
_0x1d63b4=_0x1d63b4['apply'](_0x206a85,_0x4facb4||[]);
for(_0xb389b7 in _0x439ff0)_0x206a85['style'][_0xb389b7]=_0x4279d4[_0xb389b7];
return _0x1d63b4;

},_0x527e88={

};
_0x79c859['fn']['extend']({
'show':function(){
return _0x54c835(this,!0x0);

},'hide':function(){
return _0x54c835(this);

},'toggle':function(_0x3305ba){
return'boolean'==typeof _0x3305ba?_0x3305ba?this['show']():this['hide']():this['each'](function(){
_0x525e0c(this)?_0x79c859(this)['show']():_0x79c859(this)['hide']();

});

}
});
var _0x1e267e=/^(?:checkbox|radio)$/i,_0x1c7ad9=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x44fa71=/^$|\/(?:java|ecma)script/i,_0x469b1d={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x469b1d['optgroup']=_0x469b1d['option'],_0x469b1d['tbody']=_0x469b1d['tfoot']=_0x469b1d['colgroup']=_0x469b1d['caption']=_0x469b1d['thead'],_0x469b1d['th']=_0x469b1d['td'];
var _0x94a420=/<|&#?\w+;
/,_0x4f68da=_0x245dd1['createDocumentFragment']()['appendChild'](_0x245dd1['createElement']('div')),_0x1af666=_0x245dd1['createElement']('input');
_0x1af666['setAttribute']('type','radio'),_0x1af666['setAttribute']('checked','checked'),_0x1af666['setAttribute']('name','t'),_0x4f68da['appendChild'](_0x1af666),_0x3a0baf['checkClone']=_0x4f68da['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x4f68da['innerHTML']='<textarea>x</textarea>',_0x3a0baf['noCloneChecked']=!!_0x4f68da['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x1a4bf2=_0x245dd1['documentElement'],_0x48c3b5=/^key/,_0x67d23b=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x35f0d1=/^([^.]*)(?:\.(.+)|)/;
_0x79c859['event']={
'global':{

},'add':function(_0x59274c,_0x5e4608,_0x377a14,_0x469094,_0x2674f1){
var _0x44ccaa,_0x55507f,_0x28f355,_0x454945,_0x337353,_0x3966c8,_0xa2cce,_0x240c34,_0x439764,_0x2cc95a;
if(_0x337353=_0x351453['get'](_0x59274c)){
_0x377a14['handler']&&(_0x44ccaa=_0x377a14,_0x377a14=_0x44ccaa['handler'],_0x2674f1=_0x44ccaa['selector']),_0x2674f1&&_0x79c859['find']['matchesSelector'](_0x1a4bf2,_0x2674f1),_0x377a14['guid']||(_0x377a14['guid']=_0x79c859['guid']++),(_0x454945=_0x337353['events'])||(_0x454945=_0x337353['events']={

}),(_0x55507f=_0x337353['handle'])||(_0x55507f=_0x337353['handle']=function(_0x488963){
return'undefined'!=typeof _0x79c859&&_0x79c859['event']['triggered']!==_0x488963['type']?_0x79c859['event']['dispatch']['apply'](_0x59274c,arguments):void 0x0;

}),_0x5e4608=(_0x5e4608||'')['match'](_0x395ce7)||[''];
for(_0x337353=_0x5e4608['length'];
_0x337353--;
)_0x28f355=_0x35f0d1['exec'](_0x5e4608[_0x337353])||[],_0x439764=_0x2cc95a=_0x28f355[0x1],_0x28f355=(_0x28f355[0x2]||'')['split']('.')['sort'](),_0x439764&&(_0xa2cce=_0x79c859['event']['special'][_0x439764]||{

},_0x439764=(_0x2674f1?_0xa2cce['delegateType']:_0xa2cce['bindType'])||_0x439764,_0xa2cce=_0x79c859['event']['special'][_0x439764]||{

},_0x3966c8=_0x79c859['extend']({
'type':_0x439764,'origType':_0x2cc95a,'data':_0x469094,'handler':_0x377a14,'guid':_0x377a14['guid'],'selector':_0x2674f1,'needsContext':_0x2674f1&&_0x79c859['expr']['match']['needsContext']['test'](_0x2674f1),'namespace':_0x28f355['join']('.')
},_0x44ccaa),(_0x240c34=_0x454945[_0x439764])||(_0x240c34=_0x454945[_0x439764]=[],_0x240c34['delegateCount']=0x0,_0xa2cce['setup']&&!0x1!==_0xa2cce['setup']['call'](_0x59274c,_0x469094,_0x28f355,_0x55507f)||_0x59274c['addEventListener']&&_0x59274c['addEventListener'](_0x439764,_0x55507f)),_0xa2cce['add']&&(_0xa2cce['add']['call'](_0x59274c,_0x3966c8),_0x3966c8['handler']['guid']||(_0x3966c8['handler']['guid']=_0x377a14['guid'])),_0x2674f1?_0x240c34['splice'](_0x240c34['delegateCount']++,0x0,_0x3966c8):_0x240c34['push'](_0x3966c8),_0x79c859['event']['global'][_0x439764]=!0x0);

}
},'remove':function(_0x9a1db9,_0x19d29e,_0x5088af,_0x5d9e7d,_0x4f3cd6){
var _0x36f7ac,_0x18e5c3,_0x298501,_0x4365bd,_0x47353d,_0x30238e,_0x555bbb,_0x32c0c9,_0xceb58a,_0x534904,_0x20a696,_0x4413d9=_0x351453['hasData'](_0x9a1db9)&&_0x351453['get'](_0x9a1db9);
if(_0x4413d9&&(_0x4365bd=_0x4413d9['events'])){
_0x19d29e=(_0x19d29e||'')['match'](_0x395ce7)||[''];
for(_0x47353d=_0x19d29e['length'];
_0x47353d--;
)if(_0x298501=_0x35f0d1['exec'](_0x19d29e[_0x47353d])||[],_0xceb58a=_0x20a696=_0x298501[0x1],_0x534904=(_0x298501[0x2]||'')['split']('.')['sort'](),_0xceb58a){
_0x555bbb=_0x79c859['event']['special'][_0xceb58a]||{

},_0xceb58a=(_0x5d9e7d?_0x555bbb['delegateType']:_0x555bbb['bindType'])||_0xceb58a,_0x32c0c9=_0x4365bd[_0xceb58a]||[],_0x298501=_0x298501[0x2]&&RegExp('(^|\x5c.)'+_0x534904['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x18e5c3=_0x36f7ac=_0x32c0c9['length'];
_0x36f7ac--;
)_0x30238e=_0x32c0c9[_0x36f7ac],!_0x4f3cd6&&_0x20a696!==_0x30238e['origType']||_0x5088af&&_0x5088af['guid']!==_0x30238e['guid']||_0x298501&&!_0x298501['test'](_0x30238e['namespace'])||_0x5d9e7d&&_0x5d9e7d!==_0x30238e['selector']&&('**'!==_0x5d9e7d||!_0x30238e['selector'])||(_0x32c0c9['splice'](_0x36f7ac,0x1),_0x30238e['selector']&&_0x32c0c9['delegateCount']--,_0x555bbb['remove']&&_0x555bbb['remove']['call'](_0x9a1db9,_0x30238e));
_0x18e5c3&&!_0x32c0c9['length']&&(_0x555bbb['teardown']&&!0x1!==_0x555bbb['teardown']['call'](_0x9a1db9,_0x534904,_0x4413d9['handle'])||_0x79c859['removeEvent'](_0x9a1db9,_0xceb58a,_0x4413d9['handle']),delete _0x4365bd[_0xceb58a]);

}else{
for(_0xceb58a in _0x4365bd)_0x79c859['event']['remove'](_0x9a1db9,_0xceb58a+_0x19d29e[_0x47353d],_0x5088af,_0x5d9e7d,!0x0);

}_0x79c859['isEmptyObject'](_0x4365bd)&&_0x351453['remove'](_0x9a1db9,'handle\x20events');

}
},'dispatch':function(_0xfea43d){
var _0x4fadbb=_0x79c859['event']['fix'](_0xfea43d),_0x1ea634,_0x507220,_0x537849,_0x3d6663,_0x307e2f,_0x488afd,_0x5deb39=Array(arguments['length']);
_0x507220=(_0x351453['get'](this,'events')||{

})[_0x4fadbb['type']]||[];
var _0x3ff5a7=_0x79c859['event']['special'][_0x4fadbb['type']]||{

};
_0x5deb39[0x0]=_0x4fadbb;
for(_0x1ea634=0x1;
_0x1ea634<arguments['length'];
_0x1ea634++)_0x5deb39[_0x1ea634]=arguments[_0x1ea634];
if(_0x4fadbb['delegateTarget']=this,!_0x3ff5a7['preDispatch']||!0x1!==_0x3ff5a7['preDispatch']['call'](this,_0x4fadbb)){
_0x488afd=_0x79c859['event']['handlers']['call'](this,_0x4fadbb,_0x507220);
for(_0x1ea634=0x0;
(_0x3d6663=_0x488afd[_0x1ea634++])&&!_0x4fadbb['isPropagationStopped']();
){
_0x4fadbb['currentTarget']=_0x3d6663['elem'];
for(_0x507220=0x0;
(_0x307e2f=_0x3d6663['handlers'][_0x507220++])&&!_0x4fadbb['isImmediatePropagationStopped']();
)_0x4fadbb['rnamespace']&&!_0x4fadbb['rnamespace']['test'](_0x307e2f['namespace'])||(_0x4fadbb['handleObj']=_0x307e2f,_0x4fadbb['data']=_0x307e2f['data'],_0x537849=((_0x79c859['event']['special'][_0x307e2f['origType']]||{

})['handle']||_0x307e2f['handler'])['apply'](_0x3d6663['elem'],_0x5deb39),void 0x0!==_0x537849&&!0x1===(_0x4fadbb['result']=_0x537849)&&(_0x4fadbb['preventDefault'](),_0x4fadbb['stopPropagation']()));

}return _0x3ff5a7['postDispatch']&&_0x3ff5a7['postDispatch']['call'](this,_0x4fadbb),_0x4fadbb['result'];

}
},'handlers':function(_0x167af6,_0x2d8609){
var _0x21725c,_0x19f803,_0x4cc8d3,_0x2389d8,_0x5b3429,_0x25d499=[],_0x5bd26f=_0x2d8609['delegateCount'],_0x1b3c57=_0x167af6['target'];
if(_0x5bd26f&&_0x1b3c57['nodeType']&&!('click'===_0x167af6['type']&&0x1<=_0x167af6['button'])){
for(;
_0x1b3c57!==this;
_0x1b3c57=_0x1b3c57['parentNode']||this)if(0x1===_0x1b3c57['nodeType']&&('click'!==_0x167af6['type']||!0x0!==_0x1b3c57['disabled'])){
_0x2389d8=[],_0x5b3429={

};
for(_0x21725c=0x0;
_0x21725c<_0x5bd26f;
_0x21725c++)_0x19f803=_0x2d8609[_0x21725c],_0x4cc8d3=_0x19f803['selector']+'\x20',void 0x0===_0x5b3429[_0x4cc8d3]&&(_0x5b3429[_0x4cc8d3]=_0x19f803['needsContext']?-0x1<_0x79c859(_0x4cc8d3,this)['index'](_0x1b3c57):_0x79c859['find'](_0x4cc8d3,this,null,[_0x1b3c57])['length']),_0x5b3429[_0x4cc8d3]&&_0x2389d8['push'](_0x19f803);
_0x2389d8['length']&&_0x25d499['push']({
'elem':_0x1b3c57,'handlers':_0x2389d8
});

}
}return _0x1b3c57=this,_0x5bd26f<_0x2d8609['length']&&_0x25d499['push']({
'elem':_0x1b3c57,'handlers':_0x2d8609['slice'](_0x5bd26f)
}),_0x25d499;

},'addProp':function(_0x1363a6,_0x3f054b){
Object['defineProperty'](_0x79c859['Event']['prototype'],_0x1363a6,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x79c859['isFunction'](_0x3f054b)?function(){
if(this['originalEvent'])return _0x3f054b(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x1363a6];

},'set':function(_0x157532){
Object['defineProperty'](this,_0x1363a6,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x157532
});

}
});

},'fix':function(_0x3ed4cd){
return _0x3ed4cd[_0x79c859['expando']]?_0x3ed4cd:new _0x79c859['Event'](_0x3ed4cd);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x10779e()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x10779e()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x215380(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x5fd4f4){
return _0x215380(_0x5fd4f4['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x5c0e2f){
void 0x0!==_0x5c0e2f['result']&&_0x5c0e2f['originalEvent']&&(_0x5c0e2f['originalEvent']['returnValue']=_0x5c0e2f['result']);

}
}
}
},_0x79c859['removeEvent']=function(_0x5c1fd1,_0x5ad56d,_0x41508c){
_0x5c1fd1['removeEventListener']&&_0x5c1fd1['removeEventListener'](_0x5ad56d,_0x41508c);

},_0x79c859['Event']=function(_0x5401d1,_0x5f2cd9){
return this instanceof _0x79c859['Event']?(_0x5401d1&&_0x5401d1['type']?(this['originalEvent']=_0x5401d1,this['type']=_0x5401d1['type'],this['isDefaultPrevented']=_0x5401d1['defaultPrevented']||void 0x0===_0x5401d1['defaultPrevented']&&!0x1===_0x5401d1['returnValue']?_0x10fc07:_0x360c9e,this['target']=_0x5401d1['target']&&0x3===_0x5401d1['target']['nodeType']?_0x5401d1['target']['parentNode']:_0x5401d1['target'],this['currentTarget']=_0x5401d1['currentTarget'],this['relatedTarget']=_0x5401d1['relatedTarget']):this['type']=_0x5401d1,_0x5f2cd9&&_0x79c859['extend'](this,_0x5f2cd9),this['timeStamp']=_0x5401d1&&_0x5401d1['timeStamp']||_0x79c859['now'](),void(this[_0x79c859['expando']]=!0x0)):new _0x79c859['Event'](_0x5401d1,_0x5f2cd9);

},_0x79c859['Event']['prototype']={
'constructor':_0x79c859['Event'],'isDefaultPrevented':_0x360c9e,'isPropagationStopped':_0x360c9e,'isImmediatePropagationStopped':_0x360c9e,'isSimulated':!0x1,'preventDefault':function(){
var _0x39c04e=this['originalEvent'];
this['isDefaultPrevented']=_0x10fc07,_0x39c04e&&!this['isSimulated']&&_0x39c04e['preventDefault']();

},'stopPropagation':function(){
var _0x541a16=this['originalEvent'];
this['isPropagationStopped']=_0x10fc07,_0x541a16&&!this['isSimulated']&&_0x541a16['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x43ead4=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x10fc07,_0x43ead4&&!this['isSimulated']&&_0x43ead4['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x79c859['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x50497a){
var _0x21e553=_0x50497a['button'];
return null==_0x50497a['which']&&_0x48c3b5['test'](_0x50497a['type'])?null!=_0x50497a['charCode']?_0x50497a['charCode']:_0x50497a['keyCode']:!_0x50497a['which']&&void 0x0!==_0x21e553&&_0x67d23b['test'](_0x50497a['type'])?0x1&_0x21e553?0x1:0x2&_0x21e553?0x3:0x4&_0x21e553?0x2:0x0:_0x50497a['which'];

}
},_0x79c859['event']['addProp']),_0x79c859['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3412da,_0x20718f){
_0x79c859['event']['special'][_0x3412da]={
'delegateType':_0x20718f,'bindType':_0x20718f,'handle':function(_0x375f9d){
var _0x23a035,_0x1cb517=_0x375f9d['relatedTarget'],_0x28914d=_0x375f9d['handleObj'];
return _0x1cb517&&(_0x1cb517===this||_0x79c859['contains'](this,_0x1cb517))||(_0x375f9d['type']=_0x28914d['origType'],_0x23a035=_0x28914d['handler']['apply'](this,arguments),_0x375f9d['type']=_0x20718f),_0x23a035;

}
};

}),_0x79c859['fn']['extend']({
'on':function(_0xc38823,_0x47d1f4,_0xdcac4a,_0x11b254){
return _0x13d644(this,_0xc38823,_0x47d1f4,_0xdcac4a,_0x11b254);

},'one':function(_0x32feb3,_0x44838f,_0x38f108,_0x510573){
return _0x13d644(this,_0x32feb3,_0x44838f,_0x38f108,_0x510573,0x1);

},'off':function(_0x45f397,_0x16d543,_0xa62cfc){
var _0x2a6941,_0x5b43c1;
if(_0x45f397&&_0x45f397['preventDefault']&&_0x45f397['handleObj'])return _0x2a6941=_0x45f397['handleObj'],_0x79c859(_0x45f397['delegateTarget'])['off'](_0x2a6941['namespace']?_0x2a6941['origType']+'.'+_0x2a6941['namespace']:_0x2a6941['origType'],_0x2a6941['selector'],_0x2a6941['handler']),this;
if('object'==typeof _0x45f397){
for(_0x5b43c1 in _0x45f397)this['off'](_0x5b43c1,_0x16d543,_0x45f397[_0x5b43c1]);
return this;

}return!0x1!==_0x16d543&&'function'!=typeof _0x16d543||(_0xa62cfc=_0x16d543,_0x16d543=void 0x0),!0x1===_0xa62cfc&&(_0xa62cfc=_0x360c9e),this['each'](function(){
_0x79c859['event']['remove'](this,_0x45f397,_0xa62cfc,_0x16d543);

});

}
});
var _0x44545f=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x5d5869=/<script|<style|<link/i,_0x4b7d80=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x82758d=/^true\/(.*)/,_0x242d09=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x79c859['extend']({
'htmlPrefilter':function(_0x415f4f){
return _0x415f4f['replace'](_0x44545f,'<$1></$2>');

},'clone':function(_0x5e7daf,_0x53102e,_0x46bb41){
var _0x55563d,_0x377a60,_0x5498f7,_0x4cb149,_0xf08ab3=_0x5e7daf['cloneNode'](!0x0),_0x3f7676=_0x79c859['contains'](_0x5e7daf['ownerDocument'],_0x5e7daf);
if(!_0x3a0baf['noCloneChecked']&&!(0x1!==_0x5e7daf['nodeType']&&0xb!==_0x5e7daf['nodeType']||_0x79c859['isXMLDoc'](_0x5e7daf))){
_0x4cb149=_0x77c65e(_0xf08ab3),_0x5498f7=_0x77c65e(_0x5e7daf),_0x55563d=0x0;
for(_0x377a60=_0x5498f7['length'];
_0x55563d<_0x377a60;
_0x55563d++){
var _0x2de422=_0x5498f7[_0x55563d],_0x48c85b=_0x4cb149[_0x55563d],_0x46475b=_0x48c85b['nodeName']['toLowerCase']();
'input'===_0x46475b&&_0x1e267e['test'](_0x2de422['type'])?_0x48c85b['checked']=_0x2de422['checked']:'input'!==_0x46475b&&'textarea'!==_0x46475b||(_0x48c85b['defaultValue']=_0x2de422['defaultValue']);

}
}if(_0x53102e){
if(_0x46bb41){
_0x5498f7=_0x5498f7||_0x77c65e(_0x5e7daf),_0x4cb149=_0x4cb149||_0x77c65e(_0xf08ab3),_0x55563d=0x0;
for(_0x377a60=_0x5498f7['length'];
_0x55563d<_0x377a60;
_0x55563d++)_0x211176(_0x5498f7[_0x55563d],_0x4cb149[_0x55563d]);

}else _0x211176(_0x5e7daf,_0xf08ab3);

}return _0x4cb149=_0x77c65e(_0xf08ab3,'script'),0x0<_0x4cb149['length']&&_0x3acb8b(_0x4cb149,!_0x3f7676&&_0x77c65e(_0x5e7daf,'script')),_0xf08ab3;

},'cleanData':function(_0x2003c2){
for(var _0x5888ea,_0x1523ad,_0x2b5922,_0x8fe71f=_0x79c859['event']['special'],_0x3878c2=0x0;
void 0x0!==(_0x1523ad=_0x2003c2[_0x3878c2]);
_0x3878c2++)if(_0x19695b(_0x1523ad)){
if(_0x5888ea=_0x1523ad[_0x351453['expando']]){
if(_0x5888ea['events']){
for(_0x2b5922 in _0x5888ea['events'])_0x8fe71f[_0x2b5922]?_0x79c859['event']['remove'](_0x1523ad,_0x2b5922):_0x79c859['removeEvent'](_0x1523ad,_0x2b5922,_0x5888ea['handle']);

}_0x1523ad[_0x351453['expando']]=void 0x0;

}_0x1523ad[_0x3a6bcb['expando']]&&(_0x1523ad[_0x3a6bcb['expando']]=void 0x0);

}
}
}),_0x79c859['fn']['extend']({
'detach':function(_0x45deca){
return _0x2d2d01(this,_0x45deca,!0x0);

},'remove':function(_0x485c50){
return _0x2d2d01(this,_0x485c50);

},'text':function(_0xb8badf){
return _0x238fc6(this,function(_0x3e5536){
return void 0x0===_0x3e5536?_0x79c859['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3e5536);

});

},null,_0xb8badf,arguments['length']);

},'append':function(){
return _0x11acbb(this,arguments,function(_0x12dd4e){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x593f11(this,_0x12dd4e)['appendChild'](_0x12dd4e);

});

},'prepend':function(){
return _0x11acbb(this,arguments,function(_0x502fa4){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2a3645=_0x593f11(this,_0x502fa4);
_0x2a3645['insertBefore'](_0x502fa4,_0x2a3645['firstChild']);

}
});

},'before':function(){
return _0x11acbb(this,arguments,function(_0x29a5e5){
this['parentNode']&&this['parentNode']['insertBefore'](_0x29a5e5,this);

});

},'after':function(){
return _0x11acbb(this,arguments,function(_0x7d3310){
this['parentNode']&&this['parentNode']['insertBefore'](_0x7d3310,this['nextSibling']);

});

},'empty':function(){
for(var _0xf0ac78,_0x2593e8=0x0;
null!=(_0xf0ac78=this[_0x2593e8]);
_0x2593e8++)0x1===_0xf0ac78['nodeType']&&(_0x79c859['cleanData'](_0x77c65e(_0xf0ac78,!0x1)),_0xf0ac78['textContent']='');
return this;

},'clone':function(_0xfc80ab,_0x120d47){
return _0xfc80ab=null!=_0xfc80ab&&_0xfc80ab,_0x120d47=null==_0x120d47?_0xfc80ab:_0x120d47,this['map'](function(){
return _0x79c859['clone'](this,_0xfc80ab,_0x120d47);

});

},'html':function(_0x180cac){
return _0x238fc6(this,function(_0x3bdb84){
var _0x4b573a=this[0x0]||{

},_0x4f1b27=0x0,_0x34a4d2=this['length'];
if(void 0x0===_0x3bdb84&&0x1===_0x4b573a['nodeType'])return _0x4b573a['innerHTML'];
if('string'==typeof _0x3bdb84&&!_0x5d5869['test'](_0x3bdb84)&&!_0x469b1d[(_0x1c7ad9['exec'](_0x3bdb84)||['',''])[0x1]['toLowerCase']()]){
_0x3bdb84=_0x79c859['htmlPrefilter'](_0x3bdb84);
try{
for(;
_0x4f1b27<_0x34a4d2;
_0x4f1b27++)_0x4b573a=this[_0x4f1b27]||{

},0x1===_0x4b573a['nodeType']&&(_0x79c859['cleanData'](_0x77c65e(_0x4b573a,!0x1)),_0x4b573a['innerHTML']=_0x3bdb84);
_0x4b573a=0x0;

}catch(_0x47b60d){

}
}_0x4b573a&&this['empty']()['append'](_0x3bdb84);

},null,_0x180cac,arguments['length']);

},'replaceWith':function(){
var _0x40fc22=[];
return _0x11acbb(this,arguments,function(_0x3b37d8){
var _0x4130ed=this['parentNode'];
0x0>_0x79c859['inArray'](this,_0x40fc22)&&(_0x79c859['cleanData'](_0x77c65e(this)),_0x4130ed&&_0x4130ed['replaceChild'](_0x3b37d8,this));

},_0x40fc22);

}
}),_0x79c859['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x53089d,_0x56d57d){
_0x79c859['fn'][_0x53089d]=function(_0x13e5db){
for(var _0x49ef70=[],_0x325377=_0x79c859(_0x13e5db),_0x36966f=_0x325377['length']-0x1,_0x44f8c0=0x0;
_0x44f8c0<=_0x36966f;
_0x44f8c0++)_0x13e5db=_0x44f8c0===_0x36966f?this:this['clone'](!0x0),_0x79c859(_0x325377[_0x44f8c0])[_0x56d57d](_0x13e5db),_0x2aa494['apply'](_0x49ef70,_0x13e5db['get']());
return this['pushStack'](_0x49ef70);

};

});
var _0x5f5d4e=/^margin/,_0x18f4ad=RegExp('^('+_0x50bf14+')(?!px)[a-z%]+$','i'),_0x3beb1c=function(_0x1cc508){
var _0x4c2eed=_0x1cc508['ownerDocument']['defaultView'];
return _0x4c2eed&&_0x4c2eed['opener']||(_0x4c2eed=_0xe96316),_0x4c2eed['getComputedStyle'](_0x1cc508);

},_0xca48ce=function(){
if(_0x4c67c9){
_0x4c67c9['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x4c67c9['innerHTML']='',_0x1a4bf2['appendChild'](_0x2e64c9);
var _0x1ae45a=_0xe96316['getComputedStyle'](_0x4c67c9);
_0x2d167d='1%'!==_0x1ae45a['top'],_0x3cc99f='2px'===_0x1ae45a['marginLeft'],_0x24edfd='4px'===_0x1ae45a['width'],_0x4c67c9['style']['marginRight']='50%',_0x192459='4px'===_0x1ae45a['marginRight'],_0x1a4bf2['removeChild'](_0x2e64c9),_0x4c67c9=null;

}
},_0x2d167d,_0x24edfd,_0x192459,_0x3cc99f,_0x2e64c9=_0x245dd1['createElement']('div'),_0x4c67c9=_0x245dd1['createElement']('div');
_0x4c67c9['style']&&(_0x4c67c9['style']['backgroundClip']='content-box',_0x4c67c9['cloneNode'](!0x0)['style']['backgroundClip']='',_0x3a0baf['clearCloneStyle']='content-box'===_0x4c67c9['style']['backgroundClip'],_0x2e64c9['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x2e64c9['appendChild'](_0x4c67c9),_0x79c859['extend'](_0x3a0baf,{
'pixelPosition':function(){
return _0xca48ce(),_0x2d167d;

},'boxSizingReliable':function(){
return _0xca48ce(),_0x24edfd;

},'pixelMarginRight':function(){
return _0xca48ce(),_0x192459;

},'reliableMarginLeft':function(){
return _0xca48ce(),_0x3cc99f;

}
})),!0x0;
var _0x314d1d=/^(none|table(?!-c[ea]).+)/,_0x25fbd3=/^--/,_0x9d4cd5={
'position':'absolute','visibility':'hidden','display':'block'
},_0x2fbbac={
'letterSpacing':'0','fontWeight':'400'
},_0x84aae6=['Webkit','Moz','ms'],_0x424c19=_0x245dd1['createElement']('div')['style'];
_0x79c859['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x3c4b2c,_0x1b1d43){
if(_0x1b1d43){
var _0x19dfc6=_0x225789(_0x3c4b2c,'opacity');
return''===_0x19dfc6?'1':_0x19dfc6;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x4c6add,_0x1a556e,_0x5c0612,_0x5e0038){
if(_0x4c6add&&0x3!==_0x4c6add['nodeType']&&0x8!==_0x4c6add['nodeType']&&_0x4c6add['style']){
var _0x57fd35,_0x44be61,_0x2839c6,_0x15c959=_0x79c859['camelCase'](_0x1a556e),_0x552cba=_0x25fbd3['test'](_0x1a556e),_0x22de1f=_0x4c6add['style'];
return _0x552cba||(_0x1a556e=_0x26c5a6(_0x15c959)),_0x2839c6=_0x79c859['cssHooks'][_0x1a556e]||_0x79c859['cssHooks'][_0x15c959],void 0x0===_0x5c0612?_0x2839c6&&'get'in _0x2839c6&&void 0x0!==(_0x57fd35=_0x2839c6['get'](_0x4c6add,!0x1,_0x5e0038))?_0x57fd35:_0x22de1f[_0x1a556e]:(_0x44be61=typeof _0x5c0612,'string'===_0x44be61&&(_0x57fd35=_0x4bd91f['exec'](_0x5c0612))&&_0x57fd35[0x1]&&(_0x5c0612=_0x3f0df1(_0x4c6add,_0x1a556e,_0x57fd35),_0x44be61='number'),null!=_0x5c0612&&_0x5c0612===_0x5c0612&&('number'===_0x44be61&&(_0x5c0612+=_0x57fd35&&_0x57fd35[0x3]||(_0x79c859['cssNumber'][_0x15c959]?'':'px')),_0x3a0baf['clearCloneStyle']||''!==_0x5c0612||0x0!==_0x1a556e['indexOf']('background')||(_0x22de1f[_0x1a556e]='inherit'),_0x2839c6&&'set'in _0x2839c6&&void 0x0===(_0x5c0612=_0x2839c6['set'](_0x4c6add,_0x5c0612,_0x5e0038))||(_0x552cba?_0x22de1f['setProperty'](_0x1a556e,_0x5c0612):_0x22de1f[_0x1a556e]=_0x5c0612)),void 0x0);

}
},'css':function(_0x42f04d,_0x2773ad,_0x6f68a1,_0x3207d1){
var _0x322f63,_0x43771d,_0x45661d,_0x293e0a=_0x79c859['camelCase'](_0x2773ad);
return _0x25fbd3['test'](_0x2773ad)||(_0x2773ad=_0x26c5a6(_0x293e0a)),_0x45661d=_0x79c859['cssHooks'][_0x2773ad]||_0x79c859['cssHooks'][_0x293e0a],_0x45661d&&'get'in _0x45661d&&(_0x322f63=_0x45661d['get'](_0x42f04d,!0x0,_0x6f68a1)),void 0x0===_0x322f63&&(_0x322f63=_0x225789(_0x42f04d,_0x2773ad,_0x3207d1)),'normal'===_0x322f63&&_0x2773ad in _0x2fbbac&&(_0x322f63=_0x2fbbac[_0x2773ad]),''===_0x6f68a1||_0x6f68a1?(_0x43771d=parseFloat(_0x322f63),!0x0===_0x6f68a1||isFinite(_0x43771d)?_0x43771d||0x0:_0x322f63):_0x322f63;

}
}),_0x79c859['each'](['height','width'],function(_0x31c73a,_0x448873){
_0x79c859['cssHooks'][_0x448873]={
'get':function(_0x43f39e,_0x367969,_0x4d63a2){
if(_0x367969)return!_0x314d1d['test'](_0x79c859['css'](_0x43f39e,'display'))||_0x43f39e['getClientRects']()['length']&&_0x43f39e['getBoundingClientRect']()['width']?_0x55309a(_0x43f39e,_0x448873,_0x4d63a2):_0x1fb9a5(_0x43f39e,_0x9d4cd5,function(){
return _0x55309a(_0x43f39e,_0x448873,_0x4d63a2);

});

},'set':function(_0x131597,_0x22329e,_0x1c86cd){
var _0x455d61,_0x54a01e=_0x1c86cd&&_0x3beb1c(_0x131597);
return _0x1c86cd=_0x1c86cd&&_0x3791ba(_0x131597,_0x448873,_0x1c86cd,'border-box'===_0x79c859['css'](_0x131597,'boxSizing',!0x1,_0x54a01e),_0x54a01e),(_0x1c86cd&&(_0x455d61=_0x4bd91f['exec'](_0x22329e))&&'px'!==(_0x455d61[0x3]||'px')&&(_0x131597['style'][_0x448873]=_0x22329e,_0x22329e=_0x79c859['css'](_0x131597,_0x448873)),_0x30141a(_0x131597,_0x22329e,_0x1c86cd));

}
};

}),_0x79c859['cssHooks']['marginLeft']=_0x477e61(_0x3a0baf['reliableMarginLeft'],function(_0x5026b1,_0xf4356e){
if(_0xf4356e)return(parseFloat(_0x225789(_0x5026b1,'marginLeft'))||_0x5026b1['getBoundingClientRect']()['left']-_0x1fb9a5(_0x5026b1,{
'marginLeft':0x0
},function(){
return _0x5026b1['getBoundingClientRect']()['left'];

}))+'px';

}),_0x79c859['each']({
'margin':'','padding':'','border':'Width'
},function(_0xb52aaa,_0x43f742){
_0x79c859['cssHooks'][_0xb52aaa+_0x43f742]={
'expand':function(_0x2bcea5){
var _0xaab224=0x0,_0x3f3414={

};
for(_0x2bcea5='string'==typeof _0x2bcea5?_0x2bcea5['split']('\x20'):[_0x2bcea5];
0x4>_0xaab224;
_0xaab224++)_0x3f3414[_0xb52aaa+_0x39eb90[_0xaab224]+_0x43f742]=_0x2bcea5[_0xaab224]||_0x2bcea5[_0xaab224-0x2]||_0x2bcea5[0x0];
return _0x3f3414;

}
},_0x5f5d4e['test'](_0xb52aaa)||(_0x79c859['cssHooks'][_0xb52aaa+_0x43f742]['set']=_0x30141a);

}),_0x79c859['fn']['extend']({
'css':function(_0x437b33,_0x23b553){
return _0x238fc6(this,function(_0x25efc5,_0x40d8a4,_0x4eb7f9){
var _0x1c0c4b,_0x4cf7fb={

},_0x44366f=0x0;
if(Array['isArray'](_0x40d8a4)){
_0x4eb7f9=_0x3beb1c(_0x25efc5);
for(_0x1c0c4b=_0x40d8a4['length'];
_0x44366f<_0x1c0c4b;
_0x44366f++)_0x4cf7fb[_0x40d8a4[_0x44366f]]=_0x79c859['css'](_0x25efc5,_0x40d8a4[_0x44366f],!0x1,_0x4eb7f9);
return _0x4cf7fb;

}return void 0x0!==_0x4eb7f9?_0x79c859['style'](_0x25efc5,_0x40d8a4,_0x4eb7f9):_0x79c859['css'](_0x25efc5,_0x40d8a4);

},_0x437b33,_0x23b553,0x1<arguments['length']);

}
}),_0x79c859['Tween']=_0x40946,_0x40946['prototype']={
'constructor':_0x40946,'init':function(_0x2930ef,_0x32c573,_0x3741ed,_0x32ea71,_0x2135b2,_0x504d36){
this['elem']=_0x2930ef,this['prop']=_0x3741ed,this['easing']=_0x2135b2||_0x79c859['easing']['_default'],this['options']=_0x32c573,this['start']=this['now']=this['cur'](),this['end']=_0x32ea71,this['unit']=_0x504d36||(_0x79c859['cssNumber'][_0x3741ed]?'':'px');

},'cur':function(){
var _0x4abd1b=_0x40946['propHooks'][this['prop']];
return _0x4abd1b&&_0x4abd1b['get']?_0x4abd1b['get'](this):_0x40946['propHooks']['_default']['get'](this);

},'run':function(_0x2fd89d){
var _0x44116e,_0x19cd96=_0x40946['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x44116e=_0x79c859['easing'][this['easing']](_0x2fd89d,this['options']['duration']*_0x2fd89d,0x0,0x1,this['options']['duration']):this['pos']=_0x44116e=_0x2fd89d,this['now']=(this['end']-this['start'])*_0x44116e+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x19cd96&&_0x19cd96['set']?_0x19cd96['set'](this):_0x40946['propHooks']['_default']['set'](this),this;

}
},_0x40946['prototype']['init']['prototype']=_0x40946['prototype'],_0x40946['propHooks']={
'_default':{
'get':function(_0x4179db){
var _0xc833a9;
return 0x1!==_0x4179db['elem']['nodeType']||null!=_0x4179db['elem'][_0x4179db['prop']]&&null==_0x4179db['elem']['style'][_0x4179db['prop']]?_0x4179db['elem'][_0x4179db['prop']]:(_0xc833a9=_0x79c859['css'](_0x4179db['elem'],_0x4179db['prop'],''),_0xc833a9&&'auto'!==_0xc833a9?_0xc833a9:0x0);

},'set':function(_0x56fc6e){
_0x79c859['fx']['step'][_0x56fc6e['prop']]?_0x79c859['fx']['step'][_0x56fc6e['prop']](_0x56fc6e):0x1!==_0x56fc6e['elem']['nodeType']||null==_0x56fc6e['elem']['style'][_0x79c859['cssProps'][_0x56fc6e['prop']]]&&!_0x79c859['cssHooks'][_0x56fc6e['prop']]?_0x56fc6e['elem'][_0x56fc6e['prop']]=_0x56fc6e['now']:_0x79c859['style'](_0x56fc6e['elem'],_0x56fc6e['prop'],_0x56fc6e['now']+_0x56fc6e['unit']);

}
}
},_0x40946['propHooks']['scrollTop']=_0x40946['propHooks']['scrollLeft']={
'set':function(_0x2974e8){
_0x2974e8['elem']['nodeType']&&_0x2974e8['elem']['parentNode']&&(_0x2974e8['elem'][_0x2974e8['prop']]=_0x2974e8['now']);

}
},_0x79c859['easing']={
'linear':function(_0x4d9a56){
return _0x4d9a56;

},'swing':function(_0x492faa){
return 0.5-Math['cos'](_0x492faa*Math['PI'])/0x2;

},'_default':'swing'
},_0x79c859['fx']=_0x40946['prototype']['init'],_0x79c859['fx']['step']={

};
var _0x9676a2,_0x4c5bce,_0x2fecf8=/^(?:toggle|show|hide)$/,_0x1c0db5=/queueHooks$/;
_0x79c859['Animation']=_0x79c859['extend'](_0x10a421,{
'tweeners':{
'*':[function(_0x5b4fa4,_0x2b839f){
var _0x5088df=this['createTween'](_0x5b4fa4,_0x2b839f);
return _0x3f0df1(_0x5088df['elem'],_0x5b4fa4,_0x4bd91f['exec'](_0x2b839f),_0x5088df),_0x5088df;

}]
},'tweener':function(_0x525bf5,_0x37a23d){
_0x79c859['isFunction'](_0x525bf5)?(_0x37a23d=_0x525bf5,_0x525bf5=['*']):_0x525bf5=_0x525bf5['match'](_0x395ce7);
for(var _0x181937,_0x4e1c98=0x0,_0x55f6e3=_0x525bf5['length'];
_0x4e1c98<_0x55f6e3;
_0x4e1c98++)_0x181937=_0x525bf5[_0x4e1c98],_0x10a421['tweeners'][_0x181937]=_0x10a421['tweeners'][_0x181937]||[],_0x10a421['tweeners'][_0x181937]['unshift'](_0x37a23d);

},'prefilters':[function(_0x49636c,_0x37cab0,_0x461fad){
var _0x191f38,_0x1aaa58,_0x24dfc0,_0x5a601b,_0x117a2a,_0x510bfc,_0x22380c,_0x4eebe3,_0x5486ad='width'in _0x37cab0||'height'in _0x37cab0,_0x346c86=this,_0x3c415e={

},_0x31ba21=_0x49636c['style'],_0x44bac0=_0x49636c['nodeType']&&_0x525e0c(_0x49636c),_0x2ada58=_0x351453['get'](_0x49636c,'fxshow');
_0x461fad['queue']||(_0x5a601b=_0x79c859['_queueHooks'](_0x49636c,'fx'),null==_0x5a601b['unqueued']&&(_0x5a601b['unqueued']=0x0,_0x117a2a=_0x5a601b['empty']['fire'],_0x5a601b['empty']['fire']=function(){
_0x5a601b['unqueued']||_0x117a2a();

}),_0x5a601b['unqueued']++,_0x346c86['always'](function(){
_0x346c86['always'](function(){
_0x5a601b['unqueued']--,_0x79c859['queue'](_0x49636c,'fx')['length']||_0x5a601b['empty']['fire']();

});

}));
for(_0x191f38 in _0x37cab0)if(_0x1aaa58=_0x37cab0[_0x191f38],_0x2fecf8['test'](_0x1aaa58)){
if(delete _0x37cab0[_0x191f38],_0x24dfc0=_0x24dfc0||'toggle'===_0x1aaa58,_0x1aaa58===(_0x44bac0?'hide':'show')){
if('show'!==_0x1aaa58||!_0x2ada58||void 0x0===_0x2ada58[_0x191f38])continue;
_0x44bac0=!0x0;

}_0x3c415e[_0x191f38]=_0x2ada58&&_0x2ada58[_0x191f38]||_0x79c859['style'](_0x49636c,_0x191f38);

}if(_0x510bfc=!_0x79c859['isEmptyObject'](_0x37cab0),_0x510bfc||!_0x79c859['isEmptyObject'](_0x3c415e)){
for(_0x191f38 in(_0x5486ad&&0x1===_0x49636c['nodeType']&&(_0x461fad['overflow']=[_0x31ba21['overflow'],_0x31ba21['overflowX'],_0x31ba21['overflowY']],_0x22380c=_0x2ada58&&_0x2ada58['display'],null==_0x22380c&&(_0x22380c=_0x351453['get'](_0x49636c,'display')),_0x4eebe3=_0x79c859['css'](_0x49636c,'display'),'none'===_0x4eebe3&&(_0x22380c?_0x4eebe3=_0x22380c:(_0x54c835([_0x49636c],!0x0),_0x22380c=_0x49636c['style']['display']||_0x22380c,_0x4eebe3=_0x79c859['css'](_0x49636c,'display'),_0x54c835([_0x49636c]))),('inline'===_0x4eebe3||'inline-block'===_0x4eebe3&&null!=_0x22380c)&&'none'===_0x79c859['css'](_0x49636c,'float')&&(_0x510bfc||(_0x346c86['done'](function(){
_0x31ba21['display']=_0x22380c;

}),null==_0x22380c&&(_0x4eebe3=_0x31ba21['display'],_0x22380c='none'===_0x4eebe3?'':_0x4eebe3)),_0x31ba21['display']='inline-block')),_0x461fad['overflow']&&(_0x31ba21['overflow']='hidden',_0x346c86['always'](function(){
_0x31ba21['overflow']=_0x461fad['overflow'][0x0],_0x31ba21['overflowX']=_0x461fad['overflow'][0x1],_0x31ba21['overflowY']=_0x461fad['overflow'][0x2];

})),_0x510bfc=!0x1,_0x3c415e))_0x510bfc||(_0x2ada58?'hidden'in _0x2ada58&&(_0x44bac0=_0x2ada58['hidden']):_0x2ada58=_0x351453['access'](_0x49636c,'fxshow',{
'display':_0x22380c
}),_0x24dfc0&&(_0x2ada58['hidden']=!_0x44bac0),_0x44bac0&&_0x54c835([_0x49636c],!0x0),_0x346c86['done'](function(){
_0x44bac0||_0x54c835([_0x49636c]),_0x351453['remove'](_0x49636c,'fxshow');
for(_0x191f38 in _0x3c415e)_0x79c859['style'](_0x49636c,_0x191f38,_0x3c415e[_0x191f38]);

})),_0x510bfc=_0x23903e(_0x44bac0?_0x2ada58[_0x191f38]:0x0,_0x191f38,_0x346c86),_0x191f38 in _0x2ada58||(_0x2ada58[_0x191f38]=_0x510bfc['start'],_0x44bac0&&(_0x510bfc['end']=_0x510bfc['start'],_0x510bfc['start']=0x0));

}
}],'prefilter':function(_0x649f99,_0x4f872c){
_0x4f872c?_0x10a421['prefilters']['unshift'](_0x649f99):_0x10a421['prefilters']['push'](_0x649f99);

}
}),_0x79c859['speed']=function(_0x21e453,_0x4cb59b,_0x182627){
var _0x16413d=_0x21e453&&'object'==typeof _0x21e453?_0x79c859['extend']({

},_0x21e453):{
'complete':_0x182627||!_0x182627&&_0x4cb59b||_0x79c859['isFunction'](_0x21e453)&&_0x21e453,'duration':_0x21e453,'easing':_0x182627&&_0x4cb59b||_0x4cb59b&&!_0x79c859['isFunction'](_0x4cb59b)&&_0x4cb59b
};
return _0x79c859['fx']['off']?_0x16413d['duration']=0x0:'number'!=typeof _0x16413d['duration']&&(_0x16413d['duration']in _0x79c859['fx']['speeds']?_0x16413d['duration']=_0x79c859['fx']['speeds'][_0x16413d['duration']]:_0x16413d['duration']=_0x79c859['fx']['speeds']['_default']),null!=_0x16413d['queue']&&!0x0!==_0x16413d['queue']||(_0x16413d['queue']='fx'),_0x16413d['old']=_0x16413d['complete'],_0x16413d['complete']=function(){
_0x79c859['isFunction'](_0x16413d['old'])&&_0x16413d['old']['call'](this),_0x16413d['queue']&&_0x79c859['dequeue'](this,_0x16413d['queue']);

},_0x16413d;

},_0x79c859['fn']['extend']({
'fadeTo':function(_0x499bcc,_0x5c6cb0,_0x48835c,_0x18e5f6){
return this['filter'](_0x525e0c)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x5c6cb0
},_0x499bcc,_0x48835c,_0x18e5f6);

},'animate':function(_0x2f24b9,_0x4e052f,_0x55500f,_0x4f9c9c){
var _0x543d0e=_0x79c859['isEmptyObject'](_0x2f24b9),_0x3c937f=_0x79c859['speed'](_0x4e052f,_0x55500f,_0x4f9c9c);
return _0x4e052f=function(){
var _0xedfef=_0x10a421(this,_0x79c859['extend']({

},_0x2f24b9),_0x3c937f);
(_0x543d0e||_0x351453['get'](this,'finish'))&&_0xedfef['stop'](!0x0);

},(_0x4e052f['finish']=_0x4e052f,_0x543d0e||!0x1===_0x3c937f['queue']?this['each'](_0x4e052f):this['queue'](_0x3c937f['queue'],_0x4e052f));

},'stop':function(_0x3d5065,_0x316a28,_0x3c779b){
var _0x30f649=function(_0x22346a){
var _0x22b194=_0x22346a['stop'];
delete _0x22346a['stop'],_0x22b194(_0x3c779b);

};
return'string'!=typeof _0x3d5065&&(_0x3c779b=_0x316a28,_0x316a28=_0x3d5065,_0x3d5065=void 0x0),_0x316a28&&!0x1!==_0x3d5065&&this['queue'](_0x3d5065||'fx',[]),this['each'](function(){
var _0x350536=!0x0,_0x113339=null!=_0x3d5065&&_0x3d5065+'queueHooks',_0x22555a=_0x79c859['timers'],_0x22e34d=_0x351453['get'](this);
if(_0x113339)_0x22e34d[_0x113339]&&_0x22e34d[_0x113339]['stop']&&_0x30f649(_0x22e34d[_0x113339]);
else{
for(_0x113339 in _0x22e34d)_0x22e34d[_0x113339]&&_0x22e34d[_0x113339]['stop']&&_0x1c0db5['test'](_0x113339)&&_0x30f649(_0x22e34d[_0x113339]);

}for(_0x113339=_0x22555a['length'];
_0x113339--;
)_0x22555a[_0x113339]['elem']!==this||null!=_0x3d5065&&_0x22555a[_0x113339]['queue']!==_0x3d5065||(_0x22555a[_0x113339]['anim']['stop'](_0x3c779b),_0x350536=!0x1,_0x22555a['splice'](_0x113339,0x1));
!_0x350536&&_0x3c779b||_0x79c859['dequeue'](this,_0x3d5065);

});

},'finish':function(_0x583800){
return!0x1!==_0x583800&&(_0x583800=_0x583800||'fx'),this['each'](function(){
var _0x2a4db3,_0x376899=_0x351453['get'](this),_0x25a588=_0x376899[_0x583800+'queue'];
_0x2a4db3=_0x376899[_0x583800+'queueHooks'];
var _0x18447e=_0x79c859['timers'],_0x1fb226=_0x25a588?_0x25a588['length']:0x0;
_0x376899['finish']=!0x0,_0x79c859['queue'](this,_0x583800,[]),_0x2a4db3&&_0x2a4db3['stop']&&_0x2a4db3['stop']['call'](this,!0x0);
for(_0x2a4db3=_0x18447e['length'];
_0x2a4db3--;
)_0x18447e[_0x2a4db3]['elem']===this&&_0x18447e[_0x2a4db3]['queue']===_0x583800&&(_0x18447e[_0x2a4db3]['anim']['stop'](!0x0),_0x18447e['splice'](_0x2a4db3,0x1));
for(_0x2a4db3=0x0;
_0x2a4db3<_0x1fb226;
_0x2a4db3++)_0x25a588[_0x2a4db3]&&_0x25a588[_0x2a4db3]['finish']&&_0x25a588[_0x2a4db3]['finish']['call'](this);
delete _0x376899['finish'];

});

}
}),_0x79c859['each'](['toggle','show','hide'],function(_0x24e053,_0x349045){
var _0x1478a8=_0x79c859['fn'][_0x349045];
_0x79c859['fn'][_0x349045]=function(_0x1aeff7,_0x3d2c34,_0x35a391){
return null==_0x1aeff7||'boolean'==typeof _0x1aeff7?_0x1478a8['apply'](this,arguments):this['animate'](_0x296464(_0x349045,!0x0),_0x1aeff7,_0x3d2c34,_0x35a391);

};

}),_0x79c859['each']({
'slideDown':_0x296464('show'),'slideUp':_0x296464('hide'),'slideToggle':_0x296464('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x5f3e9f,_0x12fd7e){
_0x79c859['fn'][_0x5f3e9f]=function(_0x5a0a0a,_0x50ea2e,_0x37b541){
return this['animate'](_0x12fd7e,_0x5a0a0a,_0x50ea2e,_0x37b541);

};

}),_0x79c859['timers']=[],_0x79c859['fx']['tick']=function(){
var _0x54bf93,_0x114d42=0x0,_0x553c6a=_0x79c859['timers'];
for(_0x9676a2=_0x79c859['now']();
_0x114d42<_0x553c6a['length'];
_0x114d42++)_0x54bf93=_0x553c6a[_0x114d42],_0x54bf93()||_0x553c6a[_0x114d42]!==_0x54bf93||_0x553c6a['splice'](_0x114d42--,0x1);
_0x553c6a['length']||_0x79c859['fx']['stop'](),_0x9676a2=void 0x0;

},_0x79c859['fx']['timer']=function(_0x5562ba){
_0x79c859['timers']['push'](_0x5562ba),_0x79c859['fx']['start']();

},_0x79c859['fx']['interval']=0xd,_0x79c859['fx']['start']=function(){
_0x4c5bce||(_0x4c5bce=!0x0,_0x122d00());

},_0x79c859['fx']['stop']=function(){
_0x4c5bce=null;

},_0x79c859['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x79c859['fn']['delay']=function(_0x1f8669,_0x549a64){
return _0x1f8669=_0x79c859['fx']?_0x79c859['fx']['speeds'][_0x1f8669]||_0x1f8669:_0x1f8669,_0x549a64=_0x549a64||'fx',this['queue'](_0x549a64,function(_0xbb6565,_0x259b35){
var _0x16343e=_0xe96316['setTimeout'](_0xbb6565,_0x1f8669);
_0x259b35['stop']=function(){
_0xe96316['clearTimeout'](_0x16343e);

};

});

};
var _0x2ebef5=_0x245dd1['createElement']('input'),_0x59be68=_0x245dd1['createElement']('select')['appendChild'](_0x245dd1['createElement']('option'));
_0x2ebef5['type']='checkbox',_0x3a0baf['checkOn']=''!==_0x2ebef5['value'],_0x3a0baf['optSelected']=_0x59be68['selected'],_0x2ebef5=_0x245dd1['createElement']('input'),_0x2ebef5['value']='t',_0x2ebef5['type']='radio',_0x3a0baf['radioValue']='t'===_0x2ebef5['value'];
var _0x1251de,_0x2adaaa=_0x79c859['expr']['attrHandle'];
_0x79c859['fn']['extend']({
'attr':function(_0x5dcb0a,_0x550162){
return _0x238fc6(this,_0x79c859['attr'],_0x5dcb0a,_0x550162,0x1<arguments['length']);

},'removeAttr':function(_0x14727e){
return this['each'](function(){
_0x79c859['removeAttr'](this,_0x14727e);

});

}
}),_0x79c859['extend']({
'attr':function(_0x71a580,_0x311f24,_0x340e61){
var _0x2a7f04,_0x2bc717,_0x312081=_0x71a580['nodeType'];
if(0x3!==_0x312081&&0x8!==_0x312081&&0x2!==_0x312081)return'undefined'==typeof _0x71a580['getAttribute']?_0x79c859['prop'](_0x71a580,_0x311f24,_0x340e61):(0x1===_0x312081&&_0x79c859['isXMLDoc'](_0x71a580)||(_0x2bc717=_0x79c859['attrHooks'][_0x311f24['toLowerCase']()]||(_0x79c859['expr']['match']['bool']['test'](_0x311f24)?_0x1251de:void 0x0)),void 0x0!==_0x340e61?null===_0x340e61?void _0x79c859['removeAttr'](_0x71a580,_0x311f24):_0x2bc717&&'set'in _0x2bc717&&void 0x0!==(_0x2a7f04=_0x2bc717['set'](_0x71a580,_0x340e61,_0x311f24))?_0x2a7f04:(_0x71a580['setAttribute'](_0x311f24,_0x340e61+''),_0x340e61):_0x2bc717&&'get'in _0x2bc717&&null!==(_0x2a7f04=_0x2bc717['get'](_0x71a580,_0x311f24))?_0x2a7f04:(_0x2a7f04=_0x79c859['find']['attr'](_0x71a580,_0x311f24),null==_0x2a7f04?void 0x0:_0x2a7f04));

},'attrHooks':{
'type':{
'set':function(_0x34be59,_0x1dfd22){
if(!_0x3a0baf['radioValue']&&'radio'===_0x1dfd22&&_0x215380(_0x34be59,'input')){
var _0x44ff4d=_0x34be59['value'];
return _0x34be59['setAttribute']('type',_0x1dfd22),_0x44ff4d&&(_0x34be59['value']=_0x44ff4d),_0x1dfd22;

}
}
}
},'removeAttr':function(_0x2bb4f5,_0x135d88){
var _0x687334,_0x58e1f1=0x0,_0x1b3ae7=_0x135d88&&_0x135d88['match'](_0x395ce7);
if(_0x1b3ae7&&0x1===_0x2bb4f5['nodeType']){
for(;
_0x687334=_0x1b3ae7[_0x58e1f1++];
)_0x2bb4f5['removeAttribute'](_0x687334);

}
}
}),_0x1251de={
'set':function(_0x45a8f3,_0x5c4b37,_0x410bd9){
return!0x1===_0x5c4b37?_0x79c859['removeAttr'](_0x45a8f3,_0x410bd9):_0x45a8f3['setAttribute'](_0x410bd9,_0x410bd9),_0x410bd9;

}
},_0x79c859['each'](_0x79c859['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x179cf7,_0x14c763){
var _0x70739=_0x2adaaa[_0x14c763]||_0x79c859['find']['attr'];
_0x2adaaa[_0x14c763]=function(_0x49214a,_0x4d78fc,_0x3eddfc){
var _0x251081,_0x3301dd,_0x4499f7=_0x4d78fc['toLowerCase']();
return _0x3eddfc||(_0x3301dd=_0x2adaaa[_0x4499f7],_0x2adaaa[_0x4499f7]=_0x251081,_0x251081=null!=_0x70739(_0x49214a,_0x4d78fc,_0x3eddfc)?_0x4499f7:null,_0x2adaaa[_0x4499f7]=_0x3301dd),_0x251081;

};

});
var _0x3b6fe1=/^(?:input|select|textarea|button)$/i,_0x252f6c=/^(?:a|area)$/i;
_0x79c859['fn']['extend']({
'prop':function(_0x19ecd9,_0x4799ea){
return _0x238fc6(this,_0x79c859['prop'],_0x19ecd9,_0x4799ea,0x1<arguments['length']);

},'removeProp':function(_0x4b9767){
return this['each'](function(){
delete this[_0x79c859['propFix'][_0x4b9767]||_0x4b9767];

});

}
}),_0x79c859['extend']({
'prop':function(_0xb113f3,_0x266c27,_0x269d3d){
var _0x53dbcc,_0x10cceb,_0x1d70f5=_0xb113f3['nodeType'];
if(0x3!==_0x1d70f5&&0x8!==_0x1d70f5&&0x2!==_0x1d70f5)return 0x1===_0x1d70f5&&_0x79c859['isXMLDoc'](_0xb113f3)||(_0x266c27=_0x79c859['propFix'][_0x266c27]||_0x266c27,_0x10cceb=_0x79c859['propHooks'][_0x266c27]),void 0x0!==_0x269d3d?_0x10cceb&&'set'in _0x10cceb&&void 0x0!==(_0x53dbcc=_0x10cceb['set'](_0xb113f3,_0x269d3d,_0x266c27))?_0x53dbcc:_0xb113f3[_0x266c27]=_0x269d3d:_0x10cceb&&'get'in _0x10cceb&&null!==(_0x53dbcc=_0x10cceb['get'](_0xb113f3,_0x266c27))?_0x53dbcc:_0xb113f3[_0x266c27];

},'propHooks':{
'tabIndex':{
'get':function(_0x3db1b4){
var _0x37df82=_0x79c859['find']['attr'](_0x3db1b4,'tabindex');
return _0x37df82?parseInt(_0x37df82,0xa):_0x3b6fe1['test'](_0x3db1b4['nodeName'])||_0x252f6c['test'](_0x3db1b4['nodeName'])&&_0x3db1b4['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x3a0baf['optSelected']||(_0x79c859['propHooks']['selected']={
'get':function(_0x13f2da){
return _0x13f2da=_0x13f2da['parentNode'],(_0x13f2da&&_0x13f2da['parentNode']&&_0x13f2da['parentNode']['selectedIndex'],null);

},'set':function(_0x5788c7){
_0x5788c7=_0x5788c7['parentNode'],_0x5788c7&&(_0x5788c7['selectedIndex'],_0x5788c7['parentNode']&&_0x5788c7['parentNode']['selectedIndex']);

}
}),_0x79c859['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x79c859['propFix'][this['toLowerCase']()]=this;

}),_0x79c859['fn']['extend']({
'addClass':function(_0x1ee0e9){
var _0x719104,_0x4db587,_0x43ef3e,_0x2507ce,_0x17b807,_0xb5a00,_0x364737=0x0;
if(_0x79c859['isFunction'](_0x1ee0e9))return this['each'](function(_0x3b8c94){
_0x79c859(this)['addClass'](_0x1ee0e9['call'](this,_0x3b8c94,_0x2b0f49(this)));

});
if('string'==typeof _0x1ee0e9&&_0x1ee0e9){
for(_0x719104=_0x1ee0e9['match'](_0x395ce7)||[];
_0x4db587=this[_0x364737++];
)if(_0x2507ce=_0x2b0f49(_0x4db587),_0x43ef3e=0x1===_0x4db587['nodeType']&&'\x20'+_0xcf70e2(_0x2507ce)+'\x20'){
for(_0xb5a00=0x0;
_0x17b807=_0x719104[_0xb5a00++];
)0x0>_0x43ef3e['indexOf']('\x20'+_0x17b807+'\x20')&&(_0x43ef3e+=_0x17b807+'\x20');
_0x43ef3e=_0xcf70e2(_0x43ef3e),_0x2507ce!==_0x43ef3e&&_0x4db587['setAttribute']('class',_0x43ef3e);

}
}return this;

},'removeClass':function(_0x259b93){
var _0x135009,_0xd246bf,_0x5620d2,_0x390662,_0x1bbc1b,_0x30a96f,_0x2470c6=0x0;
if(_0x79c859['isFunction'](_0x259b93))return this['each'](function(_0xd0c54c){
_0x79c859(this)['removeClass'](_0x259b93['call'](this,_0xd0c54c,_0x2b0f49(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x259b93&&_0x259b93){
for(_0x135009=_0x259b93['match'](_0x395ce7)||[];
_0xd246bf=this[_0x2470c6++];
)if(_0x390662=_0x2b0f49(_0xd246bf),_0x5620d2=0x1===_0xd246bf['nodeType']&&'\x20'+_0xcf70e2(_0x390662)+'\x20'){
for(_0x30a96f=0x0;
_0x1bbc1b=_0x135009[_0x30a96f++];
)for(;
-0x1<_0x5620d2['indexOf']('\x20'+_0x1bbc1b+'\x20');
)_0x5620d2=_0x5620d2['replace']('\x20'+_0x1bbc1b+'\x20','\x20');
_0x5620d2=_0xcf70e2(_0x5620d2),_0x390662!==_0x5620d2&&_0xd246bf['setAttribute']('class',_0x5620d2);

}
}return this;

},'toggleClass':function(_0x49c537,_0x475e43){
var _0x42716c=typeof _0x49c537;
return'boolean'==typeof _0x475e43&&'string'===_0x42716c?_0x475e43?this['addClass'](_0x49c537):this['removeClass'](_0x49c537):_0x79c859['isFunction'](_0x49c537)?this['each'](function(_0x2f5dfd){
_0x79c859(this)['toggleClass'](_0x49c537['call'](this,_0x2f5dfd,_0x2b0f49(this),_0x475e43),_0x475e43);

}):this['each'](function(){
var _0x1ff243,_0x53431b,_0x1b791a,_0x4bde90;
if('string'===_0x42716c){
_0x53431b=0x0,_0x1b791a=_0x79c859(this);
for(_0x4bde90=_0x49c537['match'](_0x395ce7)||[];
_0x1ff243=_0x4bde90[_0x53431b++];
)_0x1b791a['hasClass'](_0x1ff243)?_0x1b791a['removeClass'](_0x1ff243):_0x1b791a['addClass'](_0x1ff243);

}else void 0x0!==_0x49c537&&'boolean'!==_0x42716c||(_0x1ff243=_0x2b0f49(this),_0x1ff243&&_0x351453['set'](this,'__className__',_0x1ff243),this['setAttribute']&&this['setAttribute']('class',_0x1ff243||!0x1===_0x49c537?'':_0x351453['get'](this,'__className__')||''));

});

},'hasClass':function(_0x24ccb2){
var _0x241217,_0x486231=0x0;
for(_0x24ccb2='\x20'+_0x24ccb2+'\x20';
_0x241217=this[_0x486231++];
)if(0x1===_0x241217['nodeType']&&-0x1<('\x20'+_0xcf70e2(_0x2b0f49(_0x241217))+'\x20')['indexOf'](_0x24ccb2))return!0x0;
return!0x1;

}
});
var _0xe53195=/\r/g;
_0x79c859['fn']['extend']({
'val':function(_0x4e5444){
var _0x50131d,_0x3fd659,_0x34345e,_0x1ea78a=this[0x0];
if(arguments['length'])return _0x34345e=_0x79c859['isFunction'](_0x4e5444),this['each'](function(_0x3028a5){
var _0x4d56a6;
0x1===this['nodeType']&&(_0x4d56a6=_0x34345e?_0x4e5444['call'](this,_0x3028a5,_0x79c859(this)['val']()):_0x4e5444,null==_0x4d56a6?_0x4d56a6='':'number'==typeof _0x4d56a6?_0x4d56a6+='':Array['isArray'](_0x4d56a6)&&(_0x4d56a6=_0x79c859['map'](_0x4d56a6,function(_0x2ce372){
return null==_0x2ce372?'':_0x2ce372+'';

})),_0x50131d=_0x79c859['valHooks'][this['type']]||_0x79c859['valHooks'][this['nodeName']['toLowerCase']()],_0x50131d&&'set'in _0x50131d&&void 0x0!==_0x50131d['set'](this,_0x4d56a6,'value')||(this['value']=_0x4d56a6));

});
if(_0x1ea78a)return _0x50131d=_0x79c859['valHooks'][_0x1ea78a['type']]||_0x79c859['valHooks'][_0x1ea78a['nodeName']['toLowerCase']()],_0x50131d&&'get'in _0x50131d&&void 0x0!==(_0x3fd659=_0x50131d['get'](_0x1ea78a,'value'))?_0x3fd659:(_0x3fd659=_0x1ea78a['value'],'string'==typeof _0x3fd659?_0x3fd659['replace'](_0xe53195,''):null==_0x3fd659?'':_0x3fd659);

}
}),_0x79c859['extend']({
'valHooks':{
'option':{
'get':function(_0x4a429d){
var _0xe8504f=_0x79c859['find']['attr'](_0x4a429d,'value');
return null!=_0xe8504f?_0xe8504f:_0xcf70e2(_0x79c859['text'](_0x4a429d));

}
},'select':{
'get':function(_0x2b9bcb){
var _0x1c1815,_0x4b9b97,_0x314b18=_0x2b9bcb['options'],_0x9461a4=_0x2b9bcb['selectedIndex'],_0x255f6a='select-one'===_0x2b9bcb['type'],_0x8dca73=_0x255f6a?null:[],_0x367fb9=_0x255f6a?_0x9461a4+0x1:_0x314b18['length'];
for(_0x4b9b97=0x0>_0x9461a4?_0x367fb9:_0x255f6a?_0x9461a4:0x0;
_0x4b9b97<_0x367fb9;
_0x4b9b97++)if(_0x1c1815=_0x314b18[_0x4b9b97],(_0x1c1815['selected']||_0x4b9b97===_0x9461a4)&&!_0x1c1815['disabled']&&(!_0x1c1815['parentNode']['disabled']||!_0x215380(_0x1c1815['parentNode'],'optgroup'))){
if(_0x2b9bcb=_0x79c859(_0x1c1815)['val'](),_0x255f6a)return _0x2b9bcb;
_0x8dca73['push'](_0x2b9bcb);

}return _0x8dca73;

},'set':function(_0x5107fd,_0x2e94f9){
for(var _0x36d3e0,_0x1120ad,_0x2611c8=_0x5107fd['options'],_0x570ead=_0x79c859['makeArray'](_0x2e94f9),_0x4e2a96=_0x2611c8['length'];
_0x4e2a96--;
)_0x1120ad=_0x2611c8[_0x4e2a96],(_0x1120ad['selected']=-0x1<_0x79c859['inArray'](_0x79c859['valHooks']['option']['get'](_0x1120ad),_0x570ead))&&(_0x36d3e0=!0x0);
return _0x36d3e0||(_0x5107fd['selectedIndex']=-0x1),_0x570ead;

}
}
}
}),_0x79c859['each'](['radio','checkbox'],function(){
_0x79c859['valHooks'][this]={
'set':function(_0x445784,_0x2a1022){
if(Array['isArray'](_0x2a1022))return _0x445784['checked']=-0x1<_0x79c859['inArray'](_0x79c859(_0x445784)['val'](),_0x2a1022);

}
},_0x3a0baf['checkOn']||(_0x79c859['valHooks'][this]['get']=function(_0x193884){
return null===_0x193884['getAttribute']('value')?'on':_0x193884['value'];

});

});
var _0x3fbcb9=/^(?:focusinfocus|focusoutblur)$/;
_0x79c859['extend'](_0x79c859['event'],{
'trigger':function(_0x4cc509,_0x4dd401,_0x2de73c,_0x1ca5b9){
var _0x468fcf,_0x1653d7,_0xe8fcc7,_0x2af7c0,_0x2af4aa,_0x2c5690,_0x11cfcb,_0x5982a2=[_0x2de73c||_0x245dd1],_0x583888=_0xe0e366['call'](_0x4cc509,'type')?_0x4cc509['type']:_0x4cc509;
_0x468fcf=_0xe0e366['call'](_0x4cc509,'namespace')?_0x4cc509['namespace']['split']('.'):[];
if(_0x1653d7=_0xe8fcc7=_0x2de73c=_0x2de73c||_0x245dd1,0x3!==_0x2de73c['nodeType']&&0x8!==_0x2de73c['nodeType']&&!_0x3fbcb9['test'](_0x583888+_0x79c859['event']['triggered'])&&(-0x1<_0x583888['indexOf']('.')&&(_0x468fcf=_0x583888['split']('.'),_0x583888=_0x468fcf['shift'](),_0x468fcf['sort']()),_0x2af4aa=0x0>_0x583888['indexOf'](':')&&'on'+_0x583888,_0x4cc509=_0x4cc509[_0x79c859['expando']]?_0x4cc509:new _0x79c859['Event'](_0x583888,'object'==typeof _0x4cc509&&_0x4cc509),_0x4cc509['isTrigger']=_0x1ca5b9?0x2:0x3,_0x4cc509['namespace']=_0x468fcf['join']('.'),_0x4cc509['rnamespace']=_0x4cc509['namespace']?RegExp('(^|\x5c.)'+_0x468fcf['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x4cc509['result']=void 0x0,_0x4cc509['target']||(_0x4cc509['target']=_0x2de73c),_0x4dd401=null==_0x4dd401?[_0x4cc509]:_0x79c859['makeArray'](_0x4dd401,[_0x4cc509]),_0x11cfcb=_0x79c859['event']['special'][_0x583888]||{

},_0x1ca5b9||!_0x11cfcb['trigger']||!0x1!==_0x11cfcb['trigger']['apply'](_0x2de73c,_0x4dd401))){
if(!_0x1ca5b9&&!_0x11cfcb['noBubble']&&!_0x79c859['isWindow'](_0x2de73c)){
_0x2af7c0=_0x11cfcb['delegateType']||_0x583888;
for(_0x3fbcb9['test'](_0x2af7c0+_0x583888)||(_0x1653d7=_0x1653d7['parentNode']);
_0x1653d7;
_0x1653d7=_0x1653d7['parentNode'])_0x5982a2['push'](_0x1653d7),_0xe8fcc7=_0x1653d7;
_0xe8fcc7===(_0x2de73c['ownerDocument']||_0x245dd1)&&_0x5982a2['push'](_0xe8fcc7['defaultView']||_0xe8fcc7['parentWindow']||_0xe96316);

}for(_0x468fcf=0x0;
(_0x1653d7=_0x5982a2[_0x468fcf++])&&!_0x4cc509['isPropagationStopped']();
)_0x4cc509['type']=0x1<_0x468fcf?_0x2af7c0:_0x11cfcb['bindType']||_0x583888,(_0x2c5690=(_0x351453['get'](_0x1653d7,'events')||{

})[_0x4cc509['type']]&&_0x351453['get'](_0x1653d7,'handle'))&&_0x2c5690['apply'](_0x1653d7,_0x4dd401),(_0x2c5690=_0x2af4aa&&_0x1653d7[_0x2af4aa])&&_0x2c5690['apply']&&_0x19695b(_0x1653d7)&&(_0x4cc509['result']=_0x2c5690['apply'](_0x1653d7,_0x4dd401),!0x1===_0x4cc509['result']&&_0x4cc509['preventDefault']());
return _0x4cc509['type']=_0x583888,_0x1ca5b9||_0x4cc509['isDefaultPrevented']()||_0x11cfcb['_default']&&!0x1!==_0x11cfcb['_default']['apply'](_0x5982a2['pop'](),_0x4dd401)||!_0x19695b(_0x2de73c)||_0x2af4aa&&_0x79c859['isFunction'](_0x2de73c[_0x583888])&&!_0x79c859['isWindow'](_0x2de73c)&&(_0xe8fcc7=_0x2de73c[_0x2af4aa],_0xe8fcc7&&(_0x2de73c[_0x2af4aa]=null),_0x79c859['event']['triggered']=_0x583888,_0x2de73c[_0x583888](),_0x79c859['event']['triggered']=void 0x0,_0xe8fcc7&&(_0x2de73c[_0x2af4aa]=_0xe8fcc7)),_0x4cc509['result'];

}
},'simulate':function(_0x4ac2ae,_0x197646,_0x511bd4){
_0x4ac2ae=_0x79c859['extend'](new _0x79c859['Event'](),_0x511bd4,{
'type':_0x4ac2ae,'isSimulated':!0x0
}),_0x79c859['event']['trigger'](_0x4ac2ae,null,_0x197646);

}
}),_0x79c859['fn']['extend']({
'trigger':function(_0x13294e,_0x4d2077){
return this['each'](function(){
_0x79c859['event']['trigger'](_0x13294e,_0x4d2077,this);

});

},'triggerHandler':function(_0x728b42,_0x2fdaa0){
var _0xcd1bf1=this[0x0];
if(_0xcd1bf1)return _0x79c859['event']['trigger'](_0x728b42,_0x2fdaa0,_0xcd1bf1,!0x0);

}
}),_0x79c859['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x3db386,_0x1a6e97){
_0x79c859['fn'][_0x1a6e97]=function(_0x40df57,_0x26d373){
return 0x0<arguments['length']?this['on'](_0x1a6e97,null,_0x40df57,_0x26d373):this['trigger'](_0x1a6e97);

};

}),_0x79c859['fn']['extend']({
'hover':function(_0x1dd4d2,_0x2a94da){
return this['mouseenter'](_0x1dd4d2)['mouseleave'](_0x2a94da||_0x1dd4d2);

}
}),_0x3a0baf['focusin']='onfocusin'in _0xe96316,_0x3a0baf['focusin']||_0x79c859['each']({
'focus':'focusin','blur':'focusout'
},function(_0x46c89d,_0x513c2a){
var _0x150d48=function(_0x10adea){
_0x79c859['event']['simulate'](_0x513c2a,_0x10adea['target'],_0x79c859['event']['fix'](_0x10adea));

};
_0x79c859['event']['special'][_0x513c2a]={
'setup':function(){
var _0x16a454=this['ownerDocument']||this,_0x22d82b=_0x351453['access'](_0x16a454,_0x513c2a);
_0x22d82b||_0x16a454['addEventListener'](_0x46c89d,_0x150d48,!0x0),_0x351453['access'](_0x16a454,_0x513c2a,(_0x22d82b||0x0)+0x1);

},'teardown':function(){
var _0x42d7fc=this['ownerDocument']||this,_0x404d61=_0x351453['access'](_0x42d7fc,_0x513c2a)-0x1;
_0x404d61?_0x351453['access'](_0x42d7fc,_0x513c2a,_0x404d61):(_0x42d7fc['removeEventListener'](_0x46c89d,_0x150d48,!0x0),_0x351453['remove'](_0x42d7fc,_0x513c2a));

}
};

});
var _0x1e9eb3=_0xe96316['location'],_0x29e92c=_0x79c859['now'](),_0x4a1400=/\?/;
_0x79c859['parseXML']=function(_0x3276c0){
var _0x2c5a88;
if(!_0x3276c0||'string'!=typeof _0x3276c0)return null;
try{
_0x2c5a88=new _0xe96316['DOMParser']()['parseFromString'](_0x3276c0,'text/xml');

}catch(_0x1a1857){
_0x2c5a88=void 0x0;

}return _0x2c5a88&&!_0x2c5a88['getElementsByTagName']('parsererror')['length']||_0x79c859['error']('Invalid\x20XML:\x20'+_0x3276c0),_0x2c5a88;

};
var _0x21c310=/\[\]$/,_0x12be58=/\r?\n/g,_0x3a5134=/^(?:submit|button|image|reset|file)$/i,_0x3d48ec=/^(?:input|select|textarea|keygen)/i;
_0x79c859['param']=function(_0x73b180,_0x3cd40f){
var _0x228597,_0x50bf77=[],_0x4f24e0=function(_0x33b061,_0x3d6b13){
var _0x233136=_0x79c859['isFunction'](_0x3d6b13)?_0x3d6b13():_0x3d6b13;
_0x50bf77[_0x50bf77['length']]=encodeURIComponent(_0x33b061)+'='+encodeURIComponent(null==_0x233136?'':_0x233136);

};
if(Array['isArray'](_0x73b180)||_0x73b180['jquery']&&!_0x79c859['isPlainObject'](_0x73b180))_0x79c859['each'](_0x73b180,function(){
_0x4f24e0(this['name'],this['value']);

});
else{
for(_0x228597 in _0x73b180)_0x23b846(_0x228597,_0x73b180[_0x228597],_0x3cd40f,_0x4f24e0);

}return _0x50bf77['join']('&');

},_0x79c859['fn']['extend']({
'serialize':function(){
return _0x79c859['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xd4f513=_0x79c859['prop'](this,'elements');
return _0xd4f513?_0x79c859['makeArray'](_0xd4f513):this;

})['filter'](function(){
var _0x13e73e=this['type'];
return this['name']&&!_0x79c859(this)['is'](':disabled')&&_0x3d48ec['test'](this['nodeName'])&&!_0x3a5134['test'](_0x13e73e)&&(this['checked']||!_0x1e267e['test'](_0x13e73e));

})['map'](function(_0x46138b,_0x7ca31a){
var _0x3383a2=_0x79c859(this)['val']();
return null==_0x3383a2?null:Array['isArray'](_0x3383a2)?_0x79c859['map'](_0x3383a2,function(_0x251d6b){
return{
'name':_0x7ca31a['name'],'value':_0x251d6b['replace'](_0x12be58,'\x0d\x0a')
};

}):{
'name':_0x7ca31a['name'],'value':_0x3383a2['replace'](_0x12be58,'\x0d\x0a')
};

})['get']();

}
});
var _0x4f91d5=/%20/g,_0x37768e=/#.*$/,_0x358ed9=/([?&])_=[^&]*/,_0x5602dd=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x45455c=/^(?:GET|HEAD)$/,_0x2c176c=/^\/\//,_0x34aa46={

},_0x59e15f={

},_0x321108='*/'['concat']('*'),_0x5ab97a=_0x245dd1['createElement']('a');
_0x5ab97a['href']=_0x1e9eb3['href'],_0x79c859['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x1e9eb3['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x1e9eb3['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x321108,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x79c859['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1040d9,_0x365df6){
return _0x365df6?_0x35ec36(_0x35ec36(_0x1040d9,_0x79c859['ajaxSettings']),_0x365df6):_0x35ec36(_0x79c859['ajaxSettings'],_0x1040d9);

},'ajaxPrefilter':_0xc87af5(_0x34aa46),'ajaxTransport':_0xc87af5(_0x59e15f),'ajax':function(_0x22b8a0,_0x376c5a){
function _0x71fefd(_0x516598,_0x3d308f,_0x446bd5,_0x5a124e){
var _0x4b0d4c,_0x46b2a8,_0x350ae7,_0x266d4e,_0x2426c1=_0x3d308f;
if(!_0x2e7cf8){
_0x2e7cf8=!0x0,_0x59e907&&_0xe96316['clearTimeout'](_0x59e907),_0x41db5a=void 0x0,_0x1e48d2=_0x5a124e||'',_0x131a68['readyState']=0x0<_0x516598?0x4:0x0,_0x5a124e=0xc8<=_0x516598&&0x12c>_0x516598||0x130===_0x516598;
if(_0x446bd5){
_0x350ae7=_0x5b0939;
for(var _0x3270b9=_0x131a68,_0x37af3d,_0x1825f2,_0x23dc82,_0x2e8d5,_0x1cf4d6=_0x350ae7['contents'],_0x373704=_0x350ae7['dataTypes'];
'*'===_0x373704[0x0];
)_0x373704['shift'](),void 0x0===_0x37af3d&&(_0x37af3d=_0x350ae7['mimeType']||_0x3270b9['getResponseHeader']('Content-Type'));
if(_0x37af3d){
for(_0x1825f2 in _0x1cf4d6)if(_0x1cf4d6[_0x1825f2]&&_0x1cf4d6[_0x1825f2]['test'](_0x37af3d)){
_0x373704['unshift'](_0x1825f2);
break;

}
}if(_0x373704[0x0]in _0x446bd5)_0x23dc82=_0x373704[0x0];
else{
for(_0x1825f2 in _0x446bd5){
if(!_0x373704[0x0]||_0x350ae7['converters'][_0x1825f2+'\x20'+_0x373704[0x0]]){
_0x23dc82=_0x1825f2;
break;

}_0x2e8d5||(_0x2e8d5=_0x1825f2);

}_0x23dc82=_0x23dc82||_0x2e8d5;

}_0x350ae7=_0x446bd5=_0x23dc82?(_0x23dc82!==_0x373704[0x0]&&_0x373704['unshift'](_0x23dc82),_0x446bd5[_0x23dc82]):void 0x0;

}var _0x4de935;
_0x4b8155:{
_0x446bd5=_0x5b0939,_0x37af3d=_0x350ae7,_0x1825f2=_0x131a68,_0x23dc82=_0x5a124e;
var _0x4bb993,_0x255935,_0x933805;
_0x350ae7={

},_0x3270b9=_0x446bd5['dataTypes']['slice']();
if(_0x3270b9[0x1]){
for(_0x4bb993 in _0x446bd5['converters'])_0x350ae7[_0x4bb993['toLowerCase']()]=_0x446bd5['converters'][_0x4bb993];

}for(_0x2e8d5=_0x3270b9['shift']();
_0x2e8d5;
)if(_0x446bd5['responseFields'][_0x2e8d5]&&(_0x1825f2[_0x446bd5['responseFields'][_0x2e8d5]]=_0x37af3d),!_0x933805&&_0x23dc82&&_0x446bd5['dataFilter']&&(_0x37af3d=_0x446bd5['dataFilter'](_0x37af3d,_0x446bd5['dataType'])),_0x933805=_0x2e8d5,_0x2e8d5=_0x3270b9['shift']()){
if('*'===_0x2e8d5)_0x2e8d5=_0x933805;
else{
if('*'!==_0x933805&&_0x933805!==_0x2e8d5){
if(_0x4bb993=_0x350ae7[_0x933805+'\x20'+_0x2e8d5]||_0x350ae7['*\x20'+_0x2e8d5],!_0x4bb993){
for(_0x4de935 in _0x350ae7)if(_0x255935=_0x4de935['split']('\x20'),_0x255935[0x1]===_0x2e8d5&&(_0x4bb993=_0x350ae7[_0x933805+'\x20'+_0x255935[0x0]]||_0x350ae7['*\x20'+_0x255935[0x0]])){
!0x0===_0x4bb993?_0x4bb993=_0x350ae7[_0x4de935]:!0x0!==_0x350ae7[_0x4de935]&&(_0x2e8d5=_0x255935[0x0],_0x3270b9['unshift'](_0x255935[0x1]));
break;

}
}if(!0x0!==_0x4bb993){
if(_0x4bb993&&_0x446bd5['throws'])_0x37af3d=_0x4bb993(_0x37af3d);
else try{
_0x37af3d=_0x4bb993(_0x37af3d);

}catch(_0x40ad23){
_0x4de935={
'state':'parsererror','error':_0x4bb993?_0x40ad23:'No\x20conversion\x20from\x20'+_0x933805+'\x20to\x20'+_0x2e8d5
};
break _0x4b8155;

}
}
}
}
}_0x4de935={
'state':'success','data':_0x37af3d
};

}_0x350ae7=_0x4de935,_0x5a124e?(_0x5b0939['ifModified']&&(_0x266d4e=_0x131a68['getResponseHeader']('Last-Modified'),_0x266d4e&&(_0x79c859['lastModified'][_0x4945be]=_0x266d4e),_0x266d4e=_0x131a68['getResponseHeader']('etag'),_0x266d4e&&(_0x79c859['etag'][_0x4945be]=_0x266d4e)),0xcc===_0x516598||'HEAD'===_0x5b0939['type']?_0x2426c1='nocontent':0x130===_0x516598?_0x2426c1='notmodified':(_0x2426c1=_0x350ae7['state'],_0x4b0d4c=_0x350ae7['data'],_0x46b2a8=_0x350ae7['error'],_0x5a124e=!_0x46b2a8)):(_0x46b2a8=_0x2426c1,!_0x516598&&_0x2426c1||(_0x2426c1='error',0x0>_0x516598&&(_0x516598=0x0))),_0x131a68['status']=_0x516598,_0x131a68['statusText']=(_0x3d308f||_0x2426c1)+'',_0x5a124e?_0x1f9fc7['resolveWith'](_0x152531,[_0x4b0d4c,_0x2426c1,_0x131a68]):_0x1f9fc7['rejectWith'](_0x152531,[_0x131a68,_0x2426c1,_0x46b2a8]),_0x131a68['statusCode'](_0x319391),_0x319391=void 0x0,_0x27d4ec&&_0x481bbb['trigger'](_0x5a124e?'ajaxSuccess':'ajaxError',[_0x131a68,_0x5b0939,_0x5a124e?_0x4b0d4c:_0x46b2a8]),_0x5187d6['fireWith'](_0x152531,[_0x131a68,_0x2426c1]),_0x27d4ec&&(_0x481bbb['trigger']('ajaxComplete',[_0x131a68,_0x5b0939]),--_0x79c859['active']||_0x79c859['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x22b8a0&&(_0x376c5a=_0x22b8a0,_0x22b8a0=void 0x0),_0x376c5a=_0x376c5a||{

};
var _0x41db5a,_0x4945be,_0x1e48d2,_0x54caf2,_0x59e907,_0x20dfea,_0x2e7cf8,_0x27d4ec,_0x4cf1e5,_0x5609aa,_0x5b0939=_0x79c859['ajaxSetup']({

},_0x376c5a),_0x152531=_0x5b0939['context']||_0x5b0939,_0x481bbb=_0x5b0939['context']&&(_0x152531['nodeType']||_0x152531['jquery'])?_0x79c859(_0x152531):_0x79c859['event'],_0x1f9fc7=_0x79c859['Deferred'](),_0x5187d6=_0x79c859['Callbacks']('once\x20memory'),_0x319391=_0x5b0939['statusCode']||{

},_0x48a3d8={

},_0x26a653={

},_0x389590='canceled',_0x131a68={
'readyState':0x0,'getResponseHeader':function(_0x4d2896){
var _0x4a970a;
if(_0x2e7cf8){
if(!_0x54caf2){
for(_0x54caf2={

};
_0x4a970a=_0x5602dd['exec'](_0x1e48d2);
)_0x54caf2[_0x4a970a[0x1]['toLowerCase']()]=_0x4a970a[0x2];

}_0x4a970a=_0x54caf2[_0x4d2896['toLowerCase']()];

}return null==_0x4a970a?null:_0x4a970a;

},'getAllResponseHeaders':function(){
return _0x2e7cf8?_0x1e48d2:null;

},'setRequestHeader':function(_0x142086,_0x4460df){
return null==_0x2e7cf8&&(_0x142086=_0x26a653[_0x142086['toLowerCase']()]=_0x26a653[_0x142086['toLowerCase']()]||_0x142086,_0x48a3d8[_0x142086]=_0x4460df),this;

},'overrideMimeType':function(_0x49373b){
return null==_0x2e7cf8&&(_0x5b0939['mimeType']=_0x49373b),this;

},'statusCode':function(_0x220dc1){
var _0x301485;
if(_0x220dc1){
if(_0x2e7cf8)_0x131a68['always'](_0x220dc1[_0x131a68['status']]);
else{
for(_0x301485 in _0x220dc1)_0x319391[_0x301485]=[_0x319391[_0x301485],_0x220dc1[_0x301485]];

}
}return this;

},'abort':function(_0x5cec57){
return _0x5cec57=_0x5cec57||_0x389590,(_0x41db5a&&_0x41db5a['abort'](_0x5cec57),_0x71fefd(0x0,_0x5cec57),this);

}
};
if(_0x1f9fc7['promise'](_0x131a68),_0x5b0939['url']=((_0x22b8a0||_0x5b0939['url']||_0x1e9eb3['href'])+'')['replace'](_0x2c176c,_0x1e9eb3['protocol']+'//'),_0x5b0939['type']=_0x376c5a['method']||_0x376c5a['type']||_0x5b0939['method']||_0x5b0939['type'],_0x5b0939['dataTypes']=(_0x5b0939['dataType']||'*')['toLowerCase']()['match'](_0x395ce7)||[''],null==_0x5b0939['crossDomain']){
_0x20dfea=_0x245dd1['createElement']('a');
try{
_0x20dfea['href']=_0x5b0939['url'],_0x20dfea['href']=_0x20dfea['href'],_0x5b0939['crossDomain']=_0x5ab97a['protocol']+'//'+_0x5ab97a['host']!=_0x20dfea['protocol']+'//'+_0x20dfea['host'];

}catch(_0xc11b88){
_0x5b0939['crossDomain']=!0x0;

}
}if(_0x5b0939['data']&&_0x5b0939['processData']&&'string'!=typeof _0x5b0939['data']&&(_0x5b0939['data']=_0x79c859['param'](_0x5b0939['data'],_0x5b0939['traditional'])),_0x17f79a(_0x34aa46,_0x5b0939,_0x376c5a,_0x131a68),_0x2e7cf8)return _0x131a68;
(_0x27d4ec=_0x79c859['event']&&_0x5b0939['global'])&&0x0===_0x79c859['active']++&&_0x79c859['event']['trigger']('ajaxStart'),_0x5b0939['type']=_0x5b0939['type']['toUpperCase'](),_0x5b0939['hasContent']=!_0x45455c['test'](_0x5b0939['type']),_0x4945be=_0x5b0939['url']['replace'](_0x37768e,''),_0x5b0939['hasContent']?_0x5b0939['data']&&_0x5b0939['processData']&&0x0===(_0x5b0939['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x5b0939['data']=_0x5b0939['data']['replace'](_0x4f91d5,'+')):(_0x5609aa=_0x5b0939['url']['slice'](_0x4945be['length']),_0x5b0939['data']&&(_0x4945be+=(_0x4a1400['test'](_0x4945be)?'&':'?')+_0x5b0939['data'],delete _0x5b0939['data']),!0x1===_0x5b0939['cache']&&(_0x4945be=_0x4945be['replace'](_0x358ed9,'$1'),_0x5609aa=(_0x4a1400['test'](_0x4945be)?'&':'?')+'_='+_0x29e92c++ +_0x5609aa),_0x5b0939['url']=_0x4945be+_0x5609aa),_0x5b0939['ifModified']&&(_0x79c859['lastModified'][_0x4945be]&&_0x131a68['setRequestHeader']('If-Modified-Since',_0x79c859['lastModified'][_0x4945be]),_0x79c859['etag'][_0x4945be]&&_0x131a68['setRequestHeader']('If-None-Match',_0x79c859['etag'][_0x4945be])),(_0x5b0939['data']&&_0x5b0939['hasContent']&&!0x1!==_0x5b0939['contentType']||_0x376c5a['contentType'])&&_0x131a68['setRequestHeader']('Content-Type',_0x5b0939['contentType']),_0x131a68['setRequestHeader']('Accept',_0x5b0939['dataTypes'][0x0]&&_0x5b0939['accepts'][_0x5b0939['dataTypes'][0x0]]?_0x5b0939['accepts'][_0x5b0939['dataTypes'][0x0]]+('*'!==_0x5b0939['dataTypes'][0x0]?',\x20'+_0x321108+';
\x20q=0.01':''):_0x5b0939['accepts']['*']);
for(_0x4cf1e5 in _0x5b0939['headers'])_0x131a68['setRequestHeader'](_0x4cf1e5,_0x5b0939['headers'][_0x4cf1e5]);
if(_0x5b0939['beforeSend']&&(!0x1===_0x5b0939['beforeSend']['call'](_0x152531,_0x131a68,_0x5b0939)||_0x2e7cf8))return _0x131a68['abort']();
if(_0x389590='abort',_0x5187d6['add'](_0x5b0939['complete']),_0x131a68['done'](_0x5b0939['success']),_0x131a68['fail'](_0x5b0939['error']),_0x41db5a=_0x17f79a(_0x59e15f,_0x5b0939,_0x376c5a,_0x131a68)){
if(_0x131a68['readyState']=0x1,_0x27d4ec&&_0x481bbb['trigger']('ajaxSend',[_0x131a68,_0x5b0939]),_0x2e7cf8)return _0x131a68;
_0x5b0939['async']&&0x0<_0x5b0939['timeout']&&(_0x59e907=_0xe96316['setTimeout'](function(){
_0x131a68['abort']('timeout');

},_0x5b0939['timeout']));
try{
_0x2e7cf8=!0x1,_0x41db5a['send'](_0x48a3d8,_0x71fefd);

}catch(_0x190e83){
if(_0x2e7cf8)throw _0x190e83;
_0x71fefd(-0x1,_0x190e83);

}
}else _0x71fefd(-0x1,'No\x20Transport');
return _0x131a68;

},'getJSON':function(_0xc12470,_0x558d88,_0x397b7f){
return _0x79c859['get'](_0xc12470,_0x558d88,_0x397b7f,'json');

},'getScript':function(_0x44b415,_0x19be7c){
return _0x79c859['get'](_0x44b415,void 0x0,_0x19be7c,'script');

}
}),_0x79c859['each'](['get','post'],function(_0x1d8f79,_0x138b4d){
_0x79c859[_0x138b4d]=function(_0xd9b935,_0x19911a,_0x3d9874,_0x5e9d4b){
return _0x79c859['isFunction'](_0x19911a)&&(_0x5e9d4b=_0x5e9d4b||_0x3d9874,_0x3d9874=_0x19911a,_0x19911a=void 0x0),_0x79c859['ajax'](_0x79c859['extend']({
'url':_0xd9b935,'type':_0x138b4d,'dataType':_0x5e9d4b,'data':_0x19911a,'success':_0x3d9874
},_0x79c859['isPlainObject'](_0xd9b935)&&_0xd9b935));

};

}),_0x79c859['_evalUrl']=function(_0x2f1d5a){
return _0x79c859['ajax']({
'url':_0x2f1d5a,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x79c859['fn']['extend']({
'wrapAll':function(_0x1f92ac){
var _0x50ef9c;
return this[0x0]&&(_0x79c859['isFunction'](_0x1f92ac)&&(_0x1f92ac=_0x1f92ac['call'](this[0x0])),_0x50ef9c=_0x79c859(_0x1f92ac,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x50ef9c['insertBefore'](this[0x0]),_0x50ef9c['map'](function(){
for(var _0x4328a4=this;
_0x4328a4['firstElementChild'];
)_0x4328a4=_0x4328a4['firstElementChild'];
return _0x4328a4;

})['append'](this)),this;

},'wrapInner':function(_0x295ea8){
return _0x79c859['isFunction'](_0x295ea8)?this['each'](function(_0x3600e2){
_0x79c859(this)['wrapInner'](_0x295ea8['call'](this,_0x3600e2));

}):this['each'](function(){
var _0x3c38ab=_0x79c859(this),_0x47e6da=_0x3c38ab['contents']();
_0x47e6da['length']?_0x47e6da['wrapAll'](_0x295ea8):_0x3c38ab['append'](_0x295ea8);

});

},'wrap':function(_0x31637d){
var _0x201d9f=_0x79c859['isFunction'](_0x31637d);
return this['each'](function(_0x503e8e){
_0x79c859(this)['wrapAll'](_0x201d9f?_0x31637d['call'](this,_0x503e8e):_0x31637d);

});

},'unwrap':function(_0x4d0635){
return this['parent'](_0x4d0635)['not']('body')['each'](function(){
_0x79c859(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x79c859['expr']['pseudos']['hidden']=function(_0x2a02f3){
return!_0x79c859['expr']['pseudos']['visible'](_0x2a02f3);

},_0x79c859['expr']['pseudos']['visible']=function(_0x5b35c8){
return!(!_0x5b35c8['offsetWidth']&&!_0x5b35c8['offsetHeight']&&!_0x5b35c8['getClientRects']()['length']);

},_0x79c859['ajaxSettings']['xhr']=function(){
try{
return new _0xe96316['XMLHttpRequest']();

}catch(_0x4e6cdd){

}
};
var _0x3635bf={
'0':0xc8,0x4c7:0xcc
},_0x1a29fc=_0x79c859['ajaxSettings']['xhr']();
_0x3a0baf['cors']=!!_0x1a29fc&&'withCredentials'in _0x1a29fc,_0x3a0baf['ajax']=_0x1a29fc=!!_0x1a29fc,_0x79c859['ajaxTransport'](function(_0x3505e3){
var _0x2d96ad,_0x19759d;
if(_0x3a0baf['cors']||_0x1a29fc&&!_0x3505e3['crossDomain'])return{
'send':function(_0xdc3e14,_0x43bb64){
var _0xcd045c,_0x4e5725=_0x3505e3['xhr']();
if(_0x4e5725['open'](_0x3505e3['type'],_0x3505e3['url'],_0x3505e3['async'],_0x3505e3['username'],_0x3505e3['password']),_0x3505e3['xhrFields']){
for(_0xcd045c in _0x3505e3['xhrFields'])_0x4e5725[_0xcd045c]=_0x3505e3['xhrFields'][_0xcd045c];

}_0x3505e3['mimeType']&&_0x4e5725['overrideMimeType']&&_0x4e5725['overrideMimeType'](_0x3505e3['mimeType']),_0x3505e3['crossDomain']||_0xdc3e14['X-Requested-With']||(_0xdc3e14['X-Requested-With']='XMLHttpRequest');
for(_0xcd045c in _0xdc3e14)_0x4e5725['setRequestHeader'](_0xcd045c,_0xdc3e14[_0xcd045c]);
_0x2d96ad=function(_0x5e0101){
return function(){
_0x2d96ad&&(_0x2d96ad=_0x19759d=_0x4e5725['onload']=_0x4e5725['onerror']=_0x4e5725['onabort']=_0x4e5725['onreadystatechange']=null,'abort'===_0x5e0101?_0x4e5725['abort']():'error'===_0x5e0101?'number'!=typeof _0x4e5725['status']?_0x43bb64(0x0,'error'):_0x43bb64(_0x4e5725['status'],_0x4e5725['statusText']):_0x43bb64(_0x3635bf[_0x4e5725['status']]||_0x4e5725['status'],_0x4e5725['statusText'],'text'!==(_0x4e5725['responseType']||'text')||'string'!=typeof _0x4e5725['responseText']?{
'binary':_0x4e5725['response']
}:{
'text':_0x4e5725['responseText']
},_0x4e5725['getAllResponseHeaders']()));

};

},_0x4e5725['onload']=_0x2d96ad(),_0x19759d=_0x4e5725['onerror']=_0x2d96ad('error'),void 0x0!==_0x4e5725['onabort']?_0x4e5725['onabort']=_0x19759d:_0x4e5725['onreadystatechange']=function(){
0x4===_0x4e5725['readyState']&&_0xe96316['setTimeout'](function(){
_0x2d96ad&&_0x19759d();

});

},_0x2d96ad=_0x2d96ad('abort');
try{
_0x4e5725['send'](_0x3505e3['hasContent']&&_0x3505e3['data']||null);

}catch(_0x2cc4b1){
if(_0x2d96ad)throw _0x2cc4b1;

}
},'abort':function(){
_0x2d96ad&&_0x2d96ad();

}
};

}),_0x79c859['ajaxPrefilter'](function(_0x29069a){
_0x29069a['crossDomain']&&(_0x29069a['contents']['script']=!0x1);

}),_0x79c859['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x41b09d){
return _0x79c859['globalEval'](_0x41b09d),_0x41b09d;

}
}
}),_0x79c859['ajaxPrefilter']('script',function(_0x6dc212){
void 0x0===_0x6dc212['cache']&&(_0x6dc212['cache']=!0x1),_0x6dc212['crossDomain']&&(_0x6dc212['type']='GET');

}),_0x79c859['ajaxTransport']('script',function(_0x5b963d){
if(_0x5b963d['crossDomain']){
var _0x1db9b9,_0x386f58;
return{
'send':function(_0x7ace62,_0x396318){
_0x1db9b9=_0x79c859('<script>')['prop']({
'charset':_0x5b963d['scriptCharset'],'src':_0x5b963d['url']
})['on']('load\x20error',_0x386f58=function(_0x1cd663){
_0x1db9b9['remove'](),_0x386f58=null,_0x1cd663&&_0x396318('error'===_0x1cd663['type']?0x194:0xc8,_0x1cd663['type']);

}),_0x245dd1['head']['appendChild'](_0x1db9b9[0x0]);

},'abort':function(){
_0x386f58&&_0x386f58();

}
};

}
});
var _0x3be707=[],_0x2b7a22=/(=)\?(?=&|$)|\?\?/;
_0x79c859['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x191a42=_0x3be707['pop']()||_0x79c859['expando']+'_'+_0x29e92c++;
return this[_0x191a42]=!0x0,_0x191a42;

}
}),_0x79c859['ajaxPrefilter']('json\x20jsonp',function(_0x234a12,_0x2f0949,_0xe66059){
var _0x156c74,_0x5b5678,_0xc8a366,_0x357e0a=!0x1!==_0x234a12['jsonp']&&(_0x2b7a22['test'](_0x234a12['url'])?'url':'string'==typeof _0x234a12['data']&&0x0===(_0x234a12['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x2b7a22['test'](_0x234a12['data'])&&'data');
if(_0x357e0a||'jsonp'===_0x234a12['dataTypes'][0x0])return _0x156c74=_0x234a12['jsonpCallback']=_0x79c859['isFunction'](_0x234a12['jsonpCallback'])?_0x234a12['jsonpCallback']():_0x234a12['jsonpCallback'],_0x357e0a?_0x234a12[_0x357e0a]=_0x234a12[_0x357e0a]['replace'](_0x2b7a22,'$1'+_0x156c74):!0x1!==_0x234a12['jsonp']&&(_0x234a12['url']+=(_0x4a1400['test'](_0x234a12['url'])?'&':'?')+_0x234a12['jsonp']+'='+_0x156c74),_0x234a12['converters']['script\x20json']=function(){
return _0xc8a366||_0x79c859['error'](_0x156c74+'\x20was\x20not\x20called'),_0xc8a366[0x0];

},_0x234a12['dataTypes'][0x0]='json',_0x5b5678=_0xe96316[_0x156c74],_0xe96316[_0x156c74]=function(){
_0xc8a366=arguments;

},_0xe66059['always'](function(){
void 0x0===_0x5b5678?_0x79c859(_0xe96316)['removeProp'](_0x156c74):_0xe96316[_0x156c74]=_0x5b5678,_0x234a12[_0x156c74]&&(_0x234a12['jsonpCallback']=_0x2f0949['jsonpCallback'],_0x3be707['push'](_0x156c74)),_0xc8a366&&_0x79c859['isFunction'](_0x5b5678)&&_0x5b5678(_0xc8a366[0x0]),_0xc8a366=_0x5b5678=void 0x0;

}),'script';

});
var _0x3f58c2=_0x3a0baf,_0x718fab,_0x6c56af=_0x245dd1['implementation']['createHTMLDocument']('')['body'];
_0x718fab=(_0x6c56af['innerHTML']='<form></form><form></form>',0x2===_0x6c56af['childNodes']['length']),_0x3f58c2['createHTMLDocument']=_0x718fab,_0x79c859['parseHTML']=function(_0x221195,_0x47e1fe,_0x188f27){
if('string'!=typeof _0x221195)return[];
'boolean'==typeof _0x47e1fe&&(_0x188f27=_0x47e1fe,_0x47e1fe=!0x1);
var _0x56af0d,_0x4c5a2f,_0x47bed8;
return _0x47e1fe||(_0x3a0baf['createHTMLDocument']?(_0x47e1fe=_0x245dd1['implementation']['createHTMLDocument'](''),_0x56af0d=_0x47e1fe['createElement']('base'),_0x56af0d['href']=_0x245dd1['location']['href'],_0x47e1fe['head']['appendChild'](_0x56af0d)):_0x47e1fe=_0x245dd1),_0x4c5a2f=_0xa01937['exec'](_0x221195),_0x47bed8=!_0x188f27&&[],_0x4c5a2f?[_0x47e1fe['createElement'](_0x4c5a2f[0x1])]:(_0x4c5a2f=_0x11748e([_0x221195],_0x47e1fe,_0x47bed8),_0x47bed8&&_0x47bed8['length']&&_0x79c859(_0x47bed8)['remove'](),_0x79c859['merge']([],_0x4c5a2f['childNodes']));

},_0x79c859['fn']['load']=function(_0x2b62cb,_0x446755,_0x29e641){
var _0x4c8fe3,_0x10050e,_0xdc49d3,_0x4e24c9=this,_0x12479e=_0x2b62cb['indexOf']('\x20');
return-0x1<_0x12479e&&(_0x4c8fe3=_0xcf70e2(_0x2b62cb['slice'](_0x12479e)),_0x2b62cb=_0x2b62cb['slice'](0x0,_0x12479e)),_0x79c859['isFunction'](_0x446755)?(_0x29e641=_0x446755,_0x446755=void 0x0):_0x446755&&'object'==typeof _0x446755&&(_0x10050e='POST'),0x0<_0x4e24c9['length']&&_0x79c859['ajax']({
'url':_0x2b62cb,'type':_0x10050e||'GET','dataType':'html','data':_0x446755
})['done'](function(_0x524a7f){
_0xdc49d3=arguments,_0x4e24c9['html'](_0x4c8fe3?_0x79c859('<div>')['append'](_0x79c859['parseHTML'](_0x524a7f))['find'](_0x4c8fe3):_0x524a7f);

})['always'](_0x29e641&&function(_0x56ffba,_0x111fef){
_0x4e24c9['each'](function(){
_0x29e641['apply'](this,_0xdc49d3||[_0x56ffba['responseText'],_0x111fef,_0x56ffba]);

});

}),this;

},_0x79c859['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x55a129,_0x43686b){
_0x79c859['fn'][_0x43686b]=function(_0x23dfd3){
return this['on'](_0x43686b,_0x23dfd3);

};

}),_0x79c859['expr']['pseudos']['animated']=function(_0x5144d2){
return _0x79c859['grep'](_0x79c859['timers'],function(_0x354a07){
return _0x5144d2===_0x354a07['elem'];

})['length'];

},_0x79c859['offset']={
'setOffset':function(_0x2da82b,_0x5200d5,_0xa18a60){
var _0x3934f9,_0x1fb4be,_0x4742c2,_0x2b7649,_0x20c8b8,_0x260c88,_0x4bc232=_0x79c859['css'](_0x2da82b,'position'),_0x37854a=_0x79c859(_0x2da82b),_0x1acc73={

};
'static'===_0x4bc232&&(_0x2da82b['style']['position']='relative'),_0x20c8b8=_0x37854a['offset'](),_0x4742c2=_0x79c859['css'](_0x2da82b,'top'),_0x260c88=_0x79c859['css'](_0x2da82b,'left'),('absolute'===_0x4bc232||'fixed'===_0x4bc232)&&-0x1<(_0x4742c2+_0x260c88)['indexOf']('auto')?(_0x3934f9=_0x37854a['position'](),_0x2b7649=_0x3934f9['top'],_0x1fb4be=_0x3934f9['left']):(_0x2b7649=parseFloat(_0x4742c2)||0x0,_0x1fb4be=parseFloat(_0x260c88)||0x0),_0x79c859['isFunction'](_0x5200d5)&&(_0x5200d5=_0x5200d5['call'](_0x2da82b,_0xa18a60,_0x79c859['extend']({

},_0x20c8b8))),null!=_0x5200d5['top']&&(_0x1acc73['top']=_0x5200d5['top']-_0x20c8b8['top']+_0x2b7649),null!=_0x5200d5['left']&&(_0x1acc73['left']=_0x5200d5['left']-_0x20c8b8['left']+_0x1fb4be),'using'in _0x5200d5?_0x5200d5['using']['call'](_0x2da82b,_0x1acc73):_0x37854a['css'](_0x1acc73);

}
},_0x79c859['fn']['extend']({
'offset':function(_0x41724f){
if(arguments['length'])return void 0x0===_0x41724f?this:this['each'](function(_0x1b2961){
_0x79c859['offset']['setOffset'](this,_0x41724f,_0x1b2961);

});
var _0x225431,_0x559945,_0x1145b5,_0x1dd39e,_0x515b80=this[0x0];
if(_0x515b80)return _0x515b80['getClientRects']()['length']?(_0x1145b5=_0x515b80['getBoundingClientRect'](),_0x225431=_0x515b80['ownerDocument'],_0x559945=_0x225431['documentElement'],_0x1dd39e=_0x225431['defaultView'],{
'top':_0x1145b5['top']+_0x1dd39e['pageYOffset']-_0x559945['clientTop'],'left':_0x1145b5['left']+_0x1dd39e['pageXOffset']-_0x559945['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x3ac850,_0x15e224,_0x46aa30=this[0x0],_0x3272ce={
'top':0x0,'left':0x0
};
return'fixed'===_0x79c859['css'](_0x46aa30,'position')?_0x15e224=_0x46aa30['getBoundingClientRect']():(_0x3ac850=this['offsetParent'](),_0x15e224=this['offset'](),_0x215380(_0x3ac850[0x0],'html')||(_0x3272ce=_0x3ac850['offset']()),_0x3272ce={
'top':_0x3272ce['top']+_0x79c859['css'](_0x3ac850[0x0],'borderTopWidth',!0x0),'left':_0x3272ce['left']+_0x79c859['css'](_0x3ac850[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x15e224['top']-_0x3272ce['top']-_0x79c859['css'](_0x46aa30,'marginTop',!0x0),'left':_0x15e224['left']-_0x3272ce['left']-_0x79c859['css'](_0x46aa30,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x1fe3da=this['offsetParent'];
_0x1fe3da&&'static'===_0x79c859['css'](_0x1fe3da,'position');
)_0x1fe3da=_0x1fe3da['offsetParent'];
return _0x1fe3da||_0x1a4bf2;

});

}
}),_0x79c859['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x38cfa3,_0x393d6a){
var _0x413666='pageYOffset'===_0x393d6a;
_0x79c859['fn'][_0x38cfa3]=function(_0x4154ce){
return _0x238fc6(this,function(_0x19df92,_0x4fff61,_0x538550){
var _0x15581d;
return _0x79c859['isWindow'](_0x19df92)?_0x15581d=_0x19df92:0x9===_0x19df92['nodeType']&&(_0x15581d=_0x19df92['defaultView']),void 0x0===_0x538550?_0x15581d?_0x15581d[_0x393d6a]:_0x19df92[_0x4fff61]:void(_0x15581d?_0x15581d['scrollTo'](_0x413666?_0x15581d['pageXOffset']:_0x538550,_0x413666?_0x538550:_0x15581d['pageYOffset']):_0x19df92[_0x4fff61]=_0x538550);

},_0x38cfa3,_0x4154ce,arguments['length']);

};

}),_0x79c859['each'](['top','left'],function(_0x230e92,_0x21be1b){
_0x79c859['cssHooks'][_0x21be1b]=_0x477e61(_0x3a0baf['pixelPosition'],function(_0x1ac6d6,_0x20ff91){
if(_0x20ff91)return _0x20ff91=_0x225789(_0x1ac6d6,_0x21be1b),_0x18f4ad['test'](_0x20ff91)?_0x79c859(_0x1ac6d6)['position']()[_0x21be1b]+'px':_0x20ff91;

});

}),_0x79c859['each']({
'Height':'height','Width':'width'
},function(_0x804355,_0x506c4c){
_0x79c859['each']({
'padding':'inner'+_0x804355,'content':_0x506c4c,'':'outer'+_0x804355
},function(_0x760665,_0x39dfeb){
_0x79c859['fn'][_0x39dfeb]=function(_0x3aeda6,_0x4f3dc7){
var _0x15db74=arguments['length']&&(_0x760665||'boolean'!=typeof _0x3aeda6),_0x219af7=_0x760665||(!0x0===_0x3aeda6||!0x0===_0x4f3dc7?'margin':'border');
return _0x238fc6(this,function(_0x9679d7,_0x53d4c9,_0x27eb85){
var _0x3ec36f;
return _0x79c859['isWindow'](_0x9679d7)?0x0===_0x39dfeb['indexOf']('outer')?_0x9679d7['inner'+_0x804355]:_0x9679d7['document']['documentElement']['client'+_0x804355]:0x9===_0x9679d7['nodeType']?(_0x3ec36f=_0x9679d7['documentElement'],Math['max'](_0x9679d7['body']['scroll'+_0x804355],_0x3ec36f['scroll'+_0x804355],_0x9679d7['body']['offset'+_0x804355],_0x3ec36f['offset'+_0x804355],_0x3ec36f['client'+_0x804355])):void 0x0===_0x27eb85?_0x79c859['css'](_0x9679d7,_0x53d4c9,_0x219af7):_0x79c859['style'](_0x9679d7,_0x53d4c9,_0x27eb85,_0x219af7);

},_0x506c4c,_0x15db74?_0x3aeda6:void 0x0,_0x15db74);

};

});

}),_0x79c859['fn']['extend']({
'bind':function(_0x10cf95,_0x30c9bd,_0x35055c){
return this['on'](_0x10cf95,null,_0x30c9bd,_0x35055c);

},'unbind':function(_0x128793,_0x1f3c68){
return this['off'](_0x128793,null,_0x1f3c68);

},'delegate':function(_0x270088,_0xce45ff,_0x2a08ff,_0x19b6a7){
return this['on'](_0xce45ff,_0x270088,_0x2a08ff,_0x19b6a7);

},'undelegate':function(_0x412750,_0x2e8b69,_0x18db31){
return 0x1===arguments['length']?this['off'](_0x412750,'**'):this['off'](_0x2e8b69,_0x412750||'**',_0x18db31);

}
}),_0x79c859['holdReady']=function(_0x1cb3b6){
_0x1cb3b6?_0x79c859['readyWait']++:_0x79c859['ready'](!0x0);

},_0x79c859['isArray']=Array['isArray'],_0x79c859['parseJSON']=JSON['parse'],_0x79c859['nodeName']=_0x215380,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x79c859;

});
var _0xebe806=_0xe96316['jQuery'],_0x5646b2=_0xe96316['$'];
return _0x79c859['noConflict']=function(_0x9d6032){
return _0xe96316['$']===_0x79c859&&(_0xe96316['$']=_0x5646b2),_0x9d6032&&_0xe96316['jQuery']===_0x79c859&&(_0xe96316['jQuery']=_0xebe806),_0x79c859;

},_0x3c9a00||(_0xe96316['jQuery']=_0xe96316['$']=_0x79c859),_0x79c859;

});
function getInternetExplorerVersion(){
var _0x173021=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x173021=parseFloat(RegExp['$1'])),_0x173021;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x5b39f9){
for(var _0x45b2b5=window['location']['search']['substring'](0x1)['split']('&'),_0xa84762=0x0;
_0xa84762<_0x45b2b5['length'];
_0xa84762++){
var _0x3442b4=_0x45b2b5[_0xa84762]['match'](/([^=]+?)=(.+)/);
if(_0x3442b4&&decodeURIComponent(_0x3442b4[0x1])==_0x5b39f9)return decodeURIComponent(_0x3442b4[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x130abc,_0xd04894){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0xd04894||null,this['settings']={

};
for(var _0x51cc25 in this['defaults'])this['settings'][_0x51cc25]=this['defaults'][_0x51cc25];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x130abc)){
for(var _0x55985c in _0x130abc)this['settings'][_0x55985c]=_0x130abc[_0x55985c];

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
var _0x48b4de=this,_0x418f35=this['settings'],_0xa0c8bc={

},_0x4f4dcc;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0xa0c8bc=jukebox['Manager']['features']);
if(!0x0===_0xa0c8bc['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x2a4c6f=function(_0x432454){
_0x48b4de['__addToManager'](_0x432454);

};
this['context']['addEventListener']('canplaythrough',_0x2a4c6f,!0x0),window['setTimeout'](function(){
_0x48b4de['context']['removeEventListener']('canplaythrough',_0x2a4c6f,!0x0),_0x2a4c6f('timeout');

},_0x418f35['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x4f4dcc in this['HTML5API'])this[_0x4f4dcc]=this['HTML5API'][_0x4f4dcc];
0x1<_0xa0c8bc['channels']?!0x0===_0x418f35['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x418f35['spritemap'][_0x418f35['autoplay']]&&this['play'](_0x418f35['autoplay']):0x1===_0xa0c8bc['channels']&&void 0x0!==_0x418f35['spritemap'][_0x418f35['autoplay']]&&(this['backgroundMusic']=_0x418f35['spritemap'][_0x418f35['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x418f35['autoplay'])),0x1==_0xa0c8bc['channels']&&!0x0!==_0x418f35['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x48b4de['isPlaying']&&(_0x48b4de['pause'](),_0x48b4de['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x48b4de['__wasAutoPaused']&&(_0x48b4de['resume'](),delete _0x48b4de['_wasAutoPaused']);

}));

}else{
if(!0x0===_0xa0c8bc['flashaudio']){
for(_0x4f4dcc in this['FLASHAPI'])this[_0x4f4dcc]=this['FLASHAPI'][_0x4f4dcc];
_0xa0c8bc=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x418f35['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0xa0c8bc),!0x0===_0x418f35['autoplay']?this['play'](0x0):_0x418f35['spritemap'][_0x418f35['autoplay']]&&this['play'](_0x418f35['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x4a1d7d){
var _0x2569e5,_0x284e6c=this['settings']['flashMediaElement'],_0x15a918,_0x17e16e={
'flashvars':_0x4a1d7d['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x2569e5=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2569e5);
var _0x3c6457=document['createElement']('object');
_0x3c6457['id']='jukebox-flashstream-'+this['id'],_0x3c6457['setAttribute']('type','application/x-shockwave-flash'),_0x3c6457['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x3c6457['setAttribute']('width','0'),_0x3c6457['setAttribute']('height','0'),_0x17e16e['movie']=_0x284e6c+'?x='+(Date['now']?Date['now']():+new Date()),_0x17e16e['flashvars']=_0x4a1d7d['join']('&amp;
');
for(_0x15a918 in _0x17e16e)_0x4a1d7d=document['createElement']('param'),_0x4a1d7d['setAttribute']('name',_0x15a918),_0x4a1d7d['setAttribute']('value',_0x17e16e[_0x15a918]),_0x3c6457['appendChild'](_0x4a1d7d);
_0x2569e5['outerHTML']=_0x3c6457['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x2569e5=document['createElement']('embed'),_0x2569e5['id']='jukebox-flashstream-'+this['id'],_0x2569e5['setAttribute']('type','application/x-shockwave-flash'),_0x2569e5['setAttribute']('width','100'),_0x2569e5['setAttribute']('height','100'),_0x17e16e['play']=!0x1,_0x17e16e['loop']=!0x1,_0x17e16e['src']=_0x284e6c+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x15a918 in _0x17e16e)_0x2569e5['setAttribute'](_0x15a918,_0x17e16e[_0x15a918]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x2569e5),this['context']=_0x2569e5;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x418cc9=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x418cc9,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x418cc9-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3ce076,_0x4cdbc9){
if(null!==this['isPlaying']&&!0x0!==_0x4cdbc9)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3ce076,this['id']);
else{
var _0x321498=this['settings']['spritemap'],_0x32f8b9;
if(void 0x0!==_0x321498[_0x3ce076])_0x32f8b9=_0x321498[_0x3ce076]['start'];
else{
if('number'===typeof _0x3ce076){
_0x32f8b9=_0x3ce076;
for(var _0x279c9e in _0x321498)if(_0x32f8b9>=_0x321498[_0x279c9e]['start']&&_0x32f8b9<=_0x321498[_0x279c9e]['end']){
_0x3ce076=_0x279c9e;
break;

}
}
}void 0x0!==_0x32f8b9&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x321498[_0x3ce076])&&(this['isPlaying']=this['settings']['spritemap'][_0x3ce076],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x32f8b9));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x550d00){
_0x550d00='number'===typeof _0x550d00?_0x550d00:this['__lastPosition'];
if(null!==_0x550d00)return this['play'](_0x550d00),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x3183c7){
return this['context']['volume']=_0x3183c7,0.0001>Math['abs'](this['context']['volume']-_0x3183c7)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x2071ee){
try{
return this['context']['currentTime']=_0x2071ee,!0x0;

}catch(_0x5168fe){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x335343){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x335343),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1dc75c){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1dc75c):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x3fce25){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x133b81 in this['defaults'])this['settings'][_0x133b81]=this['defaults'][_0x133b81];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x3fce25)){
for(var _0x38df44 in _0x3fce25)this['settings'][_0x38df44]=_0x3fce25[_0x38df44];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x3ed475=window['Audio']&&new Audio();
if(_0x3ed475&&_0x3ed475['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0xb36d23=[{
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
}],_0x5d55ab,_0x1c4716,_0x24dcea=0x0,_0xe5a2bd=_0xb36d23['length'];
_0x24dcea<_0xe5a2bd;
_0x24dcea++)if(_0x1c4716=_0xb36d23[_0x24dcea]['e'],_0xb36d23[_0x24dcea]['m']['length']&&'object'===typeof _0xb36d23[_0x24dcea]['m']){
for(var _0x419993=0x0,_0x2572ab=_0xb36d23[_0x24dcea]['m']['length'];
_0x419993<_0x2572ab;
_0x419993++)if(_0x5d55ab=_0xb36d23[_0x24dcea]['m'][_0x419993],''!==_0x3ed475['canPlayType'](_0x5d55ab)){
this['codecs'][_0x1c4716]=_0x5d55ab;
break;

}else this['codecs'][_0x1c4716]||(this['codecs'][_0x1c4716]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x3ed475['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x3ed475['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x25c228){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x436c42){
return this['__players']&&void 0x0!==this['__players'][_0x436c42]?this['__players'][_0x436c42]:null;

},'__getClone':function(_0x55b7c,_0x28f52f){
for(var _0x164fd0 in this['__clones']){
var _0xd5fcc3=this['__clones'][_0x164fd0];
if(null===_0xd5fcc3['isPlaying']&&_0xd5fcc3['origin']===_0x55b7c)return _0xd5fcc3;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x28f52f)){
_0x164fd0={

};
for(var _0x57df73 in _0x28f52f)_0x164fd0[_0x57df73]=_0x28f52f[_0x57df73];
return _0x164fd0['autoplay']=!0x1,_0x57df73=new jukebox['Player'](_0x164fd0,_0x55b7c),_0x57df73['isClone']=!0x0,_0x57df73['wasReady']=!0x1,this['__clones'][_0x57df73['id']]=_0x57df73;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x4dc175=this['__queue'][0x0],_0x27a751=this['__getPlayerById'](_0x4dc175['origin']);
if(null!==_0x27a751){
var _0x26cee1=this['__getClone'](_0x4dc175['origin'],_0x27a751['settings']);
null!==_0x26cee1&&(!0x0===this['features']['volume']&&(_0x27a751=this['__players'][_0x4dc175['origin']])&&_0x26cee1['setVolume'](_0x27a751['getVolume']()),this['add'](_0x26cee1),_0x26cee1['play'](_0x4dc175['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x26cee1 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x4dc175=this['__queue'][0x0],_0x27a751=this['__getPlayerById'](_0x4dc175['origin']),null!==_0x27a751&&_0x27a751['play'](_0x4dc175['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x4dc175=this['__players'][_0x26cee1],_0x27a751=_0x4dc175['getCurrentTime']()||0x0,_0x4dc175['isPlaying']&&!0x1===_0x4dc175['wasReady']?_0x4dc175['wasReady']=_0x4dc175['setCurrentTime'](_0x4dc175['isPlaying']['start']):_0x4dc175['isPlaying']&&!0x0===_0x4dc175['wasReady']?_0x27a751>_0x4dc175['isPlaying']['end']&&(!0x0===_0x4dc175['isPlaying']['loop']?_0x4dc175['play'](_0x4dc175['isPlaying']['start'],!0x0):_0x4dc175['stop']()):_0x4dc175['isClone']&&null===_0x4dc175['isPlaying']?this['remove'](_0x4dc175):void 0x0!==_0x4dc175['backgroundMusic']&&null===_0x4dc175['isPlaying']&&_0x27a751>_0x4dc175['backgroundMusic']['end']&&_0x4dc175['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0xc683a2){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0xc683a2)&&(_0xc683a2=[_0xc683a2]);
for(var _0x6b891a=0x0,_0x2185de=_0xc683a2['length'];
_0x6b891a<_0x2185de;
_0x6b891a++){
var _0x2bdc60=_0xc683a2[_0x6b891a],_0x3887c7=_0x2bdc60['match'](/\.([^\.]*)$/)[0x1];
if(_0x3887c7&&this['codecs'][_0x3887c7])return _0x2bdc60;

}return null;

},'add':function(_0x3b61dc){
return _0x3b61dc instanceof jukebox['Player']&&void 0x0===this['__players'][_0x3b61dc['id']]?(this['__playersLength']++,this['__players'][_0x3b61dc['id']]=_0x3b61dc,!0x0):!0x1;

},'remove':function(_0xff295c){
return _0xff295c instanceof jukebox['Player']&&void 0x0!==this['__players'][_0xff295c['id']]?(this['__playersLength']--,delete this['__players'][_0xff295c['id']],!0x0):!0x1;

},'addToQueue':function(_0x4f62b6,_0x32c2bc){
return('string'===typeof _0x4f62b6||'number'===typeof _0x4f62b6)&&void 0x0!==this['__players'][_0x32c2bc]?(this['__queue']['push']({
'pointer':_0x4f62b6,'origin':_0x32c2bc
}),!0x0):!0x1;

}
},(function(){
var _0x3960c8=function(){
this['init']();

};
_0x3960c8['prototype']={
'init':function(){
var _0x28f6e3=this||_0x44ba21;
return _0x28f6e3['_counter']=0x3e8,_0x28f6e3['_html5AudioPool']=[],_0x28f6e3['html5PoolSize']=0xa,_0x28f6e3['_codecs']={

},_0x28f6e3['_howls']=[],_0x28f6e3['_muted']=!0x1,_0x28f6e3['_volume']=0x1,_0x28f6e3['_canPlayEvent']='canplaythrough',_0x28f6e3['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x28f6e3['masterGain']=null,_0x28f6e3['noAudio']=!0x1,_0x28f6e3['usingWebAudio']=!0x0,_0x28f6e3['autoSuspend']=!0x1,_0x28f6e3['ctx']=null,_0x28f6e3['autoUnlock']=!0x0,_0x28f6e3['_setup'](),_0x28f6e3;

},'volume':function(_0x4cc0c7){
var _0x45d1de=this||_0x44ba21;
_0x4cc0c7=parseFloat(_0x4cc0c7),_0x45d1de['ctx']||_0x915041();
if('undefined'!==typeof _0x4cc0c7&&0x0<=_0x4cc0c7&&0x1>=_0x4cc0c7){
_0x45d1de['_volume']=_0x4cc0c7;
if(_0x45d1de['_muted'])return _0x45d1de;
_0x45d1de['usingWebAudio']&&_0x45d1de['masterGain']['gain']['setValueAtTime'](_0x4cc0c7,_0x44ba21['ctx']['currentTime']);
for(var _0x3973df=0x0;
_0x3973df<_0x45d1de['_howls']['length'];
_0x3973df++)if(!_0x45d1de['_howls'][_0x3973df]['_webAudio'])for(var _0x16684a=_0x45d1de['_howls'][_0x3973df]['_getSoundIds'](),_0x1acb5f=0x0;
_0x1acb5f<_0x16684a['length'];
_0x1acb5f++){
var _0x23e7e5=_0x45d1de['_howls'][_0x3973df]['_soundById'](_0x16684a[_0x1acb5f]);
_0x23e7e5&&_0x23e7e5['_node']&&(_0x23e7e5['_node']['volume']=_0x23e7e5['_volume']*_0x4cc0c7);

}return _0x45d1de;

}return _0x45d1de['_volume'];

},'mute':function(_0xefebfa){
var _0xf94bda=this||_0x44ba21;
_0xf94bda['ctx']||_0x915041(),_0xf94bda['_muted']=_0xefebfa,_0xf94bda['usingWebAudio']&&_0xf94bda['masterGain']['gain']['setValueAtTime'](_0xefebfa?0x0:_0xf94bda['_volume'],_0x44ba21['ctx']['currentTime']);
for(var _0x2a0626=0x0;
_0x2a0626<_0xf94bda['_howls']['length'];
_0x2a0626++)if(!_0xf94bda['_howls'][_0x2a0626]['_webAudio'])for(var _0x3e0db1=_0xf94bda['_howls'][_0x2a0626]['_getSoundIds'](),_0x331f72=0x0;
_0x331f72<_0x3e0db1['length'];
_0x331f72++){
var _0x3a80db=_0xf94bda['_howls'][_0x2a0626]['_soundById'](_0x3e0db1[_0x331f72]);
_0x3a80db&&_0x3a80db['_node']&&(_0x3a80db['_node']['muted']=_0xefebfa?!0x0:_0x3a80db['_muted']);

}return _0xf94bda;

},'stop':function(){
for(var _0x3530ef=this||_0x44ba21,_0x38e484=0x0;
_0x38e484<_0x3530ef['_howls']['length'];
_0x38e484++)_0x3530ef['_howls'][_0x38e484]['stop']();
return _0x3530ef;

},'unload':function(){
for(var _0x458e26=this||_0x44ba21,_0x5e74c6=_0x458e26['_howls']['length']-0x1;
0x0<=_0x5e74c6;
_0x5e74c6--)_0x458e26['_howls'][_0x5e74c6]['unload']();
return _0x458e26['usingWebAudio']&&_0x458e26['ctx']&&'undefined'!==typeof _0x458e26['ctx']['close']&&(_0x458e26['ctx']['close'](),_0x458e26['ctx']=null,_0x915041()),_0x458e26;

},'codecs':function(_0xaf9992){
return(this||_0x44ba21)['_codecs'][_0xaf9992['replace'](/^x-/,'')];

},'_setup':function(){
var _0x4f7d90=this||_0x44ba21;
_0x4f7d90['state']=_0x4f7d90['ctx']?_0x4f7d90['ctx']['state']||'suspended':'suspended',_0x4f7d90['_autoSuspend']();
if(!_0x4f7d90['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x21b739=new Audio();
'undefined'===typeof _0x21b739['oncanplaythrough']&&(_0x4f7d90['_canPlayEvent']='canplay');

}catch(_0x3fbc53){
_0x4f7d90['noAudio']=!0x0;

}else _0x4f7d90['noAudio']=!0x0;

}try{
_0x21b739=new Audio(),_0x21b739['muted']&&(_0x4f7d90['noAudio']=!0x0);

}catch(_0x1d835d){

}return _0x4f7d90['noAudio']||_0x4f7d90['_setupCodecs'](),_0x4f7d90;

},'_setupCodecs':function(){
var _0x4199b4=this||_0x44ba21,_0x3dff22=null;
try{
_0x3dff22='undefined'!==typeof Audio?new Audio():null;

}catch(_0x2d5faf){
return _0x4199b4;

}if(!_0x3dff22||'function'!==typeof _0x3dff22['canPlayType'])return _0x4199b4;
var _0x419adf=_0x3dff22['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x16e653=_0x4199b4['_navigator']&&_0x4199b4['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x16e653=_0x16e653&&0x21>parseInt(_0x16e653[0x0]['split']('/')[0x1],0xa);
return _0x4199b4['_codecs']={
'mp3':!(_0x16e653||!_0x419adf&&!_0x3dff22['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x419adf,'opus':!!_0x3dff22['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3dff22['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x3dff22['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3dff22['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3dff22['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x3dff22['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x3dff22['canPlayType']('audio/x-m4a;
')||_0x3dff22['canPlayType']('audio/m4a;
')||_0x3dff22['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x3dff22['canPlayType']('audio/x-m4b;
')||_0x3dff22['canPlayType']('audio/m4b;
')||_0x3dff22['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3dff22['canPlayType']('audio/x-mp4;
')||_0x3dff22['canPlayType']('audio/mp4;
')||_0x3dff22['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3dff22['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x3dff22['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x3dff22['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x3dff22['canPlayType']('audio/x-flac;
')||_0x3dff22['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x4199b4;

},'_unlockAudio':function(){
var _0x50aa30=this||_0x44ba21;
if(!_0x50aa30['_audioUnlocked']&&_0x50aa30['ctx']){
_0x50aa30['_audioUnlocked']=!0x1,_0x50aa30['autoUnlock']=!0x1,!_0x50aa30['_mobileUnloaded']&&0xac44!==_0x50aa30['ctx']['sampleRate']&&(_0x50aa30['_mobileUnloaded']=!0x0,_0x50aa30['unload']()),_0x50aa30['_scratchBuffer']=_0x50aa30['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x5b6226=function(){
for(;
_0x50aa30['_html5AudioPool']['length']<_0x50aa30['html5PoolSize'];
)try{
var _0x1422f5=new Audio();
_0x1422f5['_unlocked']=!0x0,_0x50aa30['_releaseHtml5Audio'](_0x1422f5);

}catch(_0x4f8ddb){
_0x50aa30['noAudio']=!0x0;
break;

}for(_0x1422f5=0x0;
_0x1422f5<_0x50aa30['_howls']['length'];
_0x1422f5++)if(!_0x50aa30['_howls'][_0x1422f5]['_webAudio'])for(var _0x571869=_0x50aa30['_howls'][_0x1422f5]['_getSoundIds'](),_0x14b507=0x0;
_0x14b507<_0x571869['length'];
_0x14b507++){
var _0x128548=_0x50aa30['_howls'][_0x1422f5]['_soundById'](_0x571869[_0x14b507]);
_0x128548&&_0x128548['_node']&&!_0x128548['_node']['_unlocked']&&(_0x128548['_node']['_unlocked']=!0x0,_0x128548['_node']['load']());

}_0x50aa30['_autoResume']();
var _0x2e48f6=_0x50aa30['ctx']['createBufferSource']();
_0x2e48f6['buffer']=_0x50aa30['_scratchBuffer'],_0x2e48f6['connect'](_0x50aa30['ctx']['destination']),'undefined'===typeof _0x2e48f6['start']?_0x2e48f6['noteOn'](0x0):_0x2e48f6['start'](0x0),'function'===typeof _0x50aa30['ctx']['resume']&&_0x50aa30['ctx']['resume'](),_0x2e48f6['onended']=function(){
_0x2e48f6['disconnect'](0x0),_0x50aa30['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x5b6226,!0x0),document['removeEventListener']('touchend',_0x5b6226,!0x0),document['removeEventListener']('click',_0x5b6226,!0x0);
for(var _0x44d4a3=0x0;
_0x44d4a3<_0x50aa30['_howls']['length'];
_0x44d4a3++)_0x50aa30['_howls'][_0x44d4a3]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x5b6226,!0x0),document['addEventListener']('touchend',_0x5b6226,!0x0),document['addEventListener']('click',_0x5b6226,!0x0),_0x50aa30;

}
},'_obtainHtml5Audio':function(){
var _0x1f4253=this||_0x44ba21;
if(_0x1f4253['_html5AudioPool']['length'])return _0x1f4253['_html5AudioPool']['pop']();
return(_0x1f4253=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x1f4253 instanceof Promise||'function'===typeof _0x1f4253['then'])&&_0x1f4253['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x2c707e){
var _0x183ac2=this||_0x44ba21;
return _0x2c707e['_unlocked']&&_0x183ac2['_html5AudioPool']['push'](_0x2c707e),_0x183ac2;

},'_autoSuspend':function(){
var _0x58fefa=this;
if(_0x58fefa['autoSuspend']&&_0x58fefa['ctx']&&'undefined'!==typeof _0x58fefa['ctx']['suspend']&&_0x44ba21['usingWebAudio']){
for(var _0x180a89=0x0;
_0x180a89<_0x58fefa['_howls']['length'];
_0x180a89++)if(_0x58fefa['_howls'][_0x180a89]['_webAudio']){
for(var _0x4cf1c1=0x0;
_0x4cf1c1<_0x58fefa['_howls'][_0x180a89]['_sounds']['length'];
_0x4cf1c1++)if(!_0x58fefa['_howls'][_0x180a89]['_sounds'][_0x4cf1c1]['_paused'])return _0x58fefa;

}return _0x58fefa['_suspendTimer']&&clearTimeout(_0x58fefa['_suspendTimer']),_0x58fefa['_suspendTimer']=setTimeout(function(){
if(_0x58fefa['autoSuspend']){
_0x58fefa['_suspendTimer']=null,_0x58fefa['state']='suspending';
var _0x59fefa=function(){
_0x58fefa['state']='suspended',_0x58fefa['_resumeAfterSuspend']&&(delete _0x58fefa['_resumeAfterSuspend'],_0x58fefa['_autoResume']());

};
_0x58fefa['ctx']['suspend']()['then'](_0x59fefa,_0x59fefa);

}
},0x7530),_0x58fefa;

}
},'_autoResume':function(){
var _0xa7d4c6=this;
if(_0xa7d4c6['ctx']&&'undefined'!==typeof _0xa7d4c6['ctx']['resume']&&_0x44ba21['usingWebAudio'])return'running'===_0xa7d4c6['state']&&'interrupted'!==_0xa7d4c6['ctx']['state']&&_0xa7d4c6['_suspendTimer']?(clearTimeout(_0xa7d4c6['_suspendTimer']),_0xa7d4c6['_suspendTimer']=null):'suspended'===_0xa7d4c6['state']||'running'===_0xa7d4c6['state']&&'interrupted'===_0xa7d4c6['ctx']['state']?(_0xa7d4c6['ctx']['resume']()['then'](function(){
_0xa7d4c6['state']='running';
for(var _0xd5405d=0x0;
_0xd5405d<_0xa7d4c6['_howls']['length'];
_0xd5405d++)_0xa7d4c6['_howls'][_0xd5405d]['_emit']('resume');

}),_0xa7d4c6['_suspendTimer']&&(clearTimeout(_0xa7d4c6['_suspendTimer']),_0xa7d4c6['_suspendTimer']=null)):'suspending'===_0xa7d4c6['state']&&(_0xa7d4c6['_resumeAfterSuspend']=!0x0),_0xa7d4c6;

}
};
var _0x44ba21=new _0x3960c8(),_0x52b216=function(_0x10873b){
!_0x10873b['src']||0x0===_0x10873b['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x10873b);

};
_0x52b216['prototype']={
'init':function(_0x530adf){
var _0x20907b=this;
return _0x44ba21['ctx']||_0x915041(),_0x20907b['_autoplay']=_0x530adf['autoplay']||!0x1,_0x20907b['_format']='string'!==typeof _0x530adf['format']?_0x530adf['format']:[_0x530adf['format']],_0x20907b['_html5']=_0x530adf['html5']||!0x1,_0x20907b['_muted']=_0x530adf['mute']||!0x1,_0x20907b['_loop']=_0x530adf['loop']||!0x1,_0x20907b['_pool']=_0x530adf['pool']||0x5,_0x20907b['_preload']='boolean'===typeof _0x530adf['preload']||'metadata'===_0x530adf['preload']?_0x530adf['preload']:!0x0,_0x20907b['_rate']=_0x530adf['rate']||0x1,_0x20907b['_sprite']=_0x530adf['sprite']||{

},_0x20907b['_src']='string'!==typeof _0x530adf['src']?_0x530adf['src']:[_0x530adf['src']],_0x20907b['_volume']=void 0x0!==_0x530adf['volume']?_0x530adf['volume']:0x1,_0x20907b['_xhr']={
'method':_0x530adf['xhr']&&_0x530adf['xhr']['method']?_0x530adf['xhr']['method']:'GET','headers':_0x530adf['xhr']&&_0x530adf['xhr']['headers']?_0x530adf['xhr']['headers']:null,'withCredentials':_0x530adf['xhr']&&_0x530adf['xhr']['withCredentials']?_0x530adf['xhr']['withCredentials']:!0x1
},_0x20907b['_duration']=0x0,_0x20907b['_state']='unloaded',_0x20907b['_sounds']=[],_0x20907b['_endTimers']={

},_0x20907b['_queue']=[],_0x20907b['_playLock']=!0x1,_0x20907b['_onend']=_0x530adf['onend']?[{
'fn':_0x530adf['onend']
}]:[],_0x20907b['_onfade']=_0x530adf['onfade']?[{
'fn':_0x530adf['onfade']
}]:[],_0x20907b['_onload']=_0x530adf['onload']?[{
'fn':_0x530adf['onload']
}]:[],_0x20907b['_onloaderror']=_0x530adf['onloaderror']?[{
'fn':_0x530adf['onloaderror']
}]:[],_0x20907b['_onplayerror']=_0x530adf['onplayerror']?[{
'fn':_0x530adf['onplayerror']
}]:[],_0x20907b['_onpause']=_0x530adf['onpause']?[{
'fn':_0x530adf['onpause']
}]:[],_0x20907b['_onplay']=_0x530adf['onplay']?[{
'fn':_0x530adf['onplay']
}]:[],_0x20907b['_onstop']=_0x530adf['onstop']?[{
'fn':_0x530adf['onstop']
}]:[],_0x20907b['_onmute']=_0x530adf['onmute']?[{
'fn':_0x530adf['onmute']
}]:[],_0x20907b['_onvolume']=_0x530adf['onvolume']?[{
'fn':_0x530adf['onvolume']
}]:[],_0x20907b['_onrate']=_0x530adf['onrate']?[{
'fn':_0x530adf['onrate']
}]:[],_0x20907b['_onseek']=_0x530adf['onseek']?[{
'fn':_0x530adf['onseek']
}]:[],_0x20907b['_onunlock']=_0x530adf['onunlock']?[{
'fn':_0x530adf['onunlock']
}]:[],_0x20907b['_onresume']=[],_0x20907b['_webAudio']=_0x44ba21['usingWebAudio']&&!_0x20907b['_html5'],'undefined'!==typeof _0x44ba21['ctx']&&_0x44ba21['ctx']&&_0x44ba21['autoUnlock']&&_0x44ba21['_unlockAudio'](),_0x44ba21['_howls']['push'](_0x20907b),_0x20907b['_autoplay']&&_0x20907b['_queue']['push']({
'event':'play','action':function(){
_0x20907b['play']();

}
}),_0x20907b['_preload']&&'none'!==_0x20907b['_preload']&&_0x20907b['load'](),_0x20907b;

},'load':function(){
var _0x520107=null;
if(_0x44ba21['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x976911=0x0;
_0x976911<this['_src']['length'];
_0x976911++){
var _0x330d32,_0x317551;
if(this['_format']&&this['_format'][_0x976911])_0x330d32=this['_format'][_0x976911];
else{
_0x317551=this['_src'][_0x976911];
if('string'!==typeof _0x317551){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x330d32=/^data:audio\/([^;
,]+);
/i['exec'](_0x317551))||(_0x330d32=/\.([^.]+)$/['exec'](_0x317551['split']('?',0x1)[0x0])),_0x330d32&&(_0x330d32=_0x330d32[0x1]['toLowerCase']());

}_0x330d32||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x330d32&&_0x44ba21['codecs'](_0x330d32)){
_0x520107=this['_src'][_0x976911];
break;

}
}if(_0x520107){
this['_src']=_0x520107,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x520107['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x1cd855(this);
if(this['_webAudio']){
var _0x540dbb=this,_0x408a52=_0x540dbb['_src'];
if(_0x3ba44a[_0x408a52])_0x540dbb['_duration']=_0x3ba44a[_0x408a52]['duration'],_0x3ce27c(_0x540dbb);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x408a52)){
_0x520107=atob(_0x408a52['split'](',')[0x1]),_0x976911=new Uint8Array(_0x520107['length']);
for(_0x330d32=0x0;
_0x330d32<_0x520107['length'];
++_0x330d32)_0x976911[_0x330d32]=_0x520107['charCodeAt'](_0x330d32);
_0x375477(_0x976911['buffer'],_0x540dbb);

}else{
var _0x413ca8=new XMLHttpRequest();
_0x413ca8['open'](_0x540dbb['_xhr']['method'],_0x408a52,!0x0),_0x413ca8['withCredentials']=_0x540dbb['_xhr']['withCredentials'],_0x413ca8['responseType']='arraybuffer',_0x540dbb['_xhr']['headers']&&Object['keys'](_0x540dbb['_xhr']['headers'])['forEach'](function(_0x4d1e4f){
_0x413ca8['setRequestHeader'](_0x4d1e4f,_0x540dbb['_xhr']['headers'][_0x4d1e4f]);

}),_0x413ca8['onload']=function(){
var _0x3116c4=(_0x413ca8['status']+'')[0x0];
'0'!==_0x3116c4&&'2'!==_0x3116c4&&'3'!==_0x3116c4?_0x540dbb['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x413ca8['status']+'.'):_0x375477(_0x413ca8['response'],_0x540dbb);

},_0x413ca8['onerror']=function(){
_0x540dbb['_webAudio']&&(_0x540dbb['_html5']=!0x0,_0x540dbb['_webAudio']=!0x1,_0x540dbb['_sounds']=[],delete _0x3ba44a[_0x408a52],_0x540dbb['load']());

};
try{
_0x413ca8['send']();

}catch(_0x37c168){
_0x413ca8['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x24aa41,_0x38aaff){
var _0x3afe11=this,_0x5a1c9e=null;
if('number'===typeof _0x24aa41)_0x5a1c9e=_0x24aa41,_0x24aa41=null;
else{
if('string'===typeof _0x24aa41&&'loaded'===_0x3afe11['_state']&&!_0x3afe11['_sprite'][_0x24aa41])return null;
if('undefined'===typeof _0x24aa41&&(_0x24aa41='__default',!_0x3afe11['_playLock'])){
for(var _0x3d4be5=0x0,_0x4c844e=0x0;
_0x4c844e<_0x3afe11['_sounds']['length'];
_0x4c844e++)_0x3afe11['_sounds'][_0x4c844e]['_paused']&&!_0x3afe11['_sounds'][_0x4c844e]['_ended']&&(_0x3d4be5++,_0x5a1c9e=_0x3afe11['_sounds'][_0x4c844e]['_id']);
0x1===_0x3d4be5?_0x24aa41=null:_0x5a1c9e=null;

}
}var _0x367e21=_0x5a1c9e?_0x3afe11['_soundById'](_0x5a1c9e):_0x3afe11['_inactiveSound']();
if(!_0x367e21)return null;
_0x5a1c9e&&!_0x24aa41&&(_0x24aa41=_0x367e21['_sprite']||'__default');
if('loaded'!==_0x3afe11['_state']){
_0x367e21['_sprite']=_0x24aa41,_0x367e21['_ended']=!0x1;
var _0x58ab6d=_0x367e21['_id'];
return _0x3afe11['_queue']['push']({
'event':'play','action':function(){
_0x3afe11['play'](_0x58ab6d);

}
}),_0x58ab6d;

}if(_0x5a1c9e&&!_0x367e21['_paused'])return _0x38aaff||_0x3afe11['_loadQueue']('play'),_0x367e21['_id'];
_0x3afe11['_webAudio']&&_0x44ba21['_autoResume']();
var _0x213037=Math['max'](0x0,0x0<_0x367e21['_seek']?_0x367e21['_seek']:_0x3afe11['_sprite'][_0x24aa41][0x0]/0x3e8),_0x91f913=Math['max'](0x0,(_0x3afe11['_sprite'][_0x24aa41][0x0]+_0x3afe11['_sprite'][_0x24aa41][0x1])/0x3e8-_0x213037),_0x2a6aa3=0x3e8*_0x91f913/Math['abs'](_0x367e21['_rate']),_0x445ee0=_0x3afe11['_sprite'][_0x24aa41][0x0]/0x3e8,_0x220490=(_0x3afe11['_sprite'][_0x24aa41][0x0]+_0x3afe11['_sprite'][_0x24aa41][0x1])/0x3e8;
_0x367e21['_sprite']=_0x24aa41,_0x367e21['_ended']=!0x1;
var _0x5f21f2=function(){
_0x367e21['_paused']=!0x1,_0x367e21['_seek']=_0x213037,_0x367e21['_start']=_0x445ee0,_0x367e21['_stop']=_0x220490,_0x367e21['_loop']=!(!_0x367e21['_loop']&&!_0x3afe11['_sprite'][_0x24aa41][0x2]);

};
if(_0x213037>=_0x220490)_0x3afe11['_ended'](_0x367e21);
else{
var _0xd2a951=_0x367e21['_node'];
if(_0x3afe11['_webAudio'])_0x5a1c9e=function(){
_0x3afe11['_playLock']=!0x1,_0x5f21f2(),_0x3afe11['_refreshBuffer'](_0x367e21),_0xd2a951['gain']['setValueAtTime'](_0x367e21['_muted']||_0x3afe11['_muted']?0x0:_0x367e21['_volume'],_0x44ba21['ctx']['currentTime']),_0x367e21['_playStart']=_0x44ba21['ctx']['currentTime'],'undefined'===typeof _0xd2a951['bufferSource']['start']?_0x367e21['_loop']?_0xd2a951['bufferSource']['noteGrainOn'](0x0,_0x213037,0x15180):_0xd2a951['bufferSource']['noteGrainOn'](0x0,_0x213037,_0x91f913):_0x367e21['_loop']?_0xd2a951['bufferSource']['start'](0x0,_0x213037,0x15180):_0xd2a951['bufferSource']['start'](0x0,_0x213037,_0x91f913),Infinity!==_0x2a6aa3&&(_0x3afe11['_endTimers'][_0x367e21['_id']]=setTimeout(_0x3afe11['_ended']['bind'](_0x3afe11,_0x367e21),_0x2a6aa3)),_0x38aaff||setTimeout(function(){
_0x3afe11['_emit']('play',_0x367e21['_id']),_0x3afe11['_loadQueue']();

},0x0);

},'running'===_0x44ba21['state']&&'interrupted'!==_0x44ba21['ctx']['state']?_0x5a1c9e():(_0x3afe11['_playLock']=!0x0,_0x3afe11['once']('resume',_0x5a1c9e),_0x3afe11['_clearTimer'](_0x367e21['_id']));
else{
var _0x2b09ff=function(){
_0xd2a951['currentTime']=_0x213037,_0xd2a951['muted']=_0x367e21['_muted']||_0x3afe11['_muted']||_0x44ba21['_muted']||_0xd2a951['muted'],_0xd2a951['volume']=_0x367e21['_volume']*_0x44ba21['volume'](),_0xd2a951['playbackRate']=_0x367e21['_rate'];
try{
var _0x452f77=_0xd2a951['play']();
_0x452f77&&'undefined'!==typeof Promise&&(_0x452f77 instanceof Promise||'function'===typeof _0x452f77['then'])?(_0x3afe11['_playLock']=!0x0,_0x5f21f2(),_0x452f77['then'](function(){
_0x3afe11['_playLock']=!0x1,_0xd2a951['_unlocked']=!0x0,_0x38aaff||(_0x3afe11['_emit']('play',_0x367e21['_id']),_0x3afe11['_loadQueue']());

})['catch'](function(){
_0x3afe11['_playLock']=!0x1,_0x3afe11['_emit']('playerror',_0x367e21['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x367e21['_ended']=!0x0,_0x367e21['_paused']=!0x0;

})):_0x38aaff||(_0x3afe11['_playLock']=!0x1,_0x5f21f2(),_0x3afe11['_emit']('play',_0x367e21['_id']),_0x3afe11['_loadQueue']()),_0xd2a951['playbackRate']=_0x367e21['_rate'],_0xd2a951['paused']?_0x3afe11['_emit']('playerror',_0x367e21['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x24aa41||_0x367e21['_loop']?_0x3afe11['_endTimers'][_0x367e21['_id']]=setTimeout(_0x3afe11['_ended']['bind'](_0x3afe11,_0x367e21),_0x2a6aa3):(_0x3afe11['_endTimers'][_0x367e21['_id']]=function(){
_0x3afe11['_ended'](_0x367e21),_0xd2a951['removeEventListener']('ended',_0x3afe11['_endTimers'][_0x367e21['_id']],!0x1);

},_0xd2a951['addEventListener']('ended',_0x3afe11['_endTimers'][_0x367e21['_id']],!0x1));

}catch(_0x4029cb){
_0x3afe11['_emit']('playerror',_0x367e21['_id'],_0x4029cb);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0xd2a951['src']&&(_0xd2a951['src']=_0x3afe11['_src'],_0xd2a951['load']()),_0x5a1c9e=window&&window['ejecta']||!_0xd2a951['readyState']&&_0x44ba21['_navigator']['isCocoonJS'];
if(0x3<=_0xd2a951['readyState']||_0x5a1c9e)_0x2b09ff();
else{
_0x3afe11['_playLock']=!0x0;
var _0x231dd3=function(){
_0x2b09ff(),_0xd2a951['removeEventListener'](_0x44ba21['_canPlayEvent'],_0x231dd3,!0x1);

};
_0xd2a951['addEventListener'](_0x44ba21['_canPlayEvent'],_0x231dd3,!0x1),_0x3afe11['_clearTimer'](_0x367e21['_id']);

}
}return _0x367e21['_id'];

}
},'pause':function(_0x183386,_0x2ff7cf){
var _0x4744b0=this;
if('loaded'!==_0x4744b0['_state']||_0x4744b0['_playLock'])return _0x4744b0['_queue']['push']({
'event':'pause','action':function(){
_0x4744b0['pause'](_0x183386);

}
}),_0x4744b0;
for(var _0x79a5ee=_0x4744b0['_getSoundIds'](_0x183386),_0x270d97=0x0;
_0x270d97<_0x79a5ee['length'];
_0x270d97++){
_0x4744b0['_clearTimer'](_0x79a5ee[_0x270d97]);
var _0x3f5b26=_0x4744b0['_soundById'](_0x79a5ee[_0x270d97]);
if(_0x3f5b26&&!_0x3f5b26['_paused']&&(_0x3f5b26['_seek']=_0x4744b0['seek'](_0x79a5ee[_0x270d97]),_0x3f5b26['_rateSeek']=0x0,_0x3f5b26['_paused']=!0x0,_0x4744b0['_stopFade'](_0x79a5ee[_0x270d97]),_0x3f5b26['_node'])){
if(_0x4744b0['_webAudio']){
if(!_0x3f5b26['_node']['bufferSource'])continue;
'undefined'===typeof _0x3f5b26['_node']['bufferSource']['stop']?_0x3f5b26['_node']['bufferSource']['noteOff'](0x0):_0x3f5b26['_node']['bufferSource']['stop'](0x0),_0x4744b0['_cleanBuffer'](_0x3f5b26['_node']);

}else(!isNaN(_0x3f5b26['_node']['duration'])||Infinity===_0x3f5b26['_node']['duration'])&&_0x3f5b26['_node']['pause']();

}_0x2ff7cf||_0x4744b0['_emit']('pause',_0x3f5b26?_0x3f5b26['_id']:null);

}return _0x4744b0;

},'stop':function(_0x189a89,_0x526dbb){
var _0x4d75fc=this;
if('loaded'!==_0x4d75fc['_state']||_0x4d75fc['_playLock'])return _0x4d75fc['_queue']['push']({
'event':'stop','action':function(){
_0x4d75fc['stop'](_0x189a89);

}
}),_0x4d75fc;
for(var _0x57e01f=_0x4d75fc['_getSoundIds'](_0x189a89),_0x50897a=0x0;
_0x50897a<_0x57e01f['length'];
_0x50897a++){
_0x4d75fc['_clearTimer'](_0x57e01f[_0x50897a]);
var _0x4a1310=_0x4d75fc['_soundById'](_0x57e01f[_0x50897a]);
if(_0x4a1310){
_0x4a1310['_seek']=_0x4a1310['_start']||0x0,_0x4a1310['_rateSeek']=0x0,_0x4a1310['_paused']=!0x0,_0x4a1310['_ended']=!0x0,_0x4d75fc['_stopFade'](_0x57e01f[_0x50897a]);
if(_0x4a1310['_node']){
if(_0x4d75fc['_webAudio'])_0x4a1310['_node']['bufferSource']&&('undefined'===typeof _0x4a1310['_node']['bufferSource']['stop']?_0x4a1310['_node']['bufferSource']['noteOff'](0x0):_0x4a1310['_node']['bufferSource']['stop'](0x0),_0x4d75fc['_cleanBuffer'](_0x4a1310['_node']));
else{
if(!isNaN(_0x4a1310['_node']['duration'])||Infinity===_0x4a1310['_node']['duration'])_0x4a1310['_node']['currentTime']=_0x4a1310['_start']||0x0,_0x4a1310['_node']['pause'](),Infinity===_0x4a1310['_node']['duration']&&_0x4d75fc['_clearSound'](_0x4a1310['_node']);

}
}_0x526dbb||_0x4d75fc['_emit']('stop',_0x4a1310['_id']);

}
}return _0x4d75fc;

},'mute':function(_0x7ad9b5,_0x4a086f){
var _0x359068=this;
if('loaded'!==_0x359068['_state']||_0x359068['_playLock'])return _0x359068['_queue']['push']({
'event':'mute','action':function(){
_0x359068['mute'](_0x7ad9b5,_0x4a086f);

}
}),_0x359068;
if('undefined'===typeof _0x4a086f){
if('boolean'===typeof _0x7ad9b5)_0x359068['_muted']=_0x7ad9b5;
else return _0x359068['_muted'];

}for(var _0x5b2e00=_0x359068['_getSoundIds'](_0x4a086f),_0x238be8=0x0;
_0x238be8<_0x5b2e00['length'];
_0x238be8++){
var _0x241314=_0x359068['_soundById'](_0x5b2e00[_0x238be8]);
_0x241314&&(_0x241314['_muted']=_0x7ad9b5,_0x241314['_interval']&&_0x359068['_stopFade'](_0x241314['_id']),_0x359068['_webAudio']&&_0x241314['_node']?_0x241314['_node']['gain']['setValueAtTime'](_0x7ad9b5?0x0:_0x241314['_volume'],_0x44ba21['ctx']['currentTime']):_0x241314['_node']&&(_0x241314['_node']['muted']=_0x44ba21['_muted']?!0x0:_0x7ad9b5),_0x359068['_emit']('mute',_0x241314['_id']));

}return _0x359068;

},'volume':function(){
var _0x8c2c5a=this,_0x39d707=arguments,_0x29cad4,_0x40deb2;
if(0x0===_0x39d707['length'])return _0x8c2c5a['_volume'];
0x1===_0x39d707['length']||0x2===_0x39d707['length']&&'undefined'===typeof _0x39d707[0x1]?0x0<=_0x8c2c5a['_getSoundIds']()['indexOf'](_0x39d707[0x0])?_0x40deb2=parseInt(_0x39d707[0x0],0xa):_0x29cad4=parseFloat(_0x39d707[0x0]):0x2<=_0x39d707['length']&&(_0x29cad4=parseFloat(_0x39d707[0x0]),_0x40deb2=parseInt(_0x39d707[0x1],0xa));
var _0x35b859;
if('undefined'!==typeof _0x29cad4&&0x0<=_0x29cad4&&0x1>=_0x29cad4){
if('loaded'!==_0x8c2c5a['_state']||_0x8c2c5a['_playLock'])return _0x8c2c5a['_queue']['push']({
'event':'volume','action':function(){
_0x8c2c5a['volume']['apply'](_0x8c2c5a,_0x39d707);

}
}),_0x8c2c5a;
'undefined'===typeof _0x40deb2&&(_0x8c2c5a['_volume']=_0x29cad4),_0x40deb2=_0x8c2c5a['_getSoundIds'](_0x40deb2);
for(var _0xdc1d2f=0x0;
_0xdc1d2f<_0x40deb2['length'];
_0xdc1d2f++)if(_0x35b859=_0x8c2c5a['_soundById'](_0x40deb2[_0xdc1d2f]))_0x35b859['_volume']=_0x29cad4,_0x39d707[0x2]||_0x8c2c5a['_stopFade'](_0x40deb2[_0xdc1d2f]),_0x8c2c5a['_webAudio']&&_0x35b859['_node']&&!_0x35b859['_muted']?_0x35b859['_node']['gain']['setValueAtTime'](_0x29cad4,_0x44ba21['ctx']['currentTime']):_0x35b859['_node']&&!_0x35b859['_muted']&&(_0x35b859['_node']['volume']=_0x29cad4*_0x44ba21['volume']()),_0x8c2c5a['_emit']('volume',_0x35b859['_id']);

}else return(_0x35b859=_0x40deb2?_0x8c2c5a['_soundById'](_0x40deb2):_0x8c2c5a['_sounds'][0x0])?_0x35b859['_volume']:0x0;
return _0x8c2c5a;

},'fade':function(_0x3bc88b,_0x3d732b,_0x3a6ca5,_0x4c9f91){
var _0x2a5a39=this;
if('loaded'!==_0x2a5a39['_state']||_0x2a5a39['_playLock'])return _0x2a5a39['_queue']['push']({
'event':'fade','action':function(){
_0x2a5a39['fade'](_0x3bc88b,_0x3d732b,_0x3a6ca5,_0x4c9f91);

}
}),_0x2a5a39;
_0x3bc88b=Math['min'](Math['max'](0x0,parseFloat(_0x3bc88b)),0x1),_0x3d732b=Math['min'](Math['max'](0x0,parseFloat(_0x3d732b)),0x1),_0x3a6ca5=parseFloat(_0x3a6ca5),_0x2a5a39['volume'](_0x3bc88b,_0x4c9f91);
for(var _0x5d3cfc=_0x2a5a39['_getSoundIds'](_0x4c9f91),_0x22facc=0x0;
_0x22facc<_0x5d3cfc['length'];
_0x22facc++){
var _0x589f9a=_0x2a5a39['_soundById'](_0x5d3cfc[_0x22facc]);
if(_0x589f9a){
_0x4c9f91||_0x2a5a39['_stopFade'](_0x5d3cfc[_0x22facc]);
if(_0x2a5a39['_webAudio']&&!_0x589f9a['_muted']){
var _0x3920a1=_0x44ba21['ctx']['currentTime'],_0x28b63b=_0x3920a1+_0x3a6ca5/0x3e8;
_0x589f9a['_volume']=_0x3bc88b,_0x589f9a['_node']['gain']['setValueAtTime'](_0x3bc88b,_0x3920a1),_0x589f9a['_node']['gain']['linearRampToValueAtTime'](_0x3d732b,_0x28b63b);

}_0x2a5a39['_startFadeInterval'](_0x589f9a,_0x3bc88b,_0x3d732b,_0x3a6ca5,_0x5d3cfc[_0x22facc],'undefined'===typeof _0x4c9f91);

}
}return _0x2a5a39;

},'_startFadeInterval':function(_0x37fdcb,_0x581fc5,_0x382817,_0x1503fc,_0x28ff84,_0x2bf21c){
var _0x550927=this,_0x4141d4=_0x581fc5,_0xa0e826=_0x382817-_0x581fc5;
_0x28ff84=Math['abs'](_0xa0e826/0.01),_0x28ff84=Math['max'](0x4,0x0<_0x28ff84?_0x1503fc/_0x28ff84:_0x1503fc);
var _0x141e4e=Date['now']();
_0x37fdcb['_fadeTo']=_0x382817,_0x37fdcb['_interval']=setInterval(function(){
var _0x23df31=(Date['now']()-_0x141e4e)/_0x1503fc;
_0x141e4e=Date['now'](),_0x4141d4+=_0xa0e826*_0x23df31,_0x4141d4=0x0>_0xa0e826?Math['max'](_0x382817,_0x4141d4):Math['min'](_0x382817,_0x4141d4),_0x4141d4=Math['round'](0x64*_0x4141d4)/0x64,_0x550927['_webAudio']?_0x37fdcb['_volume']=_0x4141d4:_0x550927['volume'](_0x4141d4,_0x37fdcb['_id'],!0x0),_0x2bf21c&&(_0x550927['_volume']=_0x4141d4);
if(_0x382817<_0x581fc5&&_0x4141d4<=_0x382817||_0x382817>_0x581fc5&&_0x4141d4>=_0x382817)clearInterval(_0x37fdcb['_interval']),_0x37fdcb['_interval']=null,_0x37fdcb['_fadeTo']=null,_0x550927['volume'](_0x382817,_0x37fdcb['_id']),_0x550927['_emit']('fade',_0x37fdcb['_id']);

},_0x28ff84);

},'_stopFade':function(_0x534796){
var _0x5b0009=this['_soundById'](_0x534796);
return _0x5b0009&&_0x5b0009['_interval']&&(this['_webAudio']&&_0x5b0009['_node']['gain']['cancelScheduledValues'](_0x44ba21['ctx']['currentTime']),clearInterval(_0x5b0009['_interval']),_0x5b0009['_interval']=null,this['volume'](_0x5b0009['_fadeTo'],_0x534796),_0x5b0009['_fadeTo']=null,this['_emit']('fade',_0x534796)),this;

},'loop':function(){
var _0x44eb8a=arguments,_0x2be21c,_0x4082cc;
if(0x0===_0x44eb8a['length'])return this['_loop'];
if(0x1===_0x44eb8a['length']){
if('boolean'===typeof _0x44eb8a[0x0])this['_loop']=_0x2be21c=_0x44eb8a[0x0];
else return(_0x44eb8a=this['_soundById'](parseInt(_0x44eb8a[0x0],0xa)))?_0x44eb8a['_loop']:!0x1;

}else 0x2===_0x44eb8a['length']&&(_0x2be21c=_0x44eb8a[0x0],_0x4082cc=parseInt(_0x44eb8a[0x1],0xa));
_0x4082cc=this['_getSoundIds'](_0x4082cc);
for(var _0x4f9fca=0x0;
_0x4f9fca<_0x4082cc['length'];
_0x4f9fca++)if(_0x44eb8a=this['_soundById'](_0x4082cc[_0x4f9fca])){
if(_0x44eb8a['_loop']=_0x2be21c,this['_webAudio']&&_0x44eb8a['_node']&&_0x44eb8a['_node']['bufferSource']&&(_0x44eb8a['_node']['bufferSource']['loop']=_0x2be21c))_0x44eb8a['_node']['bufferSource']['loopStart']=_0x44eb8a['_start']||0x0,_0x44eb8a['_node']['bufferSource']['loopEnd']=_0x44eb8a['_stop'];

}return this;

},'rate':function(){
var _0x34d411=this,_0x4d8645=arguments,_0xfae022,_0x3e68b8;
0x0===_0x4d8645['length']?_0x3e68b8=_0x34d411['_sounds'][0x0]['_id']:0x1===_0x4d8645['length']?0x0<=_0x34d411['_getSoundIds']()['indexOf'](_0x4d8645[0x0])?_0x3e68b8=parseInt(_0x4d8645[0x0],0xa):_0xfae022=parseFloat(_0x4d8645[0x0]):0x2===_0x4d8645['length']&&(_0xfae022=parseFloat(_0x4d8645[0x0]),_0x3e68b8=parseInt(_0x4d8645[0x1],0xa));
var _0x2a4a61;
if('number'===typeof _0xfae022){
if('loaded'!==_0x34d411['_state']||_0x34d411['_playLock'])return _0x34d411['_queue']['push']({
'event':'rate','action':function(){
_0x34d411['rate']['apply'](_0x34d411,_0x4d8645);

}
}),_0x34d411;
'undefined'===typeof _0x3e68b8&&(_0x34d411['_rate']=_0xfae022),_0x3e68b8=_0x34d411['_getSoundIds'](_0x3e68b8);
for(var _0x1fb066=0x0;
_0x1fb066<_0x3e68b8['length'];
_0x1fb066++)if(_0x2a4a61=_0x34d411['_soundById'](_0x3e68b8[_0x1fb066])){
_0x34d411['playing'](_0x3e68b8[_0x1fb066])&&(_0x2a4a61['_rateSeek']=_0x34d411['seek'](_0x3e68b8[_0x1fb066]),_0x2a4a61['_playStart']=_0x34d411['_webAudio']?_0x44ba21['ctx']['currentTime']:_0x2a4a61['_playStart']),_0x2a4a61['_rate']=_0xfae022,_0x34d411['_webAudio']&&_0x2a4a61['_node']&&_0x2a4a61['_node']['bufferSource']?_0x2a4a61['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0xfae022,_0x44ba21['ctx']['currentTime']):_0x2a4a61['_node']&&(_0x2a4a61['_node']['playbackRate']=_0xfae022);
var _0x2334db=_0x34d411['seek'](_0x3e68b8[_0x1fb066]),_0x2334db=0x3e8*((_0x34d411['_sprite'][_0x2a4a61['_sprite']][0x0]+_0x34d411['_sprite'][_0x2a4a61['_sprite']][0x1])/0x3e8-_0x2334db)/Math['abs'](_0x2a4a61['_rate']);
if(_0x34d411['_endTimers'][_0x3e68b8[_0x1fb066]]||!_0x2a4a61['_paused'])_0x34d411['_clearTimer'](_0x3e68b8[_0x1fb066]),_0x34d411['_endTimers'][_0x3e68b8[_0x1fb066]]=setTimeout(_0x34d411['_ended']['bind'](_0x34d411,_0x2a4a61),_0x2334db);
_0x34d411['_emit']('rate',_0x2a4a61['_id']);

}
}else return(_0x2a4a61=_0x34d411['_soundById'](_0x3e68b8))?_0x2a4a61['_rate']:_0x34d411['_rate'];
return _0x34d411;

},'seek':function(){
var _0x197a8d=this,_0x5642bb=arguments,_0x4a34be,_0xcab4ef;
0x0===_0x5642bb['length']?_0xcab4ef=_0x197a8d['_sounds'][0x0]['_id']:0x1===_0x5642bb['length']?0x0<=_0x197a8d['_getSoundIds']()['indexOf'](_0x5642bb[0x0])?_0xcab4ef=parseInt(_0x5642bb[0x0],0xa):_0x197a8d['_sounds']['length']&&(_0xcab4ef=_0x197a8d['_sounds'][0x0]['_id'],_0x4a34be=parseFloat(_0x5642bb[0x0])):0x2===_0x5642bb['length']&&(_0x4a34be=parseFloat(_0x5642bb[0x0]),_0xcab4ef=parseInt(_0x5642bb[0x1],0xa));
if('undefined'===typeof _0xcab4ef)return _0x197a8d;
if('loaded'!==_0x197a8d['_state']||_0x197a8d['_playLock'])return _0x197a8d['_queue']['push']({
'event':'seek','action':function(){
_0x197a8d['seek']['apply'](_0x197a8d,_0x5642bb);

}
}),_0x197a8d;
var _0x2ab160=_0x197a8d['_soundById'](_0xcab4ef);
if(_0x2ab160){
if('number'===typeof _0x4a34be&&0x0<=_0x4a34be){
var _0x53260d=_0x197a8d['playing'](_0xcab4ef);
_0x53260d&&_0x197a8d['pause'](_0xcab4ef,!0x0),_0x2ab160['_seek']=_0x4a34be,_0x2ab160['_ended']=!0x1,_0x197a8d['_clearTimer'](_0xcab4ef),!_0x197a8d['_webAudio']&&_0x2ab160['_node']&&!isNaN(_0x2ab160['_node']['duration'])&&(_0x2ab160['_node']['currentTime']=_0x4a34be);
var _0x144066=function(){
_0x197a8d['_emit']('seek',_0xcab4ef),_0x53260d&&_0x197a8d['play'](_0xcab4ef,!0x0);

};
if(_0x53260d&&!_0x197a8d['_webAudio']){
var _0x2b047c=function(){
_0x197a8d['_playLock']?setTimeout(_0x2b047c,0x0):_0x144066();

};
setTimeout(_0x2b047c,0x0);

}else _0x144066();

}else return _0x197a8d['_webAudio']?(_0x4a34be=_0x197a8d['playing'](_0xcab4ef)?_0x44ba21['ctx']['currentTime']-_0x2ab160['_playStart']:0x0,_0x2ab160['_seek']+((_0x2ab160['_rateSeek']?_0x2ab160['_rateSeek']-_0x2ab160['_seek']:0x0)+_0x4a34be*Math['abs'](_0x2ab160['_rate']))):_0x2ab160['_node']['currentTime'];

}return _0x197a8d;

},'playing':function(_0x5b2412){
if('number'===typeof _0x5b2412)return(_0x5b2412=this['_soundById'](_0x5b2412))?!_0x5b2412['_paused']:!0x1;
for(_0x5b2412=0x0;
_0x5b2412<this['_sounds']['length'];
_0x5b2412++)if(!this['_sounds'][_0x5b2412]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x662b2c){
var _0x10275a=this['_duration'];
return(_0x662b2c=this['_soundById'](_0x662b2c))&&(_0x10275a=this['_sprite'][_0x662b2c['_sprite']][0x1]/0x3e8),_0x10275a;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x20c5b4=this['_sounds'],_0x218e98=0x0;
_0x218e98<_0x20c5b4['length'];
_0x218e98++)_0x20c5b4[_0x218e98]['_paused']||this['stop'](_0x20c5b4[_0x218e98]['_id']),this['_webAudio']||(this['_clearSound'](_0x20c5b4[_0x218e98]['_node']),_0x20c5b4[_0x218e98]['_node']['removeEventListener']('error',_0x20c5b4[_0x218e98]['_errorFn'],!0x1),_0x20c5b4[_0x218e98]['_node']['removeEventListener'](_0x44ba21['_canPlayEvent'],_0x20c5b4[_0x218e98]['_loadFn'],!0x1),_0x44ba21['_releaseHtml5Audio'](_0x20c5b4[_0x218e98]['_node'])),delete _0x20c5b4[_0x218e98]['_node'],this['_clearTimer'](_0x20c5b4[_0x218e98]['_id']);
_0x218e98=_0x44ba21['_howls']['indexOf'](this),0x0<=_0x218e98&&_0x44ba21['_howls']['splice'](_0x218e98,0x1),_0x20c5b4=!0x0;
for(_0x218e98=0x0;
_0x218e98<_0x44ba21['_howls']['length'];
_0x218e98++)if(_0x44ba21['_howls'][_0x218e98]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x44ba21['_howls'][_0x218e98]['_src'])){
_0x20c5b4=!0x1;
break;

}return _0x3ba44a&&_0x20c5b4&&delete _0x3ba44a[this['_src']],_0x44ba21['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x5e37a8,_0x306dbb,_0x2f127b,_0x5bf479){
return _0x5e37a8=this['_on'+_0x5e37a8],'function'===typeof _0x306dbb&&_0x5e37a8['push'](_0x5bf479?{
'id':_0x2f127b,'fn':_0x306dbb,'once':_0x5bf479
}:{
'id':_0x2f127b,'fn':_0x306dbb
}),this;

},'off':function(_0x412c7c,_0xc14978,_0x359b6d){
var _0x4744ae=this['_on'+_0x412c7c],_0x3187d9=0x0;
'number'===typeof _0xc14978&&(_0x359b6d=_0xc14978,_0xc14978=null);
if(_0xc14978||_0x359b6d)for(_0x3187d9=0x0;
_0x3187d9<_0x4744ae['length'];
_0x3187d9++){
if(_0x412c7c=_0x359b6d===_0x4744ae[_0x3187d9]['id'],_0xc14978===_0x4744ae[_0x3187d9]['fn']&&_0x412c7c||!_0xc14978&&_0x412c7c){
_0x4744ae['splice'](_0x3187d9,0x1);
break;

}
}else{
if(_0x412c7c)this['_on'+_0x412c7c]=[];
else{
_0xc14978=Object['keys'](this);
for(_0x3187d9=0x0;
_0x3187d9<_0xc14978['length'];
_0x3187d9++)0x0===_0xc14978[_0x3187d9]['indexOf']('_on')&&Array['isArray'](this[_0xc14978[_0x3187d9]])&&(this[_0xc14978[_0x3187d9]]=[]);

}
}return this;

},'once':function(_0x116dac,_0x122c42,_0x5b4c6c){
return this['on'](_0x116dac,_0x122c42,_0x5b4c6c,0x1),this;

},'_emit':function(_0x5e385e,_0x31a872,_0x4d582b){
for(var _0x4ba405=this['_on'+_0x5e385e],_0x1c8432=_0x4ba405['length']-0x1;
0x0<=_0x1c8432;
_0x1c8432--)if(!_0x4ba405[_0x1c8432]['id']||_0x4ba405[_0x1c8432]['id']===_0x31a872||'load'===_0x5e385e)setTimeout(function(_0xc9c255){
_0xc9c255['call'](this,_0x31a872,_0x4d582b);

}['bind'](this,_0x4ba405[_0x1c8432]['fn']),0x0),_0x4ba405[_0x1c8432]['once']&&this['off'](_0x5e385e,_0x4ba405[_0x1c8432]['fn'],_0x4ba405[_0x1c8432]['id']);
return this['_loadQueue'](_0x5e385e),this;

},'_loadQueue':function(_0x516b99){
if(0x0<this['_queue']['length']){
var _0x43fce5=this['_queue'][0x0];
_0x43fce5['event']===_0x516b99&&(this['_queue']['shift'](),this['_loadQueue']()),_0x516b99||_0x43fce5['action']();

}return this;

},'_ended':function(_0x4bec7f){
var _0x58761d=_0x4bec7f['_sprite'];
if(!this['_webAudio']&&_0x4bec7f['_node']&&!_0x4bec7f['_node']['paused']&&!_0x4bec7f['_node']['ended']&&_0x4bec7f['_node']['currentTime']<_0x4bec7f['_stop'])return setTimeout(this['_ended']['bind'](this,_0x4bec7f),0x64),this;
_0x58761d=!(!_0x4bec7f['_loop']&&!this['_sprite'][_0x58761d][0x2]),this['_emit']('end',_0x4bec7f['_id']),!this['_webAudio']&&_0x58761d&&this['stop'](_0x4bec7f['_id'],!0x0)['play'](_0x4bec7f['_id']);
if(this['_webAudio']&&_0x58761d){
this['_emit']('play',_0x4bec7f['_id']),_0x4bec7f['_seek']=_0x4bec7f['_start']||0x0,_0x4bec7f['_rateSeek']=0x0,_0x4bec7f['_playStart']=_0x44ba21['ctx']['currentTime'];
var _0x5aa1f8=0x3e8*(_0x4bec7f['_stop']-_0x4bec7f['_start'])/Math['abs'](_0x4bec7f['_rate']);
this['_endTimers'][_0x4bec7f['_id']]=setTimeout(this['_ended']['bind'](this,_0x4bec7f),_0x5aa1f8);

}return this['_webAudio']&&!_0x58761d&&(_0x4bec7f['_paused']=!0x0,_0x4bec7f['_ended']=!0x0,_0x4bec7f['_seek']=_0x4bec7f['_start']||0x0,_0x4bec7f['_rateSeek']=0x0,this['_clearTimer'](_0x4bec7f['_id']),this['_cleanBuffer'](_0x4bec7f['_node']),_0x44ba21['_autoSuspend']()),!this['_webAudio']&&!_0x58761d&&this['stop'](_0x4bec7f['_id'],!0x0),this;

},'_clearTimer':function(_0x38c4d1){
if(this['_endTimers'][_0x38c4d1]){
if('function'!==typeof this['_endTimers'][_0x38c4d1])clearTimeout(this['_endTimers'][_0x38c4d1]);
else{
var _0x494ae4=this['_soundById'](_0x38c4d1);
_0x494ae4&&_0x494ae4['_node']&&_0x494ae4['_node']['removeEventListener']('ended',this['_endTimers'][_0x38c4d1],!0x1);

}delete this['_endTimers'][_0x38c4d1];

}return this;

},'_soundById':function(_0x282ef4){
for(var _0x14227d=0x0;
_0x14227d<this['_sounds']['length'];
_0x14227d++)if(_0x282ef4===this['_sounds'][_0x14227d]['_id'])return this['_sounds'][_0x14227d];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x2f0f84=0x0;
_0x2f0f84<this['_sounds']['length'];
_0x2f0f84++)if(this['_sounds'][_0x2f0f84]['_ended'])return this['_sounds'][_0x2f0f84]['reset']();
return new _0x1cd855(this);

},'_drain':function(){
var _0x50544d=this['_pool'],_0x50172c=0x0,_0x57cbfe=0x0;
if(!(this['_sounds']['length']<_0x50544d)){
for(_0x57cbfe=0x0;
_0x57cbfe<this['_sounds']['length'];
_0x57cbfe++)this['_sounds'][_0x57cbfe]['_ended']&&_0x50172c++;
for(_0x57cbfe=this['_sounds']['length']-0x1;
0x0<=_0x57cbfe&&!(_0x50172c<=_0x50544d);
_0x57cbfe--)this['_sounds'][_0x57cbfe]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x57cbfe]['_node']&&this['_sounds'][_0x57cbfe]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x57cbfe,0x1),_0x50172c--);

}
},'_getSoundIds':function(_0x570181){
if('undefined'===typeof _0x570181){
_0x570181=[];
for(var _0x34e26a=0x0;
_0x34e26a<this['_sounds']['length'];
_0x34e26a++)_0x570181['push'](this['_sounds'][_0x34e26a]['_id']);
return _0x570181;

}return[_0x570181];

},'_refreshBuffer':function(_0x2421c2){
_0x2421c2['_node']['bufferSource']=_0x44ba21['ctx']['createBufferSource'](),_0x2421c2['_node']['bufferSource']['buffer']=_0x3ba44a[this['_src']],_0x2421c2['_panner']?_0x2421c2['_node']['bufferSource']['connect'](_0x2421c2['_panner']):_0x2421c2['_node']['bufferSource']['connect'](_0x2421c2['_node']);
if(_0x2421c2['_node']['bufferSource']['loop']=_0x2421c2['_loop'])_0x2421c2['_node']['bufferSource']['loopStart']=_0x2421c2['_start']||0x0,_0x2421c2['_node']['bufferSource']['loopEnd']=_0x2421c2['_stop']||0x0;
return _0x2421c2['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x2421c2['_rate'],_0x44ba21['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x48f131){
var _0x412a83=_0x44ba21['_navigator']&&0x0<=_0x44ba21['_navigator']['vendor']['indexOf']('Apple');
if(_0x44ba21['_scratchBuffer']&&_0x48f131['bufferSource']&&(_0x48f131['bufferSource']['onended']=null,_0x48f131['bufferSource']['disconnect'](0x0),_0x412a83))try{
_0x48f131['bufferSource']['buffer']=_0x44ba21['_scratchBuffer'];

}catch(_0x4d7ed7){

}return _0x48f131['bufferSource']=null,this;

},'_clearSound':function(_0x268c43){
/MSIE |Trident\//['test'](_0x44ba21['_navigator']&&_0x44ba21['_navigator']['userAgent'])||(_0x268c43['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x1cd855=function(_0x1d7b45){
this['_parent']=_0x1d7b45,this['init']();

};
_0x1cd855['prototype']={
'init':function(){
var _0x412f3e=this['_parent'];
return this['_muted']=_0x412f3e['_muted'],this['_loop']=_0x412f3e['_loop'],this['_volume']=_0x412f3e['_volume'],this['_rate']=_0x412f3e['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x44ba21['_counter'],_0x412f3e['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x6793c0=this['_parent'],_0x3f1d41=_0x44ba21['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x6793c0['_webAudio']?(this['_node']='undefined'===typeof _0x44ba21['ctx']['createGain']?_0x44ba21['ctx']['createGainNode']():_0x44ba21['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x3f1d41,_0x44ba21['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x44ba21['masterGain'])):_0x44ba21['noAudio']||(this['_node']=_0x44ba21['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x44ba21['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x6793c0['_src'],this['_node']['preload']=!0x0===_0x6793c0['_preload']?'auto':_0x6793c0['_preload'],this['_node']['volume']=_0x3f1d41*_0x44ba21['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x3e07fd=this['_parent'];
return this['_muted']=_0x3e07fd['_muted'],this['_loop']=_0x3e07fd['_loop'],this['_volume']=_0x3e07fd['_volume'],this['_rate']=_0x3e07fd['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x44ba21['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x8c17b4=this['_parent'];
_0x8c17b4['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x8c17b4['_sprite'])['length']&&(_0x8c17b4['_sprite']={
'__default':[0x0,0x3e8*_0x8c17b4['_duration']]
}),'loaded'!==_0x8c17b4['_state']&&(_0x8c17b4['_state']='loaded',_0x8c17b4['_emit']('load'),_0x8c17b4['_loadQueue']()),this['_node']['removeEventListener'](_0x44ba21['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x3ba44a={

},_0x375477=function(_0x57e88f,_0x1aa044){
var _0x47347c=function(){
_0x1aa044['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x2b8112=function(_0x1d0cb3){
_0x1d0cb3&&0x0<_0x1aa044['_sounds']['length']?(_0x3ba44a[_0x1aa044['_src']]=_0x1d0cb3,_0x3ce27c(_0x1aa044,_0x1d0cb3)):_0x47347c();

};
'undefined'!==typeof Promise&&0x1===_0x44ba21['ctx']['decodeAudioData']['length']?_0x44ba21['ctx']['decodeAudioData'](_0x57e88f)['then'](_0x2b8112)['catch'](_0x47347c):_0x44ba21['ctx']['decodeAudioData'](_0x57e88f,_0x2b8112,_0x47347c);

},_0x3ce27c=function(_0x3d75a0,_0x43d0f1){
_0x43d0f1&&!_0x3d75a0['_duration']&&(_0x3d75a0['_duration']=_0x43d0f1['duration']),0x0===Object['keys'](_0x3d75a0['_sprite'])['length']&&(_0x3d75a0['_sprite']={
'__default':[0x0,0x3e8*_0x3d75a0['_duration']]
}),'loaded'!==_0x3d75a0['_state']&&(_0x3d75a0['_state']='loaded',_0x3d75a0['_emit']('load'),_0x3d75a0['_loadQueue']());

},_0x915041=function(){
if(_0x44ba21['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x44ba21['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x44ba21['ctx']=new webkitAudioContext():_0x44ba21['usingWebAudio']=!0x1;

}catch(_0x2fad28){
_0x44ba21['usingWebAudio']=!0x1;

}_0x44ba21['ctx']||(_0x44ba21['usingWebAudio']=!0x1);
var _0x2a4496=/iP(hone|od|ad)/['test'](_0x44ba21['_navigator']&&_0x44ba21['_navigator']['platform']),_0xbc57d2=_0x44ba21['_navigator']&&_0x44ba21['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0xbc57d2=_0xbc57d2?parseInt(_0xbc57d2[0x1],0xa):null;
_0x2a4496&&_0xbc57d2&&0x9>_0xbc57d2&&(_0x2a4496=/safari/['test'](_0x44ba21['_navigator']&&_0x44ba21['_navigator']['userAgent']['toLowerCase']()),_0x44ba21['_navigator']&&!_0x2a4496&&(_0x44ba21['usingWebAudio']=!0x1)),_0x44ba21['usingWebAudio']&&(_0x44ba21['masterGain']='undefined'===typeof _0x44ba21['ctx']['createGain']?_0x44ba21['ctx']['createGainNode']():_0x44ba21['ctx']['createGain'](),_0x44ba21['masterGain']['gain']['setValueAtTime'](_0x44ba21['_muted']?0x0:_0x44ba21['_volume'],_0x44ba21['ctx']['currentTime']),_0x44ba21['masterGain']['connect'](_0x44ba21['ctx']['destination'])),_0x44ba21['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x44ba21,'Howl':_0x52b216
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x44ba21,exports['Howl']=_0x52b216),'undefined'!==typeof global?(global['HowlerGlobal']=_0x3960c8,global['Howler']=_0x44ba21,global['Howl']=_0x52b216,global['Sound']=_0x1cd855):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x3960c8,window['Howler']=_0x44ba21,window['Howl']=_0x52b216,window['Sound']=_0x1cd855);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x3d1165){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x481050=this['_howls']['length']-0x1;
0x0<=_0x481050;
_0x481050--)this['_howls'][_0x481050]['stereo'](_0x3d1165);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x266b13,_0x15ef2f,_0x28e410){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x15ef2f='number'!==typeof _0x15ef2f?this['_pos'][0x1]:_0x15ef2f,_0x28e410='number'!==typeof _0x28e410?this['_pos'][0x2]:_0x28e410;
if('number'===typeof _0x266b13)this['_pos']=[_0x266b13,_0x15ef2f,_0x28e410],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x2825f3,_0x525d55,_0x5e3399,_0x484c4e,_0x10ad01,_0x1caeaa){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x15a6d=this['_orientation'];
_0x525d55='number'!==typeof _0x525d55?_0x15a6d[0x1]:_0x525d55,_0x5e3399='number'!==typeof _0x5e3399?_0x15a6d[0x2]:_0x5e3399,_0x484c4e='number'!==typeof _0x484c4e?_0x15a6d[0x3]:_0x484c4e,_0x10ad01='number'!==typeof _0x10ad01?_0x15a6d[0x4]:_0x10ad01,_0x1caeaa='number'!==typeof _0x1caeaa?_0x15a6d[0x5]:_0x1caeaa;
if('number'===typeof _0x2825f3)this['_orientation']=[_0x2825f3,_0x525d55,_0x5e3399,_0x484c4e,_0x10ad01,_0x1caeaa],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x2825f3,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x525d55,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x5e3399,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x484c4e,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x10ad01,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x1caeaa,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x2825f3,_0x525d55,_0x5e3399,_0x484c4e,_0x10ad01,_0x1caeaa);
else return _0x15a6d;
return this;

};
var _0x2c9f79=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4f71fe){
return this['_orientation']=_0x4f71fe['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x4f71fe['stereo']||null,this['_pos']=_0x4f71fe['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4f71fe['coneInnerAngle']?_0x4f71fe['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4f71fe['coneOuterAngle']?_0x4f71fe['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4f71fe['coneOuterGain']?_0x4f71fe['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4f71fe['distanceModel']?_0x4f71fe['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4f71fe['maxDistance']?_0x4f71fe['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4f71fe['panningModel']?_0x4f71fe['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4f71fe['refDistance']?_0x4f71fe['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4f71fe['rolloffFactor']?_0x4f71fe['rolloffFactor']:0x1
},this['_onstereo']=_0x4f71fe['onstereo']?[{
'fn':_0x4f71fe['onstereo']
}]:[],this['_onpos']=_0x4f71fe['onpos']?[{
'fn':_0x4f71fe['onpos']
}]:[],this['_onorientation']=_0x4f71fe['onorientation']?[{
'fn':_0x4f71fe['onorientation']
}]:[],_0x2c9f79['call'](this,_0x4f71fe);

},Howl['prototype']['stereo']=function(_0x5d28ab,_0x26a1aa){
var _0x65d933=this;
if(!_0x65d933['_webAudio'])return _0x65d933;
if('loaded'!==_0x65d933['_state'])return _0x65d933['_queue']['push']({
'event':'stereo','action':function(){
_0x65d933['stereo'](_0x5d28ab,_0x26a1aa);

}
}),_0x65d933;
var _0x1ae431='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x26a1aa){
if('number'===typeof _0x5d28ab)_0x65d933['_stereo']=_0x5d28ab,_0x65d933['_pos']=[_0x5d28ab,0x0,0x0];
else return _0x65d933['_stereo'];

}for(var _0x5b1be1=_0x65d933['_getSoundIds'](_0x26a1aa),_0x1ab9ae=0x0;
_0x1ab9ae<_0x5b1be1['length'];
_0x1ab9ae++){
var _0x541056=_0x65d933['_soundById'](_0x5b1be1[_0x1ab9ae]);
if(_0x541056){
if('number'===typeof _0x5d28ab)_0x541056['_stereo']=_0x5d28ab,_0x541056['_pos']=[_0x5d28ab,0x0,0x0],_0x541056['_node']&&(_0x541056['_pannerAttr']['panningModel']='equalpower',(!_0x541056['_panner']||!_0x541056['_panner']['pan'])&&_0x3f0889(_0x541056,_0x1ae431),'spatial'===_0x1ae431?'undefined'!==typeof _0x541056['_panner']['positionX']?(_0x541056['_panner']['positionX']['setValueAtTime'](_0x5d28ab,Howler['ctx']['currentTime']),_0x541056['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x541056['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x541056['_panner']['setPosition'](_0x5d28ab,0x0,0x0):_0x541056['_panner']['pan']['setValueAtTime'](_0x5d28ab,Howler['ctx']['currentTime'])),_0x65d933['_emit']('stereo',_0x541056['_id']);
else return _0x541056['_stereo'];

}
}return _0x65d933;

},Howl['prototype']['pos']=function(_0x5c4eaf,_0x1ab54f,_0x5063b4,_0x178d88){
var _0x5e0df3=this;
if(!_0x5e0df3['_webAudio'])return _0x5e0df3;
if('loaded'!==_0x5e0df3['_state'])return _0x5e0df3['_queue']['push']({
'event':'pos','action':function(){
_0x5e0df3['pos'](_0x5c4eaf,_0x1ab54f,_0x5063b4,_0x178d88);

}
}),_0x5e0df3;
_0x1ab54f='number'!==typeof _0x1ab54f?0x0:_0x1ab54f,_0x5063b4='number'!==typeof _0x5063b4?-0.5:_0x5063b4;
if('undefined'===typeof _0x178d88){
if('number'===typeof _0x5c4eaf)_0x5e0df3['_pos']=[_0x5c4eaf,_0x1ab54f,_0x5063b4];
else return _0x5e0df3['_pos'];

}for(var _0x252ef2=_0x5e0df3['_getSoundIds'](_0x178d88),_0x14b3f8=0x0;
_0x14b3f8<_0x252ef2['length'];
_0x14b3f8++){
var _0x595edb=_0x5e0df3['_soundById'](_0x252ef2[_0x14b3f8]);
if(_0x595edb){
if('number'===typeof _0x5c4eaf)_0x595edb['_pos']=[_0x5c4eaf,_0x1ab54f,_0x5063b4],_0x595edb['_node']&&((!_0x595edb['_panner']||_0x595edb['_panner']['pan'])&&_0x3f0889(_0x595edb,'spatial'),'undefined'!==typeof _0x595edb['_panner']['positionX']?(_0x595edb['_panner']['positionX']['setValueAtTime'](_0x5c4eaf,Howler['ctx']['currentTime']),_0x595edb['_panner']['positionY']['setValueAtTime'](_0x1ab54f,Howler['ctx']['currentTime']),_0x595edb['_panner']['positionZ']['setValueAtTime'](_0x5063b4,Howler['ctx']['currentTime'])):_0x595edb['_panner']['setPosition'](_0x5c4eaf,_0x1ab54f,_0x5063b4)),_0x5e0df3['_emit']('pos',_0x595edb['_id']);
else return _0x595edb['_pos'];

}
}return _0x5e0df3;

},Howl['prototype']['orientation']=function(_0x154e02,_0x5be760,_0x4cc7b2,_0x7e094f){
var _0x42cbe6=this;
if(!_0x42cbe6['_webAudio'])return _0x42cbe6;
if('loaded'!==_0x42cbe6['_state'])return _0x42cbe6['_queue']['push']({
'event':'orientation','action':function(){
_0x42cbe6['orientation'](_0x154e02,_0x5be760,_0x4cc7b2,_0x7e094f);

}
}),_0x42cbe6;
_0x5be760='number'!==typeof _0x5be760?_0x42cbe6['_orientation'][0x1]:_0x5be760,_0x4cc7b2='number'!==typeof _0x4cc7b2?_0x42cbe6['_orientation'][0x2]:_0x4cc7b2;
if('undefined'===typeof _0x7e094f){
if('number'===typeof _0x154e02)_0x42cbe6['_orientation']=[_0x154e02,_0x5be760,_0x4cc7b2];
else return _0x42cbe6['_orientation'];

}for(var _0x4d3167=_0x42cbe6['_getSoundIds'](_0x7e094f),_0x2e0a7c=0x0;
_0x2e0a7c<_0x4d3167['length'];
_0x2e0a7c++){
var _0x267b64=_0x42cbe6['_soundById'](_0x4d3167[_0x2e0a7c]);
if(_0x267b64){
if('number'===typeof _0x154e02)_0x267b64['_orientation']=[_0x154e02,_0x5be760,_0x4cc7b2],_0x267b64['_node']&&(_0x267b64['_panner']||(_0x267b64['_pos']||(_0x267b64['_pos']=_0x42cbe6['_pos']||[0x0,0x0,-0.5]),_0x3f0889(_0x267b64,'spatial')),'undefined'!==typeof _0x267b64['_panner']['orientationX']?(_0x267b64['_panner']['orientationX']['setValueAtTime'](_0x154e02,Howler['ctx']['currentTime']),_0x267b64['_panner']['orientationY']['setValueAtTime'](_0x5be760,Howler['ctx']['currentTime']),_0x267b64['_panner']['orientationZ']['setValueAtTime'](_0x4cc7b2,Howler['ctx']['currentTime'])):_0x267b64['_panner']['setOrientation'](_0x154e02,_0x5be760,_0x4cc7b2)),_0x42cbe6['_emit']('orientation',_0x267b64['_id']);
else return _0x267b64['_orientation'];

}
}return _0x42cbe6;

},Howl['prototype']['pannerAttr']=function(){
var _0x27f8f1=arguments,_0x3df1d1,_0x9dc5a4;
if(!this['_webAudio'])return this;
if(0x0===_0x27f8f1['length'])return this['_pannerAttr'];
if(0x1===_0x27f8f1['length']){
if('object'===typeof _0x27f8f1[0x0])_0x3df1d1=_0x27f8f1[0x0],'undefined'===typeof _0x9dc5a4&&(_0x3df1d1['pannerAttr']||(_0x3df1d1['pannerAttr']={
'coneInnerAngle':_0x3df1d1['coneInnerAngle'],'coneOuterAngle':_0x3df1d1['coneOuterAngle'],'coneOuterGain':_0x3df1d1['coneOuterGain'],'distanceModel':_0x3df1d1['distanceModel'],'maxDistance':_0x3df1d1['maxDistance'],'refDistance':_0x3df1d1['refDistance'],'rolloffFactor':_0x3df1d1['rolloffFactor'],'panningModel':_0x3df1d1['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x3df1d1['pannerAttr']['coneInnerAngle']?_0x3df1d1['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3df1d1['pannerAttr']['coneOuterAngle']?_0x3df1d1['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3df1d1['pannerAttr']['coneOuterGain']?_0x3df1d1['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3df1d1['pannerAttr']['distanceModel']?_0x3df1d1['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x3df1d1['pannerAttr']['maxDistance']?_0x3df1d1['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x3df1d1['pannerAttr']['refDistance']?_0x3df1d1['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x3df1d1['pannerAttr']['rolloffFactor']?_0x3df1d1['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x3df1d1['pannerAttr']['panningModel']?_0x3df1d1['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x27f8f1=this['_soundById'](parseInt(_0x27f8f1[0x0],0xa)))?_0x27f8f1['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x27f8f1['length']&&(_0x3df1d1=_0x27f8f1[0x0],_0x9dc5a4=parseInt(_0x27f8f1[0x1],0xa));
_0x9dc5a4=this['_getSoundIds'](_0x9dc5a4);
for(var _0x2793e5=0x0;
_0x2793e5<_0x9dc5a4['length'];
_0x2793e5++)if(_0x27f8f1=this['_soundById'](_0x9dc5a4[_0x2793e5])){
var _0x38f9ac=_0x27f8f1['_pannerAttr'],_0x38f9ac={
'coneInnerAngle':'undefined'!==typeof _0x3df1d1['coneInnerAngle']?_0x3df1d1['coneInnerAngle']:_0x38f9ac['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x3df1d1['coneOuterAngle']?_0x3df1d1['coneOuterAngle']:_0x38f9ac['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x3df1d1['coneOuterGain']?_0x3df1d1['coneOuterGain']:_0x38f9ac['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x3df1d1['distanceModel']?_0x3df1d1['distanceModel']:_0x38f9ac['distanceModel'],'maxDistance':'undefined'!==typeof _0x3df1d1['maxDistance']?_0x3df1d1['maxDistance']:_0x38f9ac['maxDistance'],'refDistance':'undefined'!==typeof _0x3df1d1['refDistance']?_0x3df1d1['refDistance']:_0x38f9ac['refDistance'],'rolloffFactor':'undefined'!==typeof _0x3df1d1['rolloffFactor']?_0x3df1d1['rolloffFactor']:_0x38f9ac['rolloffFactor'],'panningModel':'undefined'!==typeof _0x3df1d1['panningModel']?_0x3df1d1['panningModel']:_0x38f9ac['panningModel']
},_0xdfcc30=_0x27f8f1['_panner'];
_0xdfcc30?(_0xdfcc30['coneInnerAngle']=_0x38f9ac['coneInnerAngle'],_0xdfcc30['coneOuterAngle']=_0x38f9ac['coneOuterAngle'],_0xdfcc30['coneOuterGain']=_0x38f9ac['coneOuterGain'],_0xdfcc30['distanceModel']=_0x38f9ac['distanceModel'],_0xdfcc30['maxDistance']=_0x38f9ac['maxDistance'],_0xdfcc30['refDistance']=_0x38f9ac['refDistance'],_0xdfcc30['rolloffFactor']=_0x38f9ac['rolloffFactor'],_0xdfcc30['panningModel']=_0x38f9ac['panningModel']):(_0x27f8f1['_pos']||(_0x27f8f1['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x3f0889(_0x27f8f1,'spatial'));

}return this;

};
var _0x361360=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x2443ec=this['_parent'];
this['_orientation']=_0x2443ec['_orientation'],this['_stereo']=_0x2443ec['_stereo'],this['_pos']=_0x2443ec['_pos'],this['_pannerAttr']=_0x2443ec['_pannerAttr'],_0x361360['call'](this),this['_stereo']?_0x2443ec['stereo'](this['_stereo']):this['_pos']&&_0x2443ec['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2b5e7d=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x1b3c35=this['_parent'];
return this['_orientation']=_0x1b3c35['_orientation'],this['_stereo']=_0x1b3c35['_stereo'],this['_pos']=_0x1b3c35['_pos'],this['_pannerAttr']=_0x1b3c35['_pannerAttr'],this['_stereo']?_0x1b3c35['stereo'](this['_stereo']):this['_pos']?_0x1b3c35['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x1b3c35['_refreshBuffer'](this)),_0x2b5e7d['call'](this);

};
var _0x3f0889=function(_0x303ea0,_0x1c372b){
'spatial'===(_0x1c372b||'spatial')?(_0x303ea0['_panner']=Howler['ctx']['createPanner'](),_0x303ea0['_panner']['coneInnerAngle']=_0x303ea0['_pannerAttr']['coneInnerAngle'],_0x303ea0['_panner']['coneOuterAngle']=_0x303ea0['_pannerAttr']['coneOuterAngle'],_0x303ea0['_panner']['coneOuterGain']=_0x303ea0['_pannerAttr']['coneOuterGain'],_0x303ea0['_panner']['distanceModel']=_0x303ea0['_pannerAttr']['distanceModel'],_0x303ea0['_panner']['maxDistance']=_0x303ea0['_pannerAttr']['maxDistance'],_0x303ea0['_panner']['refDistance']=_0x303ea0['_pannerAttr']['refDistance'],_0x303ea0['_panner']['rolloffFactor']=_0x303ea0['_pannerAttr']['rolloffFactor'],_0x303ea0['_panner']['panningModel']=_0x303ea0['_pannerAttr']['panningModel'],'undefined'!==typeof _0x303ea0['_panner']['positionX']?(_0x303ea0['_panner']['positionX']['setValueAtTime'](_0x303ea0['_pos'][0x0],Howler['ctx']['currentTime']),_0x303ea0['_panner']['positionY']['setValueAtTime'](_0x303ea0['_pos'][0x1],Howler['ctx']['currentTime']),_0x303ea0['_panner']['positionZ']['setValueAtTime'](_0x303ea0['_pos'][0x2],Howler['ctx']['currentTime'])):_0x303ea0['_panner']['setPosition'](_0x303ea0['_pos'][0x0],_0x303ea0['_pos'][0x1],_0x303ea0['_pos'][0x2]),'undefined'!==typeof _0x303ea0['_panner']['orientationX']?(_0x303ea0['_panner']['orientationX']['setValueAtTime'](_0x303ea0['_orientation'][0x0],Howler['ctx']['currentTime']),_0x303ea0['_panner']['orientationY']['setValueAtTime'](_0x303ea0['_orientation'][0x1],Howler['ctx']['currentTime']),_0x303ea0['_panner']['orientationZ']['setValueAtTime'](_0x303ea0['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x303ea0['_panner']['setOrientation'](_0x303ea0['_orientation'][0x0],_0x303ea0['_orientation'][0x1],_0x303ea0['_orientation'][0x2])):(_0x303ea0['_panner']=Howler['ctx']['createStereoPanner'](),_0x303ea0['_panner']['pan']['setValueAtTime'](_0x303ea0['_stereo'],Howler['ctx']['currentTime'])),_0x303ea0['_panner']['connect'](_0x303ea0['_node']),_0x303ea0['_paused']||_0x303ea0['_parent']['pause'](_0x303ea0['_id'],!0x0)['play'](_0x303ea0['_id'],!0x0);

};

}()),function(_0x52148a,_0x48e5ad,_0x52bbd8){
function _0x4f84a9(_0x5a3632,_0x4f4ff1,_0x424ba6){
var _0x28ef21=[];
_0x4f4ff1=!0x0==_0x4f4ff1?{
'entropy':!0x0
}:_0x4f4ff1||{

};
var _0x338b77=_0x5d3b27;
if(_0x4f4ff1['entropy'])_0x5a3632=[_0x5a3632,_0x182ee6(_0x48e5ad)];
else{
var _0xb79884;
if(null==_0x5a3632)try{
var _0x48a318;
_0x3ada9e&&(_0x48a318=_0x3ada9e['randomBytes'])?_0x48a318=_0x48a318(_0x5e3380):(_0x48a318=new Uint8Array(_0x5e3380),(_0x52148a['crypto']||_0x52148a['msCrypto'])['getRandomValues'](_0x48a318)),_0xb79884=_0x182ee6(_0x48a318);

}catch(_0x13e7aa){
_0x5a3632=_0x52148a['navigator'],_0xb79884=[+new Date(),_0x52148a,_0x5a3632&&_0x5a3632['plugins'],_0x52148a['screen'],_0x182ee6(_0x48e5ad)];

}else _0xb79884=_0x5a3632;
_0x5a3632=_0xb79884;

}var _0x338b77=_0x31ec09(_0x338b77(_0x5a3632,0x3),_0x28ef21),_0x5f44d4=new _0x32816f(_0x28ef21),_0x28ef21=function(){
for(var _0x1b4c22=_0x5f44d4['g'](_0x517450),_0x548e7e=_0x3516d4,_0x56ef91=0x0;
_0x1b4c22<_0x1df9fa;
)_0x1b4c22=(_0x1b4c22+_0x56ef91)*_0x5e3380,_0x548e7e*=_0x5e3380,_0x56ef91=_0x5f44d4['g'](0x1);
for(;
_0x1b4c22>=_0x352b77;
)_0x1b4c22/=0x2,_0x548e7e/=0x2,_0x56ef91>>>=0x1;
return(_0x1b4c22+_0x56ef91)/_0x548e7e;

};
return _0x28ef21['int32']=function(){
return _0x5f44d4['g'](0x4)|0x0;

},_0x28ef21['quick']=function(){
return _0x5f44d4['g'](0x4)/0x100000000;

},_0x28ef21['double']=_0x28ef21,_0x31ec09(_0x182ee6(_0x5f44d4['S']),_0x48e5ad),(_0x4f4ff1['pass']||_0x424ba6||function(_0x1e99ec,_0xcca375,_0x4f3dc8,_0x148879){
return _0x148879&&(_0x148879['S']&&_0x47532d(_0x148879,_0x5f44d4),_0x1e99ec['state']=function(){
return _0x47532d(_0x5f44d4,{

});

}),_0x4f3dc8?(_0x52bbd8[_0x5b31a3]=_0x1e99ec,_0xcca375):_0x1e99ec;

})(_0x28ef21,_0x338b77,'global'in _0x4f4ff1?_0x4f4ff1['global']:this==_0x52bbd8,_0x4f4ff1['state']);

}function _0x32816f(_0x24b254){
var _0x3b3873,_0x21b99b=_0x24b254['length'],_0x5a54a0=this,_0x2374f5=0x0,_0x37ea81=_0x5a54a0['i']=_0x5a54a0['j']=0x0,_0x22fbd8=_0x5a54a0['S']=[];
for(_0x21b99b||(_0x24b254=[_0x21b99b++]);
_0x2374f5<_0x5e3380;
)_0x22fbd8[_0x2374f5]=_0x2374f5++;
for(_0x2374f5=0x0;
_0x2374f5<_0x5e3380;
_0x2374f5++)_0x22fbd8[_0x2374f5]=_0x22fbd8[_0x37ea81=_0x547602&_0x37ea81+_0x24b254[_0x2374f5%_0x21b99b]+(_0x3b3873=_0x22fbd8[_0x2374f5])],_0x22fbd8[_0x37ea81]=_0x3b3873;
(_0x5a54a0['g']=function(_0x18cb7b){
for(var _0x5eeda1,_0x47b854=0x0,_0x22e877=_0x5a54a0['i'],_0x5126b2=_0x5a54a0['j'],_0x4cadc6=_0x5a54a0['S'];
_0x18cb7b--;
)_0x5eeda1=_0x4cadc6[_0x22e877=_0x547602&_0x22e877+0x1],_0x47b854=_0x47b854*_0x5e3380+_0x4cadc6[_0x547602&(_0x4cadc6[_0x22e877]=_0x4cadc6[_0x5126b2=_0x547602&_0x5126b2+_0x5eeda1])+(_0x4cadc6[_0x5126b2]=_0x5eeda1)];
return _0x5a54a0['i']=_0x22e877,_0x5a54a0['j']=_0x5126b2,_0x47b854;

})(_0x5e3380);

}function _0x47532d(_0x1e31d1,_0x28d879){
return _0x28d879['i']=_0x1e31d1['i'],_0x28d879['j']=_0x1e31d1['j'],_0x28d879['S']=_0x1e31d1['S']['slice'](),_0x28d879;

}function _0x5d3b27(_0x34c378,_0x872f7){
var _0x434a72=[],_0x448ef7=typeof _0x34c378,_0x7f793f;
if(_0x872f7&&'object'==_0x448ef7){
for(_0x7f793f in _0x34c378)try{
_0x434a72['push'](_0x5d3b27(_0x34c378[_0x7f793f],_0x872f7-0x1));

}catch(_0x50d077){

}
}return _0x434a72['length']?_0x434a72:'string'==_0x448ef7?_0x34c378:_0x34c378+'\x00';

}function _0x31ec09(_0x1efc2e,_0x1ab31b){
for(var _0x49ea7b=_0x1efc2e+'',_0x3937f5,_0x5f2f2e=0x0;
_0x5f2f2e<_0x49ea7b['length'];
)_0x1ab31b[_0x547602&_0x5f2f2e]=_0x547602&(_0x3937f5^=0x13*_0x1ab31b[_0x547602&_0x5f2f2e])+_0x49ea7b['charCodeAt'](_0x5f2f2e++);
return _0x182ee6(_0x1ab31b);

}function _0x182ee6(_0x18daa2){
return String['fromCharCode']['apply'](0x0,_0x18daa2);

}var _0x5e3380=0x100,_0x517450=0x6,_0x5b31a3='random',_0x3516d4=_0x52bbd8['pow'](_0x5e3380,_0x517450),_0x1df9fa=_0x52bbd8['pow'](0x2,0x34),_0x352b77=0x2*_0x1df9fa,_0x547602=_0x5e3380-0x1,_0x3ada9e;
_0x31ec09(_0x52bbd8['random'](),_0x48e5ad);
if('object'==typeof module&&module['exports']){
module['exports']=_0x4f84a9;
try{
_0x3ada9e=require('crypto');

}catch(_0x367f30){

}
}else'function'==typeof define&&define['amd']?define(function(){
return _0x4f84a9;

}):_0x52bbd8['seed'+_0x5b31a3]=_0x4f84a9;

}('undefined'!==typeof self?self:this,[],Math),!function(_0x3010ad,_0x49e03d){
'object'==typeof exports&&'undefined'!=typeof module?_0x49e03d():'function'==typeof define&&define['amd']?define(_0x49e03d):_0x49e03d();

}(0x0,function(){
function _0x2744fe(_0x4b0da7){
var _0x1c4773=this['constructor'];
return this['then'](function(_0x20968d){
return _0x1c4773['resolve'](_0x4b0da7())['then'](function(){
return _0x20968d;

});

},function(_0x6680fd){
return _0x1c4773['resolve'](_0x4b0da7())['then'](function(){
return _0x1c4773['reject'](_0x6680fd);

});

});

}function _0x624ea3(){

}function _0x2d8dd8(_0x61f074){
if(!(this instanceof _0x2d8dd8))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x61f074)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x2d353e(_0x61f074,this);

}function _0x438406(_0x1a31c5,_0x476d91){
for(;
0x3===_0x1a31c5['_state'];
)_0x1a31c5=_0x1a31c5['_value'];
0x0!==_0x1a31c5['_state']?(_0x1a31c5['_handled']=!0x0,_0x2d8dd8['_immediateFn'](function(){
var _0x146e85=0x1===_0x1a31c5['_state']?_0x476d91['onFulfilled']:_0x476d91['onRejected'];
if(null!==_0x146e85){
var _0x3ec663;
try{
_0x3ec663=_0x146e85(_0x1a31c5['_value']);

}catch(_0x47206f){
return void _0x11f724(_0x476d91['promise'],_0x47206f);

}_0x4f02bc(_0x476d91['promise'],_0x3ec663);

}else(0x1===_0x1a31c5['_state']?_0x4f02bc:_0x11f724)(_0x476d91['promise'],_0x1a31c5['_value']);

})):_0x1a31c5['_deferreds']['push'](_0x476d91);

}function _0x4f02bc(_0x1c2616,_0x18256d){
try{
if(_0x18256d===_0x1c2616)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x18256d&&('object'==typeof _0x18256d||'function'==typeof _0x18256d)){
var _0x252845=_0x18256d['then'];
if(_0x18256d instanceof _0x2d8dd8)return _0x1c2616['_state']=0x3,_0x1c2616['_value']=_0x18256d,void _0x4ba105(_0x1c2616);
if('function'==typeof _0x252845)return void _0x2d353e(function(){
_0x252845['apply'](_0x18256d,arguments);

},_0x1c2616);

}_0x1c2616['_state']=0x1,_0x1c2616['_value']=_0x18256d,_0x4ba105(_0x1c2616);

}catch(_0x4d5159){
_0x11f724(_0x1c2616,_0x4d5159);

}
}function _0x11f724(_0x233dbc,_0x30a653){
_0x233dbc['_state']=0x2,_0x233dbc['_value']=_0x30a653,_0x4ba105(_0x233dbc);

}function _0x4ba105(_0x53be34){
0x2===_0x53be34['_state']&&0x0===_0x53be34['_deferreds']['length']&&_0x2d8dd8['_immediateFn'](function(){
_0x53be34['_handled']||_0x2d8dd8['_unhandledRejectionFn'](_0x53be34['_value']);

});
for(var _0x5cae62=0x0,_0x57ced1=_0x53be34['_deferreds']['length'];
_0x57ced1>_0x5cae62;
_0x5cae62++)_0x438406(_0x53be34,_0x53be34['_deferreds'][_0x5cae62]);
_0x53be34['_deferreds']=null;

}function _0x2d353e(_0x33af3d,_0x559a32){
var _0x27b4cf=!0x1;
try{
_0x33af3d(function(_0x4e3547){
_0x27b4cf||(_0x27b4cf=!0x0,_0x4f02bc(_0x559a32,_0x4e3547));

},function(_0x575873){
_0x27b4cf||(_0x27b4cf=!0x0,_0x11f724(_0x559a32,_0x575873));

});

}catch(_0x4291a7){
_0x27b4cf||(_0x27b4cf=!0x0,_0x11f724(_0x559a32,_0x4291a7));

}
}var _0x50d3bd=setTimeout;
_0x2d8dd8['prototype']['catch']=function(_0x73887e){
return this['then'](null,_0x73887e);

},_0x2d8dd8['prototype']['then']=function(_0x46a21c,_0x516ba9){
var _0x2a0321=new this['constructor'](_0x624ea3);
return _0x438406(this,new function(_0x1e5200,_0x544bc5,_0x40ed7d){
this['onFulfilled']='function'==typeof _0x1e5200?_0x1e5200:null,this['onRejected']='function'==typeof _0x544bc5?_0x544bc5:null,this['promise']=_0x40ed7d;

}(_0x46a21c,_0x516ba9,_0x2a0321)),_0x2a0321;

},_0x2d8dd8['prototype']['finally']=_0x2744fe,_0x2d8dd8['all']=function(_0x59e022){
return new _0x2d8dd8(function(_0x388b4a,_0x29af75){
function _0x455c59(_0x311ff7,_0x39c3aa){
try{
if(_0x39c3aa&&('object'==typeof _0x39c3aa||'function'==typeof _0x39c3aa)){
var _0x5cb9b0=_0x39c3aa['then'];
if('function'==typeof _0x5cb9b0)return void _0x5cb9b0['call'](_0x39c3aa,function(_0x3c765b){
_0x455c59(_0x311ff7,_0x3c765b);

},_0x29af75);

}_0x56fd76[_0x311ff7]=_0x39c3aa,0x0==--_0x3b8698&&_0x388b4a(_0x56fd76);

}catch(_0x5e5031){
_0x29af75(_0x5e5031);

}
}if(!_0x59e022||'undefined'==typeof _0x59e022['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x56fd76=Array['prototype']['slice']['call'](_0x59e022);
if(0x0===_0x56fd76['length'])return _0x388b4a([]);
for(var _0x3b8698=_0x56fd76['length'],_0x29eafc=0x0;
_0x56fd76['length']>_0x29eafc;
_0x29eafc++)_0x455c59(_0x29eafc,_0x56fd76[_0x29eafc]);

});

},_0x2d8dd8['resolve']=function(_0x16b5b0){
return _0x16b5b0&&'object'==typeof _0x16b5b0&&_0x16b5b0['constructor']===_0x2d8dd8?_0x16b5b0:new _0x2d8dd8(function(_0x32a550){
_0x32a550(_0x16b5b0);

});

},_0x2d8dd8['reject']=function(_0x570061){
return new _0x2d8dd8(function(_0x4f2c81,_0x283295){
_0x283295(_0x570061);

});

},_0x2d8dd8['race']=function(_0x24a07c){
return new _0x2d8dd8(function(_0x23ff32,_0x3d6533){
for(var _0x4fefe2=0x0,_0x43e4c7=_0x24a07c['length'];
_0x43e4c7>_0x4fefe2;
_0x4fefe2++)_0x24a07c[_0x4fefe2]['then'](_0x23ff32,_0x3d6533);

});

},_0x2d8dd8['_immediateFn']='function'==typeof setImmediate&&function(_0x964b65){
setImmediate(_0x964b65);

}||function(_0x2c7112){
_0x50d3bd(_0x2c7112,0x0);

},_0x2d8dd8['_unhandledRejectionFn']=function(_0x7d3cad){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x7d3cad);

};
var _0x526404=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x526404?_0x526404['Promise']['prototype']['finally']||(_0x526404['Promise']['prototype']['finally']=_0x2744fe):_0x526404['Promise']=_0x2d8dd8;

}),(function(){
var _0x2be7b4=(function(){
var _0x4d7795=!![];
return function(_0x29b395,_0x33a365){
var _0x16535c=_0x4d7795?function(){
if(_0x33a365){
var _0x238681=_0x33a365['apply'](_0x29b395,arguments);
return _0x33a365=null,_0x238681;

}
}:function(){

};
return _0x4d7795=![],_0x16535c;

};

}()),_0x586648=_0x2be7b4(this,function(){
var _0x3d8933=function(){
var _0x9ad391;
try{
_0x9ad391=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x1da331){
_0x9ad391=window;

}return _0x9ad391;

},_0xd2262d=_0x3d8933(),_0x3f1c47=new RegExp('[EJbiDviNNSgqDwLigYiESMhlwUNMUFgMgFNlzbIQBupAupzNHqqJwDS]','g'),_0xa06e76='cEJdnb-ifactorDyviNN.maSgqDwLrkeigtYijESs.MhcomlwUNMUFgMgFNlzbIQBupAupzNHqqJwDS'['replace'](_0x3f1c47,'')['split'](';
'),_0x30ef70,_0x1d6213,_0x4b1995,_0x476a6c,_0x3b0f34=function(_0x26977b,_0x794cfb,_0x24e13c){
if(_0x26977b['length']!=_0x794cfb)return![];
for(var _0xea0fe0=0x0;
_0xea0fe0<_0x794cfb;
_0xea0fe0++){
for(var _0x5abfd4=0x0;
_0x5abfd4<_0x24e13c['length'];
_0x5abfd4+=0x2){
if(_0xea0fe0==_0x24e13c[_0x5abfd4]&&_0x26977b['charCodeAt'](_0xea0fe0)!=_0x24e13c[_0x5abfd4+0x1])return![];

}
}return!![];

},_0x1e67f1=function(_0x5a164f,_0x2a2ec8,_0x27799a){
return _0x3b0f34(_0x2a2ec8,_0x27799a,_0x5a164f);

},_0x2bf25a=function(_0x3f9ef7,_0x4adb2c,_0x40fa54){
return _0x1e67f1(_0x4adb2c,_0x3f9ef7,_0x40fa54);

},_0x24ac42=function(_0x1d4f92,_0x27033f,_0x57cc70){
return _0x2bf25a(_0x27033f,_0x57cc70,_0x1d4f92);

};
for(var _0x16b0d2 in _0xd2262d){
if(_0x3b0f34(_0x16b0d2,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x30ef70=_0x16b0d2;
break;

}
}for(var _0x33486b in _0xd2262d[_0x30ef70]){
if(_0x24ac42(0x6,_0x33486b,[0x5,0x6e,0x0,0x64])){
_0x1d6213=_0x33486b;
break;

}
}for(var _0x52582d in _0xd2262d[_0x30ef70]){
if(_0x2bf25a(_0x52582d,[0x7,0x6e,0x0,0x6c],0x8)){
_0x4b1995=_0x52582d;
break;

}
}if(!('~'>_0x1d6213))for(var _0x412c49 in _0xd2262d[_0x30ef70][_0x4b1995]){
if(_0x1e67f1([0x7,0x65,0x0,0x68],_0x412c49,0x8)){
_0x476a6c=_0x412c49;
break;

}
}if(!_0x30ef70||!_0xd2262d[_0x30ef70])return;
var _0x4b63ba=_0xd2262d[_0x30ef70][_0x1d6213],_0x5272e1=!!_0xd2262d[_0x30ef70][_0x4b1995]&&_0xd2262d[_0x30ef70][_0x4b1995][_0x476a6c],_0x4175dd=_0x4b63ba||_0x5272e1;
if(!_0x4175dd)return;
var _0x1bb254=![];
for(var _0x4d9cce=0x0;
_0x4d9cce<_0xa06e76['length'];
_0x4d9cce++){
var _0x1d6213=_0xa06e76[_0x4d9cce],_0x3a1e58=_0x1d6213[0x0]===String['fromCharCode'](0x2e)?_0x1d6213['slice'](0x1):_0x1d6213,_0x2b5c1b=_0x4175dd['length']-_0x3a1e58['length'],_0x263f48=_0x4175dd['indexOf'](_0x3a1e58,_0x2b5c1b),_0x350aad=_0x263f48!==-0x1&&_0x263f48===_0x2b5c1b;
_0x350aad&&((_0x4175dd['length']==_0x1d6213['length']||_0x1d6213['indexOf']('.')===0x0)&&(_0x1bb254=!![]));

}if(!_0x1bb254){
var _0x1b467a=new RegExp('[TJrYvEGKECGfwZAYWqhweJggj]','g'),_0x5c1dba='TabJorYutvEG:KbElCGafnwkZAYWqhweJggj'['replace'](_0x1b467a,'');
_0xd2262d[_0x30ef70][_0x4b1995]=_0x5c1dba;

}
});
_0x586648();
var _0x5984f1=(function(){
var _0x1b018f=!![];
return function(_0x5526f8,_0x4b060c){
var _0x2cb067=_0x1b018f?function(){
if(_0x4b060c){
var _0x1c1986=_0x4b060c['apply'](_0x5526f8,arguments);
return _0x4b060c=null,_0x1c1986;

}
}:function(){

};
return _0x1b018f=![],_0x2cb067;

};

}()),_0x1fc073=_0x5984f1(this,function(){
var _0x5b4a33;
try{
var _0x22bf77=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x5b4a33=_0x22bf77();

}catch(_0x17c633){
_0x5b4a33=window;

}var _0x387a88=_0x5b4a33['console']=_0x5b4a33['console']||{

},_0x147767=['log','warn','info','error','exception','table','trace'];
for(var _0x15e6ac=0x0;
_0x15e6ac<_0x147767['length'];
_0x15e6ac++){
var _0x9a8eb1=_0x5984f1['constructor']['prototype']['bind'](_0x5984f1),_0x3815d8=_0x147767[_0x15e6ac],_0x1bd980=_0x387a88[_0x3815d8]||_0x9a8eb1;
_0x9a8eb1['__proto__']=_0x5984f1['bind'](_0x5984f1),_0x9a8eb1['toString']=_0x1bd980['toString']['bind'](_0x1bd980),_0x387a88[_0x3815d8]=_0x9a8eb1;

}
});
_0x1fc073();
function _0xdffeae(_0x484a68,_0x593c47){
document['addEventListener']?_0x484a68['addEventListener']('scroll',_0x593c47,!0x1):_0x484a68['attachEvent']('scroll',_0x593c47);

}function _0x5c5bd8(_0xc77d85){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0xc77d85)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x82bb48(_0x15dce2,_0x507e9c){
_0x15dce2['a']['style']['cssText']='max-width:none;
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
font:'+_0x507e9c+';
';

}function _0x3caf5b(_0x3944bf){
var _0x4b91a6=_0x3944bf['a']['offsetWidth'],_0x1d48ed=_0x4b91a6+0x64;
return _0x3944bf['f']['style']['width']=_0x1d48ed+'px',_0x3944bf['c']['scrollLeft']=_0x1d48ed,_0x3944bf['b']['scrollLeft']=_0x3944bf['b']['scrollWidth']+0x64,_0x3944bf['g']!==_0x4b91a6?(_0x3944bf['g']=_0x4b91a6,!0x0):!0x1;

}function _0x512e66(_0xe5646,_0x1fc651){
function _0x1ecced(){
var _0x4d14ed=_0x210b8e;
_0x3caf5b(_0x4d14ed)&&_0x4d14ed['a']['parentNode']&&_0x1fc651(_0x4d14ed['g']);

}var _0x210b8e=_0xe5646;
_0xdffeae(_0xe5646['b'],_0x1ecced),_0xdffeae(_0xe5646['c'],_0x1ecced),_0x3caf5b(_0xe5646);

}function _0x581dd4(_0x317f0b,_0x239665){
var _0xca0c22=_0x239665||{

};
this['family']=_0x317f0b,this['style']=_0xca0c22['style']||'normal',this['weight']=_0xca0c22['weight']||'normal',this['stretch']=_0xca0c22['stretch']||'normal';

}function _0x226dc8(){
return null===_0x2464e7&&(_0x2464e7=!!document['fonts']),_0x2464e7;

}function _0x49174a(){
if(null===_0x2d87cf){
var _0x2805f6=document['createElement']('div');
try{
_0x2805f6['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x170e39){

}_0x2d87cf=''!==_0x2805f6['style']['font'];

}return _0x2d87cf;

}function _0x7257c8(_0x595e8d,_0x5d51b0){
return[_0x595e8d['style'],_0x595e8d['weight'],_0x49174a()?_0x595e8d['stretch']:'','100px',_0x5d51b0]['join']('\x20');

}var _0x3bbe1e=null,_0x239869=null,_0x2d87cf=null,_0x2464e7=null;
_0x581dd4['prototype']['load']=function(_0x19b05b,_0x5f0f0e){
var _0x3a0703=this,_0x1b3b8d=_0x19b05b||'BESbswy',_0x870d88=0x0,_0xdcc7c4=_0x5f0f0e||0xbb8,_0x3c3d5c=new Date()['getTime']();
return new Promise(function(_0x121316,_0x3c0631){
var _0x3caadc;
if(_0x3caadc=_0x226dc8())null===_0x239869&&(_0x226dc8()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3caadc=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x239869=!!_0x3caadc&&0x25b>parseInt(_0x3caadc[0x1],0xa)):_0x239869=!0x1),_0x3caadc=!_0x239869;
if(_0x3caadc){
_0x3caadc=new Promise(function(_0x138747,_0x5107bb){
function _0x370bfe(){
new Date()['getTime']()-_0x3c3d5c>=_0xdcc7c4?_0x5107bb(Error(''+_0xdcc7c4+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x7257c8(_0x3a0703,'\x22'+_0x3a0703['family']+'\x22'),_0x1b3b8d)['then'](function(_0x46ce32){
0x1<=_0x46ce32['length']?_0x138747():setTimeout(_0x370bfe,0x19);

},_0x5107bb);

}_0x370bfe();

});
var _0x5afdf3=new Promise(function(_0x2928b2,_0x3142b3){
_0x870d88=setTimeout(function(){
_0x3142b3(Error(''+_0xdcc7c4+'ms\x20timeout\x20exceeded'));

},_0xdcc7c4);

});
Promise['race']([_0x5afdf3,_0x3caadc])['then'](function(){
clearTimeout(_0x870d88),_0x121316(_0x3a0703);

},_0x3c0631);

}else{
var _0x1609f6=function(){
function _0x29f2ea(){
var _0x50ee96;
if(_0x50ee96=-0x1!=_0x3136c4&&-0x1!=_0x246a31||-0x1!=_0x3136c4&&-0x1!=_0x27d5d4||-0x1!=_0x246a31&&-0x1!=_0x27d5d4)(_0x50ee96=_0x3136c4!=_0x246a31&&_0x3136c4!=_0x27d5d4&&_0x246a31!=_0x27d5d4)||(null===_0x3bbe1e&&(_0x50ee96=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3bbe1e=!!_0x50ee96&&(0x218>parseInt(_0x50ee96[0x1],0xa)||0x218===parseInt(_0x50ee96[0x1],0xa)&&0xb>=parseInt(_0x50ee96[0x2],0xa))),_0x50ee96=_0x3bbe1e&&(_0x3136c4==_0x57ef17&&_0x246a31==_0x57ef17&&_0x27d5d4==_0x57ef17||_0x3136c4==_0x7b60c3&&_0x246a31==_0x7b60c3&&_0x27d5d4==_0x7b60c3||_0x3136c4==_0x1ea10b&&_0x246a31==_0x1ea10b&&_0x27d5d4==_0x1ea10b)),_0x50ee96=!_0x50ee96;
_0x50ee96&&(_0x361bbb['parentNode']&&_0x361bbb['parentNode']['removeChild'](_0x361bbb),clearTimeout(_0x870d88),_0x121316(_0x3a0703));

}function _0x4e2634(){
if(new Date()['getTime']()-_0x3c3d5c>=_0xdcc7c4)_0x361bbb['parentNode']&&_0x361bbb['parentNode']['removeChild'](_0x361bbb),_0x3c0631(Error(''+_0xdcc7c4+'ms\x20timeout\x20exceeded'));
else{
var _0x2ac2f4=document['hidden'];
if(!0x0===_0x2ac2f4||void 0x0===_0x2ac2f4)_0x3136c4=_0x52a3aa['a']['offsetWidth'],_0x246a31=_0x4db8d0['a']['offsetWidth'],_0x27d5d4=_0x50d7f7['a']['offsetWidth'],_0x29f2ea();
_0x870d88=setTimeout(_0x4e2634,0x32);

}
}var _0x52a3aa=new _0x5c5bd8(_0x1b3b8d),_0x4db8d0=new _0x5c5bd8(_0x1b3b8d),_0x50d7f7=new _0x5c5bd8(_0x1b3b8d),_0x3136c4=-0x1,_0x246a31=-0x1,_0x27d5d4=-0x1,_0x57ef17=-0x1,_0x7b60c3=-0x1,_0x1ea10b=-0x1,_0x361bbb=document['createElement']('div');
_0x361bbb['dir']='ltr',_0x82bb48(_0x52a3aa,_0x7257c8(_0x3a0703,'sans-serif')),_0x82bb48(_0x4db8d0,_0x7257c8(_0x3a0703,'serif')),_0x82bb48(_0x50d7f7,_0x7257c8(_0x3a0703,'monospace')),_0x361bbb['appendChild'](_0x52a3aa['a']),_0x361bbb['appendChild'](_0x4db8d0['a']),_0x361bbb['appendChild'](_0x50d7f7['a']),document['body']['appendChild'](_0x361bbb),_0x57ef17=_0x52a3aa['a']['offsetWidth'],_0x7b60c3=_0x4db8d0['a']['offsetWidth'],_0x1ea10b=_0x50d7f7['a']['offsetWidth'],_0x4e2634(),_0x512e66(_0x52a3aa,function(_0x572db2){
_0x3136c4=_0x572db2,_0x29f2ea();

}),_0x82bb48(_0x52a3aa,_0x7257c8(_0x3a0703,'\x22'+_0x3a0703['family']+'\x22,sans-serif')),_0x512e66(_0x4db8d0,function(_0x3f7d3d){
_0x246a31=_0x3f7d3d,_0x29f2ea();

}),_0x82bb48(_0x4db8d0,_0x7257c8(_0x3a0703,'\x22'+_0x3a0703['family']+'\x22,serif')),_0x512e66(_0x50d7f7,function(_0x515c5a){
_0x27d5d4=_0x515c5a,_0x29f2ea();

}),_0x82bb48(_0x50d7f7,_0x7257c8(_0x3a0703,'\x22'+_0x3a0703['family']+'\x22,monospace'));

};
document['body']?_0x1609f6():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x34ddef(){
document['removeEventListener']('DOMContentLoaded',_0x34ddef),_0x1609f6();

}):document['attachEvent']('onreadystatechange',function _0x557572(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x557572),_0x1609f6();

});

}
});

},'object'===typeof module?module['exports']=_0x581dd4:(window['FontFaceObserver']=_0x581dd4,window['FontFaceObserver']['prototype']['load']=_0x581dd4['prototype']['load']);

}()),function(_0x2e51fc){
Number['prototype']['map']=function(_0x2ca130,_0x44539f,_0x5f3c14,_0x34fa34){
return _0x5f3c14+(_0x34fa34-_0x5f3c14)*((this-_0x2ca130)/(_0x44539f-_0x2ca130));

},Number['prototype']['limit']=function(_0x532753,_0xd858a9){
return Math['min'](_0xd858a9,Math['max'](_0x532753,this));

},Number['prototype']['round']=function(_0x45ed59){
return _0x45ed59=Math['pow'](0xa,_0x45ed59||0x0),Math['round'](this*_0x45ed59)/_0x45ed59;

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
'value':function(_0x1845fa){
for(var _0x197295=this['length'];
_0x197295--;
)this[_0x197295]===_0x1845fa&&this['splice'](_0x197295,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x546af4){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x5b87f6=Array['prototype']['slice']['call'](arguments,0x1),_0x10c26a=this,_0x431ec2=function(){

},_0x2cb42d=function(){
return _0x10c26a['apply'](this instanceof _0x431ec2&&_0x546af4?this:_0x546af4,_0x5b87f6['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x431ec2['prototype']=this['prototype'],_0x2cb42d['prototype']=new _0x431ec2(),_0x2cb42d;

},_0x2e51fc['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x2e51fc,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x2e51fc['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x2204ca){
return'#'==_0x2204ca['charAt'](0x0)?document['getElementById'](_0x2204ca['substr'](0x1)):document['getElementsByTagName'](_0x2204ca);

},'$new':function(_0x5e0c30){
return document['createElement'](_0x5e0c30);

},'copy':function(_0x3accdd){
if(!_0x3accdd||'object'!=typeof _0x3accdd||_0x3accdd instanceof HTMLElement||_0x3accdd instanceof ig['Class'])return _0x3accdd;
if(_0x3accdd instanceof Array){
for(var _0x19fcc4=[],_0x2848e0=0x0,_0x40ab61=_0x3accdd['length'];
_0x2848e0<_0x40ab61;
_0x2848e0++)_0x19fcc4[_0x2848e0]=ig['copy'](_0x3accdd[_0x2848e0]);

}else{
for(_0x2848e0 in(_0x19fcc4={

},_0x3accdd))_0x19fcc4[_0x2848e0]=ig['copy'](_0x3accdd[_0x2848e0]);

}return _0x19fcc4;

},'merge':function(_0x58dda9,_0x236e2a){
for(var _0x4db031 in _0x236e2a){
var _0x405e93=_0x236e2a[_0x4db031];
if('object'!=typeof _0x405e93||_0x405e93 instanceof HTMLElement||_0x405e93 instanceof ig['Class']||null===_0x405e93)_0x58dda9[_0x4db031]=_0x405e93;
else{
if(!_0x58dda9[_0x4db031]||'object'!=typeof _0x58dda9[_0x4db031])_0x58dda9[_0x4db031]=_0x405e93 instanceof Array?[]:{

};
ig['merge'](_0x58dda9[_0x4db031],_0x405e93);

}
}return _0x58dda9;

},'ksort':function(_0x497701){
if(!_0x497701||'object'!=typeof _0x497701)return[];
var _0x30b455=[],_0x17d11e=[],_0x207092;
for(_0x207092 in _0x497701)_0x30b455['push'](_0x207092);
_0x30b455['sort']();
for(_0x207092=0x0;
_0x207092<_0x30b455['length'];
_0x207092++)_0x17d11e['push'](_0x497701[_0x30b455[_0x207092]]);
return _0x17d11e;

},'setVendorAttribute':function(_0x1f20b1,_0x18377a,_0xeb7936){
var _0x43d311=_0x18377a['charAt'](0x0)['toUpperCase']()+_0x18377a['substr'](0x1);
_0x1f20b1[_0x18377a]=_0x1f20b1['ms'+_0x43d311]=_0x1f20b1['moz'+_0x43d311]=_0x1f20b1['webkit'+_0x43d311]=_0x1f20b1['o'+_0x43d311]=_0xeb7936;

},'getVendorAttribute':function(_0x2bdc8a,_0x17c90f){
var _0x2b34b5=_0x17c90f['charAt'](0x0)['toUpperCase']()+_0x17c90f['substr'](0x1);
return _0x2bdc8a[_0x17c90f]||_0x2bdc8a['ms'+_0x2b34b5]||_0x2bdc8a['moz'+_0x2b34b5]||_0x2bdc8a['webkit'+_0x2b34b5]||_0x2bdc8a['o'+_0x2b34b5];

},'normalizeVendorAttribute':function(_0x591216,_0x465bb2){
var _0x4b7ef7=ig['getVendorAttribute'](_0x591216,_0x465bb2);
!_0x591216[_0x465bb2]&&_0x4b7ef7&&(_0x591216[_0x465bb2]=_0x4b7ef7);

},'getImagePixels':function(_0x1c6c7d,_0x31afab,_0x2bb9b2,_0x17debb,_0x598e86){
var _0x5a1a0c=ig['$new']('canvas');
_0x5a1a0c['width']=_0x1c6c7d['width'],_0x5a1a0c['height']=_0x1c6c7d['height'];
var _0x34d4a8=_0x5a1a0c['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5a1a0c,_0x34d4a8);
var _0x3e1a34=ig['getVendorAttribute'](_0x34d4a8,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x34d4a8,'getImageDataHD');
var _0x4d024e=_0x1c6c7d['width']/_0x3e1a34,_0x1c357f=_0x1c6c7d['height']/_0x3e1a34;
return _0x5a1a0c['width']=Math['ceil'](_0x4d024e),_0x5a1a0c['height']=Math['ceil'](_0x1c357f),_0x34d4a8['drawImage'](_0x1c6c7d,0x0,0x0,_0x4d024e,_0x1c357f),0x1===_0x3e1a34?_0x34d4a8['getImageData'](_0x31afab,_0x2bb9b2,_0x17debb,_0x598e86):_0x34d4a8['getImageDataHD'](_0x31afab,_0x2bb9b2,_0x17debb,_0x598e86);

},'module':function(_0x472de4){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x472de4]&&ig['modules'][_0x472de4]['body'])throw'Module\x20\x27'+_0x472de4+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x472de4,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x472de4]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x2b8909){
ig['_current']['body']=_0x2b8909,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x56f501){
ig['resources']['push'](_0x56f501);

},'setNocache':function(_0x316ecd){
ig['nocache']=_0x316ecd?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1140a6,_0x293041){
ig['modules'][_0x1140a6]={
'name':_0x1140a6,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x4ba77c=ig['prefix']+ig['lib']+_0x1140a6['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x498c99=ig['$new']('script');
_0x498c99['type']='text/javascript',_0x498c99['src']=_0x4ba77c,_0x498c99['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x498c99['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1140a6+'\x20at\x20'+_0x4ba77c+'\x20required\x20from\x20'+_0x293041;

},ig['$']('head')[0x0]['appendChild'](_0x498c99);

},'_execModules':function(){
for(var _0x10dd93=!0x1,_0x510e34=0x0;
_0x510e34<ig['_loadQueue']['length'];
_0x510e34++){
for(var _0x5b8822=ig['_loadQueue'][_0x510e34],_0x1e5653=!0x0,_0x438ce1=0x0;
_0x438ce1<_0x5b8822['requires']['length'];
_0x438ce1++){
var _0x277d75=_0x5b8822['requires'][_0x438ce1];
ig['modules'][_0x277d75]?ig['modules'][_0x277d75]['loaded']||(_0x1e5653=!0x1):(_0x1e5653=!0x1,ig['_loadScript'](_0x277d75,_0x5b8822['name']));

}_0x1e5653&&_0x5b8822['body']&&(ig['_loadQueue']['splice'](_0x510e34,0x1),_0x5b8822['loaded']=!0x0,_0x5b8822['body'](),_0x10dd93=!0x0,_0x510e34--);

}if(_0x10dd93)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x10dd93=[];
for(_0x510e34=0x0;
_0x510e34<ig['_loadQueue']['length'];
_0x510e34++){
_0x1e5653=[],_0x277d75=ig['_loadQueue'][_0x510e34]['requires'];
for(_0x438ce1=0x0;
_0x438ce1<_0x277d75['length'];
_0x438ce1++)_0x5b8822=ig['modules'][_0x277d75[_0x438ce1]],(!_0x5b8822||!_0x5b8822['loaded'])&&_0x1e5653['push'](_0x277d75[_0x438ce1]);
_0x10dd93['push'](ig['_loadQueue'][_0x510e34]['name']+'\x20(requires:\x20'+_0x1e5653['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x10dd93['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x2e51fc['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x2e51fc['innerWidth'],'height':_0x2e51fc['innerHeight']
},ig['ua']['screen']={
'width':_0x2e51fc['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x2e51fc['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x2e51fc||_0x2e51fc['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x2e51fc['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x2e51fc,'requestAnimationFrame');
if(_0x2e51fc['requestAnimationFrame']){
var _0x3adc50=0x1,_0x1af115={

};
_0x2e51fc['ig']['setAnimation']=function(_0x1c15db){
var _0x1ef2ab=_0x3adc50++;
_0x1af115[_0x1ef2ab]=!0x0;
var _0x2ab858=function(){
_0x1af115[_0x1ef2ab]&&(_0x2e51fc['requestAnimationFrame'](_0x2ab858),_0x1c15db());

};
return _0x2e51fc['requestAnimationFrame'](_0x2ab858),_0x1ef2ab;

},_0x2e51fc['ig']['clearAnimation']=function(_0x1be8f3){
delete _0x1af115[_0x1be8f3];

};

}else _0x2e51fc['ig']['setAnimation']=function(_0x5aae04){
return _0x2e51fc['setInterval'](_0x5aae04,0x3e8/0x3c);

},_0x2e51fc['ig']['clearAnimation']=function(_0x43995f){
_0x2e51fc['clearInterval'](_0x43995f);

};
var _0x2d1dec=!0x1,_0x1b547f=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x2dad14=0x0;
_0x2e51fc['ig']['Class']=function(){

};
var _0x29b995=function(_0x3d3bd8){
var _0x30f8af=this['prototype'],_0x35b592={

},_0x1dbfa3;
for(_0x1dbfa3 in _0x3d3bd8)'function'==typeof _0x3d3bd8[_0x1dbfa3]&&'function'==typeof _0x30f8af[_0x1dbfa3]&&_0x1b547f['test'](_0x3d3bd8[_0x1dbfa3])?(_0x35b592[_0x1dbfa3]=_0x30f8af[_0x1dbfa3],_0x30f8af[_0x1dbfa3]=function(_0x3217a6,_0x56398b){
return function(){
var _0x36a321=this['parent'];
this['parent']=_0x35b592[_0x3217a6];
var _0x47a76=_0x56398b['apply'](this,arguments);
return this['parent']=_0x36a321,_0x47a76;

};

}(_0x1dbfa3,_0x3d3bd8[_0x1dbfa3])):_0x30f8af[_0x1dbfa3]=_0x3d3bd8[_0x1dbfa3];

};
_0x2e51fc['ig']['Class']['extend']=function(_0x28fd3f){
function _0x412c5b(){
if(!_0x2d1dec){
if(this['staticInstantiate']){
var _0x7f70d1=this['staticInstantiate']['apply'](this,arguments);
if(_0x7f70d1)return _0x7f70d1;

}for(var _0x235289 in this)'object'==typeof this[_0x235289]&&(this[_0x235289]=ig['copy'](this[_0x235289]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x4951bd=this['prototype'];
_0x2d1dec=!0x0;
var _0x511600=new this();
_0x2d1dec=!0x1;
for(var _0x1926c0 in _0x28fd3f)_0x511600[_0x1926c0]='function'==typeof _0x28fd3f[_0x1926c0]&&'function'==typeof _0x4951bd[_0x1926c0]&&_0x1b547f['test'](_0x28fd3f[_0x1926c0])?function(_0x52bef9,_0x5b3ea4){
return function(){
var _0x56cd88=this['parent'];
this['parent']=_0x4951bd[_0x52bef9];
var _0x184945=_0x5b3ea4['apply'](this,arguments);
return this['parent']=_0x56cd88,_0x184945;

};

}(_0x1926c0,_0x28fd3f[_0x1926c0]):_0x28fd3f[_0x1926c0];
return _0x412c5b['prototype']=_0x511600,_0x412c5b['prototype']['constructor']=_0x412c5b,_0x412c5b['extend']=_0x2e51fc['ig']['Class']['extend'],_0x412c5b['inject']=_0x29b995,_0x412c5b['classId']=_0x511600['classId']=++_0x2dad14,_0x412c5b;

},_0x2e51fc['ImpactMixin']&&ig['merge'](ig,_0x2e51fc['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x2a4442){
return ig['Image']['cache'][_0x2a4442]||null;

},'init':function(_0x5cc177){
this['path']=_0x5cc177,this['load']();

},'load':function(_0x2e8d76){
this['loaded']?_0x2e8d76&&_0x2e8d76(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x2e8d76||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x28c405){
var _0x27d47e=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1c9ef4=this['width']*_0x28c405,_0x35713f=this['height']*_0x28c405,_0x5a5a68=ig['$new']('canvas');
_0x5a5a68['width']=_0x1c9ef4,_0x5a5a68['height']=_0x35713f;
for(var _0x2011b1=_0x5a5a68['getContext']('2d'),_0x61b1b8=_0x2011b1['getImageData'](0x0,0x0,_0x1c9ef4,_0x35713f),_0xce6a68=0x0;
_0xce6a68<_0x35713f;
_0xce6a68++)for(var _0x4bce0a=0x0;
_0x4bce0a<_0x1c9ef4;
_0x4bce0a++){
var _0x38fb1b=0x4*(Math['floor'](_0xce6a68/_0x28c405)*this['width']+Math['floor'](_0x4bce0a/_0x28c405)),_0x1bfefc=0x4*(_0xce6a68*_0x1c9ef4+_0x4bce0a);
_0x61b1b8['data'][_0x1bfefc]=_0x27d47e['data'][_0x38fb1b],_0x61b1b8['data'][_0x1bfefc+0x1]=_0x27d47e['data'][_0x38fb1b+0x1],_0x61b1b8['data'][_0x1bfefc+0x2]=_0x27d47e['data'][_0x38fb1b+0x2],_0x61b1b8['data'][_0x1bfefc+0x3]=_0x27d47e['data'][_0x38fb1b+0x3];

}_0x2011b1['putImageData'](_0x61b1b8,0x0,0x0),this['data']=_0x5a5a68;

},'draw':function(_0x4dcb7f,_0x4f9edb,_0x51d612,_0x5d1f4a,_0x4bc6c0,_0x53b310){
if(this['loaded']){
var _0x3e6e45=ig['system']['scale'];
_0x4bc6c0=(_0x4bc6c0?_0x4bc6c0:this['width'])*_0x3e6e45,_0x53b310=(_0x53b310?_0x53b310:this['height'])*_0x3e6e45,ig['system']['context']['drawImage'](this['data'],_0x51d612?_0x51d612*_0x3e6e45:0x0,_0x5d1f4a?_0x5d1f4a*_0x3e6e45:0x0,_0x4bc6c0,_0x53b310,ig['system']['getDrawPos'](_0x4dcb7f),ig['system']['getDrawPos'](_0x4f9edb),_0x4bc6c0,_0x53b310),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x1a46d8,_0x34b2a5,_0x237460,_0x5d2262,_0x163379,_0x246310,_0x408a86){
_0x163379=_0x163379?_0x163379:_0x5d2262;
if(this['loaded']&&!(_0x5d2262>this['width']||_0x163379>this['height'])){
var _0x39fd1e=ig['system']['scale'],_0x251ae5=Math['floor'](_0x5d2262*_0x39fd1e),_0x2e91d3=Math['floor'](_0x163379*_0x39fd1e),_0x48b126=_0x246310?-0x1:0x1,_0x4c6524=_0x408a86?-0x1:0x1;
if(_0x246310||_0x408a86)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x48b126,_0x4c6524);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x237460*_0x5d2262)%this['width']*_0x39fd1e,Math['floor'](_0x237460*_0x5d2262/this['width'])*_0x163379*_0x39fd1e,_0x251ae5,_0x2e91d3,ig['system']['getDrawPos'](_0x1a46d8)*_0x48b126-(_0x246310?_0x251ae5:0x0),ig['system']['getDrawPos'](_0x34b2a5)*_0x4c6524-(_0x408a86?_0x2e91d3:0x0),_0x251ae5,_0x2e91d3),(_0x246310||_0x408a86)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x1b612e in ig['Image']['cache'])ig['Image']['cache'][_0x1b612e]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0xba2522){
this['_loadMetrics'](this['data']),this['parent'](_0xba2522),this['height']-=0x2;

},'widthForString':function(_0x18ecee){
if(-0x1!==_0x18ecee['indexOf']('\x0a')){
_0x18ecee=_0x18ecee['split']('\x0a');
for(var _0x471c61=0x0,_0x20eddd=0x0;
_0x20eddd<_0x18ecee['length'];
_0x20eddd++)_0x471c61=Math['max'](_0x471c61,this['_widthForLine'](_0x18ecee[_0x20eddd]));
return _0x471c61;

}return this['_widthForLine'](_0x18ecee);

},'_widthForLine':function(_0x13efe6){
for(var _0x1715e6=0x0,_0x59a83a=0x0;
_0x59a83a<_0x13efe6['length'];
_0x59a83a++)_0x1715e6+=this['widthMap'][_0x13efe6['charCodeAt'](_0x59a83a)-this['firstChar']];
return 0x0<_0x13efe6['length']&&(_0x1715e6+=this['letterSpacing']*(_0x13efe6['length']-0x1)),_0x1715e6;

},'heightForString':function(_0x1d4ac6){
return _0x1d4ac6['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x58bee3,_0x47a56e,_0x412650,_0x535d8d){
'string'!=typeof _0x58bee3&&(_0x58bee3=_0x58bee3['toString']());
if(-0x1!==_0x58bee3['indexOf']('\x0a')){
_0x58bee3=_0x58bee3['split']('\x0a');
for(var _0x56e375=this['height']+this['lineSpacing'],_0x353501=0x0;
_0x353501<_0x58bee3['length'];
_0x353501++)this['draw'](_0x58bee3[_0x353501],_0x47a56e,_0x412650+_0x353501*_0x56e375,_0x535d8d);

}else{
if(_0x535d8d==ig['Font']['ALIGN']['RIGHT']||_0x535d8d==ig['Font']['ALIGN']['CENTER'])_0x353501=this['_widthForLine'](_0x58bee3),_0x47a56e-=_0x535d8d==ig['Font']['ALIGN']['CENTER']?_0x353501/0x2:_0x353501;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x353501=0x0;
_0x353501<_0x58bee3['length'];
_0x353501++)_0x535d8d=_0x58bee3['charCodeAt'](_0x353501),_0x47a56e+=this['_drawChar'](_0x535d8d-this['firstChar'],_0x47a56e,_0x412650);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x58bee3['length'];

}
},'_drawChar':function(_0x26bfd2,_0x25335f,_0x5b3433){
if(!this['loaded']||0x0>_0x26bfd2||_0x26bfd2>=this['indices']['length'])return 0x0;
var _0x9cef69=ig['system']['scale'],_0x51c11d=this['widthMap'][_0x26bfd2]*_0x9cef69,_0x16773e=this['height']*_0x9cef69;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x26bfd2]*_0x9cef69,0x0,_0x51c11d,_0x16773e,ig['system']['getDrawPos'](_0x25335f),ig['system']['getDrawPos'](_0x5b3433),_0x51c11d,_0x16773e),this['widthMap'][_0x26bfd2]+this['letterSpacing'];

},'_loadMetrics':function(_0x12efe6){
this['widthMap']=[],this['indices']=[];
for(var _0x35925e=ig['getImagePixels'](_0x12efe6,0x0,_0x12efe6['height']-0x1,_0x12efe6['width'],0x1),_0x53515f=0x0,_0x1cce5c=0x0;
_0x1cce5c<_0x12efe6['width'];
_0x1cce5c++){
var _0x47cbe1=0x4*_0x1cce5c+0x3;
0x7f<_0x35925e['data'][_0x47cbe1]?_0x53515f++:0x80>_0x35925e['data'][_0x47cbe1]&&_0x53515f&&(this['widthMap']['push'](_0x53515f),this['indices']['push'](_0x1cce5c-_0x53515f),_0x53515f=0x0);

}this['widthMap']['push'](_0x53515f),this['indices']['push'](_0x1cce5c-_0x53515f);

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
for(var _0x39222d=new Audio(),_0x37d1cc=0x0;
_0x37d1cc<ig['Sound']['use']['length'];
_0x37d1cc++){
var _0x40aab1=ig['Sound']['use'][_0x37d1cc];
if(_0x39222d['canPlayType'](_0x40aab1['mime'])){
this['format']=_0x40aab1;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x3656a7=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x5cb080=this['audioContext']['createBufferSource']();
_0x5cb080['buffer']=_0x3656a7,_0x5cb080['connect'](this['audioContext']['destination']),_0x5cb080['start'](0x0);

},'load':function(_0xab8fa0,_0x4b1ddf,_0x207450){
return _0x4b1ddf&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0xab8fa0,_0x4b1ddf,_0x207450):this['loadHTML5Audio'](_0xab8fa0,_0x4b1ddf,_0x207450);

},'loadWebAudio':function(_0x49c1f8,_0x19583b,_0x3b55fd){
_0x19583b=ig['prefix']+_0x49c1f8['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x49c1f8])return this['clips'][_0x49c1f8];
var _0xa57842=new ig['Sound']['WebAudioSource']();
this['clips'][_0x49c1f8]=_0xa57842;
var _0xa43f2=new XMLHttpRequest();
_0xa43f2['open']('GET',_0x19583b,!0x0),_0xa43f2['responseType']='arraybuffer';
var _0x2fcf46=this;
return _0xa43f2['onload']=function(_0x4f2f20){
_0x2fcf46['audioContext']['decodeAudioData'](_0xa43f2['response'],function(_0x544c25){
_0xa57842['buffer']=_0x544c25,_0x3b55fd&&_0x3b55fd(_0x49c1f8,!0x0,_0x4f2f20);

},function(_0x190d23){
_0x3b55fd&&_0x3b55fd(_0x49c1f8,!0x1,_0x190d23);

});

},_0xa43f2['onerror']=function(_0x244a21){
_0x3b55fd&&_0x3b55fd(_0x49c1f8,!0x1,_0x244a21);

},_0xa43f2['send'](),_0xa57842;

},'loadHTML5Audio':function(_0x1c9b27,_0x2f948f,_0x2f6a38){
var _0x55a612=ig['prefix']+_0x1c9b27['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1c9b27]){
if(this['clips'][_0x1c9b27]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x1c9b27];
if(_0x2f948f&&this['clips'][_0x1c9b27]['length']<ig['Sound']['channels'])for(_0x2f948f=this['clips'][_0x1c9b27]['length'];
_0x2f948f<ig['Sound']['channels'];
_0x2f948f++){
var _0x1ed636=new Audio(_0x55a612);
_0x1ed636['load'](),this['clips'][_0x1c9b27]['push'](_0x1ed636);

}return this['clips'][_0x1c9b27][0x0];

}var _0x48cdbb=new Audio(_0x55a612);
_0x2f6a38&&(ig['ua']['mobile']?setTimeout(function(){
_0x2f6a38(_0x1c9b27,!0x0,null);

},0x0):(_0x48cdbb['addEventListener']('canplaythrough',function _0x586db0(_0x2781a1){
_0x48cdbb['removeEventListener']('canplaythrough',_0x586db0,!0x1),_0x2f6a38(_0x1c9b27,!0x0,_0x2781a1);

},!0x1),_0x48cdbb['addEventListener']('error',function(_0x1b2130){
_0x2f6a38(_0x1c9b27,!0x1,_0x1b2130);

},!0x1))),_0x48cdbb['preload']='auto',_0x48cdbb['load'](),this['clips'][_0x1c9b27]=[_0x48cdbb];
if(_0x2f948f){
for(_0x2f948f=0x1;
_0x2f948f<ig['Sound']['channels'];
_0x2f948f++)_0x1ed636=new Audio(_0x55a612),_0x1ed636['load'](),this['clips'][_0x1c9b27]['push'](_0x1ed636);

}return _0x48cdbb;

},'get':function(_0x4f48cf){
if((_0x4f48cf=this['clips'][_0x4f48cf])&&_0x4f48cf instanceof ig['Sound']['WebAudioSource'])return _0x4f48cf;
for(var _0x140a4a=0x0,_0xa19e47;
_0xa19e47=_0x4f48cf[_0x140a4a++];
)if(_0xa19e47['paused']||_0xa19e47['ended'])return _0xa19e47['ended']&&(_0xa19e47['currentTime']=0x0),_0xa19e47;
return _0x4f48cf[0x0]['pause'](),_0x4f48cf[0x0]['currentTime']=0x0,_0x4f48cf[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x360dd2,_0x357d62){
if(ig['Sound']['enabled']){
var _0x529ee0=_0x360dd2 instanceof ig['Sound']?_0x360dd2['path']:_0x360dd2,_0x283d2a=ig['soundManager']['load'](_0x529ee0,!0x1);
if(_0x283d2a instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x529ee0+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x283d2a['loop']=this['_loop'],_0x283d2a['volume']=this['_volume'],_0x283d2a['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x283d2a),_0x357d62&&(this['namedTracks'][_0x357d62]=_0x283d2a),this['currentTrack']||(this['currentTrack']=_0x283d2a);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x17d76f){
if(_0x17d76f&&this['namedTracks'][_0x17d76f])_0x17d76f=this['namedTracks'][_0x17d76f],_0x17d76f!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x17d76f);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x114107){
this['_loop']=_0x114107;
for(var _0x4d1063 in this['tracks'])this['tracks'][_0x4d1063]['loop']=_0x114107;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x3da6a7){
this['_volume']=_0x3da6a7['limit'](0x0,0x1);
for(var _0xba74d1 in this['tracks'])this['tracks'][_0xba74d1]['volume']=this['_volume'];

},'fadeOut':function(_0x24e7da){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x24e7da),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3f292c=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3f292c?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3f292c;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x35a87c,_0x20c971){
this['path']=_0x35a87c,this['multiChannel']=!0x1!==_0x20c971,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x6ee9b9){
this['_loop']=_0x6ee9b9,this['currentClip']&&(this['currentClip']['loop']=_0x6ee9b9);

},'load':function(_0x5a68c1){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x5a68c1):ig['addResource'](this):_0x5a68c1&&_0x5a68c1(this['path'],!0x0);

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
var _0x5cc65a=ig['soundManager']['audioContext']['createBufferSource']();
_0x5cc65a['buffer']=this['buffer'],_0x5cc65a['connect'](this['gain']),_0x5cc65a['loop']=this['_loop'];
var _0x5be4f9=this;
this['sources']['push'](_0x5cc65a),_0x5cc65a['onended']=function(){
_0x5be4f9['sources']['erase'](_0x5cc65a);

},_0x5cc65a['start'](0x0);

}
},'pause':function(){
for(var _0x44d6e2=0x0;
_0x44d6e2<this['sources']['length'];
_0x44d6e2++)try{
this['sources'][_0x44d6e2]['stop']();

}catch(_0x1c9210){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x22e0ef){
this['_loop']=_0x22e0ef;
for(var _0x587484=0x0;
_0x587484<this['sources']['length'];
_0x587484++)this['sources'][_0x587484]['loop']=_0x22e0ef;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x5df962){
this['gain']['gain']['value']=_0x5df962;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x5e0378,_0x329cbe){
this['gameClass']=_0x5e0378,this['resources']=_0x329cbe,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x3a371f=0x0;
_0x3a371f<this['resources']['length'];
_0x3a371f++)this['_unloaded']['push'](this['resources'][_0x3a371f]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x390c94=0x0;
_0x390c94<this['resources']['length'];
_0x390c94++)this['loadResource'](this['resources'][_0x390c94]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x55a1b4){
_0x55a1b4['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0xb0d3f8=ig['system']['scale'],_0x22ad87=(0.6*ig['system']['width'])['floor'](),_0x5d62f7=(0.1*ig['system']['height'])['floor'](),_0x3ef285=(0.5*ig['system']['width']-_0x22ad87/0x2)['floor'](),_0x2f352d=(0.5*ig['system']['height']-_0x5d62f7/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x3ef285*_0xb0d3f8,_0x2f352d*_0xb0d3f8,_0x22ad87*_0xb0d3f8,_0x5d62f7*_0xb0d3f8),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x3ef285*_0xb0d3f8+_0xb0d3f8,_0x2f352d*_0xb0d3f8+_0xb0d3f8,_0x22ad87*_0xb0d3f8-_0xb0d3f8-_0xb0d3f8,_0x5d62f7*_0xb0d3f8-_0xb0d3f8-_0xb0d3f8),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x3ef285*_0xb0d3f8,_0x2f352d*_0xb0d3f8,_0x22ad87*_0xb0d3f8*this['_drawStatus'],_0x5d62f7*_0xb0d3f8);

},'_loadCallback':function(_0x130ec0,_0x5a7262){
if(_0x5a7262)this['_unloaded']['erase'](_0x130ec0);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x130ec0;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x45850e){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x45850e||0x0;

},'set':function(_0x187715){
this['target']=_0x187715||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x39f4e3=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x39f4e3;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x521803=Date['now']();
ig['Timer']['time']+=Math['min']((_0x521803-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x521803;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x32def6,_0x4795c3,_0x56b5ab,_0x2480e2,_0x31351d){
this['fps']=_0x4795c3,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x32def6),this['resize'](_0x56b5ab,_0x2480e2,_0x31351d),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x9776d2,_0x1a093,_0x6d62d){
this['width']=_0x9776d2,this['height']=_0x1a093,this['scale']=_0x6d62d||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x53c37f){
this['running']?this['newGameClass']=_0x53c37f:this['setGameNow'](_0x53c37f);

},'setGameNow':function(_0xe5964f){
ig['game']=new _0xe5964f(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x57f740){
if('function'==typeof _0x57f740['run'])this['delegate']=_0x57f740,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x24149a){
this['context']['fillStyle']=_0x24149a,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x32aca7){
return Math['round'](_0x32aca7)*this['scale'];

},'SMOOTH':function(_0x13f1f6){
return Math['round'](_0x13f1f6*this['scale']);

},'SUBPIXEL':function(_0x17c68e){
return _0x17c68e*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x4d8450,_0x3a2f4a){
ig['setVendorAttribute'](_0x3a2f4a,'imageSmoothingEnabled',!0x1),_0x4d8450['style']['imageRendering']='-moz-crisp-edges',_0x4d8450['style']['imageRendering']='-o-crisp-edges',_0x4d8450['style']['imageRendering']='-webkit-optimize-contrast',_0x4d8450['style']['imageRendering']='crisp-edges',_0x4d8450['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x4cf2e9,_0x3f56cc){
ig['setVendorAttribute'](_0x3f56cc,'imageSmoothingEnabled',!0x0),_0x4cf2e9['style']['imageRendering']='',_0x4cf2e9['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x4b2b0c){
var _0x33e33c=this['bindings'][0x0>_0x4b2b0c['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x33e33c&&(this['actions'][_0x33e33c]=!0x0,this['presses'][_0x33e33c]=!0x0,this['delayedKeyup'][_0x33e33c]=!0x0,_0x4b2b0c['stopPropagation'](),_0x4b2b0c['preventDefault']());

},'mousemove':function(_0x608472){
var _0x5265ec=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x12b400={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x12b400=ig['system']['canvas']['getBoundingClientRect']()),_0x608472=_0x608472['touches']?_0x608472['touches'][0x0]:_0x608472,this['mouse']['x']=(_0x608472['clientX']-_0x12b400['left'])/_0x5265ec,this['mouse']['y']=(_0x608472['clientY']-_0x12b400['top'])/_0x5265ec;

},'contextmenu':function(_0x8d1581){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x8d1581['stopPropagation'](),_0x8d1581['preventDefault']());

},'keydown':function(_0x34c539){
var _0x5bac5d=_0x34c539['target']['tagName'];
if(!('INPUT'==_0x5bac5d||'TEXTAREA'==_0x5bac5d)){
if(_0x5bac5d='keydown'==_0x34c539['type']?_0x34c539['keyCode']:0x2==_0x34c539['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x5bac5d&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x34c539['type']||'mousedown'==_0x34c539['type'])&&this['mousemove'](_0x34c539),_0x5bac5d=this['bindings'][_0x5bac5d])this['actions'][_0x5bac5d]=!0x0,this['locks'][_0x5bac5d]||(this['presses'][_0x5bac5d]=!0x0,this['locks'][_0x5bac5d]=!0x0),_0x34c539['preventDefault']();

}
},'keyup':function(_0x42222b){
var _0x2ad785=_0x42222b['target']['tagName'];
if(!('INPUT'==_0x2ad785||'TEXTAREA'==_0x2ad785)){
if(_0x2ad785=this['bindings']['keyup'==_0x42222b['type']?_0x42222b['keyCode']:0x2==_0x42222b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x2ad785]=!0x0,_0x42222b['preventDefault']();

}
},'devicemotion':function(_0x258687){
this['accel']=_0x258687['accelerationIncludingGravity'];

},'bind':function(_0x5e3025,_0x1594a7){
0x0>_0x5e3025?this['initMouse']():0x0<_0x5e3025&&this['initKeyboard'](),this['bindings'][_0x5e3025]=_0x1594a7;

},'bindTouch':function(_0x2f51cb,_0x5a242d){
var _0x3234e4=ig['$'](_0x2f51cb),_0x202053=this;
_0x3234e4['addEventListener']('touchstart',function(_0x3aa7d8){
_0x202053['touchStart'](_0x3aa7d8,_0x5a242d);

},!0x1),_0x3234e4['addEventListener']('touchend',function(_0x57dbd8){
_0x202053['touchEnd'](_0x57dbd8,_0x5a242d);

},!0x1),_0x3234e4['addEventListener']('MSPointerDown',function(_0xfd0832){
_0x202053['touchStart'](_0xfd0832,_0x5a242d);

},!0x1),_0x3234e4['addEventListener']('MSPointerUp',function(_0x233108){
_0x202053['touchEnd'](_0x233108,_0x5a242d);

},!0x1);

},'unbind':function(_0x5d9eed){
this['delayedKeyup'][this['bindings'][_0x5d9eed]]=!0x0,this['bindings'][_0x5d9eed]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x30b544){
return this['actions'][_0x30b544];

},'pressed':function(_0x114f8d){
return this['presses'][_0x114f8d];

},'released':function(_0x2fb273){
return!!this['delayedKeyup'][_0x2fb273];

},'clearPressed':function(){
for(var _0x1ac247 in this['delayedKeyup'])this['actions'][_0x1ac247]=!0x1,this['locks'][_0x1ac247]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x38b4ed,_0x59fad2){
return this['actions'][_0x59fad2]=!0x0,this['presses'][_0x59fad2]=!0x0,_0x38b4ed['stopPropagation'](),_0x38b4ed['preventDefault'](),!0x1;

},'touchEnd':function(_0x2195b8,_0x2fe34){
return this['delayedKeyup'][_0x2fe34]=!0x0,_0x2195b8['stopPropagation'](),_0x2195b8['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x4e6c4c,_0x6c5b3f,_0x414974,_0x548f1c,_0x4d29d8,_0x4705ab,_0x94cef2){
ig['system']=new ig['System'](_0x4e6c4c,_0x414974,_0x548f1c,_0x4d29d8,_0x4705ab||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x94cef2||ig['Loader'])(_0x6c5b3f,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x3989f1,_0x41f2df,_0x556f2a){
this['width']=_0x41f2df,this['height']=_0x556f2a,this['image']=new ig['Image'](_0x3989f1);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x142094,_0x31f0e6,_0x57cfa9,_0x57ac2e){
this['sheet']=_0x142094,this['pivot']={
'x':_0x142094['width']/0x2,'y':_0x142094['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x31f0e6,this['sequence']=_0x57cfa9,this['stop']=!!_0x57ac2e,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x39298e){
this['timer']['set'](this['frameTime']*-_0x39298e-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3f9904=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3f9904/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3f9904%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x1afe1f,_0x7d5eab){
var _0x2baa91=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1afe1f>ig['system']['width']||_0x7d5eab>ig['system']['height']||(0x0>_0x1afe1f+_0x2baa91||0x0>_0x7d5eab+_0x2baa91)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x1afe1f,_0x7d5eab,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1afe1f+this['pivot']['x']),ig['system']['getDrawPos'](_0x7d5eab+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x2617f6,_0x48895d,_0x198fa2){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x2617f6,this['pos']['y']=this['last']['y']=_0x48895d,ig['merge'](this,_0x198fa2);

},'reset':function(_0x44e9be,_0xb9e51a,_0x11f691){
var _0x51e5b7=this['constructor']['prototype'];
this['pos']['x']=_0x44e9be,this['pos']['y']=_0xb9e51a,this['last']['x']=_0x44e9be,this['last']['y']=_0xb9e51a,this['vel']['x']=_0x51e5b7['vel']['x'],this['vel']['y']=_0x51e5b7['vel']['y'],this['accel']['x']=_0x51e5b7['accel']['x'],this['accel']['y']=_0x51e5b7['accel']['y'],this['health']=_0x51e5b7['health'],this['_killed']=_0x51e5b7['_killed'],this['standing']=_0x51e5b7['standing'],this['type']=_0x51e5b7['type'],this['checkAgainst']=_0x51e5b7['checkAgainst'],this['collides']=_0x51e5b7['collides'],ig['merge'](this,_0x11f691);

},'addAnim':function(_0xd655df,_0x26eb6b,_0x294c21,_0xe41f77){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0xd655df+'\x20to.';
return _0x26eb6b=new ig['Animation'](this['animSheet'],_0x26eb6b,_0x294c21,_0xe41f77),this['anims'][_0xd655df]=_0x26eb6b,this['currentAnim']||(this['currentAnim']=_0x26eb6b),_0x26eb6b;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x2c2837=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x2c2837),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0xd0dd78,_0x2d4b75,_0x1bc73e,_0xd71e6c){
return _0x2d4b75?(_0xd0dd78+_0x2d4b75*ig['system']['tick'])['limit'](-_0xd71e6c,_0xd71e6c):_0x1bc73e?(_0x2d4b75=_0x1bc73e*ig['system']['tick'],0x0<_0xd0dd78-_0x2d4b75?_0xd0dd78-_0x2d4b75:0x0>_0xd0dd78+_0x2d4b75?_0xd0dd78+_0x2d4b75:0x0):_0xd0dd78['limit'](-_0xd71e6c,_0xd71e6c);

},'handleMovementTrace':function(_0x6f6987){
this['standing']=!0x1,_0x6f6987['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x6f6987['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x6f6987['collision']['slope']){
var _0x19e9ea=_0x6f6987['collision']['slope'];
if(0x0<this['bounciness']){
var _0x973b82=this['vel']['x']*_0x19e9ea['nx']+this['vel']['y']*_0x19e9ea['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x19e9ea['nx']*_0x973b82)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x19e9ea['ny']*_0x973b82)*this['bounciness'];

}else _0x973b82=(this['vel']['x']*_0x19e9ea['x']+this['vel']['y']*_0x19e9ea['y'])/(_0x19e9ea['x']*_0x19e9ea['x']+_0x19e9ea['y']*_0x19e9ea['y']),this['vel']['x']=_0x19e9ea['x']*_0x973b82,this['vel']['y']=_0x19e9ea['y']*_0x973b82,_0x19e9ea=Math['atan2'](_0x19e9ea['x'],_0x19e9ea['y']),_0x19e9ea>this['slopeStanding']['min']&&_0x19e9ea<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x6f6987['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xe60bad){
this['health']-=_0xe60bad,0x0>=this['health']&&this['kill']();

},'touches':function(_0xd52062){
return!(this['pos']['x']>=_0xd52062['pos']['x']+_0xd52062['size']['x']||this['pos']['x']+this['size']['x']<=_0xd52062['pos']['x']||this['pos']['y']>=_0xd52062['pos']['y']+_0xd52062['size']['y']||this['pos']['y']+this['size']['y']<=_0xd52062['pos']['y']);

},'distanceTo':function(_0x25943b){
var _0x5ee88e=this['pos']['x']+this['size']['x']/0x2-(_0x25943b['pos']['x']+_0x25943b['size']['x']/0x2);
return _0x25943b=this['pos']['y']+this['size']['y']/0x2-(_0x25943b['pos']['y']+_0x25943b['size']['y']/0x2),Math['sqrt'](_0x5ee88e*_0x5ee88e+_0x25943b*_0x25943b);

},'angleTo':function(_0x4ab827){
return Math['atan2'](_0x4ab827['pos']['y']+_0x4ab827['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x4ab827['pos']['x']+_0x4ab827['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x59eb91,_0x1b34cc){
_0x59eb91['checkAgainst']&_0x1b34cc['type']&&_0x59eb91['check'](_0x1b34cc),_0x1b34cc['checkAgainst']&_0x59eb91['type']&&_0x1b34cc['check'](_0x59eb91),_0x59eb91['collides']&&_0x1b34cc['collides']&&_0x59eb91['collides']+_0x1b34cc['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x59eb91,_0x1b34cc);

},ig['Entity']['solveCollision']=function(_0x44c159,_0x26dc01){
var _0x4903f5=null;
if(_0x44c159['collides']==ig['Entity']['COLLIDES']['LITE']||_0x26dc01['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4903f5=_0x44c159;
else{
if(_0x26dc01['collides']==ig['Entity']['COLLIDES']['LITE']||_0x44c159['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4903f5=_0x26dc01;

}_0x44c159['last']['x']+_0x44c159['size']['x']>_0x26dc01['last']['x']&&_0x44c159['last']['x']<_0x26dc01['last']['x']+_0x26dc01['size']['x']?(_0x44c159['last']['y']<_0x26dc01['last']['y']?ig['Entity']['seperateOnYAxis'](_0x44c159,_0x26dc01,_0x4903f5):ig['Entity']['seperateOnYAxis'](_0x26dc01,_0x44c159,_0x4903f5),_0x44c159['collideWith'](_0x26dc01,'y'),_0x26dc01['collideWith'](_0x44c159,'y')):_0x44c159['last']['y']+_0x44c159['size']['y']>_0x26dc01['last']['y']&&_0x44c159['last']['y']<_0x26dc01['last']['y']+_0x26dc01['size']['y']&&(_0x44c159['last']['x']<_0x26dc01['last']['x']?ig['Entity']['seperateOnXAxis'](_0x44c159,_0x26dc01,_0x4903f5):ig['Entity']['seperateOnXAxis'](_0x26dc01,_0x44c159,_0x4903f5),_0x44c159['collideWith'](_0x26dc01,'x'),_0x26dc01['collideWith'](_0x44c159,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x132403,_0x27954b,_0x5e38d9){
var _0x382066=_0x132403['pos']['x']+_0x132403['size']['x']-_0x27954b['pos']['x'];
_0x5e38d9?(_0x5e38d9['vel']['x']=-_0x5e38d9['vel']['x']*_0x5e38d9['bounciness']+(_0x132403===_0x5e38d9?_0x27954b:_0x132403)['vel']['x'],_0x27954b=ig['game']['collisionMap']['trace'](_0x5e38d9['pos']['x'],_0x5e38d9['pos']['y'],_0x5e38d9==_0x132403?-_0x382066:_0x382066,0x0,_0x5e38d9['size']['x'],_0x5e38d9['size']['y']),_0x5e38d9['pos']['x']=_0x27954b['pos']['x']):(_0x5e38d9=(_0x132403['vel']['x']-_0x27954b['vel']['x'])/0x2,_0x132403['vel']['x']=-_0x5e38d9,_0x27954b['vel']['x']=_0x5e38d9,_0x5e38d9=ig['game']['collisionMap']['trace'](_0x132403['pos']['x'],_0x132403['pos']['y'],-_0x382066/0x2,0x0,_0x132403['size']['x'],_0x132403['size']['y']),_0x132403['pos']['x']=Math['floor'](_0x5e38d9['pos']['x']),_0x132403=ig['game']['collisionMap']['trace'](_0x27954b['pos']['x'],_0x27954b['pos']['y'],_0x382066/0x2,0x0,_0x27954b['size']['x'],_0x27954b['size']['y']),_0x27954b['pos']['x']=Math['ceil'](_0x132403['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x5b46d5,_0x58e146,_0x39872b){
var _0x4bfec8=_0x5b46d5['pos']['y']+_0x5b46d5['size']['y']-_0x58e146['pos']['y'];
if(_0x39872b){
_0x58e146=_0x5b46d5===_0x39872b?_0x58e146:_0x5b46d5,_0x39872b['vel']['y']=-_0x39872b['vel']['y']*_0x39872b['bounciness']+_0x58e146['vel']['y'];
var _0x11f564=0x0;
_0x39872b==_0x5b46d5&&Math['abs'](_0x39872b['vel']['y']-_0x58e146['vel']['y'])<_0x39872b['minBounceVelocity']&&(_0x39872b['standing']=!0x0,_0x11f564=_0x58e146['vel']['x']*ig['system']['tick']),_0x5b46d5=ig['game']['collisionMap']['trace'](_0x39872b['pos']['x'],_0x39872b['pos']['y'],_0x11f564,_0x39872b==_0x5b46d5?-_0x4bfec8:_0x4bfec8,_0x39872b['size']['x'],_0x39872b['size']['y']),_0x39872b['pos']['y']=_0x5b46d5['pos']['y'],_0x39872b['pos']['x']=_0x5b46d5['pos']['x'];

}else ig['game']['gravity']&&(_0x58e146['standing']||0x0<_0x5b46d5['vel']['y'])?(_0x39872b=ig['game']['collisionMap']['trace'](_0x5b46d5['pos']['x'],_0x5b46d5['pos']['y'],0x0,-(_0x5b46d5['pos']['y']+_0x5b46d5['size']['y']-_0x58e146['pos']['y']),_0x5b46d5['size']['x'],_0x5b46d5['size']['y']),_0x5b46d5['pos']['y']=_0x39872b['pos']['y'],0x0<_0x5b46d5['bounciness']&&_0x5b46d5['vel']['y']>_0x5b46d5['minBounceVelocity']?_0x5b46d5['vel']['y']*=-_0x5b46d5['bounciness']:(_0x5b46d5['standing']=!0x0,_0x5b46d5['vel']['y']=0x0)):(_0x39872b=(_0x5b46d5['vel']['y']-_0x58e146['vel']['y'])/0x2,_0x5b46d5['vel']['y']=-_0x39872b,_0x58e146['vel']['y']=_0x39872b,_0x11f564=_0x58e146['vel']['x']*ig['system']['tick'],_0x39872b=ig['game']['collisionMap']['trace'](_0x5b46d5['pos']['x'],_0x5b46d5['pos']['y'],_0x11f564,-_0x4bfec8/0x2,_0x5b46d5['size']['x'],_0x5b46d5['size']['y']),_0x5b46d5['pos']['y']=_0x39872b['pos']['y'],_0x5b46d5=ig['game']['collisionMap']['trace'](_0x58e146['pos']['x'],_0x58e146['pos']['y'],0x0,_0x4bfec8/0x2,_0x58e146['size']['x'],_0x58e146['size']['y']),_0x58e146['pos']['y']=_0x5b46d5['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x3e9a2c,_0x47784f){
this['tilesize']=_0x3e9a2c,this['data']=_0x47784f,this['height']=_0x47784f['length'],this['width']=_0x47784f[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x31b25b,_0x44f792){
var _0x1add9b=Math['floor'](_0x31b25b/this['tilesize']),_0x586fd5=Math['floor'](_0x44f792/this['tilesize']);
return 0x0<=_0x1add9b&&_0x1add9b<this['width']&&0x0<=_0x586fd5&&_0x586fd5<this['height']?this['data'][_0x586fd5][_0x1add9b]:0x0;

},'setTile':function(_0x21d1b8,_0x826597,_0x405e94){
_0x21d1b8=Math['floor'](_0x21d1b8/this['tilesize']),_0x826597=Math['floor'](_0x826597/this['tilesize']),0x0<=_0x21d1b8&&_0x21d1b8<this['width']&&0x0<=_0x826597&&_0x826597<this['height']&&(this['data'][_0x826597][_0x21d1b8]=_0x405e94);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x58f2d9,_0x5d9e93,_0x2c0a53){
this['parent'](_0x58f2d9,_0x5d9e93),this['tiledef']=_0x2c0a53||ig['CollisionMap']['defaultTileDef'];
for(var _0x4935ac in this['tiledef'])_0x4935ac|0x0>this['lastSlope']&&(this['lastSlope']=_0x4935ac|0x0);

},'trace':function(_0x1b08a0,_0x10304e,_0x41e924,_0x5b2503,_0x11f8e0,_0x2808dd){
var _0xb89172={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1b08a0,'y':_0x10304e
},'tile':{
'x':0x0,'y':0x0
}
},_0x138561=Math['ceil']((Math['max'](Math['abs'](_0x41e924),Math['abs'](_0x5b2503))+0.1)/this['tilesize']);
if(0x1<_0x138561){
for(var _0x1d9d54=_0x41e924/_0x138561,_0x5eb710=_0x5b2503/_0x138561,_0x59490a=0x0;
_0x59490a<_0x138561&&(_0x1d9d54||_0x5eb710)&&!(this['_traceStep'](_0xb89172,_0x1b08a0,_0x10304e,_0x1d9d54,_0x5eb710,_0x11f8e0,_0x2808dd,_0x41e924,_0x5b2503,_0x59490a),_0x1b08a0=_0xb89172['pos']['x'],_0x10304e=_0xb89172['pos']['y'],_0xb89172['collision']['x']&&(_0x41e924=_0x1d9d54=0x0),_0xb89172['collision']['y']&&(_0x5b2503=_0x5eb710=0x0),_0xb89172['collision']['slope']);
_0x59490a++);

}else this['_traceStep'](_0xb89172,_0x1b08a0,_0x10304e,_0x41e924,_0x5b2503,_0x11f8e0,_0x2808dd,_0x41e924,_0x5b2503,0x0);
return _0xb89172;

},'_traceStep':function(_0x17bc2a,_0x3b0d9f,_0x531c89,_0x911883,_0x5d8767,_0x259199,_0x45c1e8,_0x164e2e,_0x3f3a2d,_0x4e4093){
_0x17bc2a['pos']['x']+=_0x911883,_0x17bc2a['pos']['y']+=_0x5d8767;
var _0x3f99d5=0x0;
if(_0x911883){
var _0x3dedf6=0x0<_0x911883?_0x259199:0x0,_0x2129ab=0x0>_0x911883?this['tilesize']:0x0,_0x3f99d5=Math['max'](Math['floor'](_0x531c89/this['tilesize']),0x0),_0x316fd1=Math['min'](Math['ceil']((_0x531c89+_0x45c1e8)/this['tilesize']),this['height']);
_0x911883=Math['floor']((_0x17bc2a['pos']['x']+_0x3dedf6)/this['tilesize']);
var _0x2a2de0=Math['floor']((_0x3b0d9f+_0x3dedf6)/this['tilesize']);
if(0x0<_0x4e4093||_0x911883==_0x2a2de0||0x0>_0x2a2de0||_0x2a2de0>=this['width'])_0x2a2de0=-0x1;
if(0x0<=_0x911883&&_0x911883<this['width']){
for(var _0xf9ce17=_0x3f99d5;
_0xf9ce17<_0x316fd1&&!(-0x1!=_0x2a2de0&&(_0x3f99d5=this['data'][_0xf9ce17][_0x2a2de0],0x1<_0x3f99d5&&_0x3f99d5<=this['lastSlope']&&this['_checkTileDef'](_0x17bc2a,_0x3f99d5,_0x3b0d9f,_0x531c89,_0x164e2e,_0x3f3a2d,_0x259199,_0x45c1e8,_0x2a2de0,_0xf9ce17)));
_0xf9ce17++)if(_0x3f99d5=this['data'][_0xf9ce17][_0x911883],0x1==_0x3f99d5||_0x3f99d5>this['lastSlope']||0x1<_0x3f99d5&&this['_checkTileDef'](_0x17bc2a,_0x3f99d5,_0x3b0d9f,_0x531c89,_0x164e2e,_0x3f3a2d,_0x259199,_0x45c1e8,_0x911883,_0xf9ce17)){
if(0x1<_0x3f99d5&&_0x3f99d5<=this['lastSlope']&&_0x17bc2a['collision']['slope'])break;
_0x17bc2a['collision']['x']=!0x0,_0x17bc2a['tile']['x']=_0x3f99d5,_0x3b0d9f=_0x17bc2a['pos']['x']=_0x911883*this['tilesize']-_0x3dedf6+_0x2129ab,_0x164e2e=0x0;
break;

}
}
}if(_0x5d8767){
_0x3dedf6=0x0<_0x5d8767?_0x45c1e8:0x0,_0x5d8767=0x0>_0x5d8767?this['tilesize']:0x0,_0x3f99d5=Math['max'](Math['floor'](_0x17bc2a['pos']['x']/this['tilesize']),0x0),_0x2129ab=Math['min'](Math['ceil']((_0x17bc2a['pos']['x']+_0x259199)/this['tilesize']),this['width']),_0xf9ce17=Math['floor']((_0x17bc2a['pos']['y']+_0x3dedf6)/this['tilesize']),_0x316fd1=Math['floor']((_0x531c89+_0x3dedf6)/this['tilesize']);
if(0x0<_0x4e4093||_0xf9ce17==_0x316fd1||0x0>_0x316fd1||_0x316fd1>=this['height'])_0x316fd1=-0x1;
if(0x0<=_0xf9ce17&&_0xf9ce17<this['height']){
for(_0x911883=_0x3f99d5;
_0x911883<_0x2129ab&&!(-0x1!=_0x316fd1&&(_0x3f99d5=this['data'][_0x316fd1][_0x911883],0x1<_0x3f99d5&&_0x3f99d5<=this['lastSlope']&&this['_checkTileDef'](_0x17bc2a,_0x3f99d5,_0x3b0d9f,_0x531c89,_0x164e2e,_0x3f3a2d,_0x259199,_0x45c1e8,_0x911883,_0x316fd1)));
_0x911883++)if(_0x3f99d5=this['data'][_0xf9ce17][_0x911883],0x1==_0x3f99d5||_0x3f99d5>this['lastSlope']||0x1<_0x3f99d5&&this['_checkTileDef'](_0x17bc2a,_0x3f99d5,_0x3b0d9f,_0x531c89,_0x164e2e,_0x3f3a2d,_0x259199,_0x45c1e8,_0x911883,_0xf9ce17)){
if(0x1<_0x3f99d5&&_0x3f99d5<=this['lastSlope']&&_0x17bc2a['collision']['slope'])break;
_0x17bc2a['collision']['y']=!0x0,_0x17bc2a['tile']['y']=_0x3f99d5,_0x17bc2a['pos']['y']=_0xf9ce17*this['tilesize']-_0x3dedf6+_0x5d8767;
break;

}
}
}
},'_checkTileDef':function(_0x347ddb,_0x216cb2,_0x449a0b,_0x5db778,_0x13beb1,_0x29e6e8,_0x59bbae,_0x41253f,_0x37f7e4,_0x125964){
var _0x399d90=this['tiledef'][_0x216cb2];
if(!_0x399d90)return!0x1;
_0x216cb2=(_0x399d90[0x2]-_0x399d90[0x0])*this['tilesize'];
var _0x5c0560=(_0x399d90[0x3]-_0x399d90[0x1])*this['tilesize'],_0x3f5df0=_0x399d90[0x4];
_0x59bbae=_0x449a0b+_0x13beb1+(0x0>_0x5c0560?_0x59bbae:0x0)-(_0x37f7e4+_0x399d90[0x0])*this['tilesize'],_0x41253f=_0x5db778+_0x29e6e8+(0x0<_0x216cb2?_0x41253f:0x0)-(_0x125964+_0x399d90[0x1])*this['tilesize'];
if(0x0<_0x216cb2*_0x41253f-_0x5c0560*_0x59bbae){
if(0x0>_0x13beb1*-_0x5c0560+_0x29e6e8*_0x216cb2)return _0x3f5df0;
_0x37f7e4=Math['sqrt'](_0x216cb2*_0x216cb2+_0x5c0560*_0x5c0560),_0x125964=_0x5c0560/_0x37f7e4,_0x37f7e4=-_0x216cb2/_0x37f7e4;
var _0x2074fe=_0x59bbae*_0x125964+_0x41253f*_0x37f7e4,_0x399d90=_0x125964*_0x2074fe,_0x2074fe=_0x37f7e4*_0x2074fe;
if(_0x399d90*_0x399d90+_0x2074fe*_0x2074fe>=_0x13beb1*_0x13beb1+_0x29e6e8*_0x29e6e8)return _0x3f5df0||0.5>_0x216cb2*(_0x41253f-_0x29e6e8)-_0x5c0560*(_0x59bbae-_0x13beb1);
return _0x347ddb['pos']['x']=_0x449a0b+_0x13beb1-_0x399d90,_0x347ddb['pos']['y']=_0x5db778+_0x29e6e8-_0x2074fe,_0x347ddb['collision']['slope']={
'x':_0x216cb2,'y':_0x5c0560,'nx':_0x125964,'ny':_0x37f7e4
},!0x0;

}return!0x1;

}
});
var _0x587564=0x1/0x3,_0x53aac4=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x53aac4,!0x0],0x6:[0x0,_0x53aac4,0x1,_0x587564,!0x0],0x7:[0x0,_0x587564,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x53aac4,0x1,0x1,0x0,!0x0],0x2b:[_0x587564,0x1,_0x53aac4,0x0,!0x0],0x36:[0x0,0x1,_0x587564,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x587564,!0x0],0x1c:[0x0,_0x587564,0x1,_0x53aac4,!0x0],0x1d:[0x0,_0x53aac4,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x587564,0x1,!0x0],0x2c:[_0x587564,0x0,_0x53aac4,0x1,!0x0],0x37:[_0x53aac4,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x587564,0x0,0x0,!0x0],0x11:[0x1,_0x53aac4,0x0,_0x587564,!0x0],0x12:[0x1,0x1,0x0,_0x53aac4,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x587564,0x1,0x0,0x0,!0x0],0x29:[_0x53aac4,0x1,_0x587564,0x0,!0x0],0x34:[0x1,0x1,_0x53aac4,0x0,!0x0],0x26:[0x1,_0x53aac4,0x0,0x1,!0x0],0x27:[0x1,_0x587564,0x0,_0x53aac4,!0x0],0x28:[0x1,0x0,0x0,_0x587564,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x53aac4,0x1,!0x0],0x2a:[_0x53aac4,0x0,_0x587564,0x1,!0x0],0x35:[_0x587564,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x1786f9,_0x1fca85,_0x3c267c,_0x4c806a){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1786f9+_0x3c267c,'y':_0x1fca85+_0x4c806a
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

},'init':function(_0x374c05,_0x5da2e8,_0x4c0dc3){
this['parent'](_0x374c05,_0x5da2e8),this['setTileset'](_0x4c0dc3);

},'setTileset':function(_0x2bcc0f){
this['tilesetName']=_0x2bcc0f instanceof ig['Image']?_0x2bcc0f['path']:_0x2bcc0f,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x27e8e6,_0x38f9e0){
this['scroll']['x']=_0x27e8e6/this['distance'],this['scroll']['y']=_0x38f9e0/this['distance'];

},'preRenderMapToChunks':function(){
var _0x17c1c4=this['width']*this['tilesize']*ig['system']['scale'],_0x4592f0=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x17c1c4,_0x4592f0),this['chunkSize']);
var _0x2ba136=Math['ceil'](_0x17c1c4/this['chunkSize']),_0x27e3c0=Math['ceil'](_0x4592f0/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x353345=0x0;
_0x353345<_0x27e3c0;
_0x353345++){
this['preRenderedChunks'][_0x353345]=[];
for(var _0x1a2c40=0x0;
_0x1a2c40<_0x2ba136;
_0x1a2c40++)this['preRenderedChunks'][_0x353345][_0x1a2c40]=this['preRenderChunk'](_0x1a2c40,_0x353345,_0x1a2c40==_0x2ba136-0x1?_0x17c1c4-_0x1a2c40*this['chunkSize']:this['chunkSize'],_0x353345==_0x27e3c0-0x1?_0x4592f0-_0x353345*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x15e25e,_0x25e18e,_0x277d7b,_0x4ee71a){
var _0x301657=_0x277d7b/this['tilesize']/ ig['system']['scale']+0x1,_0x76036b=_0x4ee71a/this['tilesize']/ ig['system']['scale']+0x1,_0x5ef75c=_0x15e25e*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x1ebbb6=_0x25e18e*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x15e25e=Math['floor'](_0x15e25e*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x3dbf27=Math['floor'](_0x25e18e*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x25e18e=ig['$new']('canvas'),_0x25e18e['width']=_0x277d7b,_0x25e18e['height']=_0x4ee71a,_0x25e18e['retinaResolutionEnabled']=!0x1,_0x4ee71a=_0x25e18e['getContext']('2d'),ig['System']['scaleMode'](_0x25e18e,_0x4ee71a),_0x277d7b=ig['system']['context'],ig['system']['context']=_0x4ee71a;
for(_0x4ee71a=0x0;
_0x4ee71a<_0x301657;
_0x4ee71a++)for(var _0xa3ace=0x0;
_0xa3ace<_0x76036b;
_0xa3ace++)if(_0x4ee71a+_0x15e25e<this['width']&&_0xa3ace+_0x3dbf27<this['height']){
var _0x189b6c=this['data'][_0xa3ace+_0x3dbf27][_0x4ee71a+_0x15e25e];
_0x189b6c&&this['tiles']['drawTile'](_0x4ee71a*this['tilesize']-_0x5ef75c,_0xa3ace*this['tilesize']-_0x1ebbb6,_0x189b6c-0x1,this['tilesize']);

}return ig['system']['context']=_0x277d7b,_0x301657=new Image(),_0x301657['src']=_0x25e18e['toDataURL'](),_0x301657['width']=_0x25e18e['width'],_0x301657['height']=_0x25e18e['height'],_0x301657;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x10e8f1=ig['system']['getDrawPos'](this['scroll']['x']),_0x2d4445=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x144c15=this['width']*this['tilesize']*ig['system']['scale'],_0x10e8f1=(_0x10e8f1%_0x144c15+_0x144c15)%_0x144c15,_0x144c15=this['height']*this['tilesize']*ig['system']['scale'],_0x2d4445=(_0x2d4445%_0x144c15+_0x144c15)%_0x144c15;
var _0x144c15=Math['max'](Math['floor'](_0x10e8f1/this['chunkSize']),0x0),_0x4cdebe=Math['max'](Math['floor'](_0x2d4445/this['chunkSize']),0x0),_0x1b0c15=Math['ceil']((_0x10e8f1+ig['system']['realWidth'])/this['chunkSize']),_0x34aee5=Math['ceil']((_0x2d4445+ig['system']['realHeight'])/this['chunkSize']),_0x2a1a8d=this['preRenderedChunks'][0x0]['length'],_0x36a5bf=this['preRenderedChunks']['length'];
this['repeat']||(_0x1b0c15=Math['min'](_0x1b0c15,_0x2a1a8d),_0x34aee5=Math['min'](_0x34aee5,_0x36a5bf));
for(var _0x3822f3=0x0,_0x356de5=_0x4cdebe;
_0x356de5<_0x34aee5;
_0x356de5++){
for(var _0x524a8c=0x0,_0x418894=_0x144c15;
_0x418894<_0x1b0c15;
_0x418894++){
var _0x2b5e07=this['preRenderedChunks'][_0x356de5%_0x36a5bf][_0x418894%_0x2a1a8d],_0x37bfbc=-_0x10e8f1+_0x418894*this['chunkSize']-_0x524a8c,_0x383b7f=-_0x2d4445+_0x356de5*this['chunkSize']-_0x3822f3;
ig['system']['context']['drawImage'](_0x2b5e07,_0x37bfbc,_0x383b7f),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x37bfbc,_0x383b7f,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x2b5e07['width']<this['chunkSize']&&_0x37bfbc+_0x2b5e07['width']<ig['system']['realWidth']&&(_0x524a8c+=this['chunkSize']-_0x2b5e07['width'],_0x356de5==_0x4cdebe&&_0x1b0c15++);

}this['repeat']&&_0x2b5e07['height']<this['chunkSize']&&_0x383b7f+_0x2b5e07['height']<ig['system']['realHeight']&&(_0x3822f3+=this['chunkSize']-_0x2b5e07['height'],_0x34aee5++);

}
},'drawTiled':function(){
for(var _0x408ed6=0x0,_0x328e89=null,_0x2d6dd5=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x505305=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x5ae0e9=this['scroll']['x']%this['tilesize'],_0x12f8ed=this['scroll']['y']%this['tilesize'],_0x2397b8=-_0x5ae0e9-this['tilesize'],_0x5ae0e9=ig['system']['width']+this['tilesize']-_0x5ae0e9,_0x1867cb=ig['system']['height']+this['tilesize']-_0x12f8ed,_0x455fd7=-0x1,_0x12f8ed=-_0x12f8ed-this['tilesize'];
_0x12f8ed<_0x1867cb;
_0x455fd7++,_0x12f8ed+=this['tilesize']){
var _0xaff9ea=_0x455fd7+_0x505305;
if(_0xaff9ea>=this['height']||0x0>_0xaff9ea){
if(!this['repeat'])continue;
_0xaff9ea=(_0xaff9ea%this['height']+this['height'])%this['height'];

}for(var _0x444c37=-0x1,_0xaa48f8=_0x2397b8;
_0xaa48f8<_0x5ae0e9;
_0x444c37++,_0xaa48f8+=this['tilesize']){
_0x408ed6=_0x444c37+_0x2d6dd5;
if(_0x408ed6>=this['width']||0x0>_0x408ed6){
if(!this['repeat'])continue;
_0x408ed6=(_0x408ed6%this['width']+this['width'])%this['width'];

}if(_0x408ed6=this['data'][_0xaff9ea][_0x408ed6])(_0x328e89=this['anims'][_0x408ed6-0x1])?_0x328e89['draw'](_0xaa48f8,_0x12f8ed):this['tiles']['drawTile'](_0xaa48f8,_0x12f8ed,_0x408ed6-0x1,this['tilesize']);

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

},'loadLevel':function(_0x35590d){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x128b25=0x0;
_0x128b25<_0x35590d['entities']['length'];
_0x128b25++){
var _0x19b293=_0x35590d['entities'][_0x128b25];
this['spawnEntity'](_0x19b293['type'],_0x19b293['x'],_0x19b293['y'],_0x19b293['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x128b25=0x0;
_0x128b25<_0x35590d['layer']['length'];
_0x128b25++)if(_0x19b293=_0x35590d['layer'][_0x128b25],'collision'==_0x19b293['name'])this['collisionMap']=new ig['CollisionMap'](_0x19b293['tilesize'],_0x19b293['data']);
else{
var _0x50130d=new ig['BackgroundMap'](_0x19b293['tilesize'],_0x19b293['data'],_0x19b293['tilesetName']);
_0x50130d['anims']=this['backgroundAnims'][_0x19b293['tilesetName']]||{

},_0x50130d['repeat']=_0x19b293['repeat'],_0x50130d['distance']=_0x19b293['distance'],_0x50130d['foreground']=!!_0x19b293['foreground'],_0x50130d['preRender']=!!_0x19b293['preRender'],_0x50130d['name']=_0x19b293['name'],this['backgroundMaps']['push'](_0x50130d);

}for(_0x128b25=0x0;
_0x128b25<this['entities']['length'];
_0x128b25++)this['entities'][_0x128b25]['ready']();

},'loadLevelDeferred':function(_0x151835){
this['_levelToLoad']=_0x151835;

},'getMapByName':function(_0x3f6f1e){
if('collision'==_0x3f6f1e)return this['collisionMap'];
for(var _0x54742e=0x0;
_0x54742e<this['backgroundMaps']['length'];
_0x54742e++)if(this['backgroundMaps'][_0x54742e]['name']==_0x3f6f1e)return this['backgroundMaps'][_0x54742e];
return null;

},'getEntityByName':function(_0x4f9f0a){
return this['namedEntities'][_0x4f9f0a];

},'getEntitiesByType':function(_0x4ebfbf){
_0x4ebfbf='string'===typeof _0x4ebfbf?ig['global'][_0x4ebfbf]:_0x4ebfbf;
for(var _0x162f90=[],_0xb3a706=0x0;
_0xb3a706<this['entities']['length'];
_0xb3a706++){
var _0x180b55=this['entities'][_0xb3a706];
_0x180b55 instanceof _0x4ebfbf&&!_0x180b55['_killed']&&_0x162f90['push'](_0x180b55);

}return _0x162f90;

},'spawnEntity':function(_0x47809c,_0x39aa2d,_0x4474bd,_0x24dc8b){
var _0x113922='string'===typeof _0x47809c?ig['global'][_0x47809c]:_0x47809c;
if(!_0x113922)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x47809c;
return _0x47809c=new _0x113922(_0x39aa2d,_0x4474bd,_0x24dc8b||{

}),this['entities']['push'](_0x47809c),_0x47809c['name']&&(this['namedEntities'][_0x47809c['name']]=_0x47809c),_0x47809c;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x177666){
_0x177666['name']&&delete this['namedEntities'][_0x177666['name']],_0x177666['_killed']=!0x0,_0x177666['type']=ig['Entity']['TYPE']['NONE'],_0x177666['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x177666['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x177666);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x797098=0x0;
_0x797098<this['_deferredKill']['length'];
_0x797098++)this['_deferredKill'][_0x797098]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x797098]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x189df3 in this['backgroundAnims']){
var _0x797098=this['backgroundAnims'][_0x189df3],_0x271bef;
for(_0x271bef in _0x797098)_0x797098[_0x271bef]['update']();

}
},'updateEntities':function(){
for(var _0x1d4e6b=0x0;
_0x1d4e6b<this['entities']['length'];
_0x1d4e6b++){
var _0x4c7961=this['entities'][_0x1d4e6b];
_0x4c7961['_killed']||_0x4c7961['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x3bf957;
for(_0x3bf957=0x0;
_0x3bf957<this['backgroundMaps']['length'];
_0x3bf957++){
var _0xf14099=this['backgroundMaps'][_0x3bf957];
if(_0xf14099['foreground'])break;
_0xf14099['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xf14099['draw']();

}this['drawEntities']();
for(_0x3bf957;
_0x3bf957<this['backgroundMaps']['length'];
_0x3bf957++)_0xf14099=this['backgroundMaps'][_0x3bf957],_0xf14099['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xf14099['draw']();

},'drawEntities':function(){
for(var _0x10d68e=0x0;
_0x10d68e<this['entities']['length'];
_0x10d68e++)this['entities'][_0x10d68e]['draw']();

},'checkEntities':function(){
for(var _0x20bad2={

},_0xccec1a=0x0;
_0xccec1a<this['entities']['length'];
_0xccec1a++){
var _0x542b43=this['entities'][_0xccec1a];
if(!(_0x542b43['type']==ig['Entity']['TYPE']['NONE']&&_0x542b43['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x542b43['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x42dff5={

},_0x5661ea=Math['floor'](_0x542b43['pos']['y']/this['cellSize']),_0xc65d03=Math['floor']((_0x542b43['pos']['x']+_0x542b43['size']['x'])/this['cellSize'])+0x1,_0x225011=Math['floor']((_0x542b43['pos']['y']+_0x542b43['size']['y'])/this['cellSize'])+0x1,_0x227a75=Math['floor'](_0x542b43['pos']['x']/this['cellSize']);
_0x227a75<_0xc65d03;
_0x227a75++)for(var _0x5a7f9f=_0x5661ea;
_0x5a7f9f<_0x225011;
_0x5a7f9f++)if(_0x20bad2[_0x227a75]){
if(_0x20bad2[_0x227a75][_0x5a7f9f]){
for(var _0x442a91=_0x20bad2[_0x227a75][_0x5a7f9f],_0x54cc53=0x0;
_0x54cc53<_0x442a91['length'];
_0x54cc53++)_0x542b43['touches'](_0x442a91[_0x54cc53])&&!_0x42dff5[_0x442a91[_0x54cc53]['id']]&&(_0x42dff5[_0x442a91[_0x54cc53]['id']]=!0x0,ig['Entity']['checkPair'](_0x542b43,_0x442a91[_0x54cc53]));
_0x442a91['push'](_0x542b43);

}else _0x20bad2[_0x227a75][_0x5a7f9f]=[_0x542b43];

}else _0x20bad2[_0x227a75]={

},_0x20bad2[_0x227a75][_0x5a7f9f]=[_0x542b43];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x24674e,_0x20508c){
return _0x24674e['zIndex']-_0x20508c['zIndex'];

},'POS_X':function(_0x505f9c,_0x219891){
return _0x505f9c['pos']['x']+_0x505f9c['size']['x']-(_0x219891['pos']['x']+_0x219891['size']['x']);

},'POS_Y':function(_0x329219,_0x21d0bd){
return _0x329219['pos']['y']+_0x329219['size']['y']-(_0x21d0bd['pos']['y']+_0x21d0bd['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x5711dd=0x1,_0x1afec9={

};
window['ig']['setAnimation']=function(_0x3123f7,_0x33339b){
var _0x22d80c=_0x5711dd++;
_0x1afec9[_0x22d80c]=!0x0;
var _0x58d31d=0x3e8/0x3c,_0x137f71=0x3c,_0x3902ed=0x0,_0x277e9d=0x0,_0x315c36=0x0,_0x5af39f=0x0,_0x1579c9=function(){
_0x1afec9[_0x22d80c]&&(timestamp=Date['now'](),_0x277e9d=_0x3902ed,_0x3902ed=timestamp,_0x5af39f=_0x3902ed-_0x277e9d,_0x137f71=0.8*_0x137f71+0.2*(0x3e8/_0x5af39f),0x3c<_0x137f71&&0x3f<=_0x137f71?(_0x315c36=Math['min'](Math['max'](0x2*_0x58d31d+_0x277e9d-timestamp,0x0),_0x58d31d),setTimeout(function(){
window['requestAnimationFrame'](_0x1579c9,_0x33339b);

},_0x315c36),_0x3123f7(timestamp)):(window['requestAnimationFrame'](_0x1579c9,_0x33339b),_0x3123f7()));

};
return window['requestAnimationFrame'](_0x1579c9,_0x33339b),_0x22d80c;

},window['ig']['clearAnimation']=function(_0x172d89){
delete _0x1afec9[_0x172d89];

};

}else window['ig']['setAnimation']=function(_0x365cfe){
return window['setInterval'](_0x365cfe,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x544074){
window['clearInterval'](_0x544074);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x4aa332=Date['now'](),_0x1960f1=(_0x4aa332-ig['Timer']['_last'])/0x3e8;
0x0>_0x1960f1&&(_0x1960f1=0x0),ig['Timer']['time']+=Math['min'](_0x1960f1,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x4aa332;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x5e639f,_0x122878){
_0x122878['imageSmoothingEnabled']=_0x122878['msImageSmoothingEnabled']=_0x122878['mozImageSmoothingEnabled']=_0x122878['oImageSmoothingEnabled']=!0x1,_0x5e639f['style']['imageRendering']='-moz-crisp-edges',_0x5e639f['style']['imageRendering']='-o-crisp-edges',_0x5e639f['style']['imageRendering']='-webkit-optimize-contrast',_0x5e639f['style']['imageRendering']='crisp-edges',_0x5e639f['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x462304,_0x33f8e4){
_0x33f8e4['imageSmoothingEnabled']=_0x33f8e4['msImageSmoothingEnabled']=_0x33f8e4['oImageSmoothingEnabled']=!0x0,_0x462304['style']['imageRendering']='',_0x462304['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x433191=!0x1;
try{
_0x433191=window['self']!==window['top'],!0x1===_0x433191&&(_0x433191=0x0<window['frames']['length']);

}catch(_0x3a83cd){
_0x433191=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x23ae3b){
var _0x21e9ba=_0x23ae3b['target']['tagName'];
if(!('INPUT'==_0x21e9ba||'TEXTAREA'==_0x21e9ba)){
if(_0x21e9ba='keydown'==_0x23ae3b['type']?_0x23ae3b['keyCode']:0x2==_0x23ae3b['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x433191&&0x0>_0x21e9ba&&window['focus'](),('touchstart'==_0x23ae3b['type']||'mousedown'==_0x23ae3b['type'])&&this['mousemove'](_0x23ae3b),_0x21e9ba=this['bindings'][_0x21e9ba])this['actions'][_0x21e9ba]=!0x0,this['locks'][_0x21e9ba]||(this['presses'][_0x21e9ba]=!0x0,this['locks'][_0x21e9ba]=!0x0),_0x23ae3b['stopPropagation'](),_0x23ae3b['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x3c1009){
this['parent'](_0x3c1009);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3b1640){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x39cfa3){
this['parent'](_0x39cfa3);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x6c5084){

}
},'clearState':function(_0x257135){
this['actions'][_0x257135]=!0x1;

},'clearAllState':function(){
for(var _0x14d0da in this['actions'])this['clearState'](_0x14d0da);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x5d2a20,_0xddb830){
this['x']=_0x5d2a20||0x0,this['y']=_0xddb830||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x10b88d){
return typeof _0x10b88d===this['valType']&&(this['y']=_0x10b88d),this['y'];

},'col':function(_0x400362){
return typeof _0x400362===this['valType']&&(this['x']=_0x400362),this['x'];

},'add':function(_0x5ec31b){
return _0x5ec31b instanceof Vector2?(this['x']+=_0x5ec31b['x'],this['y']+=_0x5ec31b['y']):(this['x']+=_0x5ec31b,this['y']+=_0x5ec31b),this;

},'sub':function(_0x43451e){
return _0x43451e instanceof Vector2?(this['x']-=_0x43451e['x'],this['y']-=_0x43451e['y']):(this['x']-=_0x43451e,this['y']-=_0x43451e),this;

},'mul':function(_0x1ba2e3){
return _0x1ba2e3 instanceof Vector2?(this['x']*=_0x1ba2e3['x'],this['y']*=_0x1ba2e3['y']):(this['x']*=_0x1ba2e3,this['y']*=_0x1ba2e3),this;

},'div':function(_0x2ccbf1){
return _0x2ccbf1 instanceof Vector2?(0x0!=_0x2ccbf1['x']&&(this['x']/=_0x2ccbf1['x']),0x0!=_0x2ccbf1['y']&&(this['y']/=_0x2ccbf1['y'])):0x0!=_0x2ccbf1&&(this['x']/=_0x2ccbf1,this['y']/=_0x2ccbf1),this;

},'equals':function(_0x3fe075){
return this['x']==_0x3fe075['x']&&this['y']==_0x3fe075['y'];

},'dot':function(_0x4219f2){
return this['x']*_0x4219f2['x']+this['y']*_0x4219f2['y'];

},'cross':function(_0x23d696){
return this['x']*_0x23d696['y']-this['y']*_0x23d696['x'];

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

},'angleTo':function(_0x122297){
return Math['acos'](this['dot'](_0x122297)/(this['length']()*_0x122297['length']()));

},'toArray':function(_0x1f9f5e){
return[this['x'],this['y']]['slice'](0x0,_0x1f9f5e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x2131c4,_0x83ff11){
return this['x']=_0x2131c4,this['y']=_0x83ff11,this;

},'unit':function(){
var _0x3c08c6=this['length']();
if(0x0<_0x3c08c6)return new Vector2(this['x']/_0x3c08c6,this['y']/_0x3c08c6);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x109150=this['x'];
return this['x']=-this['y'],this['y']=_0x109150,this;

},'turnLeft':function(){
var _0xd1edbc=this['x'];
return this['x']=this['y'],this['y']=-_0xd1edbc,this;

},'rotate':function(_0x1d6e21){
var _0x40f044=this['clone']();
return this['x']=_0x40f044['x']*Math['cos'](_0x1d6e21)-_0x40f044['y']*Math['sin'](_0x1d6e21),this['y']=_0x40f044['x']*Math['sin'](_0x1d6e21)+_0x40f044['y']*Math['cos'](_0x1d6e21),this;

}
},Vector2['negative']=function(_0x1aa1d3){
return new Vector2(-_0x1aa1d3['x'],-_0x1aa1d3['y']);

},Vector2['add']=function(_0x4868be,_0x46e576){
return _0x46e576 instanceof Vector2?new Vector2(_0x4868be['x']+_0x46e576['x'],_0x4868be['y']+_0x46e576['y']):new Vector2(_0x4868be['x']+v,_0x4868be['y']+v);

},Vector2['subtract']=function(_0x3e7a31,_0x161eaa){
return _0x161eaa instanceof Vector2?new Vector2(_0x3e7a31['x']-_0x161eaa['x'],_0x3e7a31['y']-_0x161eaa['y']):new Vector2(_0x3e7a31['x']-v,_0x3e7a31['y']-v);

},Vector2['multiply']=function(_0x435f81,_0x43f84d){
return _0x43f84d instanceof Vector2?new Vector2(_0x435f81['x']*_0x43f84d['x'],_0x435f81['y']*_0x43f84d['y']):new Vector2(_0x435f81['x']*v,_0x435f81['y']*v);

},Vector2['divide']=function(_0x32bfa6,_0x28f33a){
return _0x28f33a instanceof Vector2?new Vector2(_0x32bfa6['x']/_0x28f33a['x'],_0x32bfa6['y']/_0x28f33a['y']):new Vector2(_0x32bfa6['x']/v,_0x32bfa6['y']/v);

},Vector2['equals']=function(_0x2643ba,_0x1f9379){
return _0x2643ba['x']==_0x1f9379['x']&&_0x2643ba['y']==_0x1f9379['y'];

},Vector2['dot']=function(_0x77592d,_0x1e5dfe){
return _0x77592d['x']*_0x1e5dfe['x']+_0x77592d['y']*_0x1e5dfe['y'];

},Vector2['cross']=function(_0x4351e4,_0x166b7d){
return _0x4351e4['x']*_0x166b7d['y']-_0x4351e4['y']*_0x166b7d['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1eef46,_0x172fd5,_0x2d6346,_0x4b0959){
this['r']=_0x1eef46||0x0,this['g']=_0x172fd5||0x0,this['b']=_0x2d6346||0x0,this['a']=_0x4b0959||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x10a94f=this['r']['toString'](0x10),_0x3307eb=this['g']['toString'](0x10),_0x1289d6=this['b']['toString'](0x10);
0x2>_0x10a94f['length'];
)_0x10a94f='0'+_0x10a94f;
for(;
0x2>_0x3307eb['length'];
)_0x3307eb='0'+_0x3307eb;
for(;
0x2>_0x1289d6['length'];
)_0x1289d6='0'+_0x1289d6;
return'#'+_0x10a94f+_0x3307eb+_0x1289d6;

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
var _0x1205e1=document['createElement']('style');
_0x1205e1['type']='text/css';
for(var _0x5b45c8='',_0x28969e=0x0;
_0x28969e<this['fonts']['length'];
_0x28969e++)var _0x4b9c39=this['fonts'][_0x28969e],_0x5b45c8=_0x5b45c8+('@font-face\x20{
font-family:\x20\x27'+_0x4b9c39['name']+'\x27;
src:\x20url(\x27'+_0x4b9c39['source']+'.eot\x27);
src:\x20url(\x27'+_0x4b9c39['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x4b9c39['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x4b9c39['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x4b9c39['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x4b9c39['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x1205e1['appendChild'](document['createTextNode'](_0x5b45c8)),document['head']['appendChild'](_0x1205e1);

}
},'isValid':function(){
for(var _0x336b9b=0x0;
_0x336b9b<this['fonts']['length'];
_0x336b9b++)if(!this['_isValidName'](this['fonts'][_0x336b9b]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x1158fc){
return-0x1==_0x1158fc['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4fa6dd,_0x422a21){
this['onload']=_0x4fa6dd,this['onerror']=_0x422a21;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x4a2c2e=[],_0x50e559=0x0;
_0x50e559<this['fontInfo']['fonts']['length'];
_0x50e559++){
var _0xffb7f0=new FontFaceObserver(this['fontInfo']['fonts'][_0x50e559]['name']);
_0x4a2c2e['push'](_0xffb7f0['load']());

}Promise['all'](_0x4a2c2e)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x240317,_0x43164f,_0x33cc45,_0x30c50d){
if(this['JQUERYAVAILABLE'])_0x240317['on'](_0x43164f,_0x33cc45);
else _0x240317['addEventListener'](_0x43164f,_0x33cc45,_0x30c50d);

},'create':function(_0x1b06eb){
return this['JQUERYAVAILABLE']?$('<'+_0x1b06eb+'>'):ig['$new'](_0x1b06eb);

},'getElementByClass':function(_0x4025bb){
return this['JQUERYAVAILABLE']?$('.'+_0x4025bb):document['getElementsByClassName'](_0x4025bb);

},'getElementById':function(_0x3d0e00){
return this['JQUERYAVAILABLE']?0x0<$(_0x3d0e00)['length']?$(_0x3d0e00):null:ig['$'](_0x3d0e00);

},'appendChild':function(_0x28e906,_0x9e5e2){
this['JQUERYAVAILABLE']?_0x28e906['append'](_0x9e5e2):_0x28e906['appendChild'](_0x9e5e2);

},'appendToBody':function(_0x30df13){
this['JQUERYAVAILABLE']?$('body')['append'](_0x30df13):document['body']['appendChild'](_0x30df13);

},'removeChild':function(_0xe77612,_0x73cb6a){
this['JQUERYAVAILABLE']?_0xe77612['remove'](_0x73cb6a):_0xe77612['removeChild'](_0x73cb6a);

},'removeFromBody':function(_0x474e74){
this['JQUERYAVAILABLE']?$(_0x474e74)['remove']():document['body']['removeChild'](_0x474e74);

},'text':function(_0x40c63c,_0x723011){
this['JQUERYAVAILABLE']?_0x40c63c['text'](_0x723011):_0x40c63c['innerText']=_0x723011;

},'val':function(_0x3da83c,_0x21e5f1){
this['JQUERYAVAILABLE']?_0x3da83c['val'](_0x21e5f1):_0x3da83c['value']=_0x21e5f1;

},'getVal':function(_0x5dc6ac){
return this['JQUERYAVAILABLE']?_0x5dc6ac['val']():_0x5dc6ac['value'];

},'getAttr':function(_0x5bc774,_0x2100d2){
return this['JQUERYAVAILABLE']?_0x5bc774['attr'](_0x2100d2):_0x5bc774['getAttribute'](_0x2100d2);

},'getText':function(_0x50371d){
return this['JQUERYAVAILABLE']?_0x50371d['text']():_0x50371d['innerText'];

},'html':function(_0x3427d7,_0x539b15){
this['JQUERYAVAILABLE']?_0x3427d7['html'](_0x539b15):_0x3427d7['innerHTML']=_0x539b15;

},'resize':function(_0xd52db4,_0x505289,_0x1843e){
if(this['JQUERYAVAILABLE'])_0xd52db4['width'](_0x505289['toFixed'](0x2)),_0xd52db4['height'](_0x1843e['toFixed'](0x2));
else{
var _0x348fbe=_0xd52db4['style']['visibility'];
_0x505289='width:'+_0x505289['toFixed'](0x2)+'px;
\x20height:'+_0x1843e['toFixed'](0x2)+'px;
',this['attr'](_0xd52db4,'style',_0x505289),_0xd52db4['style']['visibility']=_0x348fbe;

}
},'resizeOffsetLeft':function(_0x27ab89,_0x1f03ea,_0x5891a7,_0x508d77){
if(this['JQUERYAVAILABLE'])_0x27ab89['width'](_0x1f03ea['toFixed'](0x2)),_0x27ab89['height'](_0x5891a7['toFixed'](0x2)),_0x27ab89['css']('left',_0x508d77);
else{
var _0x322418=_0x27ab89['style']['visibility'];
_0x1f03ea='width:'+_0x1f03ea['toFixed'](0x2)+'px;
\x20height:'+_0x5891a7['toFixed'](0x2)+'px;
\x20left:\x20'+_0x508d77['toFixed'](0x2)+'px;
',this['attr'](_0x27ab89,'style',_0x1f03ea),_0x27ab89['style']['visibility']=_0x322418;

}
},'resizeOffset':function(_0x52907b,_0x363363,_0xadfe1e,_0x28a86b,_0x2e0c33){
if(this['JQUERYAVAILABLE'])_0x52907b['width'](_0x363363['toFixed'](0x2)),_0x52907b['height'](_0xadfe1e['toFixed'](0x2)),_0x52907b['css']('left',_0x28a86b),_0x52907b['css']('top',_0x2e0c33);
else{
var _0x1f193c=_0x52907b['style']['visibility'];
_0x363363='width:'+_0x363363['toFixed'](0x2)+'px;
\x20height:'+_0xadfe1e['toFixed'](0x2)+'px;
\x20left:\x20'+_0x28a86b['toFixed'](0x2)+'px;
\x20top:\x20'+_0x2e0c33['toFixed'](0x2)+'px;
',this['attr'](_0x52907b,'style',_0x363363),_0x52907b['style']['visibility']=_0x1f193c;

}
},'css':function(_0x2bd69a,_0x48a1c2){
if(this['JQUERYAVAILABLE'])_0x2bd69a['css'](_0x48a1c2);
else{
var _0x39c262='',_0x34eb8f;
for(_0x34eb8f in _0x48a1c2)_0x39c262+=_0x34eb8f+':'+_0x48a1c2[_0x34eb8f]+';
';
this['attr'](_0x2bd69a,'style',_0x39c262);

}
},'getOffsets':function(_0x4c6c95){
return this['JQUERYAVAILABLE']?(_0x4c6c95=_0x4c6c95['offset'](),{
'left':_0x4c6c95['left'],'top':_0x4c6c95['top']
}):{
'left':_0x4c6c95['offsetLeft'],'top':_0x4c6c95['offsetTop']
};

},'attr':function(_0x37d317,_0x567a84,_0x1f426a){
if('undefined'===typeof _0x1f426a)return this['JQUERYAVAILABLE']?_0x37d317['attr'](_0x567a84):_0x37d317['getAttribute'](_0x567a84);
this['JQUERYAVAILABLE']?_0x37d317['attr'](_0x567a84,_0x1f426a):_0x37d317['setAttribute'](_0x567a84,_0x1f426a);

},'show':function(_0x3a433b){
_0x3a433b&&'undefined'!==typeof _0x3a433b&&(this['JQUERYAVAILABLE']?(_0x3a433b['show'](),_0x3a433b['css']('visibility','visible')):_0x3a433b&&(_0x3a433b['style']?_0x3a433b['style']['visibility']='visible':_0x3a433b[0x0]&&(_0x3a433b[0x0]['style']['visibility']='visible')));

},'hide':function(_0x420eb7){
_0x420eb7&&'undefined'!==typeof _0x420eb7&&(this['JQUERYAVAILABLE']?(_0x420eb7['hide'](),_0x420eb7['css']('visibility','hidden')):_0x420eb7&&(_0x420eb7['style']?_0x420eb7['style']['visibility']='hidden':_0x420eb7[0x0]&&(_0x420eb7[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x403a09){
for(var _0x107e91=window['location']['search']['substring'](0x1)['split']('&'),_0x1c6894=0x0;
_0x1c6894<_0x107e91['length'];
_0x1c6894++){
var _0x3a0949=_0x107e91[_0x1c6894]['match'](/([^=]+?)=(.+)/);
if(_0x3a0949&&decodeURIComponent(_0x3a0949[0x1])==_0x403a09)return decodeURIComponent(_0x3a0949[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x2bd16f=this['getQueryVariable']('device');
if(_0x2bd16f)switch(_0x2bd16f){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x5523cb=this['getQueryVariable']('force-rotate');
if(_0x5523cb)switch(_0x5523cb){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x29feca,_0x8e3a26){
this['JQUERYAVAILABLE']?_0x29feca['css']('zIndex',_0x8e3a26):_0x29feca&&(_0x29feca['style']?_0x29feca['style']['zIndex']=_0x8e3a26:_0x29feca[0x0]&&(_0x29feca[0x0]['style']['zIndex']=_0x8e3a26));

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
},'init':function(_0x2c686a){
this['domHandler']=_0x2c686a;
if('undefined'===typeof _0x2c686a)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x276251=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x276251['x'],this['mobile']['actualSize']['y']/_0x276251['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x572f6f=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x572f6f=_0x572f6f['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x276251['x']*_0x572f6f,this['mobile']['actualSize']['y']=_0x276251['y']*_0x572f6f,this['scaleRatioMultiplier']['x']=_0x572f6f,this['scaleRatioMultiplier']['y']=_0x572f6f;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x276251=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x276251['x'],this['desktop']['actualSize']['y']/_0x276251['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x572f6f=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x572f6f=_0x572f6f['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x276251['x']*_0x572f6f,this['desktop']['actualSize']['y']=_0x276251['y']*_0x572f6f,this['scaleRatioMultiplier']['x']=_0x572f6f,this['scaleRatioMultiplier']['y']=_0x572f6f);

},'resizeLayers':function(){
for(var _0x5c8f3d=0x0;
_0x5c8f3d<this['coreDivsToResize']['length'];
_0x5c8f3d++){
var _0x352e48=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5c8f3d]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x4a9bff=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x59c603=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x4a9bff&&(_0x4a9bff=0x0),0x0>_0x59c603&&(_0x59c603=0x0),ig['domHandler']['resizeOffset'](_0x352e48,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x4a9bff,_0x59c603);
var _0x1fec45=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x352e48,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x1fec45=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x4a9bff=Math['min'](_0x1fec45['x'],_0x1fec45['y']),_0x1fec45=this['mobile']['actualResolution']['y']*_0x4a9bff,_0x4edb97=this['mobile']['actualResolution']['x']*_0x4a9bff,_0x4a9bff=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x1fec45/0x2),_0x59c603=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x4edb97/0x2);
0x0>_0x4a9bff&&(_0x4a9bff=0x0),0x0>_0x59c603&&(_0x59c603=0x0),ig['domHandler']['resizeOffset'](_0x352e48,Math['floor'](_0x1fec45),Math['floor'](_0x4edb97),_0x4a9bff,_0x59c603);

}
}
}else ig['domHandler']['resize'](_0x352e48,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x352e48,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x4a9bff=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x59c603=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x4a9bff&&(_0x4a9bff=0x0),0x0>_0x59c603&&(_0x59c603=0x0),ig['domHandler']['resizeOffset'](_0x352e48,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x4a9bff,_0x59c603));

}for(var _0xa9b48a in this['adsToResize'])_0x5c8f3d=ig['domHandler']['getElementById']('#'+_0xa9b48a),_0x352e48=ig['domHandler']['getElementById']('#'+_0xa9b48a+'-Box'),_0x1fec45=(window['innerWidth']-this['adsToResize'][_0xa9b48a]['box-width'])/0x2+'px',_0x4a9bff=(window['innerHeight']-this['adsToResize'][_0xa9b48a]['box-height'])/0x2+'px',_0x5c8f3d&&ig['domHandler']['css'](_0x5c8f3d,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x352e48&&ig['domHandler']['css'](_0x352e48,{
'left':_0x1fec45,'top':_0x4a9bff
});
_0x5c8f3d=ig['domHandler']['getElementById']('#canvas'),_0x352e48=ig['domHandler']['getOffsets'](_0x5c8f3d),_0x5c8f3d=_0x352e48['left'],_0x352e48=_0x352e48['top'],_0x1fec45=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0xa9b48a in this['dynamicClickableEntityDivs']){
_0x4a9bff=ig['domHandler']['getElementById']('#'+_0xa9b48a);
if(ig['ua']['mobile']){
var _0x4edb97=this['dynamicClickableEntityDivs'][_0xa9b48a]['entity_pos_x'],_0x18ca1d=this['dynamicClickableEntityDivs'][_0xa9b48a]['entity_pos_y'],_0x5c3c98=this['dynamicClickableEntityDivs'][_0xa9b48a]['width'],_0x59c603=this['dynamicClickableEntityDivs'][_0xa9b48a]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x4edb97=Math['floor'](_0x5c8f3d+_0x4edb97*this['scaleRatioMultiplier']['x'])+'px',_0x18ca1d=Math['floor'](_0x352e48+_0x18ca1d*this['scaleRatioMultiplier']['y'])+'px',_0x5c3c98=Math['floor'](_0x5c3c98*this['scaleRatioMultiplier']['x'])+'px',_0x59c603=Math['floor'](_0x59c603*this['scaleRatioMultiplier']['y'])+'px'):(_0x4edb97=Math['floor'](_0x4edb97*this['sizeRatio']['x'])+'px',_0x18ca1d=Math['floor'](_0x18ca1d*this['sizeRatio']['y'])+'px',_0x5c3c98=Math['floor'](_0x5c3c98*this['sizeRatio']['x'])+'px',_0x59c603=Math['floor'](_0x59c603*this['sizeRatio']['y'])+'px');

}else _0x4edb97=this['dynamicClickableEntityDivs'][_0xa9b48a]['entity_pos_x'],_0x18ca1d=this['dynamicClickableEntityDivs'][_0xa9b48a]['entity_pos_y'],_0x5c3c98=this['dynamicClickableEntityDivs'][_0xa9b48a]['width'],_0x59c603=this['dynamicClickableEntityDivs'][_0xa9b48a]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x4edb97=Math['floor'](_0x4edb97*this['sizeRatio']['x'])+'px',_0x18ca1d=Math['floor'](_0x18ca1d*this['sizeRatio']['y'])+'px',_0x5c3c98=Math['floor'](_0x5c3c98*this['sizeRatio']['x'])+'px',_0x59c603=Math['floor'](_0x59c603*this['sizeRatio']['y'])+'px'):(_0x4edb97=Math['floor'](_0x5c8f3d+_0x4edb97*this['scaleRatioMultiplier']['x'])+'px',_0x18ca1d=Math['floor'](_0x352e48+_0x18ca1d*this['scaleRatioMultiplier']['y'])+'px',_0x5c3c98=Math['floor'](_0x5c3c98*this['scaleRatioMultiplier']['x'])+'px',_0x59c603=Math['floor'](_0x59c603*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x4a9bff,{
'float':'left','position':'absolute','left':_0x4edb97,'top':_0x18ca1d,'width':_0x5c3c98,'height':_0x59c603,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0xa9b48a]['font-size']&&ig['domHandler']['css'](_0x4a9bff,{
'font-size':this['dynamicClickableEntityDivs'][_0xa9b48a]['font-size']*_0x1fec45+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers'](),ig['game']&&ig['game']['simpleKeyboard']&&ig['game']['simpleKeyboard']['resizeKeyboard']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x5616b5=!0x1,_0x5616b5=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x2bdaa3=this['domHandler']['getElementById']('#orientate'),_0x5e450e=this['domHandler']['getElementById']('#game');
_0x5616b5?(this['domHandler']['show'](_0x2bdaa3),this['domHandler']['hide'](_0x5e450e)):(this['domHandler']['show'](_0x5e450e),this['domHandler']['hide'](_0x2bdaa3));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x188576 in this['adsToResize']){
var _0x412285=ig['domHandler']['getElementById']('#'+_0x188576),_0x2d2028=ig['domHandler']['getElementById']('#'+_0x188576+'-Box'),_0x5020dc=(window['innerWidth']-this['adsToResize'][_0x188576]['box-width'])/0x2+'px',_0xa9e0bb=(window['innerHeight']-this['adsToResize'][_0x188576]['box-height'])/0x2+'px';
_0x412285&&ig['domHandler']['css'](_0x412285,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x2d2028&&ig['domHandler']['css'](_0x2d2028,{
'left':_0x5020dc,'top':_0xa9e0bb
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x39c906){
return _0x39c906['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0xde6498){
return _0xde6498['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x417099){
return _0x417099['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['ontouchmove']=function(_0x35c115){
window['scrollTo'](0x0,0x1),_0x35c115['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2f77c4=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x1a27da='ontouchstart'in document['documentElement'];
if(_0x2f77c4&&_0x1a27da){
var _0x274860=_0x2f77c4=!0x1,_0x4a225f=0x0,_0x49a197=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2f77c4=!0x0);

}catch(_0x167f05){

}try{
if(_0x2f77c4)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x5537be){

}_0x2f77c4=document['head']||document['body'],_0x1a27da=document['createElement']('style'),_0x1a27da['type']='text/css',_0x1a27da['styleSheet']?_0x1a27da['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x1a27da['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x2f77c4['appendChild'](_0x1a27da);
try{
addEventListener('test',null,{
get 'passive'(){
_0x274860=!0x0;

}
});

}catch(_0x13f5e8){

}document['addEventListener']('touchstart',function(_0x573da4){
0x1===_0x573da4['touches']['length']&&(_0x4a225f=_0x573da4['touches'][0x0]['clientY'],_0x49a197=0x0===window['pageYOffset']);

},!!_0x274860&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x2b36d8){
var _0x6279f3;
if(_0x6279f3=_0x49a197){
_0x49a197=!0x1,_0x6279f3=_0x2b36d8['touches'][0x0]['clientY'];
var _0x3d7931=_0x6279f3-_0x4a225f;
_0x6279f3=(_0x4a225f=_0x6279f3,0x0<_0x3d7931);

}if(_0x6279f3)return _0x2b36d8['preventDefault']();

},!!_0x274860&&{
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
},'run':function(_0x12312d,_0x5e3184){
if(this['apiAvailable'][_0x12312d])this['apiAvailable'][_0x12312d](_0x5e3184);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x381b28){
this['debug']&&console['log']('play\x20sound\x20',_0x381b28);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x2bd253){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x2bd253?this['stayMuteFlag']=!0x0:_0x2bd253&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0xc406c0){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0xc406c0?this['stayMuteFlag']=!0x1:_0xc406c0&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x5b7896,_0x7e2c0f){
this['parent'](_0x5b7896,_0x7e2c0f);
for(var _0x344102 in _0x5b7896)this['soundList'][_0x344102]=_0x344102,ig['music']['add'](_0x5b7896[_0x344102]['path']+'.*',_0x344102);
_0x7e2c0f&&_0x7e2c0f['loop']&&(ig['music']['loop']=_0x7e2c0f['loop']);

},'play':function(_0x5bd35a){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x5bd35a?ig['music']['play'](_0x5bd35a):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x17d0ae){
console['log']('impactmusic:',_0x17d0ae),ig['music']['volume']=0x0>_0x17d0ae?0x0:isNaN(_0x17d0ae)?0x1:0x1<_0x17d0ae?0x1:_0x17d0ae;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x5cc2d6){
this['parent'](_0x5cc2d6),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x3762c7){
this['parent'](_0x3762c7),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x4bd6a2,_0xf91f00){
this['parent'](_0x4bd6a2,_0xf91f00);
for(var _0x596065 in _0x4bd6a2){
var _0x2b6857=new ig['Sound'](_0x4bd6a2[_0x596065]['path']+'.*');
this['soundList'][_0x596065]=_0x2b6857;

}
},'play':function(_0x150767){
this['stayMuteFlag']||('object'===typeof _0x150767?(console['log'](_0x150767+'\x20exists'),_0x150767['play']()):'string'===typeof _0x150767&&this['soundList'][_0x150767]['play']());

},'stop':function(_0x27e1f3){
this['parent'](_0x27e1f3),_0x27e1f3['stop']();

},'volume':function(_0x167b32){
ig['soundManager']['volume']=0x0>_0x167b32?0x0:isNaN(_0x167b32)?0x1:0x1<_0x167b32?0x1:_0x167b32;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x4c5af7){
this['parent'](_0x4c5af7),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x5a7d59){
this['parent'](_0x5a7d59),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x2910b4,_0x1cd031){
this['parent'](_0x2910b4,_0x1cd031);
for(var _0x204f4e in _0x2910b4){
var _0x24dff7=_0x2910b4[_0x204f4e]['path'],_0x24dff7=new Howl({
'src':[_0x24dff7+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x24dff7+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x204f4e]=_0x24dff7;

}
},'play':function(_0x537afd){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x537afd?_0x537afd['play']():'string'===typeof _0x537afd&&this['soundList'][_0x537afd]['play']());

},'stop':function(_0x1f1fec){
this['parent'](_0x1f1fec),'object'===typeof _0x1f1fec?_0x1f1fec['stop']():'string'===typeof _0x1f1fec&&this['soundList'][_0x1f1fec]['stop']();

},'volume':function(_0x39176d){
for(var _0x17629f in this['soundList']){
if(0x0>_0x39176d){
this['soundList'][_0x17629f]['volume'](0x0);
break;

}isNaN(_0x39176d)?this['soundList'][_0x17629f]['volume'](0x1):0x1<_0x39176d?this['soundList'][_0x17629f]['volume'](0x1):this['soundList'][_0x17629f]['volume'](_0x39176d);

}
},'getVolume':function(){
for(var _0x338e4e in this['soundList'])return this['soundList'][_0x338e4e]['volume']();

},'mute':function(_0x56cee4){
this['parent'](_0x56cee4),Howler['mute'](!0x0);

},'unmute':function(_0x240c9e){
this['parent'](_0x240c9e),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x11b8e4,_0x1414fb){
this['parent'](_0x11b8e4,_0x1414fb);
for(var _0x5f09af in _0x11b8e4){
var _0x403835=_0x11b8e4[_0x5f09af]['path'],_0x403835=new Howl({
'src':[_0x403835+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x403835+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x5f09af]=_0x403835;

}
},'play':function(_0x45e20e){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x45e20e)this['bgmPlaying']=!0x0,_0x45e20e['play']();
else{
if('string'===typeof _0x45e20e)this['bgmPlaying']=!0x0,this['soundList'][_0x45e20e]['play']();
else for(var _0x1d05bf in this['soundList']){
this['soundList'][_0x1d05bf]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x2e2d05){
this['parent'](_0x2e2d05);
if(this['bgmPlaying']){
for(var _0x4261e3 in this['soundList'])this['soundList'][_0x4261e3]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0xd872c8){
console['log']('howler',_0xd872c8);
for(var _0x41b2b1 in this['soundList']){
if(0x0>_0xd872c8){
this['soundList'][_0x41b2b1]['volume'](0x0);
break;

}isNaN(_0xd872c8)?this['soundList'][_0x41b2b1]['volume'](0x1):0x1<_0xd872c8?this['soundList'][_0x41b2b1]['volume'](0x1):this['soundList'][_0x41b2b1]['volume'](_0xd872c8);

}
},'getVolume':function(){
for(var _0xe9f743 in this['soundList'])return this['soundList'][_0xe9f743]['volume']();

},'mute':function(_0x4d41e2){
this['parent'](_0x4d41e2),Howler['mute'](!0x0);

},'unmute':function(_0x39a563){
this['parent'](_0x39a563),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x405497,_0x117bb0){
this['parent'](_0x405497,_0x117bb0);
for(var _0x42cfc2 in _0x405497){
this['soundList'][_0x42cfc2]=_0x42cfc2;
var _0xd2eb21=_0x405497[_0x42cfc2]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0xd2eb21+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xd2eb21+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x405497[_0x42cfc2]['startMp3'],'end':_0x405497[_0x42cfc2]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x419dcd){
console['log']('jukebox:',_0x419dcd),0x0>=_0x419dcd?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x419dcd)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x419dcd?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x419dcd);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x46337b){
this['parent'](_0x46337b),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x4fc243){
this['parent'](_0x4fc243),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x510b6c){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x57b7bc){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x201e79){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x510b6c));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x510b6c,this['initWebAudio'](_0x510b6c));

},'initWebAudio':function(_0x5a36da){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x4fb737='start',_0xabd23d='stop',_0x501022=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x501022['start']&&(_0x4fb737='noteOn'),this['webaudio']['compatibility']['start']=_0x4fb737,'function'!==typeof _0x501022['stop']&&(_0xabd23d='noteOff'),this['webaudio']['compatibility']['stop']=_0xabd23d;
for(var _0x4fcf19 in _0x5a36da){
this['soundList'][_0x4fcf19]=_0x4fcf19;
var _0xabd23d=_0x5a36da[_0x4fcf19]['path'],_0x4fb737=_0xabd23d+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x57179d=_0xabd23d+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x57179d=_0x4fb737):(_0xabd23d=navigator['userAgent']['toLowerCase'](),-0x1!=_0xabd23d['indexOf']('safari')&&-0x1>=_0xabd23d['indexOf']('chrome')&&(_0x57179d=_0x4fb737),_0xabd23d['indexOf']('win64')&&(_0x57179d=_0x4fb737));
var _0x40c289=new XMLHttpRequest();
_0x40c289['open']('GET',_0x57179d,!0x0),_0x40c289['responseType']='arraybuffer',_0x40c289['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x40c289['response'],function(_0x374870){
this['webaudio']['buffer']=_0x374870,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x57179d+'\x22.');

});

}['bind'](this),_0x40c289['send']();
if(0x4==_0x40c289['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x4d6b8a){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5a36da));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x483885=function(){
var _0x38212f=webaudio['context'],_0x3e2901=_0x38212f['createBuffer'](0x1,0x1,0x5622),_0x14d70a=_0x38212f['createBufferSource']();
_0x14d70a['buffer']=_0x3e2901,_0x14d70a['connect'](_0x38212f['destination']),'undefined'===typeof _0x14d70a['start']?_0x14d70a['noteOn'](0x0):_0x14d70a['start'](0x0),setTimeout(function(){
(_0x14d70a['playbackState']===_0x14d70a['PLAYING_STATE']||_0x14d70a['playbackState']===_0x14d70a['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x483885,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x483885,!0x1);

}
},'initHTML5Audio':function(_0x32663c){
if(this['useHTML5Audio']&&this['audio']){
var _0x51f6a4=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x51f6a4['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x51f6a4['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x51f6a4['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x51f6a4['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x51f6a4['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x51f6a4['canPlayType']('audio/x-m4a;
')||_0x51f6a4['canPlayType']('audio/m4a;
')||_0x51f6a4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x51f6a4['canPlayType']('audio/x-mp4;
')||_0x51f6a4['canPlayType']('audio/mp4;
')||_0x51f6a4['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x51f6a4['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x2bb202 in _0x32663c){
this['soundList'][_0x2bb202]=_0x2bb202;
var _0x55a5b8=_0x32663c[_0x2bb202]['path'],_0x51f6a4=_0x55a5b8+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x55a5b8=_0x55a5b8+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x5eb829=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x5eb829=_0x51f6a4:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x5eb829=_0x55a5b8);
if(_0x5eb829){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x5eb829=_0x55a5b8):(_0x32663c=navigator['userAgent']['toLowerCase'](),-0x1!=_0x32663c['indexOf']('safari')&&-0x1>=_0x32663c['indexOf']('chrome')&&(_0x5eb829=_0x55a5b8)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x5eb829,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x5eb829,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x3f8fcf=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x3f8fcf,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x3f8fcf,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0xcd1188,_0xa077e9){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0xa077e9&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x55fb25='start',_0x231bf5='stop',_0x2e5824=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2e5824['start']&&(_0x55fb25='noteOn'),this['webaudio']['compatibility']['start']=_0x55fb25,'function'!==typeof _0x2e5824['stop']&&(_0x231bf5='noteOff'),this['webaudio']['compatibility']['stop']=_0x231bf5,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x4924f5){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0xcd1188||isNaN(_0xcd1188))_0xcd1188=0x0,this['pausedTime']&&(_0xcd1188=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0xcd1188,this['webaudio']['buffer']['duration']-_0xcd1188),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0xcd1188));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0xcd1188);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x215772=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0xcd1188)&&(_0xcd1188=0x0,this['pausedTime']&&(_0xcd1188=this['pausedTime'])),_0x55fb25=this['_duration']-_0xcd1188,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x2139bc=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x2139bc;

}this['play']();

}['bind'](this),0x3e8*_0x55fb25+this['playDelay']),0x4===_0x215772['readyState']||!_0x215772['readyState']&&navigator['isCocoonJS'])_0x215772['readyState']=0x4,_0x215772['currentTime']=_0xcd1188,_0x215772['muted']=this['muteFlag']||_0x215772['muted'],_0x215772['volume']=this['_volume'],setTimeout(function(){
_0x215772['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x1792a4=function(){
typeof('function'==this['play'])&&(this['play'](),_0x215772['removeEventListener']('canplaythrough',_0x1792a4,!0x1));

}['bind'](this);
_0x215772['addEventListener']('canplaythrough',_0x1792a4,!0x1);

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
var _0x347cc7=this['audio'];
0x4==_0x347cc7['readyState']&&(this['pausedTime']=_0x347cc7['currentTime'],_0x347cc7['currentTime']=0x0,_0x347cc7['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x22c972){
if(isNaN(_0x22c972)||null==_0x22c972)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x22c972,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2acfa8){
this['parent'](_0x2acfa8),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x443126){
this['parent'](_0x443126),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
},'staticSound':{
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
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':0xa2,'startMp3':0x0,'endMp3':0xa2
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

},'muteSFX':function(_0x2126a5){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2126a5);

},'muteBGM':function(_0xd9970c){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0xd9970c);

},'unmuteSFX':function(_0x29f516){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x29f516);

},'unmuteBGM':function(_0x50405e){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x50405e);

},'muteAll':function(_0x4e84a0){
this['muteSFX'](_0x4e84a0),this['muteBGM'](_0x4e84a0);

},'unmuteAll':function(_0x6495c6){
this['unlockWebAudio'](),this['unmuteSFX'](_0x6495c6),this['unmuteBGM'](_0x6495c6);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x8cdcab;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x54e39e=this['bgmPlayer']['jukeboxPlayer'];
if(_0x54e39e){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x8cdcab=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x17fcfc=0.1;
ig['ua']['mobile']&&(_0x17fcfc=0.115,ig['ua']['android']&&(_0x17fcfc=0.45,_0x8cdcab&&(_0x17fcfc=0.3))),_0x54e39e['settings']['spritemap']['music']&&(_0x8cdcab=_0x54e39e['settings']['spritemap']['music']['end']-_0x17fcfc,_0x54e39e['getCurrentTime']()>=_0x8cdcab&&(_0x8cdcab=_0x54e39e['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x54e39e['play'](_0x8cdcab,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x17fcfc)):_0x54e39e['setCurrentTime'](_0x8cdcab)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x8cdcab=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x17fcfc=0.1,ig['ua']['mobile']&&(_0x17fcfc=0.115,ig['ua']['android']&&(_0x17fcfc=0.45,_0x8cdcab&&(_0x17fcfc=0.3))),_0x54e39e=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x54e39e=0.05),ig['music']['currentTrack']&&(_0x8cdcab=ig['music']['currentTrack']['duration']-_0x17fcfc,ig['music']['currentTrack']['currentTime']>=_0x8cdcab&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x54e39e,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x17fcfc)):ig['music']['currentTrack']['currentTime']=_0x54e39e)));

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
var _0x56fe28=null;
return this['browserPrefixes']['forEach'](function(_0x4fd9f2){
if(this['getHiddenPropertyName'](_0x4fd9f2)in document)return _0x56fe28=_0x4fd9f2;

}['bind'](this)),_0x56fe28;

},'getHiddenPropertyName':function(_0x5bbdfd){
return _0x5bbdfd?_0x5bbdfd+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x5753b2){
return(_0x5753b2?_0x5753b2:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x31b6d0){
return _0x31b6d0?_0x31b6d0+'VisibilityState':'visibilityState';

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

},'focus':function(_0x15af33){
window['focus']&&_0x15af33&&window['focus']();

},'handleDelayedEvent':function(_0x5488c2){
if(!this['hasView']()||'pause'===_0x5488c2['type']||'pageHide'===_0x5488c2['type']||'blur'===_0x5488c2['type']||'focusout'===_0x5488c2['type']){
if('blur'===_0x5488c2['type']||'focusout'===_0x5488c2['type']){
if(_0x5488c2['srcElement']&&('INPUT'===_0x5488c2['srcElement']['tagName']||'TEXTAREA'===_0x5488c2['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x5488c2);

}if('focus'===_0x5488c2['type']||'focusin'===_0x5488c2['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x5488c2);

},'startDelayedEventHandler':function(_0x30396f){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x4a39a2){
this['handleDelayedEvent'](_0x4a39a2);

}['bind'](this,_0x30396f),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x30396f):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x1a841b){
this['handleDelayedEvent'](_0x1a841b);

}['bind'](this,_0x30396f),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x30396f):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x447511){
this['handleDelayedEvent'](_0x447511);

}['bind'](this,_0x30396f),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x30396f);

},'onChange':function(_0xa668ff){
this['startDelayedEventHandler'](_0xa668ff);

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

},'isSet':function(_0x461190){
return null!==this['get'](_0x461190);

},'initUnset':function(_0x4a3417,_0x25f473){
null===this['get'](_0x4a3417)&&this['set'](_0x4a3417,_0x25f473);

},'get':function(_0x1244a0){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1244a0));

}catch(_0x3a2bae){
return window['localStorage']['getItem'](_0x1244a0);

}
},'getInt':function(_0x5098e2){
return~~this['get'](_0x5098e2);

},'getFloat':function(_0x468200){
return parseFloat(this['get'](_0x468200));

},'getBool':function(_0x5c3699){
return!!this['get'](_0x5c3699);

},'key':function(_0x19f1be){
return this['isCapable']()?window['localStorage']['key'](_0x19f1be):null;

},'set':function(_0x59c8c0,_0x2812bf){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x59c8c0,JSON['stringify'](_0x2812bf));

}catch(_0x27c7dc){
console['log'](_0x27c7dc);

}
},'setHighest':function(_0x310f44,_0x5d801d){
_0x5d801d>this['getFloat'](_0x310f44)&&this['set'](_0x310f44,_0x5d801d);

},'remove':function(_0x456514){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x456514);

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
for(var _0x5086fd in this['bindings']){
this[_0x5086fd]=_0x5086fd;
for(var _0x12c5b9=0x0;
_0x12c5b9<this['bindings'][_0x5086fd]['length'];
_0x12c5b9++)ig['input']['bind'](this['bindings'][_0x5086fd][_0x12c5b9],_0x5086fd);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x2fd79e=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x2fd79e/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x2fd79e/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x1bec6d in this['bindings']){
this[_0x1bec6d]=_0x1bec6d;
for(var _0x2ebc20=0x0;
_0x2ebc20<this['bindings'][_0x1bec6d]['length'];
_0x2ebc20++)ig['input']['bind'](this['bindings'][_0x1bec6d][_0x2ebc20],_0x1bec6d);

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
var _0x45309e=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x45309e&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x45309e;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x41352d){
return'object'==typeof _0x41352d?_0x41352d['pressed']:0x1==_0x41352d;

},'buttonDown':function(_0x20c99e){
if(_0x20c99e=this['bindings'][_0x20c99e])this['states'][_0x20c99e]=!0x0,this['downLocks'][_0x20c99e]||(this['presses'][_0x20c99e]=!0x0,this['downLocks'][_0x20c99e]=!0x0);

},'buttonUp':function(_0x302726){
if((_0x302726=this['bindings'][_0x302726])&&this['downLocks'][_0x302726]&&!this['upLocks'][_0x302726])this['states'][_0x302726]=!0x1,this['releases'][_0x302726]=!0x0,this['upLocks'][_0x302726]=!0x0;

},'clearPressed':function(){
for(var _0x445161 in this['releases'])this['states'][_0x445161]=!0x1,this['downLocks'][_0x445161]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x1c34f6,_0x1e85cf){
this['bindings'][_0x1c34f6]=_0x1e85cf;

},'unbind':function(_0x8d728c){
this['releases'][this['bindings'][_0x8d728c]]=!0x0,this['bindings'][_0x8d728c]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x455628){
return this['states'][_0x455628];

},'pressed':function(_0xd804a5){
return this['presses'][_0xd804a5];

},'released':function(_0x4f7c8b){
return this['releases'][_0x4f7c8b];

},'clamp':function(_0x3fb58b,_0x32682b,_0x1674a4){
return _0x3fb58b<_0x32682b?_0x32682b:_0x3fb58b>_0x1674a4?_0x1674a4:_0x3fb58b;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x3e8a4f in this['bindings']){
for(var _0x53c07b=!0x1,_0x49f3d3=0x0;
_0x49f3d3<this['list']['length'];
_0x49f3d3++){
var _0x2c920f=this['list'][_0x49f3d3];
if(_0x2c920f&&_0x2c920f['buttons']&&this['buttonPressed'](_0x2c920f['buttons'][_0x3e8a4f])){
_0x53c07b=!0x0;
break;

}
}_0x53c07b?this['buttonDown'](_0x3e8a4f):this['buttonUp'](_0x3e8a4f);

}for(_0x49f3d3=0x0;
_0x49f3d3<this['list']['length'];
_0x49f3d3++)if((_0x2c920f=this['list'][_0x49f3d3])&&_0x2c920f['axes']){
_0x3e8a4f=_0x2c920f['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x53c07b=_0x2c920f['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4cda6c=_0x2c920f['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x2c920f=_0x2c920f['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3e8a4f)?0x0:_0x3e8a4f,this['leftStick']['y']+=isNaN(_0x53c07b)?0x0:_0x53c07b,this['rightStick']['x']+=isNaN(_0x4cda6c)?0x0:_0x4cda6c,this['rightStick']['y']+=isNaN(_0x2c920f)?0x0:_0x2c920f;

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
for(var _0x3f1e73 in this['bindings'])for(var _0x1bd605=0x0;
_0x1bd605<this['bindings'][_0x3f1e73]['length'];
_0x1bd605++)ig['gamepadInput']['bind'](this['bindings'][_0x3f1e73][_0x1bd605],_0x3f1e73);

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
for(var _0x51cfd0=[],_0x5c1c76=0x0;
_0x5c1c76<ig['multitouchInput']['touches']['length'];
_0x5c1c76++){
var _0x4fa1ea=ig['multitouchInput']['touches'][_0x5c1c76];
_0x51cfd0['push']({
'x':_0x4fa1ea['x'],'y':_0x4fa1ea['y']
});

}return _0x51cfd0;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x4da62d){
if(ig['ua']['touchDevice']){
var _0x23827d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x56fbbe=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x23827d=ig['system']['scale']*(_0x23827d/ ig['system']['realWidth']),_0x56fbbe=ig['system']['scale']*(_0x56fbbe/ ig['system']['realHeight']);
if(_0x4da62d['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4da62d['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x3424c4={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3424c4=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x47b526=0x0;
_0x47b526<_0x4da62d['touches']['length'];
_0x47b526++){
var _0x3cfbc6=_0x4da62d['touches'][_0x47b526];
_0x3cfbc6&&this['touches']['push']({
'x':(_0x3cfbc6['clientX']-_0x3424c4['left'])/_0x23827d,'y':(_0x3cfbc6['clientY']-_0x3424c4['top'])/_0x56fbbe
});

}
}else this['windowMove'](_0x4da62d);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x424567){

}
},'touchdown':function(_0x243403){
var _0x428fa9=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1ecab7=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x428fa9=ig['system']['scale']*(_0x428fa9/ ig['system']['realWidth']),_0x1ecab7=ig['system']['scale']*(_0x1ecab7/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x243403);
else{
if(ig['ua']['touchDevice']&&_0x243403['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x243403['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2891cb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2891cb=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2afd8c=0x0;
_0x2afd8c<_0x243403['touches']['length'];
_0x2afd8c++){
var _0x2cf1b6=_0x243403['touches'][_0x2afd8c];
_0x2cf1b6&&this['touches']['push']({
'x':(_0x2cf1b6['clientX']-_0x2891cb['left'])/_0x428fa9,'y':(_0x2cf1b6['clientY']-_0x2891cb['top'])/_0x1ecab7
});

}
}
}
},'touchup':function(_0x3049b8){
var _0x50c167=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x50c167=ig['system']['scale']*(_0x50c167/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x3049b8);
else{
this['lastEventUp']=_0x3049b8;
var _0x50f211={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x50f211=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x3049b8=(_0x3049b8['changedTouches'][0x0]['clientX']-_0x50f211['left'])/_0x50c167;
for(_0x50c167=0x0;
_0x50c167<this['touches']['length'];
_0x50c167++)this['touches'][_0x50c167]['x']>=_0x3049b8-0x28&&this['touches'][_0x50c167]['x']<=_0x3049b8+0x28&&this['touches']['splice'](_0x50c167,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xfab361){

}
},'windowKeyDown':function(_0x37ea0b){
var _0x22f563=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x197e0b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x22f563=ig['system']['scale']*(_0x22f563/ ig['system']['realWidth']),_0x197e0b=ig['system']['scale']*(_0x197e0b/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x5ec568={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5ec568=ig['system']['canvas']['getBoundingClientRect']()),_0x37ea0b=_0x37ea0b['changedTouches']?_0x37ea0b['changedTouches']:[_0x37ea0b];
for(var _0xbb0029=0x0;
_0xbb0029<_0x37ea0b['length'];
++_0xbb0029){
for(var _0x5e01e0=_0x37ea0b[_0xbb0029],_0x55daef='undefined'!=typeof _0x5e01e0['identifier']?_0x5e01e0['identifier']:'undefined'!=typeof _0x5e01e0['pointerId']?_0x5e01e0['pointerId']:0x1,_0x286bab=(_0x5e01e0['clientX']-_0x5ec568['left'])/_0x22f563,_0x5e01e0=(_0x5e01e0['clientY']-_0x5ec568['top'])/_0x197e0b,_0x5a381f=0x0;
_0x5a381f<this['touches']['length'];
++_0x5a381f)this['touches'][_0x5a381f]['identifier']==_0x55daef&&this['touches']['splice'](_0x5a381f,0x1);
this['touches']['push']({
'x':_0x286bab,'y':_0x5e01e0,'identifier':_0x55daef
});

}for(_0x22f563=0x0;
_0x22f563<this['touches']['length'];
_0x22f563++);

}
},'windowKeyUp':function(_0x5f1d91){
_0x5f1d91='undefined'!=typeof _0x5f1d91['identifier']?_0x5f1d91['identifier']:'undefined'!=typeof _0x5f1d91['pointerId']?_0x5f1d91['pointerId']:0x1;
for(var _0x4e5ee3=0x0;
_0x4e5ee3<this['touches']['length'];
++_0x4e5ee3)this['touches'][_0x4e5ee3]['identifier']==_0x5f1d91&&this['touches']['splice'](_0x4e5ee3,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x513c42){

}
},'windowMove':function(_0x40e728){
var _0x1c238e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x55150f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1c238e=ig['system']['scale']*(_0x1c238e/ ig['system']['realWidth']),_0x55150f=ig['system']['scale']*(_0x55150f/ ig['system']['realHeight']),_0x5be1f8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5be1f8=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0xbb32ae='undefined'!=typeof _0x40e728['identifier']?_0x40e728['identifier']:'undefined'!=typeof _0x40e728['pointerId']?_0x40e728['pointerId']:0x1,_0x33dd90=0x0;
_0x33dd90<this['touches']['length'];
++_0x33dd90)if(this['touches'][_0x33dd90]['identifier']==_0xbb32ae){
var _0x21e5f4=(_0x40e728['clientY']-_0x5be1f8['top'])/_0x55150f;
this['touches'][_0x33dd90]['x']=(_0x40e728['clientX']-_0x5be1f8['left'])/_0x1c238e,this['touches'][_0x33dd90]['y']=_0x21e5f4;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x138dc2){

}
},'clear':function(){
for(var _0x99d805=0x0;
_0x99d805<this['released']['length'];
++_0x99d805)this['released'][_0x99d805]&&(this['released']['splice'](_0x99d805,0x1),_0x99d805--);

},'pollMultitouch':function(_0x5bdfd4){
!this['multitouchCapable']&&0x1<_0x5bdfd4&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x4e8f5b,_0x3e599b){
for(var _0x330440=0x0;
_0x330440<_0x3e599b['length'];
_0x330440++)for(var _0xf410f2=0x0;
_0xf410f2<_0x4e8f5b['length'];
_0xf410f2++)_0x4e8f5b[_0xf410f2]['identifier']===_0x3e599b[_0x330440]['identifier']&&(_0x4e8f5b['splice'](_0xf410f2,0x1),_0xf410f2--);

},'updateSizeProperties':function(){
var _0x15f819=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x19f586=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x15f819/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x19f586/ ig['system']['realHeight']);

},'upgrade':function(_0x547617,_0x212843,_0x1a9a1c){
var _0x2be28f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2be28f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x334e53=(_0x1a9a1c['clientX']-_0x2be28f['left'])/this['scaleX'],_0x2be28f=(_0x1a9a1c['clientY']-_0x2be28f['top'])/this['scaleY'],_0x5e41a6=0x0;
_0x5e41a6<_0x547617['length'];
_0x5e41a6++)if(void 0x0!==typeof _0x547617[_0x5e41a6]['identifier']&&void 0x0!==typeof _0x1a9a1c['identifier']&&_0x1a9a1c['identifier']===_0x547617[_0x5e41a6]['identifier']){
_0x547617['splice'](_0x5e41a6,0x1),_0x212843['push']({
'identifier':_0x1a9a1c['identifier'],'x':_0x334e53,'y':_0x2be28f
});
break;

}
},'updateArray':function(_0x513563,_0x5d5622){
var _0x1a71a6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1a71a6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5260b3=(_0x5d5622['clientX']-_0x1a71a6['left'])/this['scaleX'],_0x1a71a6=(_0x5d5622['clientY']-_0x1a71a6['top'])/this['scaleY'],_0x392981=0x0;
_0x392981<_0x513563['length'];
_0x392981++)if(void 0x0!==typeof _0x513563[_0x392981]['identifier']&&void 0x0!==typeof _0x5d5622['identifier']&&_0x5d5622['identifier']===_0x513563[_0x392981]['identifier']){
_0x513563[_0x392981]['x']=_0x5260b3,_0x513563[_0x392981]['y']=_0x1a71a6;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x2f7e9a,_0x213977){
null===this['get'](_0x2f7e9a)&&this['set'](_0x2f7e9a,_0x213977);

},'set':function(_0x1c1ebd,_0xdfd8ab){
this['tempData'][_0x1c1ebd]=JSON['stringify'](_0xdfd8ab);

},'setHighest':function(_0x2608d5,_0x2b2d93){
_0x2b2d93>this['getFloat'](_0x2608d5)&&this['set'](_0x2608d5,_0x2b2d93);

},'get':function(_0x4542e6){
return'undefined'==typeof this['tempData'][_0x4542e6]?null:JSON['parse'](this['tempData'][_0x4542e6]);

},'getInt':function(_0x5a893c){
return~~this['get'](_0x5a893c);

},'getFloat':function(_0x55f5d1){
return parseFloat(this['get'](_0x55f5d1));

},'getBool':function(_0x4acb45){
return!!this['get'](_0x4acb45);

},'isSet':function(_0x2b673a){
return null!==this['get'](_0x2b673a);

},'remove':function(_0x940f28){
delete this['tempData'][_0x940f28];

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

}catch(_0x48bd4e){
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

},'press':function(_0x32c5fe){
return ig['input']['pressed'](_0x32c5fe)||this['gamepad']&&this['gamepad']['press'](_0x32c5fe)?!0x0:!0x1;

},'held':function(_0x562214){
return ig['input']['state'](_0x562214)||this['gamepad']&&this['gamepad']['state'](_0x562214)?!0x0:!0x1;

},'release':function(_0x5ca599){
return ig['input']['released'](_0x5ca599)||this['gamepad']&&this['gamepad']['released'](_0x5ca599)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4812f1,_0x1f24c7,_0x6a1d50,_0x27e165,_0xaa3155){
return _0x4812f1['x']>_0x1f24c7+_0x27e165||_0x4812f1['x']<_0x1f24c7||_0x4812f1['y']>_0x6a1d50+_0xaa3155||_0x4812f1['y']<_0x6a1d50?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x5ab6c1){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x500e92){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x500e92):null;

},'storageGet':function(_0x2d0e32){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x2d0e32):null;

},'storageSet':function(_0x36b7b0,_0x55706e){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x36b7b0,_0x55706e):null;

},'assert':function(_0x3f7c41,_0x38372f,_0x2316c5){
if(_0x38372f!==_0x2316c5)throw'actualValue:'+_0x38372f+'\x20not\x20equal\x20to\x20testValue:'+_0x2316c5+'\x20at\x20'+_0x3f7c41;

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
var _0x205231=this['storage']['get'](this['storageName']);
if(null===_0x205231||'undefined'===typeof _0x205231)_0x205231=this['initData']();
for(var _0x5c9a65 in _0x205231)this['sessionData'][_0x5c9a65]=_0x205231[_0x5c9a65];
this['storage']['set'](this['storageName'],_0x205231);

},ig['Game']['prototype']['saveAll']=function(){
var _0x326843=this['storage']['get'](this['storageName']),_0x84c779;
for(_0x84c779 in _0x326843)_0x326843[_0x84c779]=this['sessionData'][_0x84c779];
this['storage']['set'](this['storageName'],_0x326843);

},ig['Game']['prototype']['load']=function(_0x47937b){
return this['storage']['get'](this['storageName'])[_0x47937b];

},ig['Game']['prototype']['save']=function(_0x531f91,_0x3d62e1){
var _0x3191cd=this['storage']['get'](this['storageName']);
_0x3191cd[_0x531f91]=_0x3d62e1,this['storage']['set'](this['storageName'],_0x3191cd);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','title':new ig['Image']('media/graphics/game/title.png'),'loadingBar':new ig['Image']('media/graphics/game/loading-bar.png'),'loadingBackground':new ig['Image']('media/graphics/game/loading-background.png'),'init':function(_0x47e286,_0x5f168e){
this['parent'](_0x47e286,_0x5f168e),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x4bd459){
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

}catch(_0xdf6af0){
console['log'](_0xdf6af0);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x4bd459&&_0x4bd459();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#f4f4f9',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['title']['draw'](0.5*(ig['system']['width']-this['title']['width']),0.5*(ig['system']['height']-this['title']['height'])-0xfa),this['loadingBackground']['draw'](0.5*(ig['system']['width']-this['loadingBackground']['width']),0.5*(ig['system']['height']-this['loadingBackground']['height'])+0x154),this['loadingBar']['draw'](0.5*(ig['system']['width']-this['loadingBar']['width']),0.5*(ig['system']['height']-this['loadingBar']['height'])+0x154,0x0,0x0,this['loadingBar']['width']*this['_drawStatus'],this['loadingBar']['height']),ig['system']['context']['fillStyle']='#171741',ig['system']['context']['font']='62px\x20poppins-medium',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Splash']['Loading'],0.5*ig['system']['width'],0.5*ig['system']['height']+0x113),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x2a7785=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x2a7785['save'](),_0x2a7785['textBaseline']='bottom',_0x2a7785['textAlign']='left',_0x2a7785['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x2a7785['fillStyle']=fillStyle||'#ffffff',_0x2a7785['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x2a7785['restore']();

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
},'portraitScaling':!0x1,'maxPortraitScale':0x2,'init':function(_0x5d234e,_0x42e0e5,_0x41a4b6){
this['parent'](_0x5d234e,_0x42e0e5,_0x41a4b6),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x4103e8=ig['system']['context'];
_0x4103e8['save'](),_0x4103e8['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x4103e8['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0),_0x4103e8['restore']();

},'setScale':function(_0x4f1c39,_0x5a945c){
var _0x2aadf4=this['size']['x'],_0x254afa=this['size']['y'];
this['scale']['x']=_0x4f1c39||this['scale']['x'],this['scale']['y']=_0x5a945c||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
if(this['portraitScaling']){
var _0x47c360=Math['min'](ig['game']['portraitEntityScale'],this['maxPortraitScale']);
this['_scale']['x']*=_0x47c360,this['_scale']['y']*=_0x47c360;

}this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x2aadf4-this['size']['x'])/0x2,this['pos']['y']+=(_0x254afa-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x379d54){
for(var _0x33097f=0x0;
_0x33097f<this['length'];
++_0x33097f)if(this[_0x33097f]===_0x379d54)return _0x33097f;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x16a08b=[],_0x5a789a=0x0;
_0x5a789a<this['tweens']['length'];
_0x5a789a++)this['tweens'][_0x5a789a]['update'](),this['tweens'][_0x5a789a]['complete']||_0x16a08b['push'](this['tweens'][_0x5a789a]);
this['tweens']=_0x16a08b;

}
},ig['Entity']['prototype']['tween']=function(_0x467a6c,_0x2c7cfc,_0x13b437){
return _0x467a6c=new ig['Tween'](this,_0x467a6c,_0x2c7cfc,_0x13b437),this['tweens']['push'](_0x467a6c),_0x467a6c;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x3743bc=0x0;
_0x3743bc<this['tweens']['length'];
_0x3743bc++)this['tweens'][_0x3743bc]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x11758f=0x0;
_0x11758f<this['tweens']['length'];
_0x11758f++)this['tweens'][_0x11758f]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x2cfb64){
for(var _0x4266e2=0x0;
_0x4266e2<this['tweens']['length'];
_0x4266e2++)this['tweens'][_0x4266e2]['stop'](_0x2cfb64);

},ig['Tween']=function(_0x49e28f,_0x59c89c,_0x1face0,_0x5a35da){
var _0x3a3789={

},_0x45fa8c={

},_0x54f582={

},_0x1bcc7c=0x0,_0x1fe97f=!0x1,_0x18eaa2=!0x1,_0x5ec4b8=!0x1;
this['duration']=_0x1face0,this['paused']=this['complete']=this['onUpdate']=this['onStartCalled']=this['onStart']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x5a35da),this['loopNum']=this['loopCount'],this['chain']=function(_0x2e79cb){
_0x5ec4b8=_0x2e79cb;

},this['initEnd']=function(_0x5d8b4c,_0x1702db,_0x64c37d){
if('object'!==typeof _0x1702db[_0x5d8b4c])_0x64c37d[_0x5d8b4c]=_0x1702db[_0x5d8b4c];
else{
for(subprop in _0x1702db[_0x5d8b4c])_0x64c37d[_0x5d8b4c]||(_0x64c37d[_0x5d8b4c]={

}),this['initEnd'](subprop,_0x1702db[_0x5d8b4c],_0x64c37d[_0x5d8b4c]);

}
},this['initStart']=function(_0x9ce65d,_0x4c218a,_0x48b05a,_0x2b4619){
if('object'!==typeof _0x48b05a[_0x9ce65d])'undefined'!==typeof _0x4c218a[_0x9ce65d]&&(_0x2b4619[_0x9ce65d]=_0x48b05a[_0x9ce65d]);
else{
for(subprop in _0x48b05a[_0x9ce65d])_0x2b4619[_0x9ce65d]||(_0x2b4619[_0x9ce65d]={

}),'undefined'!==typeof _0x4c218a[_0x9ce65d]&&this['initStart'](subprop,_0x4c218a[_0x9ce65d],_0x48b05a[_0x9ce65d],_0x2b4619[_0x9ce65d]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x1bcc7c=0x0,-0x1==_0x49e28f['tweens']['indexOf'](this)&&_0x49e28f['tweens']['push'](this),_0x18eaa2=!0x0,_0x1fe97f=new ig['Timer']();
for(var _0x37ca0a in _0x59c89c)this['initEnd'](_0x37ca0a,_0x59c89c,_0x45fa8c);
for(_0x37ca0a in _0x45fa8c)this['initStart'](_0x37ca0a,_0x45fa8c,_0x49e28f,_0x3a3789),this['initDelta'](_0x37ca0a,_0x54f582,_0x49e28f,_0x45fa8c);

},this['initDelta']=function(_0x5d9948,_0x2e8921,_0x261214,_0x48548a){
if('object'!==typeof _0x48548a[_0x5d9948])_0x2e8921[_0x5d9948]=_0x48548a[_0x5d9948]-_0x261214[_0x5d9948];
else{
for(subprop in _0x48548a[_0x5d9948])_0x2e8921[_0x5d9948]||(_0x2e8921[_0x5d9948]={

}),this['initDelta'](subprop,_0x2e8921[_0x5d9948],_0x261214[_0x5d9948],_0x48548a[_0x5d9948]);

}
},this['propUpdate']=function(_0x1fe810,_0x194e48,_0x3b13bb,_0x1574f2,_0x3d181f){
if('object'!==typeof _0x3b13bb[_0x1fe810])_0x194e48[_0x1fe810]='undefined'!=typeof _0x3b13bb[_0x1fe810]?_0x3b13bb[_0x1fe810]+_0x1574f2[_0x1fe810]*_0x3d181f:_0x194e48[_0x1fe810];
else{
for(subprop in _0x3b13bb[_0x1fe810])this['propUpdate'](subprop,_0x194e48[_0x1fe810],_0x3b13bb[_0x1fe810],_0x1574f2[_0x1fe810],_0x3d181f);

}
},this['propSet']=function(_0x19ca5d,_0x3299a7,_0x101179){
if('object'!==typeof _0x3299a7[_0x19ca5d])_0x101179[_0x19ca5d]=_0x3299a7[_0x19ca5d];
else{
for(subprop in _0x3299a7[_0x19ca5d])_0x101179[_0x19ca5d]||(_0x101179[_0x19ca5d]={

}),this['propSet'](subprop,_0x3299a7[_0x19ca5d],_0x101179[_0x19ca5d]);

}
},this['update']=function(){
if(!_0x18eaa2)return!0x1;
if(this['delay']){
if(_0x1fe97f['delta']()<this['delay'])return;
this['delay']=0x0,_0x1fe97f['reset']();

}if(this['paused']||this['complete'])return!0x1;
this['onStart']&&!this['onStartCalled']&&(this['onStartCalled']=!0x0,this['onStart']());
var _0x59755c=0x0<this['duration']?(_0x1fe97f['delta']()+_0x1bcc7c)/this['duration']:0x1,_0x59755c=0x1<_0x59755c?0x1:_0x59755c,_0x1d172b=this['easing'](_0x59755c);
for(property in _0x54f582)this['propUpdate'](property,_0x49e28f,_0x3a3789,_0x54f582,_0x1d172b);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x59755c){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x5ec4b8&&_0x5ec4b8['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x3a3789)this['propSet'](property,_0x3a3789,_0x49e28f);
_0x1bcc7c=0x0,_0x1fe97f['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x59755c={

},_0x1d172b={

},ig['merge'](_0x59755c,_0x45fa8c),ig['merge'](_0x1d172b,_0x3a3789),ig['merge'](_0x3a3789,_0x59755c),ig['merge'](_0x45fa8c,_0x1d172b);
for(property in _0x45fa8c)this['initDelta'](property,_0x54f582,_0x49e28f,_0x45fa8c);
_0x1bcc7c=0x0,_0x1fe97f['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x1fe97f&&_0x1fe97f['delta']&&(_0x1bcc7c+=_0x1fe97f['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x1fe97f&&_0x1fe97f['reset']&&_0x1fe97f['reset']();

},this['stop']=function(_0x123296){
_0x123296&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1bcc7c+=_0x1face0,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x322979){
return _0x322979;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0xae98d6){
return _0xae98d6*_0xae98d6;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0xb07a51){
return-_0xb07a51*(_0xb07a51-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2d8f24){
return 0x1>(_0x2d8f24*=0x2)?0.5*_0x2d8f24*_0x2d8f24:-0.5*(--_0x2d8f24*(_0x2d8f24-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x52cc7a){
return _0x52cc7a*_0x52cc7a*_0x52cc7a;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x30066f){
return--_0x30066f*_0x30066f*_0x30066f+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x27bd4b){
return 0x1>(_0x27bd4b*=0x2)?0.5*_0x27bd4b*_0x27bd4b*_0x27bd4b:0.5*((_0x27bd4b-=0x2)*_0x27bd4b*_0x27bd4b+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x4678a4){
return _0x4678a4*_0x4678a4*_0x4678a4*_0x4678a4;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x414bc3){
return-(--_0x414bc3*_0x414bc3*_0x414bc3*_0x414bc3-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x554501){
return 0x1>(_0x554501*=0x2)?0.5*_0x554501*_0x554501*_0x554501*_0x554501:-0.5*((_0x554501-=0x2)*_0x554501*_0x554501*_0x554501-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x162306){
return _0x162306*_0x162306*_0x162306*_0x162306*_0x162306;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0xb05523){
return(_0xb05523-=0x1)*_0xb05523*_0xb05523*_0xb05523*_0xb05523+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x36d528){
return 0x1>(_0x36d528*=0x2)?0.5*_0x36d528*_0x36d528*_0x36d528*_0x36d528*_0x36d528:0.5*((_0x36d528-=0x2)*_0x36d528*_0x36d528*_0x36d528*_0x36d528+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x3769de){
return-Math['cos'](_0x3769de*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x3c94fd){
return Math['sin'](_0x3c94fd*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x4328d6){
return-0.5*(Math['cos'](Math['PI']*_0x4328d6)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x29d8de){
return 0x0==_0x29d8de?0x0:Math['pow'](0x2,0xa*(_0x29d8de-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x20d222){
return 0x1==_0x20d222?0x1:-Math['pow'](0x2,-0xa*_0x20d222)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0xa167a8){
return 0x0==_0xa167a8?0x0:0x1==_0xa167a8?0x1:0x1>(_0xa167a8*=0x2)?0.5*Math['pow'](0x2,0xa*(_0xa167a8-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0xa167a8-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x5ad996){
return-(Math['sqrt'](0x1-_0x5ad996*_0x5ad996)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x2a40d5){
return Math['sqrt'](0x1- --_0x2a40d5*_0x2a40d5);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x418587){
return 0x1>(_0x418587/=0.5)?-0.5*(Math['sqrt'](0x1-_0x418587*_0x418587)-0x1):0.5*(Math['sqrt'](0x1-(_0x418587-=0x2)*_0x418587)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x2e09a3){
var _0x4e330e,_0x4a0d7f=0.1,_0x20f0d4=0.4;
if(0x0==_0x2e09a3)return 0x0;
if(0x1==_0x2e09a3)return 0x1;
return _0x20f0d4||(_0x20f0d4=0.3),!_0x4a0d7f||0x1>_0x4a0d7f?(_0x4a0d7f=0x1,_0x4e330e=_0x20f0d4/0x4):_0x4e330e=_0x20f0d4/(0x2*Math['PI'])*Math['asin'](0x1/_0x4a0d7f),-(_0x4a0d7f*Math['pow'](0x2,0xa*(_0x2e09a3-=0x1))*Math['sin'](0x2*(_0x2e09a3-_0x4e330e)*Math['PI']/_0x20f0d4));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x3e1e02){
var _0x3bda66,_0x31f88f=0.1,_0x1e3ec7=0.4;
if(0x0==_0x3e1e02)return 0x0;
if(0x1==_0x3e1e02)return 0x1;
return _0x1e3ec7||(_0x1e3ec7=0.3),!_0x31f88f||0x1>_0x31f88f?(_0x31f88f=0x1,_0x3bda66=_0x1e3ec7/0x4):_0x3bda66=_0x1e3ec7/(0x2*Math['PI'])*Math['asin'](0x1/_0x31f88f),_0x31f88f*Math['pow'](0x2,-0xa*_0x3e1e02)*Math['sin'](0x2*(_0x3e1e02-_0x3bda66)*Math['PI']/_0x1e3ec7)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x5d85b1){
var _0x194412,_0x43c199=0.1,_0x4d2fa4=0.4;
if(0x0==_0x5d85b1)return 0x0;
if(0x1==_0x5d85b1)return 0x1;
return _0x4d2fa4||(_0x4d2fa4=0.3),!_0x43c199||0x1>_0x43c199?(_0x43c199=0x1,_0x194412=_0x4d2fa4/0x4):_0x194412=_0x4d2fa4/(0x2*Math['PI'])*Math['asin'](0x1/_0x43c199),0x1>(_0x5d85b1*=0x2)?-0.5*_0x43c199*Math['pow'](0x2,0xa*(_0x5d85b1-=0x1))*Math['sin'](0x2*(_0x5d85b1-_0x194412)*Math['PI']/_0x4d2fa4):0.5*_0x43c199*Math['pow'](0x2,-0xa*(_0x5d85b1-=0x1))*Math['sin'](0x2*(_0x5d85b1-_0x194412)*Math['PI']/_0x4d2fa4)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0xc8477c){
return _0xc8477c*_0xc8477c*(2.70158*_0xc8477c-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x482dc8){
return(_0x482dc8-=0x1)*_0x482dc8*(2.70158*_0x482dc8+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x16997a){
return 0x1>(_0x16997a*=0x2)?0.5*_0x16997a*_0x16997a*(3.5949095*_0x16997a-2.5949095):0.5*((_0x16997a-=0x2)*_0x16997a*(3.5949095*_0x16997a+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x395052){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x395052);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x29ca97){
return(_0x29ca97/=0x1)<0x1/2.75?7.5625*_0x29ca97*_0x29ca97:_0x29ca97<0x2/2.75?7.5625*(_0x29ca97-=1.5/2.75)*_0x29ca97+0.75:_0x29ca97<2.5/2.75?7.5625*(_0x29ca97-=2.25/2.75)*_0x29ca97+0.9375:7.5625*(_0x29ca97-=2.625/2.75)*_0x29ca97+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x2b9ad2){
return 0.5>_0x2b9ad2?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x2b9ad2):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x2b9ad2-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x455186,_0x324ecf){
var _0x17b05d=_0x455186['length']-0x1,_0x257d13=_0x17b05d*_0x324ecf,_0x3ec35c=Math['floor'](_0x257d13),_0x4a46a1=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x324ecf?_0x4a46a1(_0x455186[0x0],_0x455186[0x1],_0x257d13):0x1<_0x324ecf?_0x4a46a1(_0x455186[_0x17b05d],_0x455186[_0x17b05d-0x1],_0x17b05d-_0x257d13):_0x4a46a1(_0x455186[_0x3ec35c],_0x455186[_0x3ec35c+0x1>_0x17b05d?_0x17b05d:_0x3ec35c+0x1],_0x257d13-_0x3ec35c);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x18fad6){
this['standing']=!0x1,_0x18fad6['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x18fad6['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x18fad6['collision']['slope']){
var _0x36b460=_0x18fad6['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1411b7=this['vel']['x']*_0x36b460['nx']+this['vel']['y']*_0x36b460['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x36b460['nx']*_0x1411b7)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x36b460['ny']*_0x1411b7)*this['bounciness'];

}else _0x1411b7=(this['vel']['x']*_0x36b460['x']+this['vel']['y']*_0x36b460['y'])/(_0x36b460['x']*_0x36b460['x']+_0x36b460['y']*_0x36b460['y']),this['vel']['x']=_0x36b460['x']*_0x1411b7,this['vel']['y']=_0x36b460['y']*_0x1411b7,_0x36b460=Math['atan2'](_0x36b460['x'],_0x36b460['y']),_0x36b460>this['slopeStanding']['min']&&_0x36b460<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x18fad6['pos']['x'],this['pos']['y']=_0x18fad6['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x386af3){
for(var _0x4d25bf=0x0;
_0x4d25bf<this['length'];
++_0x4d25bf)if(this[_0x4d25bf]===_0x386af3)return _0x4d25bf;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x3989de){
this['_tweens']['push'](_0x3989de);

},'remove':function(_0x51521a){
_0x51521a=this['_tweens']['indexOf'](_0x51521a),-0x1!==_0x51521a&&this['_tweens']['splice'](_0x51521a,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x25ade0=0x0,_0xce69c4=null;
_0x25ade0<this['_tweens']['length'];
)_0xce69c4=this['_tweens'][_0x25ade0],_0xce69c4['_isPlaying']&&(this['_systemPausedTweens']['push'](_0xce69c4),_0xce69c4['pause']()),_0x25ade0++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x502de0=0x0;
_0x502de0<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x502de0]['resume'](),_0x502de0++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x1ac01e,_0x38bdad){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x310840=0x0;
for(_0x1ac01e=void 0x0!==_0x1ac01e?_0x1ac01e:ig['game']['tweens']['now']();
_0x310840<this['_tweens']['length'];
)this['_tweens'][_0x310840]['update'](_0x1ac01e)||_0x38bdad?_0x310840++:this['_tweens']['splice'](_0x310840,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x43e806){
this['_object']=_0x43e806;

},'to':function(_0x57a80c,_0x4db66d){
return this['_valuesEnd']=_0x57a80c,void 0x0!==_0x4db66d&&(this['_duration']=_0x4db66d),this;

},'start':function(_0x47c65b){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x47c65b?_0x47c65b:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x171e78 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x171e78]instanceof Array){
if(0x0===this['_valuesEnd'][_0x171e78]['length'])continue;
this['_valuesEnd'][_0x171e78]=[this['_object'][_0x171e78]]['concat'](this['_valuesEnd'][_0x171e78]);

}void 0x0!==this['_object'][_0x171e78]&&(this['_valuesStart'][_0x171e78]=this['_object'][_0x171e78],!0x1===this['_valuesStart'][_0x171e78]instanceof Array&&(this['_valuesStart'][_0x171e78]*=0x1),this['_valuesStartRepeat'][_0x171e78]=this['_valuesStart'][_0x171e78]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x7936b=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x7936b,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x291ab1=0x0,_0x4b5755=this['_chainedTweens']['length'];
_0x291ab1<_0x4b5755;
_0x291ab1++)this['_chainedTweens'][_0x291ab1]['stop']();

},'delay':function(_0x3911ef){
return this['_delayTime']=_0x3911ef,this;

},'repeat':function(_0x4439cf){
return this['_repeat']=_0x4439cf,this;

},'repeatDelay':function(_0x3be6d2){
return this['_repeatDelayTime']=_0x3be6d2,this;

},'yoyo':function(_0x342856){
return this['_yoyo']=_0x342856,this;

},'easing':function(_0x4773c1){
return this['_easingFunction']=_0x4773c1,this;

},'interpolation':function(_0x5e5631){
return this['_interpolationFunction']=_0x5e5631,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x56b3d1){
return this['_onStartCallback']=_0x56b3d1,this;

},'onUpdate':function(_0x50f6d5){
return this['_onUpdateCallback']=_0x50f6d5,this;

},'onComplete':function(_0x3230ea){
return this['_onCompleteCallback']=_0x3230ea,this;

},'onStop':function(_0x1bad9b){
return this['_onStopCallback']=_0x1bad9b,this;

},'onPause':function(_0x2a72c8){
return this['_onPauseCallback']=_0x2a72c8,this;

},'onResume':function(_0x304b6e){
return this['_onResumeCallback']=_0x304b6e,this;

},'update':function(_0x2737ae){
var _0x3adaeb,_0x3da410,_0xefa9ef;
if(_0x2737ae<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x3da410=(_0x2737ae-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x3da410=0x1<_0x3da410?0x1:_0x3da410,_0xefa9ef=this['_easingFunction'](_0x3da410);
for(_0x3adaeb in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x3adaeb]){
var _0x35f3d0=this['_valuesStart'][_0x3adaeb]||0x0,_0x1c777b=this['_valuesEnd'][_0x3adaeb];
_0x1c777b instanceof Array?this['_object'][_0x3adaeb]=this['_interpolationFunction'](_0x1c777b,_0xefa9ef):('string'===typeof _0x1c777b&&(_0x1c777b='+'===_0x1c777b['charAt'](0x0)||'-'===_0x1c777b['charAt'](0x0)?_0x35f3d0+parseFloat(_0x1c777b):parseFloat(_0x1c777b)),'number'===typeof _0x1c777b&&(this['_object'][_0x3adaeb]=_0x35f3d0+(_0x1c777b-_0x35f3d0)*_0xefa9ef));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0xefa9ef);
if(0x1===_0x3da410){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x3adaeb in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x3adaeb]&&(this['_valuesStartRepeat'][_0x3adaeb]=_valuesStartRepeat[_0x3adaeb]+parseFloat(_valuesEnd[_0x3adaeb])),this['_yoyo']&&(_0x3da410=this['_valuesStartRepeat'][_0x3adaeb],this['_valuesStartRepeat'][_0x3adaeb]=this['_valuesEnd'][_0x3adaeb],this['_valuesEnd'][_0x3adaeb]=_0x3da410),this['_valuesStart'][_0x3adaeb]=this['_valuesStartRepeat'][_0x3adaeb];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x2737ae+this['_repeatDelayTime']:_0x2737ae+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x2737ae=0x0;
for(_0x3adaeb=this['_chainedTweens']['length'];
_0x2737ae<_0x3adaeb;
_0x2737ae++)this['_chainedTweens'][_0x2737ae]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x4aea0a=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x5748ed,_0x3e7f1c){
var _0x22bcf8=_0x5748ed['length']-0x1,_0x33e3d4=_0x22bcf8*_0x3e7f1c,_0x1895b8=Math['floor'](_0x33e3d4),_0x43a88c=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x3e7f1c?_0x43a88c(_0x5748ed[0x0],_0x5748ed[0x1],_0x33e3d4):0x1<_0x3e7f1c?_0x43a88c(_0x5748ed[_0x22bcf8],_0x5748ed[_0x22bcf8-0x1],_0x22bcf8-_0x33e3d4):_0x43a88c(_0x5748ed[_0x1895b8],_0x5748ed[_0x1895b8+0x1>_0x22bcf8?_0x22bcf8:_0x1895b8+0x1],_0x33e3d4-_0x1895b8);

},'Bezier':function(_0x5eeeb1,_0x139f73){
for(var _0x3a1717=0x0,_0x3f461c=_0x5eeeb1['length']-0x1,_0x290935=Math['pow'],_0x401c4c=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x32ca6b=0x0;
_0x32ca6b<=_0x3f461c;
_0x32ca6b++)_0x3a1717+=_0x290935(0x1-_0x139f73,_0x3f461c-_0x32ca6b)*_0x290935(_0x139f73,_0x32ca6b)*_0x5eeeb1[_0x32ca6b]*_0x401c4c(_0x3f461c,_0x32ca6b);
return _0x3a1717;

},'CatmullRom':function(_0x1fc1f4,_0x18d7e0){
var _0x57b00f=_0x1fc1f4['length']-0x1,_0x3c0599=_0x57b00f*_0x18d7e0,_0x536ff5=Math['floor'](_0x3c0599),_0x1afcf9=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x1fc1f4[0x0]===_0x1fc1f4[_0x57b00f]?(0x0>_0x18d7e0&&(_0x536ff5=Math['floor'](_0x3c0599=_0x57b00f*(0x1+_0x18d7e0))),_0x1afcf9(_0x1fc1f4[(_0x536ff5-0x1+_0x57b00f)%_0x57b00f],_0x1fc1f4[_0x536ff5],_0x1fc1f4[(_0x536ff5+0x1)%_0x57b00f],_0x1fc1f4[(_0x536ff5+0x2)%_0x57b00f],_0x3c0599-_0x536ff5)):0x0>_0x18d7e0?_0x1fc1f4[0x0]-(_0x1afcf9(_0x1fc1f4[0x0],_0x1fc1f4[0x0],_0x1fc1f4[0x1],_0x1fc1f4[0x1],-_0x3c0599)-_0x1fc1f4[0x0]):0x1<_0x18d7e0?_0x1fc1f4[_0x57b00f]-(_0x1afcf9(_0x1fc1f4[_0x57b00f],_0x1fc1f4[_0x57b00f],_0x1fc1f4[_0x57b00f-0x1],_0x1fc1f4[_0x57b00f-0x1],_0x3c0599-_0x57b00f)-_0x1fc1f4[_0x57b00f]):_0x1afcf9(_0x1fc1f4[_0x536ff5?_0x536ff5-0x1:0x0],_0x1fc1f4[_0x536ff5],_0x1fc1f4[_0x57b00f<_0x536ff5+0x1?_0x57b00f:_0x536ff5+0x1],_0x1fc1f4[_0x57b00f<_0x536ff5+0x2?_0x57b00f:_0x536ff5+0x2],_0x3c0599-_0x536ff5);

},'Utils':{
'Linear':function(_0x459ee3,_0xb0c8c1,_0x19fcde){
return(_0xb0c8c1-_0x459ee3)*_0x19fcde+_0x459ee3;

},'Bernstein':function(_0xeba146,_0x33e6cc){
var _0x5e9f20=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x5e9f20(_0xeba146)/_0x5e9f20(_0x33e6cc)/_0x5e9f20(_0xeba146-_0x33e6cc);

},'Factorial':function(_0x40b658){
var _0x9af933=0x1;
if(_0x4aea0a[_0x40b658])return _0x4aea0a[_0x40b658];
for(var _0x5444a9=_0x40b658;
0x1<_0x5444a9;
_0x5444a9--)_0x9af933*=_0x5444a9;
return _0x4aea0a[_0x40b658]=_0x9af933;

},'CatmullRom':function(_0x560f49,_0x3fe098,_0x468b12,_0x290bab,_0x37dcf5){
_0x560f49=0.5*(_0x468b12-_0x560f49),_0x290bab=0.5*(_0x290bab-_0x3fe098);
var _0x5a3fda=_0x37dcf5*_0x37dcf5;
return(0x2*_0x3fe098-0x2*_0x468b12+_0x560f49+_0x290bab)*_0x37dcf5*_0x5a3fda+(-0x3*_0x3fe098+0x3*_0x468b12-0x2*_0x560f49-_0x290bab)*_0x5a3fda+_0x560f49*_0x37dcf5+_0x3fe098;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x4d0f96=getQueryVariable('webview');
if(_0x4d0f96)switch(_0x4d0f96){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x4d0f96=getQueryVariable('debug'))switch(_0x4d0f96){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x418881,_0x4c6173){
this['game']=_0x418881,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x4c6173);

},'loadLevel':function(_0x230b2e){
for(var _0x31ae80 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x4921c4=ig['domHandler']['getElementById']('#'+_0x31ae80);
ig['domHandler']['hide'](_0x4921c4);

}return this['currentLevel']=_0x230b2e,this['game']['loadLevel'](this['levels'][_0x230b2e]),!0x0;

},'loadLevelWithoutEntities':function(_0x28d46d){
return this['currentLevel']=_0x28d46d,this['game']['loadLevelWithoutEntities'](this['levels'][_0x28d46d]),!0x0;

},'append':function(_0x5e7a5e){
return newLevels=[],'object'===typeof _0x5e7a5e?(_0x5e7a5e['constructor']===[]['constructor']?newLevels=_0x5e7a5e:newLevels[0x0]=_0x5e7a5e,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x159756){
var _0x4381fc=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x159756&&(_0x4381fc=i);
return 0x0<=_0x4381fc?this['loadLevel'](_0x4381fc):!0x1;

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

},'isSet':function(_0x1eb584){
return null!==this['get'](_0x1eb584);

},'initUnset':function(_0x1d6945,_0x5ac34b){
null===this['get'](_0x1d6945)&&this['set'](_0x1d6945,_0x5ac34b);

},'get':function(_0x86f4ba){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x86f4ba));

}catch(_0x1b2c7f){
return window['localStorage']['getItem'](_0x86f4ba);

}
},'getInt':function(_0x4bceb2){
return~~this['get'](_0x4bceb2);

},'getFloat':function(_0x5eda1e){
return parseFloat(this['get'](_0x5eda1e));

},'getBool':function(_0x37cd85){
return!!this['get'](_0x37cd85);

},'key':function(_0x33e284){
return this['isCapable']()?window['localStorage']['key'](_0x33e284):null;

},'set':function(_0x1c5f0f,_0x46124c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1c5f0f,JSON['stringify'](_0x46124c));

}catch(_0x20e40e){
console['log'](_0x20e40e);

}
},'setHighest':function(_0x162ad,_0x57e19e){
_0x57e19e>this['getFloat'](_0x162ad)&&this['set'](_0x162ad,_0x57e19e);

},'remove':function(_0x97437e){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x97437e);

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

}catch(_0x6c770){

}
},'requestFullscreen':function(){
var _0x46c35b=document['documentElement'];
_0x46c35b['requestFullscreen']?_0x46c35b['requestFullscreen']():_0x46c35b['webkitRequestFullscreen']?_0x46c35b['webkitRequestFullscreen']():_0x46c35b['mozRequestFullScreen']?_0x46c35b['mozRequestFullScreen']():_0x46c35b['msRequestFullscreen']?_0x46c35b['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x493e06){
var _0x9fb66a=ig['Fullscreen']['divs'],_0x15a473;
for(_0x15a473 in _0x9fb66a)_0x9fb66a=ig['domHandler']['getElementById']('#'+_0x15a473),ig['domHandler']['hide'](_0x9fb66a);
return this['parent'](_0x493e06);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x5a3d0d=ig['Fullscreen']['divs'],_0x172bd4;
for(_0x172bd4 in _0x5a3d0d){
var _0x4f0759=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x480b8b=ig['domHandler']['getElementById']('#'+_0x172bd4),_0x181f8c=_0x5a3d0d[_0x172bd4]['entity_pos_x'],_0x4490d6=_0x5a3d0d[_0x172bd4]['entity_pos_y'],_0x170b74=_0x5a3d0d[_0x172bd4]['width'],_0x153888=_0x5a3d0d[_0x172bd4]['height'],_0x9bf6b6=ig['domHandler']['getElementById']('#canvas'),_0x29a335=ig['domHandler']['getOffsets'](_0x9bf6b6);
ig['ua']['mobile']?(_0x9bf6b6=_0x29a335['left'],_0x29a335=_0x29a335['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x181f8c=Math['floor'](_0x9bf6b6+_0x181f8c*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4490d6=Math['floor'](_0x29a335+_0x4490d6*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x170b74=Math['floor'](_0x170b74*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x153888=Math['floor'](_0x153888*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x181f8c=Math['floor'](_0x181f8c*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4490d6=Math['floor'](_0x4490d6*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x170b74=Math['floor'](_0x170b74*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x153888=Math['floor'](_0x153888*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x9bf6b6=_0x29a335['left'],_0x29a335=_0x29a335['top'],_0x181f8c=Math['floor'](_0x9bf6b6+_0x181f8c*_0x4f0759)+'px',_0x4490d6=Math['floor'](_0x29a335+_0x4490d6*_0x4f0759)+'px',_0x170b74=Math['floor'](_0x170b74*_0x4f0759)+'px',_0x153888=Math['floor'](_0x153888*_0x4f0759)+'px'),ig['domHandler']['css'](_0x480b8b,{
'float':'left','position':'absolute','left':_0x181f8c,'top':_0x4490d6,'width':_0x170b74,'height':_0x153888,'z-index':0x3
}),_0x5a3d0d[_0x172bd4]['font-size']&&ig['domHandler']['css'](_0x480b8b,{
'font-size':_0x5a3d0d[_0x172bd4]['font-size']*_0x4f0759+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0x13,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x309f78,_0x5066c5,_0x29b0af){
this['parent'](_0x309f78,_0x5066c5,_0x29b0af),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x1caff5=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x1caff5?(ig['domHandler']['show'](_0x1caff5),ig['domHandler']['attr'](_0x1caff5,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x32c409,_0x4ed352){
_0x32c409=this['pos']['x'],_0x4ed352=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x32c409&&this['prevPos']['y']===_0x4ed352)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x32c409,this['prevPos']['y']=_0x4ed352);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x4c4457=this['identifier'],_0x2ab984=this['invisImagePath'],_0x245e4a=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x245e4a,'id',_0x4c4457),ig['domHandler']['attr'](_0x245e4a,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x1ab231=ig['domHandler']['create']('a'),_0x38df74=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x38df74,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x38df74,'src',_0x2ab984),_0x2ab984=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x306950=ig['domHandler']['getElementById']('#canvas'),_0x306950=ig['domHandler']['getOffsets'](_0x306950),_0xddee5=_0x306950['left'],_0x57684d=_0x306950['top'];
console['log'](_0x306950['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x306950=Math['floor'](_0xddee5+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x57684d=Math['floor'](_0x57684d+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0xddee5=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2ab984=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x306950=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x57684d=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xddee5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ab984=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x306950=ig['domHandler']['getElementById']('#canvas'),_0x306950=ig['domHandler']['getOffsets'](_0x306950),_0xddee5=_0x306950['left'],_0x57684d=_0x306950['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x306950=Math['floor'](_0xddee5+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x57684d=Math['floor'](_0x57684d+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0xddee5=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ab984=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x306950=Math['floor'](_0xddee5+this['pos']['x']*_0x2ab984)+'px',_0x57684d=Math['floor'](_0x57684d+this['pos']['y']*_0x2ab984)+'px',_0xddee5=Math['floor'](this['size']['x']*_0x2ab984)+'px',_0x2ab984=Math['floor'](this['size']['y']*_0x2ab984)+'px');
ig['domHandler']['css'](_0x245e4a,{
'float':'left','position':'absolute','left':_0x306950,'top':_0x57684d,'width':_0xddee5,'height':_0x2ab984,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x245e4a,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x1ab231,_0x38df74),ig['domHandler']['appendChild'](_0x245e4a,_0x1ab231),ig['domHandler']['appendToBody'](_0x245e4a),ig['Fullscreen']['divs'][_0x4c4457]={

},ig['Fullscreen']['divs'][_0x4c4457]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x4c4457]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x4c4457]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x4c4457]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.draw-round-rectangle')['defines'](function(){
CanvasRenderingContext2D['prototype']['roundRect']=function(_0x57e096,_0x3b2eef,_0x4de152,_0x2a872d,_0x2c46f1,_0x44b226,_0x28295f){
'undefined'==typeof _0x28295f&&(_0x28295f=!0x0),'undefined'===typeof _0x2c46f1&&(_0x2c46f1=0x5),this['beginPath'](),this['moveTo'](_0x57e096+_0x2c46f1,_0x3b2eef),this['lineTo'](_0x57e096+_0x4de152-_0x2c46f1,_0x3b2eef),this['quadraticCurveTo'](_0x57e096+_0x4de152,_0x3b2eef,_0x57e096+_0x4de152,_0x3b2eef+_0x2c46f1),this['lineTo'](_0x57e096+_0x4de152,_0x3b2eef+_0x2a872d-_0x2c46f1),this['quadraticCurveTo'](_0x57e096+_0x4de152,_0x3b2eef+_0x2a872d,_0x57e096+_0x4de152-_0x2c46f1,_0x3b2eef+_0x2a872d),this['lineTo'](_0x57e096+_0x2c46f1,_0x3b2eef+_0x2a872d),this['quadraticCurveTo'](_0x57e096,_0x3b2eef+_0x2a872d,_0x57e096,_0x3b2eef+_0x2a872d-_0x2c46f1),this['lineTo'](_0x57e096,_0x3b2eef+_0x2c46f1),this['quadraticCurveTo'](_0x57e096,_0x3b2eef,_0x57e096+_0x2c46f1,_0x3b2eef),this['closePath'](),_0x28295f&&this['stroke'](),_0x44b226&&this['fill']();

};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x4f84a5,_0x34a1ea,_0x12e1ab){
switch(_0x12e1ab){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x4f84a5,_0x34a1ea);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x4f84a5,_0x34a1ea);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x4f84a5,_0x34a1ea);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x4f84a5,_0x34a1ea);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x4f84a5,_0x34a1ea);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x4f84a5,_0x34a1ea);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x4f84a5,_0x34a1ea);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x4f84a5,_0x34a1ea);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x4f84a5,_0x34a1ea);
default:return this['toAnchorDefault'](_0x4f84a5,_0x34a1ea);

}
},'toAnchorDefault':function(_0x2f6aee,_0x2395be){
return{
'x':_0x2f6aee+(this['width']-this['originalWidth'])/0x2,'y':_0x2395be+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x2a80f1,_0x29325f){
return{
'x':_0x2a80f1+this['halfWidth'],'y':_0x29325f+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x12c240,_0x51323f){
return{
'x':_0x12c240,'y':_0x51323f+this['halfHeight']
};

},'toAnchorTopCenter':function(_0xd43abd,_0x2d00df){
return{
'x':_0xd43abd+this['halfWidth'],'y':_0x2d00df
};

},'toAnchorRightMiddle':function(_0xf4ba5,_0x2a76c6){
return{
'x':_0xf4ba5+this['width'],'y':_0x2a76c6+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x39f0bb,_0x56d94b){
return{
'x':_0x39f0bb+this['halfWidth'],'y':_0x56d94b+this['height']
};

},'toAnchorTopLeft':function(_0x167273,_0x80734){
return{
'x':_0x167273,'y':_0x80734
};

},'toAnchorBottomLeft':function(_0x4395f4,_0x314c9f){
return{
'x':_0x4395f4,'y':_0x314c9f+this['height']
};

},'toAnchorTopRight':function(_0x3655f3,_0x4a7201){
return{
'x':_0x3655f3+this['width'],'y':_0x4a7201
};

},'toAnchorBottomRight':function(_0x29a761,_0x2b78d4){
return{
'x':_0x29a761+this['width'],'y':_0x2b78d4+this['height']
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

},'drawScaledImage':function(_0x4f3c95,_0x70bbc6,_0x1c436d,_0x565301,_0x55362b,_0xc88a49,_0x5e4a65){
_0xc88a49||(_0xc88a49=0x0),_0x5e4a65||(_0x5e4a65=0x0);
var _0x50ada6=ig['system']['context'];
_0x50ada6['save'](),_0x50ada6['translate'](_0x70bbc6,_0x1c436d),(0x1!=_0x565301||0x1!=_0x55362b)&&_0x50ada6['scale'](_0x565301,_0x55362b),_0x4f3c95['draw'](-_0x4f3c95['width']*_0xc88a49,-_0x4f3c95['height']*_0x5e4a65),_0x50ada6['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x4656ce=window['innerWidth'],_0x38a2fe=window['innerHeight'],_0x4eb29d=_0x4656ce/_0x38a2fe,_0x4442ad=this['originalResolution']['x']/this['originalResolution']['y'],_0x2f2291=0x0,_0x3a5883=0x0;
this['windowSize']=new Vector2(_0x4656ce,_0x38a2fe),_0x4eb29d<_0x4442ad?(_0x2f2291=this['originalResolution']['x'],_0x3a5883=_0x2f2291/_0x4eb29d,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x3a5883/this['originalResolution']['y']):(_0x3a5883=this['originalResolution']['y'],_0x2f2291=_0x3a5883*_0x4eb29d,ig['responsive']['scaleX']=_0x2f2291/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x4656ce/_0x2f2291,_0x38a2fe/_0x3a5883),this['desktop']['actualResolution']=new Vector2(_0x2f2291,_0x3a5883),this['mobile']['actualResolution']=new Vector2(_0x2f2291,_0x3a5883),this['desktop']['actualSize']=new Vector2(_0x4656ce,_0x38a2fe),this['mobile']['actualSize']=new Vector2(_0x4656ce,_0x38a2fe),ig['responsive']['width']=_0x2f2291,ig['responsive']['height']=_0x3a5883,ig['responsive']['halfWidth']=_0x2f2291/0x2,ig['responsive']['halfHeight']=_0x3a5883/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x12a5ed=0x0;
_0x12a5ed<this['coreDivsToResize']['length'];
_0x12a5ed++){
var _0x3df1ed=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x12a5ed]),_0x16f153=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x15e24b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x16f153&&(_0x16f153=0x0),0x0>_0x15e24b&&(_0x15e24b=0x0),ig['domHandler']['resizeOffset'](_0x3df1ed,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x16f153,_0x15e24b);

}for(var _0x19e44e in this['adsToResize'])_0x12a5ed=ig['domHandler']['getElementById']('#'+_0x19e44e),_0x3df1ed=ig['domHandler']['getElementById']('#'+_0x19e44e+'-Box'),_0x16f153=(window['innerWidth']-this['adsToResize'][_0x19e44e]['box-width'])/0x2+'px',_0x15e24b=(window['innerHeight']-this['adsToResize'][_0x19e44e]['box-height'])/0x2+'px',_0x12a5ed&&ig['domHandler']['css'](_0x12a5ed,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3df1ed&&ig['domHandler']['css'](_0x3df1ed,{
'left':_0x16f153,'top':_0x15e24b
});
_0x12a5ed=ig['domHandler']['getElementById']('#canvas'),_0x3df1ed=ig['domHandler']['getOffsets'](_0x12a5ed),_0x12a5ed=_0x3df1ed['left'],_0x3df1ed=_0x3df1ed['top'],_0x16f153=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x19e44e in this['dynamicClickableEntityDivs'])_0x15e24b=ig['domHandler']['getElementById']('#'+_0x19e44e),ig['domHandler']['css'](_0x15e24b,{
'float':'left','position':'absolute','left':Math['floor'](_0x12a5ed+this['dynamicClickableEntityDivs'][_0x19e44e]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x3df1ed+this['dynamicClickableEntityDivs'][_0x19e44e]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x19e44e]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x19e44e]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x19e44e]['font-size']&&ig['domHandler']['css'](_0x15e24b,{
'font-size':this['dynamicClickableEntityDivs'][_0x19e44e]['font-size']*_0x16f153+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x4fa6eb=window['innerWidth'],_0x341e45=window['innerHeight'],_0x54e4fd=_0x4fa6eb/_0x341e45,_0x9e450b=ig['responsive']['originalWidth'],_0x246a7d=ig['responsive']['originalHeight'],_0x3afce1=_0x9e450b/_0x246a7d,_0x4fb303=Math['max'](_0x9e450b,_0x246a7d);
ig['ua']['mobile']&&(_0x4fb303=0x280),minSize=Math['min'](_0x9e450b,_0x246a7d),_0x54e4fd>_0x3afce1?(_0x341e45>_0x246a7d&&(_0x341e45=_0x246a7d),_0x4fa6eb=Math['floor'](window['innerWidth']/window['innerHeight']*_0x341e45),_0x4fa6eb>_0x4fb303&&(_0x4fa6eb=_0x4fb303),_0x341e45=Math['floor'](window['innerHeight']/window['innerWidth']*_0x4fa6eb)):(_0x4fa6eb>_0x9e450b&&(_0x4fa6eb=_0x9e450b),_0x341e45=Math['floor'](window['innerHeight']/window['innerWidth']*_0x4fa6eb),_0x341e45>_0x4fb303&&(_0x341e45=_0x4fb303),_0x4fa6eb=Math['floor'](window['innerWidth']/window['innerHeight']*_0x341e45)),_0x9e450b=_0x54e4fd=0x1,window['innerWidth']>_0x4fb303&&(_0x54e4fd=window['innerWidth']/_0x4fb303),window['innerHeight']>_0x4fb303&&(_0x9e450b=window['innerHeight']/_0x4fb303),wgl['system']['engine']['setSize'](_0x4fa6eb,_0x341e45),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x54e4fd,_0x9e450b)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x4fb303&&(ig['gameScene']['zoomFactor']=_0x4fb303/minSize),ig['wglW']=_0x4fa6eb,ig['wglH']=_0x341e45,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x2b1697,_0x542b97,_0x3cab6c){
this['parent'](_0x2b1697,_0x542b97,_0x3cab6c),!this['anchorType']&&!_0x3cab6c['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x2b1697,this['anchoredPositionY']=_0x542b97;

},'setAnchoredPosition':function(_0x498b15,_0x555cad,_0x226a8a){
_0x226a8a||(_0x226a8a='default'),this['anchorType']=_0x226a8a,this['anchoredPositionX']=_0x498b15,this['anchoredPositionY']=_0x555cad;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x9f83d4=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x9f83d4['x'],this['pos']['y']=_0x9f83d4['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-anchor-pivot')['requires']('impact.entity','plugins.responsive.responsive-plugin')['defines'](function(){
ig['Entity']['inject']({
'anchorPivot':{
'x':0x0,'y':0x0
},'anchoredOffsetX':0x0,'anchoredOffsetY':0x0,'maxPortraitAnchorScale':0x2,'init':function(_0x5dfc7c,_0x519af3,_0x4dca07){
this['parent'](_0x5dfc7c,_0x519af3,_0x4dca07),this['refreshAnchoredPosition']();

},'update':function(){
this['parent'](),this['refreshAnchoredPosition']();

},'refreshAnchoredPosition':function(){
if(''!=this['anchorType']&&'none'!=this['anchorType']){
if(this['portraitScaling'])var _0x45e4f4=Math['min'](ig['game']['portraitEntityScale'],this['maxPortraitAnchorScale']),_0x45e4f4=ig['responsive']['toAnchor']((this['anchoredPositionX']+this['anchoredOffsetX'])*_0x45e4f4-this['size']['x']*this['anchorPivot']['x'],(this['anchoredPositionY']+this['anchoredOffsetY'])*_0x45e4f4-this['size']['y']*this['anchorPivot']['y'],this['anchorType']);
else _0x45e4f4=ig['responsive']['toAnchor'](this['anchoredPositionX']-this['size']['x']*this['anchorPivot']['x']+this['anchoredOffsetX'],this['anchoredPositionY']-this['size']['y']*this['anchorPivot']['y']+this['anchoredOffsetY'],this['anchorType']);
this['pos']['x']=_0x45e4f4['x'],this['pos']['y']=_0x45e4f4['y'];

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x2a7623,_0x2813ab,_0x49b2d7){
this['parent'](_0x2a7623,_0x2813ab,_0x49b2d7),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x2a7623=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x2813ab=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x2a7623['chain'](_0x2813ab),_0x2a7623['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x6a20eb){
for(k in dynamicClickableEntityDivs)if(k==_0x6a20eb)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x377b81,_0xcd4575,_0x967f09){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x377b81)?(ig['game']['showOverlay']([_0x377b81]),$('#'+_0x377b81)['find']('[href]')['attr']('href',_0xcd4575)):this['createClickableOutboundLayer'](_0x377b81,_0xcd4575,'media/graphics/misc/invisible.png',_0x967f09));

},'createClickableOutboundLayer':function(_0xa9cb4c,_0x5bcffc,_0x1c5ab7,_0x109f6c){
var _0x34da98=ig['$new']('div');
_0x34da98['id']=_0xa9cb4c,document['body']['appendChild'](_0x34da98),_0x34da98=$('#'+_0x34da98['id']),_0x34da98['css']('float','left'),_0x34da98['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x33f59e=window['innerHeight']/mobileHeight,_0x66368b=window['innerWidth']/mobileWidth;
_0x34da98['css']('left',this['pos']['x']*_0x66368b),_0x34da98['css']('top',this['pos']['y']*_0x33f59e),_0x34da98['css']('width',this['size']['x']*_0x66368b),_0x34da98['css']('height',this['size']['y']*_0x33f59e);

}else _0x33f59e=w/0x2-destW/0x2,_0x66368b=h/0x2-destH/0x2,console['log'](_0x33f59e,_0x66368b),_0x34da98['css']('left',_0x33f59e+this['pos']['x']*multiplier),_0x34da98['css']('top',_0x66368b+this['pos']['y']*multiplier),_0x34da98['css']('width',this['size']['x']*multiplier),_0x34da98['css']('height',this['size']['y']*multiplier);
_0x109f6c?_0x34da98['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5bcffc+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1c5ab7+'\x27></a>'):_0x34da98['html']('<a\x20href=\x27'+_0x5bcffc+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1c5ab7+'\x27></a>'),dynamicClickableEntityDivs[_0xa9cb4c]={

},dynamicClickableEntityDivs[_0xa9cb4c]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0xa9cb4c]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0xa9cb4c]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0xa9cb4c]['entity_pos_y']=this['pos']['y'];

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
},'labelStrokeColor':'#000000','labelStrokeThickness':0x0,'font':'poppins-light','fontColor':'#000000','fontSize':0x1e,'baseScale':0x1,'hoverScale':1.05,'clickScale':0.95,'clickSound':'button','init':function(_0x245d83,_0xdaaf14,_0x42f9e6){
this['parent'](_0x245d83,_0xdaaf14,_0x42f9e6),_0x42f9e6['anchorType']&&(this['setAnchoredPosition'](_0x245d83,_0xdaaf14,_0x42f9e6['anchorType']),this['refreshAnchoredPosition']()),this['animations']&&(_0x245d83=this['animations'],_0x245d83['normal']&&(this['anims']['normal']=new ig['Animation'](_0x245d83['normal']['animSheet'],_0x245d83['normal']['frameTime'],_0x245d83['normal']['sequence'],_0x245d83['normal']['stop']),this['currentAnim']=this['anims']['normal']),_0x245d83['hover']&&(this['anims']['hover']=new ig['Animation'](_0x245d83['hover']['animSheet'],_0x245d83['hover']['frameTime'],_0x245d83['hover']['sequence'],_0x245d83['hover']['stop'])),_0x245d83['clicked']&&(this['anims']['clicked']=new ig['Animation'](_0x245d83['clicked']['animSheet'],_0x245d83['clicked']['frameTime'],_0x245d83['clicked']['sequence'],_0x245d83['clicked']['stop']))),this['color']=this['normalColor'];

},'draw':function(){
this['parent']();
var _0x45fc58=ig['system']['context'];
_0x45fc58['save'](),_0x45fc58['globalAlpha']=this['currentAnim']?this['currentAnim']['alpha']:this['alpha'];
if(this['color']){
_0x45fc58['fillStyle']=this['color'];
var _0x1da694=0x0<this['strokeThickness'];
_0x1da694&&(_0x45fc58['strokeStyle']=this['strokeColor'],_0x45fc58['lineWidth']=this['strokeThickness']),0x0<this['corner']?_0x45fc58['roundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y'],this['corner'],!0x0,_0x1da694):(_0x1da694&&_0x45fc58['strokeRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x45fc58['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));

}this['label']&&(_0x45fc58['font']=this['fontSize']*this['_scale']['y']+'px\x20'+this['font'],_0x45fc58['fillStyle']=this['fontColor'],_0x45fc58['textAlign']='center',_0x45fc58['textBaseline']='middle',0x0<this['labelStrokeThickness']&&(_0x45fc58['lineWidth']=this['labelStrokeThickness'],_0x45fc58['strokeStyle']=this['labelStrokeColor'],_0x45fc58['strokeText'](this['label'],this['pos']['x']+0.5*this['size']['x']+this['labelOffset']['x'],this['pos']['y']+0.5*this['size']['y']+this['labelOffset']['y'])),_0x45fc58['fillText'](this['label'],this['pos']['x']+0.5*this['size']['x']+this['labelOffset']['x'],this['pos']['y']+0.5*this['size']['y']+this['labelOffset']['y'])),_0x45fc58['restore']();

},'clicked':function(){
if(!this['isLocked']){
this['isClicked']=!0x0,this['anims']['clicked']&&(this['currentAnim']=this['anims']['clicked']['rewind']()),this['clickColor']&&(this['color']=this['clickColor']);
var _0x4abc68=this['baseScale']*this['clickScale'];
this['setScale'](_0x4abc68,_0x4abc68),this['onClicked'](),this['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['clickSound']);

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
var _0x1757a1=this['baseScale']*this['hoverScale'];
this['setScale'](_0x1757a1,_0x1757a1);

}
},'leave':function(){
if(!this['isLocked']){
this['anims']['normal']&&this['currentAnim']!==this['anims']['normal']&&(this['currentAnim']=this['anims']['normal']['rewind']()),this['normalColor']&&(this['color']=this['normalColor']);
var _0x2a0018=this['baseScale'];
this['setScale'](_0x2a0018,_0x2a0018);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','id':'','link':'','disabledFunction':null,'init':function(_0x2fedd3){
this['pos']=new Vector2(_0x2fedd3['pos']['x'],_0x2fedd3['pos']['y']),this['size']=new Vector2(_0x2fedd3['size']['x'],_0x2fedd3['size']['y']);
var _0xc2ece='more-games',_0x8be12e='www.google.com',_0x34038f=!0x1;
_0x2fedd3['div_layer_name']&&(_0xc2ece=_0x2fedd3['div_layer_name']),_0x2fedd3['link']&&(_0x8be12e=_0x2fedd3['link']),_0x2fedd3['newWindow']&&(_0x34038f=_0x2fedd3['newWindow']),this['id']=_0xc2ece,this['link']=_0x8be12e,this['createClickableLayer'](_0xc2ece,_0x8be12e,_0x34038f);

},'createClickableLayer':function(_0x272e4e,_0x5ee293,_0x3199a5){
this['identifier']=_0x272e4e;
var _0x4bcc94=ig['domHandler']['getElementById']('#'+_0x272e4e);
_0x4bcc94?(ig['domHandler']['show'](_0x4bcc94),ig['domHandler']['attr'](_0x4bcc94,'href',_0x5ee293)):this['createClickableOutboundLayer'](_0x272e4e,_0x5ee293,this['invisImagePath'],_0x3199a5);

},'update':function(_0x5d156a,_0x5f5064){
this['pos']['x']==_0x5d156a&&this['pos']['y']==_0x5f5064||(this['pos']['x']=_0x5d156a,this['pos']['y']=_0x5f5064,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x309592,_0x1181ae,_0x35daaf,_0x59a63d){
var _0x5b3cbb=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5b3cbb,'id',_0x309592);
var _0x118caf=ig['domHandler']['create']('a');
ig['domHandler']['attr'](_0x118caf,'id',_0x309592+'-a'),ig['domHandler']['addEvent'](_0x5b3cbb,'mousedown',function(_0x5411b7){
_0x5411b7['preventDefault']();

}),_0x59a63d?(ig['domHandler']['attr'](_0x118caf,'href',_0x1181ae),ig['domHandler']['attr'](_0x118caf,'target','_blank')):ig['domHandler']['attr'](_0x118caf,'href',_0x1181ae),_0x1181ae=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x1181ae,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x1181ae,'src',_0x35daaf),_0x35daaf=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x59a63d=ig['domHandler']['getElementById']('#canvas'),_0x59a63d=ig['domHandler']['getOffsets'](_0x59a63d);
var _0x522da0=_0x59a63d['left'],_0x5c99d1=_0x59a63d['top'];
console['log'](_0x59a63d['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x59a63d=Math['floor'](_0x522da0+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5c99d1=Math['floor'](_0x5c99d1+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x522da0=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x35daaf=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x59a63d=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5c99d1=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x522da0=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x35daaf=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x59a63d=ig['domHandler']['getElementById']('#canvas'),_0x59a63d=ig['domHandler']['getOffsets'](_0x59a63d),_0x522da0=_0x59a63d['left'],_0x5c99d1=_0x59a63d['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x59a63d=Math['floor'](_0x522da0+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5c99d1=Math['floor'](_0x5c99d1+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x522da0=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x35daaf=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x59a63d=Math['floor'](_0x522da0+this['pos']['x']*_0x35daaf)+'px',_0x5c99d1=Math['floor'](_0x5c99d1+this['pos']['y']*_0x35daaf)+'px',_0x522da0=Math['floor'](this['size']['x']*_0x35daaf)+'px',_0x35daaf=Math['floor'](this['size']['y']*_0x35daaf)+'px');
ig['domHandler']['css'](_0x5b3cbb,{
'float':'left','position':'absolute','left':_0x59a63d,'top':_0x5c99d1,'width':_0x522da0,'height':_0x35daaf,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x5b3cbb,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x118caf,_0x1181ae),ig['domHandler']['appendChild'](_0x5b3cbb,_0x118caf),ig['domHandler']['appendToBody'](_0x5b3cbb),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x309592]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x309592]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x309592]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x309592]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x309592]['entity_pos_y']=this['pos']['y'];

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
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x44c537,_0x4eb0fc,_0x1ae88c){
this['parent'](_0x44c537,_0x4eb0fc,_0x1ae88c);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x1ae88c&&_0x1ae88c['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x1ae88c['div_layer_name']?_0x1ae88c['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x54b948=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x54b948);

},'hide':function(){
var _0x4472fb=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x4472fb);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0xced0e4,_0x3d486f,_0x28aaa2){
this['parent'](_0xced0e4,_0x3d486f,_0x28aaa2);
if(_0x28aaa2)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0xced0e4=_0x28aaa2['div_layer_name'],console['log']('settings.centralize:',_0x28aaa2['centralize']),_0x28aaa2['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0xced0e4='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0xced0e4,'centralize':centralize
});

}catch(_0x5eda1d){
console['log'](_0x5eda1d);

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
},'init':function(_0x58ec62,_0x3b245f,_0x2f47cf){
this['parent'](_0x58ec62,_0x3b245f,_0x2f47cf),ig['global']['wm']||(this['div_layer_name']=_0x2f47cf['div_layer_name']?_0x2f47cf['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],this['setAnchoredPosition'](_0x58ec62,_0x3b245f,this['anchorType']||'center'),_0x2f47cf=ig['responsive']['toAnchor'](_0x58ec62,_0x3b245f,this['anchorType']),this['pos']['x']=_0x2f47cf['x'],this['pos']['y']=_0x2f47cf['y'],this['_anchoredPositionX']=_0x58ec62,this['_anchoredPositionY']=_0x3b245f,_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['size']['x']=this['size']['x'],this['clickableLayer']['size']['y']=this['size']['y'],this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'draw':function(){
this['parent']();

},'show':function(){
var _0x4a19b4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4a19b4&&ig['domHandler']['show'](_0x4a19b4);

},'hide':function(){
var _0x309b60=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x309b60&&ig['domHandler']['hide'](_0x309b60);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4e9403){
this['objectArray']['push'](_0x4e9403);

},'clickObject':function(_0x48d265){
this['isFirstPressed']&&'function'==typeof _0x48d265['clicked']&&(_0x48d265['clicked'](),this['addToClickedObjectList'](_0x48d265)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x48d265['clicking']&&_0x48d265['clicking'](),this['isReleased']&&'function'==typeof _0x48d265['released']&&(_0x48d265['released'](),this['removeFromClickedObjectList'](_0x48d265));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x31faac=null,_0x3012ad=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x3012ad&&(_0x3012ad=this['objectArray'][a]['zIndex'],_0x31faac=this['objectArray'][a]);
if(null!=_0x31faac)null!=this['hoveringItem']?this['hoveringItem']!=_0x31faac&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x31faac['over']&&_0x31faac['over']()):'function'==typeof _0x31faac['over']&&_0x31faac['over'](),this['hoveringItem']=_0x31faac,this['clickObject'](_0x31faac),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x31faac=0x0;
_0x31faac<this['clickedObjectList']['length'];
_0x31faac++)_0x3012ad=this['clickedObjectList'][_0x31faac],'function'==typeof _0x3012ad['releasedOutside']&&_0x3012ad['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x332f15){
this['clickedObjectList']['push'](_0x332f15);

},'removeFromClickedObjectList':function(_0x199d43){
for(var _0x66f5ee=[],_0x348e2c=0x0;
_0x348e2c<this['clickedObjectList']['length'];
_0x348e2c++){
var _0x509434=this['clickedObjectList'][_0x348e2c];
_0x509434!=_0x199d43&&_0x66f5ee['push'](_0x509434);

}this['clickedObjectList']=_0x66f5ee;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x2d318a,_0x4edd32,_0x155f56){
this['parent'](_0x2d318a,_0x4edd32,_0x155f56);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x799692,_0x4b7eed,_0x19128){
this['parent'](_0x799692,_0x4b7eed,_0x19128),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x20533b){
for(k in dynamicClickableEntityDivs)if(k==_0x20533b)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4e1cfa,_0x5688d3,_0x147551){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4e1cfa)?(ig['game']['showOverlay']([_0x4e1cfa]),$('#'+_0x4e1cfa)['find']('[href]')['attr']('href',_0x5688d3)):this['createClickableOutboundLayer'](_0x4e1cfa,_0x5688d3,'media/graphics/misc/invisible.png',_0x147551));

},'createClickableOutboundLayer':function(_0x5d9248,_0x47a952,_0x97d687,_0x2cb0d0){
var _0x53bd55=ig['$new']('div');
_0x53bd55['id']=_0x5d9248,document['body']['appendChild'](_0x53bd55),$('#'+_0x53bd55['id'])['css']('float','left'),$('#'+_0x53bd55['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x53bd55['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x53bd55['id'])['css']('position','absolute');
var _0x6c3d99=w/0x2-destW/0x2,_0x21cbb0=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x53bd55['id'])['css']('left',this['pos']['x']),$('#'+_0x53bd55['id'])['css']('top',this['pos']['y'])):($('#'+_0x53bd55['id'])['css']('left',_0x6c3d99+this['pos']['x']*multiplier),$('#'+_0x53bd55['id'])['css']('top',_0x21cbb0+this['pos']['y']*multiplier)),_0x2cb0d0?$('#'+_0x53bd55['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x47a952+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x97d687+'\x27></a>'):$('#'+_0x53bd55['id'])['html']('<a\x20href=\x27'+_0x47a952+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x97d687+'\x27></a>'),dynamicClickableEntityDivs[_0x5d9248]={

},dynamicClickableEntityDivs[_0x5d9248]['width']=$('#'+_0x53bd55['id'])['width'](),dynamicClickableEntityDivs[_0x5d9248]['height']=$('#'+_0x53bd55['id'])['height'](),dynamicClickableEntityDivs[_0x5d9248]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x5d9248]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x96cff8=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x96cff8['length'];
i++)_0x96cff8[i]!=this&&(_0x96cff8[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0xd73590=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0xd73590['length'];
i++)_0xd73590[i]!=this&&(_0xd73590[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.marketjs-splash')['requires']('impact.entity')['defines'](function(){
EntityMarketJSSplash=ig['Entity']['extend']({
'logoImage':new ig['Image']('media/graphics/splash/marketjs/logo.png'),'letterImage':new ig['Image']('media/graphics/splash/marketjs/letter-m.png'),'brandingText':new ig['Image']('media/graphics/splash/marketjs/branding-text.png'),'scale':{
'x':0x1,'y':0x1
},'init':function(){
if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['updateScale'](),this['originX']=0x0,this['logo']={
'scale':0.02,'alpha':0x0,'x':-this['logoImage']['width']/0x2,'y':-this['logoImage']['height']/0x2
};
var _0x4a98c3=this['tween']({
'logo':{
'scale':0x1,'alpha':0x1
}
},0.42,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play']('logosplash1');

}
});
this['letterM']={
'scale':0.02,'alpha':0x0,'x':-this['letterImage']['width']/0x2,'y':-this['letterImage']['height']/0x2-0xa
};
var _0x3e1268=this['tween']({
'letterM':{
'scale':0x1,'alpha':0x1
}
},0.42,{
'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play']('logosplash2');

}
});
this['text']={
'alpha':0x1,'x':-this['brandingText']['width']/0x2,'y':-this['brandingText']['height']/0x2,'coverW':0x2*this['brandingText']['width'],'coverH':0x2*this['brandingText']['height']
},this['text']['originX']=-this['brandingText']['width']/0x2-0x10e,this['text']['cx']=-this['text']['coverW']-0x104,this['text']['cy']=-this['brandingText']['height'];
var _0x46232a=this['tween']({
'originX':-0x1c2,'logo':{
'scale':0.82
},'letterM':{
'scale':0.82
},'text':{
'originX':0x96
}
},0.8,{
'delay':0.45,'easing':ig['Tween']['Easing']['Back']['EaseOut']
}),_0x27ed8c=this['tween']({
'logo':{
'alpha':0x0
},'letterM':{
'alpha':0x0
},'text':{
'alpha':0x0
}
},0.9,{
'delay':0.9,'onComplete':function(){
this['goToMenu']();

}['bind'](this)
});
_0x4a98c3['chain'](_0x3e1268),_0x3e1268['chain'](_0x46232a),_0x46232a['chain'](_0x27ed8c),_0x4a98c3['start'](),ig['soundHandler']['sfxPlayer']['play']('logosplash1');

}else this['goToMenu']();

},'goToMenu':function(){
ig['soundHandler']['sfxPlayer']['soundList']['logosplash1']['mute'](!0x0),ig['soundHandler']['sfxPlayer']['soundList']['logosplash2']['mute'](!0x0),ig['soundHandler']['bgmPlayer']['play']('background'),ig['game']['director']['nextLevel'](),this['kill']();

},'update':function(){
if(0x0<this['tweens']['length']){
for(var _0x2eaafd=[],_0x1a3fd7=0x0;
_0x1a3fd7<this['tweens']['length'];
_0x1a3fd7++)this['tweens'][_0x1a3fd7]['update'](),this['tweens'][_0x1a3fd7]['complete']||_0x2eaafd['push'](this['tweens'][_0x1a3fd7]);
this['tweens']=_0x2eaafd;

}this['updateScale']();

},'draw':function(){
var _0x55aad5=ig['system']['context'];
_0x55aad5['fillStyle']='#FFF',_0x55aad5['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x55aad5['save'](),_0x55aad5['translate'](ig['system']['width']/0x2,ig['system']['height']/0x2),_0x55aad5['scale'](this['scale']['x'],this['scale']['y']),_0x55aad5['imageSmoothingEnabled']=!0x0,_0x55aad5['globalAlpha']=this['text']['alpha'],this['brandingText']['draw'](this['text']['originX']+this['text']['x'],this['text']['y']),_0x55aad5['globalAlpha']=0x1,_0x55aad5['fillRect'](this['text']['cx'],this['text']['cy'],this['originX']-this['text']['cx'],this['text']['coverH']),_0x55aad5['save'](),_0x55aad5['globalAlpha']=this['logo']['alpha'],_0x55aad5['scale'](this['logo']['scale'],this['logo']['scale']),this['logoImage']['draw'](this['originX']+this['logo']['x'],this['logo']['y']),_0x55aad5['restore'](),_0x55aad5['save'](),_0x55aad5['globalAlpha']=this['letterM']['alpha'],_0x55aad5['scale'](this['letterM']['scale'],this['letterM']['scale']),this['letterImage']['draw'](this['originX']+this['letterM']['x'],this['letterM']['y']),_0x55aad5['restore'](),_0x55aad5['restore']();

},'updateScale':function(){
if(!this['skipUpdateScale']){
var _0x17911e=window['innerWidth']/window['innerHeight'],_0x68a21d=ig['system']['height']/0x500,_0x27d3f6=ig['system']['width']/0x500;
if(ig['responsive'])this['scale']['x']=this['scale']['y']=0x1<_0x17911e?_0x68a21d:_0x27d3f6;
else{
if(ig['ua']['mobile']&&!ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
var _0xc75c71=ig['system']['width']/ ig['system']['height'];
0x1<_0x17911e?(this['scale']['x']=_0xc75c71/_0x17911e*_0x68a21d,this['scale']['y']=_0x68a21d):(this['scale']['x']=_0x27d3f6,this['scale']['y']=_0x17911e/_0xc75c71*_0x27d3f6);

}else this['skipUpdateScale']=!0x0,_0x27d3f6=ig['system']['width']/0x438,this['scale']['x']=this['scale']['y']=_0x68a21d<_0x27d3f6?_0x68a21d:_0x27d3f6;

}0x1<this['scale']['x']&&(this['scale']['x']=0x1),0x1<this['scale']['y']&&(this['scale']['y']=0x1);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.levels.opening')['requires']('impact.image','game.entities.marketjs-splash')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityMarketJSSplash','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-toggle')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonToggle=EntityButton['extend']({
'isOn':!0x1,'label_on':!0x1,'label_onFont':'poppins-medium','label_onFontColor':'#ffffff','label_onFontSize':0x1e,'label_onStrokeColor':'#000000','label_onStrokeSize':0x2,'label_off':!0x1,'label_offFont':'poppins-medium','label_offFontSize':0x1e,'label_offFontColor':'#ffffff','label_offStrokeColor':'#000000','label_offStrokeSize':0x2,'init':function(_0x5c0964,_0x15ae1d,_0x2f61d1){
this['parent'](_0x5c0964,_0x15ae1d,_0x2f61d1),_0x2f61d1['animations']&&(_0x5c0964=_0x2f61d1['animations'],_0x5c0964['on_normal']&&(this['anims']['on_normal']=new ig['Animation'](_0x5c0964['on_normal']['animSheet'],_0x5c0964['on_normal']['frameTime'],_0x5c0964['on_normal']['sequence'],_0x5c0964['on_normal']['stop'])),_0x5c0964['off_normal']&&(this['anims']['off_normal']=new ig['Animation'](_0x5c0964['off_normal']['animSheet'],_0x5c0964['off_normal']['frameTime'],_0x5c0964['off_normal']['sequence'],_0x5c0964['off_normal']['stop'])),_0x5c0964['on_hover']&&(this['anims']['on_hover']=new ig['Animation'](_0x5c0964['on_hover']['animSheet'],_0x5c0964['on_hover']['frameTime'],_0x5c0964['on_hover']['sequence'],_0x5c0964['on_hover']['stop'])),_0x5c0964['off_hover']&&(this['anims']['off_hover']=new ig['Animation'](_0x5c0964['off_hover']['animSheet'],_0x5c0964['off_hover']['frameTime'],_0x5c0964['off_hover']['sequence'],_0x5c0964['off_hover']['stop'])),_0x5c0964['on_clicked']&&(this['anims']['on_clicked']=new ig['Animation'](_0x5c0964['on_clicked']['animSheet'],_0x5c0964['on_clicked']['frameTime'],_0x5c0964['on_clicked']['sequence'],_0x5c0964['on_clicked']['stop'])),_0x5c0964['off_clicked']&&(this['anims']['off_clicked']=new ig['Animation'](_0x5c0964['off_clicked']['animSheet'],_0x5c0964['off_clicked']['frameTime'],_0x5c0964['off_clicked']['sequence'],_0x5c0964['off_clicked']['stop']))),this['isOn']&&this['anims']['on_normal']?this['currentAnim']=this['anims']['on_normal']['rewind']():!this['isOn']&&this['anims']['off_normal']&&(this['currentAnim']=this['anims']['off_normal']['rewind']()),this['updateLabel']();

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
},'boxCorner':0x28,'animSheet_btn_return':new ig['AnimationSheet']('media/graphics/game/btn-continue.png',0x116,0xaa),'img_letters':[new ig['Image']('media/graphics/game/instruction-letter-1.png'),new ig['Image']('media/graphics/game/instruction-letter-2.png'),new ig['Image']('media/graphics/game/instruction-letter-3.png'),new ig['Image']('media/graphics/game/instruction-letter-4.png'),new ig['Image']('media/graphics/game/instruction-letter-5.png')],'img_notInWord':[new ig['Image']('media/graphics/game/instruction-noword-1.png'),new ig['Image']('media/graphics/game/instruction-noword-2.png')],'img_contain':[new ig['Image']('media/graphics/game/instruction-contain-1.png')],'img_correct':[new ig['Image']('media/graphics/game/instruction-correct-1.png'),new ig['Image']('media/graphics/game/instruction-correct-2.png')],'img_arrow':new ig['Image']('media/graphics/game/instruction-arrow.png'),'init':function(_0x26b239,_0x527fad,_0x60bf41){
this['parent'](_0x26b239,_0x527fad,_0x60bf41),this['btn_return']=ig['game']['spawnEntity'](EntityButton,0x0,0x244,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_return'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x116,'y':0xaa
},'anchorType':'center-middle','onReleased':this['onReturnButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),ig['game']['sortEntitiesDeferred'](),this['tutorial']||this['moveIn']();

},'update':function(){
this['parent'](),ig['input']['pressed']('ENTER')&&(this['onReturnButtonClick'](),this['btn_return']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_return']['clickSound']));

},'draw':function(){
this['parent']();
var _0x5d80f2=ig['system']['context'];
_0x5d80f2['save'](),_0x5d80f2['globalAlpha']=this['overlayAlpha'],_0x5d80f2['fillStyle']=this['overlayColor'],_0x5d80f2['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x5d80f2['globalAlpha']=0x1,_0x5d80f2['globalAlpha']=this['alpha'],_0x5d80f2['fillStyle']=this['color'],_0x5d80f2['fillRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height']),0x0<this['strokeThickness']&&(_0x5d80f2['strokeStyle']=this['strokeColor'],_0x5d80f2['lineWidth']=this['strokeThickness'],_0x5d80f2['strokeRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height'])),_0x5d80f2['fillStyle']=this['fontColor'],_0x5d80f2['textBaseline']='middle',_0x5d80f2['textAlign']='center',_0x5d80f2['font']='123px\x20poppins-medium',_0x5d80f2['fillText'](_STRINGS['Game']['Instruction'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0x82);
var _0x2e1c0a=0xfa;
_0x5d80f2['font']='45px\x20poppins-light';
for(var _0x1df8a5=0x0;
_0x1df8a5<_STRINGS['Game']['Instructions']['length'];
_0x1df8a5++){
for(var _0x5679fe=_STRINGS['Game']['Instructions'][_0x1df8a5],_0x5b52e6=0x0;
_0x5b52e6<_0x5679fe['length'];
_0x5b52e6++)_0x5d80f2['fillText'](_0x5679fe[_0x5b52e6],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+_0x2e1c0a+_0x5b52e6*this['lineHeight']);
_0x2e1c0a+=this['paragraphDistance']+_0x5679fe['length']*this['lineHeight'];

}_0x5d80f2['fillStyle']=this['boxColor'],_0x5d80f2['strokeStyle']=this['boxStrokeColor'],_0x5d80f2['lineWidth']=this['boxStrokeThickness'],_0x5d80f2['roundRect'](this['pos']['x']+0.5*(this['size']['x']-this['boxSize']['x']),this['pos']['y']+0x250,this['boxSize']['x'],this['boxSize']['y'],this['boxCorner'],!0x0,!0x0);
for(var _0x2e1c0a=0x92,_0x1df8a5=0xf,_0x5b52e6=this['pos']['x']+0.5*(this['size']['x']-_0x2e1c0a*this['img_letters']['length'])-_0x1df8a5*Math['floor'](0.5*this['img_letters']['length']),_0x489640=this['pos']['y']+0x275,_0x5679fe=0x0;
_0x5679fe<this['img_letters']['length'];
_0x5679fe++)this['img_letters'][_0x5679fe]['draw'](_0x5b52e6+_0x5679fe*(_0x2e1c0a+_0x1df8a5),_0x489640);
_0x5d80f2['font']='40px\x20poppins-light-italic',_0x5d80f2['fillStyle']=this['fontColor'],_0x5d80f2['textAlign']='left';
for(var _0x1df8a5=this['pos']['x']+0.5*this['size']['x'],_0x2e1c0a=this['pos']['y'],_0x5b52e6=_0x1df8a5-0x75,_0x489640=_0x2e1c0a+0x377,_0x35ff8f=_0x1df8a5-0xed,_0xdd97c3=_0x2e1c0a+0x352,_0x39851b=_0x1df8a5-0x104,_0x33af8a=_0x2e1c0a+0x33d,_0x2e1c0a=0x5f,_0x1df8a5=0xe,_0x4168af=this['img_notInWord']['length'],_0x5679fe=_0x4168af-0x1;
0x0<=_0x5679fe;
_0x5679fe--)this['img_notInWord'][_0x5679fe]['draw'](_0x39851b-(_0x4168af-_0x5679fe)*(_0x2e1c0a+_0x1df8a5),_0x33af8a);
this['img_arrow']['draw'](_0x35ff8f,_0xdd97c3),_0x5d80f2['fillText'](_STRINGS['Game']['NotInWord'],_0x5b52e6,_0x489640),_0x489640+=0x76,_0xdd97c3+=0x76,_0x33af8a+=0x76,_0x4168af=this['img_contain']['length'];
for(_0x5679fe=_0x4168af-0x1;
0x0<=_0x5679fe;
_0x5679fe--)this['img_contain'][_0x5679fe]['draw'](_0x39851b-(_0x4168af-_0x5679fe)*(_0x2e1c0a+_0x1df8a5),_0x33af8a);
this['img_arrow']['draw'](_0x35ff8f,_0xdd97c3),_0x5d80f2['fillText'](_STRINGS['Game']['InWordWrongOrder'],_0x5b52e6,_0x489640),_0x489640+=0x76,_0xdd97c3+=0x76,_0x33af8a+=0x76,_0x4168af=this['img_correct']['length'];
for(_0x5679fe=_0x4168af-0x1;
0x0<=_0x5679fe;
_0x5679fe--)this['img_correct'][_0x5679fe]['draw'](_0x39851b-(_0x4168af-_0x5679fe)*(_0x2e1c0a+_0x1df8a5),_0x33af8a);
this['img_arrow']['draw'](_0x35ff8f,_0xdd97c3),_0x5d80f2['fillText'](_STRINGS['Game']['InwordCorrectOrder'],_0x5b52e6,_0x489640),_0x5d80f2['restore']();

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

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-daily')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityPopupDaily=ig['Entity']['extend']({
'zIndex':0x14,'size':{
'x':0x408,'y':0x331
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup-screen.png',0x408,0x331),'animSheet_btn_continue':new ig['AnimationSheet']('media/graphics/game/btn-home.png',0x116,0xa9),'img_scoreBox':new ig['Image']('media/graphics/game/score-box.png'),'overlayColor':'#1a1044','overlayAlpha':0x0,'titleFontColor':'#171741','titleFontSize':0x50,'scoreFontColor':'#171741','scoreFontSize':0x5b,'init':function(_0x4cae0c,_0x119d66,_0x50b1e4){
this['parent'](_0x4cae0c,_0x119d66,_0x50b1e4),this['addAnim']('idle',0x1,[0x0]),this['btn_continue']=ig['game']['spawnEntity'](EntityButton,0x0,0xbe,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_continue'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x116,'y':0xaa
},'anchorType':'center-middle','onReleased':this['onContinueButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),this['moveIn']();

},'update':function(){
this['parent'](),ig['input']['pressed']('ENTER')&&(this['onContinueButtonClick'](),this['btn_continue']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_continue']['clickSound']));

},'draw':function(){
var _0x1689d8=ig['system']['context'];
_0x1689d8['save'](),_0x1689d8['globalAlpha']=this['overlayAlpha'],_0x1689d8['fillStyle']=this['overlayColor'],_0x1689d8['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x1689d8['globalAlpha']=0x1,this['parent']();
var _0x2d68b7=this['pos']['x']+0.5*this['size']['x'];
_0x1689d8['globalAlpha']=this['currentAnim']['alpha'],_0x1689d8['font']=this['titleFontSize']+'px\x20poppins-medium',_0x1689d8['fillStyle']=this['titleFontColor'],_0x1689d8['textAlign']='center',_0x1689d8['textBaseline']='middle',_0x1689d8['fillText'](_STRINGS['Game']['DailyInfo'][0x0],_0x2d68b7,this['pos']['y']+0x12c),_0x1689d8['fillText'](_STRINGS['Game']['DailyInfo'][0x1],_0x2d68b7,this['pos']['y']+0x190),_0x1689d8['restore']();

},'onContinueButtonClick':function(){
var _0xa15ee9=function(){
this['controller']['hideDaily']();

}['bind'](this);
this['moveOut'](_0xa15ee9);

},'kill':function(){
this['parent'](),this['btn_continue']['kill']();

},'moveIn':function(){
this['btn_continue']['isLocked']=!0x0,this['currentAnim']['alpha']=0x0,this['anchoredOffsetY']=0x12c,this['tween']({
'currentAnim':{
'alpha':0x1
},'anchoredOffsetY':0x0,'overlayAlpha':0.5
},0.2,{
'delay':0x0,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['btn_continue']['isLocked']=!0x1;

}['bind'](this)
})['start'](),this['btn_continue']['currentAnim']['alpha']=0x0,this['btn_continue']['anchoredOffsetY']=0x12c,this['btn_continue']['tween']({
'currentAnim':{
'alpha':0x1
},'anchoredOffsetY':0x0
},0.2,{
'delay':0x0,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start']();

},'moveOut':function(_0x39d180){
this['btn_continue']['isLocked']=!0x0,this['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c,'overlayAlpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':_0x39d180
})['start'](),this['btn_continue']['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.screen-overlay')['requires']('impact.entity')['defines'](function(){
EntityScreenOverlay=ig['Entity']['extend']({
'zIndex':0x64,'color':'#000','alpha':0x0,'draw':function(){
var _0x477e2e=ig['system']['context'];
_0x477e2e['save'](),_0x477e2e['globalAlpha']=this['alpha'],_0x477e2e['fillStyle']=this['color'],_0x477e2e['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x477e2e['restore']();

},'fade':function(_0x21e562,_0x3c0517,_0x35c13c,_0x2ff2ff){
this['alpha']=_0x21e562,this['tween']({
'alpha':_0x3c0517
},_0x35c13c,{
'onComplete':_0x2ff2ff||!0x1
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.menu-controller')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-toggle','game.entities.ui.popup-instruction','game.entities.ui.popup-daily','game.entities.buttons.button-more-games','game.entities.screen-overlay')['defines'](function(){
EntityMenuController=ig['Entity']['extend']({
'fullscreenEnter':new ig['Image']('media/graphics/game/btn-fullscreen-expand.png'),'fullscreenExit':new ig['Image']('media/graphics/game/btn-fullscreen-shrink.png'),'animSheet_btn_instruction':new ig['AnimationSheet']('media/graphics/game/btn-instruction.png',0x58,0x58),'animSheet_btn_play':new ig['AnimationSheet']('media/graphics/game/btn-play.png',0x1d6,0x14f),'animSheet_btn_sound_on':new ig['AnimationSheet']('media/graphics/game/btn-sound-on.png',0x57,0x58),'animSheet_btn_sound_off':new ig['AnimationSheet']('media/graphics/game/btn-sound-off.png',0x58,0x58),'title':new ig['Image']('media/graphics/game/title.png'),'backgroundColor':'#f0f1f7','lastWidth':0x0,'lastHeight':0x0,'init':function(_0x259340,_0x5a7a47,_0x2fde7d){
this['parent'](_0x259340,_0x5a7a47,_0x2fde7d),this['btn_fullscreen']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x1d,0x1d,{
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
}),this['btn_play']=ig['game']['spawnEntity'](EntityButton,0x0,0x64,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_play'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x1d6,'y':0x14f
},'anchorType':'center-middle','onReleased':this['toGameplay']['bind'](this)
}),_SETTINGS['MoreGames']['Enabled']&&(this['btn_moregames']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,0x1c2,{
'anchorType':'center-middle','anchorPivot':{
'x':0.5,'y':0.5
}
})),this['playTitleAnimation']();

},'update':function(){
if(this['lastWidth']!==ig['system']['width']||this['lastHeight']!==ig['system']['height'])this['onResolutionChange'](),this['lastWidth']=ig['system']['width'],this['lastHeight']=ig['system']['height'];
this['parent'](),ig['input']['pressed']('ENTER')&&(this['toGameplay'](),this['btn_play']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_play']['clickSound']));

},'draw':function(){
this['parent']();
var _0x4a8ba8=ig['system']['context'];
_0x4a8ba8['save'](),_0x4a8ba8['fillStyle']=this['backgroundColor'],_0x4a8ba8['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x4a8ba8['restore'](),this['title']['draw'](0.5*(ig['system']['width']-this['title']['width']),0.5*(ig['system']['height']-this['title']['height'])-0x164);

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
0xa<=ig['game']['sessionData']['level']?(this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['btn_play']['isLocked']=!0x0,this['btn_moregames']&&(this['btn_moregames']['isLocked']=!0x0,this['btn_moregames']['hide']()),this['popup_settings']=ig['game']['spawnEntity'](EntityPopupDaily,0x0,-0x53,{
'controller':this,'anchorType':'center-middle'
}),ig['game']['sortEntitiesDeferred']()):ig['game']['spawnEntity'](EntityScreenOverlay,0x0,0x0,{
'color':this['backgroundColor']
})['fade'](0x0,0x1,0.25,function(){
ig['game']['director']['jumpTo'](LevelGameplay);

}['bind'](this));

},'hideDaily':function(){
this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['btn_play']['isLocked']=!0x1,this['btn_moregames']&&(this['btn_moregames']['isLocked']=!0x1,this['btn_moregames']['show']()),this['popup_settings']['moveOut']();

},'onResolutionChange':function(){
this['btn_instruction']['setScale'](this['btn_instruction']['scale']['x'],this['btn_instruction']['scale']['y']),this['btn_sound']['setScale'](this['btn_sound']['scale']['x'],this['btn_sound']['scale']['y']);

},'toggleSound':function(){
ig['game']['sessionData']['sound']?(ig['game']['sessionData']['sound']=!0x1,ig['soundHandler']['muteSFX'](),ig['game']['sessionData']['music']=!0x1,ig['soundHandler']['muteBGM']()):(ig['game']['sessionData']['sound']=!0x0,ig['soundHandler']['unmuteSFX'](),ig['game']['sessionData']['music']=!0x0,ig['soundHandler']['unmuteBGM'](),ig['soundHandler']['sfxPlayer']['play']('button')),this['btn_sound']['isOn']=ig['game']['sessionData']['sound'],ig['game']['saveAll']();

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
'normal':'#e2feff','hover':'#f5fdfd','clicked':'#c0d6d7'
},'used':{
'normal':'#78abd6','hover':'#95b8d6','clicked':'#6a90af'
},'contain':{
'normal':'#ffbf00','hover':'#f8d66f','clicked':'#b88b03'
},'correct':{
'normal':'#63abff','hover':'#91c1f9','clicked':'#3775bd'
}
},'init':function(_0x413772,_0x57c496,_0x2b7031){
this['parent'](_0x413772,_0x57c496,_0x2b7031),this['setAnchoredPosition'](_0x413772,_0x57c496,'center-bottom'),this['colorSet']=this['color_sets']['none'],this['color']=this['colorSet']['normal'];

},'draw':function(){
var _0x34154d=ig['system']['context'];
_0x34154d['save'](),_0x34154d['globalAlpha']=this['alpha'],_0x34154d['fillStyle']=this['color'],_0x34154d['roundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y'],this['corner'],!0x0,!0x1),_0x34154d['globalAlpha']=this['fontAlpha'],_0x34154d['fillStyle']=this['fontColor'],_0x34154d['font']=this['fontSize']+'px\x20poppins-medium',_0x34154d['textBaseline']='middle',_0x34154d['textAlign']='center',_0x34154d['fillText'](this['label'],this['pos']['x']+0.5*this['size']['x']+this['labelOffset']['x'],this['pos']['y']+0.5*this['size']['y']+this['labelOffset']['y']),_0x34154d['restore']();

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

},'changeButtonState':function(_0x3e38af){
if(_0x3e38af>this['buttonState']){
this['buttonState']=_0x3e38af;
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
},'isLocked':!0x1,'init':function(_0x3d7321,_0x4dc2d5,_0x495e81){
this['parent'](_0x3d7321,_0x4dc2d5,_0x495e81),this['setAnchoredPosition'](_0x3d7321,_0x4dc2d5,'center-bottom'),this['setKeyboardLayout']();

},'setKeyboardLayout':function(){
for(var _0x1deae2=0x0;
_0x1deae2<this['layout']['length'];
_0x1deae2++)for(var _0x59d184=this['layout'][_0x1deae2],_0x59d184=_0x59d184['split']('\x20'),_0x2ca385=0.5*-this['keySize']['x']*(_0x59d184['length']-0x1)-0x7*Math['floor'](0.5*_0x59d184['length']),_0x563bd5=0x0;
_0x563bd5<_0x59d184['length'];
_0x563bd5++){
var _0x2a591a=_0x59d184[_0x563bd5],_0x2b7f8f=_0x563bd5*(this['keySize']['x']+0x7),_0x55ef01=_0x1deae2*(this['keySize']['y']+0xd),_0x27bc11,_0x272959,_0x406daf,_0xc85cb7=this['specialKeys'][_0x2a591a];
_0xc85cb7?(_0x27bc11=_0xc85cb7['label'],_0x272959=_0xc85cb7['labelSize'],_0x406daf=_0xc85cb7['size'],_0xc85cb7=0.5*(_0xc85cb7['size']['x']-this['keySize']['x']),_0x2b7f8f=0x0<_0x2b7f8f?_0x2b7f8f+_0xc85cb7:_0x2b7f8f-_0xc85cb7):(_0x27bc11=_0x2a591a,_0x272959=0x32,_0x406daf=this['keySize']),_0x2b7f8f=ig['game']['spawnEntity'](EntityButtonKeyboard,_0x2ca385+_0x2b7f8f,-0x10e+_0x55ef01,{
'keyboard':this,'key':_0x2a591a,'label':_0x27bc11,'fontSize':_0x272959,'size':_0x406daf,'portraitScaling':!0x0,'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566
}),this['keys'][_0x2a591a]=_0x2b7f8f;

}
},'pressed':function(_0x4e2607){
this['controller']['checkInput'](_0x4e2607);

},'changeButtonColor':function(_0x119ce1,_0x1df49d){
_0x119ce1=_0x119ce1['toUpperCase']();
var _0xc98d5d=this['keys'][_0x119ce1];
_0xc98d5d&&_0xc98d5d['changeButtonState'](_0x1df49d);

},'resetButtonState':function(){
for(var _0x5ca143 in this['keys'])this['keys'][_0x5ca143]['resetButtonState']();

},'onResolutionChange':function(){
for(var _0x577cfb in this['keys']){
var _0x52af94=this['keys'][_0x577cfb];
_0x52af94['setScale'](_0x52af94['scale']['x'],_0x52af94['scale']['y']);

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
},'fontSize':0x5b,'fontColor':'#1b1044','animSheet_empty':new ig['AnimationSheet']('media/graphics/game/box-empty.png',0x86,0x86),'animSheet_filled':new ig['AnimationSheet']('media/graphics/game/box-filled.png',0x86,0x86),'animSheet_contain':new ig['AnimationSheet']('media/graphics/game/box-contain.png',0x86,0x86),'animSheet_correct':new ig['AnimationSheet']('media/graphics/game/box-correct.png',0x86,0x86),'nextStateDelay':0x0,'nextState':!0x1,'nextLetter':!0x1,'init':function(_0x3b068b,_0x286096,_0x5579f3){
this['parent'](_0x3b068b,_0x286096,_0x5579f3),this['anims']['empty']=new ig['Animation'](this['animSheet_empty'],0x1,[0x0]),this['anims']['filled']=new ig['Animation'](this['animSheet_filled'],0x1,[0x0]),this['anims']['contain']=new ig['Animation'](this['animSheet_contain'],0x1,[0x0]),this['anims']['correct']=new ig['Animation'](this['animSheet_correct'],0x1,[0x0]),this['currentAnim']=this['anims']['empty'],this['setAnchoredPosition'](_0x3b068b,_0x286096,'center-middle'),this['setTweenAnimation']();

},'update':function(){
this['parent'](),0x0<this['nextStateDelay']&&(this['nextStateDelay']-=ig['system']['tick'],0x0>=this['nextStateDelay']&&this['toNextState']());

},'updateScale':function(){
this['setScale'](this['boxScale']['x'],this['boxScale']['y']);

},'draw':function(){
this['parent']();
var _0x23891b=ig['system']['context'];
_0x23891b['save'](),_0x23891b['translate'](this['pos']['x']+0.5*this['size']['x']+this['letterOffset']['x'],this['pos']['y']+0.5*this['size']['y']+this['letterOffset']['y']),_0x23891b['scale'](this['scale']['x'],this['scale']['y']),_0x23891b['fillStyle']=this['fontColor'],_0x23891b['font']=this['fontSize']+'px\x20poppins-medium',_0x23891b['textBaseline']='middle',_0x23891b['textAlign']='center',_0x23891b['fillText'](this['letter'],0x0,0x0),_0x23891b['restore']();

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

},'changeLetter':function(_0x488e1d){
'string'==typeof _0x488e1d&&(this['letter']=_0x488e1d),this['nextStateDelay']=0x0;

},'clearLetter':function(){
this['letter']=EntityLetterBox['prototype']['letter'],this['nextStateDelay']=0x0;

},'changeState':function(_0x2d2e61){
this['nextStateDelay']=0x0;
if('number'==typeof _0x2d2e61)switch(_0x2d2e61){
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

},'changeStateOnTime':function(_0x581870,_0x393fc1,_0x3d258d){
this['nextLetter']=_0x581870,this['nextState']=_0x393fc1,this['nextStateDelay']=_0x3d258d;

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
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup-screen.png',0x408,0x331),'animSheet_btn_continue':new ig['AnimationSheet']('media/graphics/game/btn-continue.png',0x116,0xaa),'img_hiddenWord':new ig['Image']('media/graphics/game/hidden-word.png'),'overlayColor':'#1a1044','overlayAlpha':0x0,'titleFontColor':'#171741','titleFontSize':0x5f,'scoreHeaderFontColor':'#171741','scoreHeaderFontSize':0x37,'scoreFontColor':'#171741','scoreFontSize':0x5b,'hiddenWordFontColor':'#171741','hiddenWordFontSize':0x50,'hiddenWordHeaderFontColor':'#f5f6f6','hiddenWordHeaderFontSize':0x28,'title':'','init':function(_0x5f04f6,_0x3927e9,_0x449d02){
this['parent'](_0x5f04f6,_0x3927e9,_0x449d02),this['addAnim']('idle',0x1,[0x0]),this['btn_continue']=ig['game']['spawnEntity'](EntityButton,0x0,0xbe,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_continue'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x116,'y':0xaa
},'anchorType':'center-middle','onReleased':this['onContinueButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),this['moveIn'](),this['hiddenWord']=this['controller']['hidden_word']['toUpperCase'](),this['hiddenWord']=this['hiddenWord']['split']('')['join']('\x20');

},'update':function(){
this['parent'](),ig['input']['pressed']('ENTER')&&(this['onContinueButtonClick'](),this['btn_continue']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_continue']['clickSound']));

},'draw':function(){
var _0x257c00=ig['system']['context'];
_0x257c00['save'](),_0x257c00['globalAlpha']=this['overlayAlpha'],_0x257c00['fillStyle']=this['overlayColor'],_0x257c00['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x257c00['globalAlpha']=0x1,this['parent']();
var _0x5b608e=this['pos']['x']+0.5*this['size']['x'];
_0x257c00['globalAlpha']=this['currentAnim']['alpha'],_0x257c00['font']=this['titleFontSize']+'px\x20poppins-medium',_0x257c00['fillStyle']=this['titleFontColor'],_0x257c00['textAlign']='center',_0x257c00['textBaseline']='middle',_0x257c00['fillText'](this['title'],_0x5b608e,this['pos']['y']+0x5a),this['img_hiddenWord']['draw'](this['pos']['x']+0.5*(this['size']['x']-this['img_hiddenWord']['width']),this['pos']['y']+0x96),_0x257c00['fillStyle']=this['hiddenWordHeaderFontColor'],_0x257c00['font']=this['hiddenWordHeaderFontSize']+'px\x20poppins-medium',_0x257c00['fillText'](_STRINGS['Game']['HiddenWord'],_0x5b608e,this['pos']['y']+0xc0),_0x257c00['fillStyle']=this['hiddenWordFontColor'],_0x257c00['font']=this['hiddenWordFontSize']+'px\x20poppins-medium',_0x257c00['fillText'](this['hiddenWord'],_0x5b608e,this['pos']['y']+0x136),_0x257c00['font']=this['scoreHeaderFontSize']+'px\x20poppins-medium',_0x257c00['fillStyle']=this['scoreHeaderFontColor'],_0x257c00['fillText'](_STRINGS['Game']['Score'],_0x5b608e,this['pos']['y']+0x1c2),_0x257c00['font']=this['scoreFontSize']+'px\x20poppins-medium',_0x257c00['fillStyle']=this['scoreFontColor'],_0x257c00['fillText'](this['controller']['score'],_0x5b608e,this['pos']['y']+0x217),_0x257c00['restore']();

},'onContinueButtonClick':function(){
var _0x1458d3=function(){
this['controller']['enableControls'](),this['controller']['hideConfetti'](),this['controller']['nextWord'](),this['kill']();

}['bind'](this);
this['moveOut'](_0x1458d3);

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
},'anchoredOffsetY':0x5a
},0.2,{
'delay':0.5,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start']();

},'moveOut':function(_0x62733){
this['btn_continue']['isLocked']=!0x0,this['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c,'overlayAlpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':_0x62733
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
'x':0x408,'y':0x331
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup-screen.png',0x408,0x331),'animSheet_btn_continue':new ig['AnimationSheet']('media/graphics/game/btn-continue.png',0x116,0xaa),'img_hiddenWord':new ig['Image']('media/graphics/game/hidden-word.png'),'overlayColor':'#1a1044','overlayAlpha':0x0,'titleFontColor':'#171741','titleFontSize':0x5f,'scoreHeaderFontColor':'#171741','scoreHeaderFontSize':0x37,'scoreFontColor':'#171741','scoreFontSize':0x5b,'hiddenWordFontColor':'#171741','hiddenWordFontSize':0x50,'hiddenWordHeaderFontColor':'#f5f6f6','hiddenWordHeaderFontSize':0x28,'title':'','init':function(_0x591bc4,_0x40eb11,_0x41029e){
this['parent'](_0x591bc4,_0x40eb11,_0x41029e),this['addAnim']('idle',0x1,[0x0]),this['btn_continue']=ig['game']['spawnEntity'](EntityButton,0x0,0x118,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_continue'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x116,'y':0xaa
},'anchorType':'center-middle','onReleased':this['onContinueButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),this['moveIn'](),this['hiddenWord']=this['controller']['hidden_word']['toUpperCase'](),this['hiddenWord']=this['hiddenWord']['split']('')['join']('\x20');

},'update':function(){
this['parent'](),ig['input']['pressed']('ENTER')&&(this['onContinueButtonClick'](),this['btn_continue']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_continue']['clickSound']));

},'draw':function(){
var _0x11bbd3=ig['system']['context'];
_0x11bbd3['save'](),_0x11bbd3['globalAlpha']=this['overlayAlpha'],_0x11bbd3['fillStyle']=this['overlayColor'],_0x11bbd3['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x11bbd3['globalAlpha']=0x1,this['parent']();
var _0x5b5473=this['pos']['x']+0.5*this['size']['x'];
_0x11bbd3['globalAlpha']=this['currentAnim']['alpha'],_0x11bbd3['font']=this['titleFontSize']+'px\x20poppins-medium',_0x11bbd3['fillStyle']=this['titleFontColor'],_0x11bbd3['textAlign']='center',_0x11bbd3['textBaseline']='middle',_0x11bbd3['fillText'](this['title'],_0x5b5473,this['pos']['y']+0x5a),this['img_hiddenWord']['draw'](this['pos']['x']+0.5*(this['size']['x']-this['img_hiddenWord']['width']),this['pos']['y']+0x96),_0x11bbd3['fillStyle']=this['hiddenWordHeaderFontColor'],_0x11bbd3['font']=this['hiddenWordHeaderFontSize']+'px\x20poppins-medium',_0x11bbd3['fillText'](_STRINGS['Game']['HiddenWord'],_0x5b5473,this['pos']['y']+0xc0),_0x11bbd3['fillStyle']=this['hiddenWordFontColor'],_0x11bbd3['font']=this['hiddenWordFontSize']+'px\x20poppins-medium',_0x11bbd3['fillText'](this['hiddenWord'],_0x5b5473,this['pos']['y']+0x136),_0x11bbd3['font']=this['scoreHeaderFontSize']+'px\x20poppins-medium',_0x11bbd3['fillStyle']=this['scoreHeaderFontColor'],_0x11bbd3['fillText'](_STRINGS['Game']['Score'],_0x5b5473,this['pos']['y']+0x1c2),_0x11bbd3['font']=this['scoreFontSize']+'px\x20poppins-medium',_0x11bbd3['fillStyle']=this['scoreFontColor'],_0x11bbd3['fillText'](this['controller']['score'],_0x5b5473,this['pos']['y']+0x217),_0x11bbd3['restore']();

},'onContinueButtonClick':function(){
var _0x34dd34=function(){
this['controller']['enableControls'](),this['controller']['hideConfetti'](),this['controller']['nextWord'](),this['kill']();

}['bind'](this);
this['moveOut'](_0x34dd34);

},'kill':function(){
this['parent'](),this['btn_continue']['kill']();

},'moveIn':function(){
this['btn_continue']['isLocked']=!0x0,this['currentAnim']['alpha']=0x0,this['anchoredOffsetY']=0x12c,this['tween']({
'currentAnim':{
'alpha':0x1
},'anchoredOffsetY':0x0,'overlayAlpha':0.5
},0.2,{
'delay':0x0,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut'],'onComplete':function(){
this['btn_continue']['isLocked']=!0x1;

}['bind'](this)
})['start'](),this['btn_continue']['currentAnim']['alpha']=0x0,this['btn_continue']['anchoredOffsetY']=0x12c,this['btn_continue']['tween']({
'currentAnim':{
'alpha':0x1
},'anchoredOffsetY':0x0
},0.2,{
'delay':0x0,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start']();

},'moveOut':function(_0x772871){
this['btn_continue']['isLocked']=!0x0,this['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c,'overlayAlpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':_0x772871
})['start'](),this['btn_continue']['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-invalid-word')['requires']('impact.entity')['defines'](function(){
EntityPopupInvalidWord=ig['Entity']['extend']({
'zIndex':0x14,'size':{
'x':0x384,'y':0xb4
},'anchorPivot':{
'x':0.5,'y':0.5
},'color':'#f0f1f7','strokeColor':'#958dbe','strokeThickness':0x8,'corner':0x19,'fontColor':'#1b1044','fontSize':0x40,'visible':!0x1,'showDuration':0x1,'init':function(_0x55796f,_0x5a9f42,_0x2d53ab){
this['parent'](_0x55796f,_0x5a9f42,_0x2d53ab),this['showTimer']=new ig['Timer'](this['showDuration']),this['showTimer']['pause']();

},'update':function(){
this['parent'](),this['visible']&&0x0<=this['showTimer']['delta']()&&this['controller']['hideInvalidWord']();

},'draw':function(){
this['parent']();
if(this['visible']){
var _0xd518a2=ig['system']['context'];
_0xd518a2['save']();
var _0xc0b4c0=0x0<this['strokeThickness'];
_0xd518a2['fillStyle']=this['color'],_0xc0b4c0&&(_0xd518a2['strokeStyle']=this['strokeColor'],_0xd518a2['lineWidth']=this['strokeThickness']),_0xd518a2['roundRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y'],this['corner'],!0x0,_0xc0b4c0),_0xd518a2['fillStyle']=this['fontColor'],_0xd518a2['textBaseline']='middle',_0xd518a2['textAlign']='center',_0xd518a2['font']=this['fontSize']+'px\x20poppins-light',_0xd518a2['fillText'](_STRINGS['Game']['WordNotFound'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']),_0xd518a2['restore']();

}
},'show':function(){
this['visible']||(this['visible']=!0x0,this['showTimer']['reset'](),this['showTimer']['unpause']());

},'hide':function(){
this['visible']=!0x1,this['showTimer']['pause']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ui.popup-finished')['requires']('impact.entity','game.entities.buttons.button')['defines'](function(){
EntityPopupFinished=ig['Entity']['extend']({
'zIndex':0x14,'size':{
'x':0x408,'y':0x331
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet':new ig['AnimationSheet']('media/graphics/game/popup-screen.png',0x408,0x331),'animSheet_btn_continue':new ig['AnimationSheet']('media/graphics/game/btn-home.png',0x116,0xa9),'img_scoreBox':new ig['Image']('media/graphics/game/score-box.png'),'overlayColor':'#1a1044','overlayAlpha':0x0,'titleFontColor':'#171741','titleFontSize':0x7b,'scoreHeaderFontColor':'#f5f6f6','scoreHeaderFontSize':0x2a,'scoreFontColor':'#171741','scoreFontSize':0x5b,'init':function(_0x119580,_0x438e89,_0x35e94d){
this['parent'](_0x119580,_0x438e89,_0x35e94d),this['addAnim']('idle',0x1,[0x0]),this['btn_continue']=ig['game']['spawnEntity'](EntityButton,0x0,0xd2,{
'animations':{
'normal':{
'animSheet':this['animSheet_btn_continue'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'size':{
'x':0x116,'y':0xaa
},'anchorType':'center-middle','onReleased':this['onContinueButtonClick']['bind'](this),'zIndex':this['zIndex']+0x1
}),this['moveIn']();

},'update':function(){
this['parent'](),ig['input']['pressed']('ENTER')&&(this['onContinueButtonClick'](),this['btn_continue']['clickSound']&&ig['soundHandler']['sfxPlayer']['play'](this['btn_continue']['clickSound']));

},'draw':function(){
var _0x376ec7=ig['system']['context'];
_0x376ec7['save'](),_0x376ec7['globalAlpha']=this['overlayAlpha'],_0x376ec7['fillStyle']=this['overlayColor'],_0x376ec7['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x376ec7['globalAlpha']=0x1,this['parent']();
var _0x159ec2=this['pos']['x']+0.5*this['size']['x'];
_0x376ec7['globalAlpha']=this['currentAnim']['alpha'],_0x376ec7['font']=this['titleFontSize']+'px\x20poppins-medium',_0x376ec7['fillStyle']=this['titleFontColor'],_0x376ec7['textAlign']='center',_0x376ec7['textBaseline']='middle',_0x376ec7['fillText'](_STRINGS['Game']['WellDone'],_0x159ec2,this['pos']['y']+0x5a),_0x376ec7['font']='50px\x20poppins-medium',_0x376ec7['fillText'](_STRINGS['Game']['PuzzleFinished'][0x0],_0x159ec2,this['pos']['y']+0xb4),_0x376ec7['fillText'](_STRINGS['Game']['PuzzleFinished'][0x1],_0x159ec2,this['pos']['y']+0xf0),this['img_scoreBox']['draw'](_0x159ec2-0.5*this['img_scoreBox']['width']-0xde,this['pos']['y']+0x11b),this['img_scoreBox']['draw'](_0x159ec2-0.5*this['img_scoreBox']['width']+0xde,this['pos']['y']+0x11b),_0x376ec7['font']=this['scoreHeaderFontSize']+'px\x20poppins-medium',_0x376ec7['fillStyle']=this['scoreHeaderFontColor'],_0x376ec7['fillText'](_STRINGS['Game']['Score'],_0x159ec2-0xde,this['pos']['y']+0x145),_0x376ec7['fillText'](_STRINGS['Game']['BestScore'],_0x159ec2+0xde,this['pos']['y']+0x145),_0x376ec7['font']=this['scoreFontSize']+'px\x20poppins-medium',_0x376ec7['fillStyle']=this['scoreFontColor'],_0x376ec7['fillText'](this['controller']['score'],_0x159ec2-0xde,this['pos']['y']+0x1d1),_0x376ec7['fillText'](this['controller']['bestScore'],_0x159ec2+0xde,this['pos']['y']+0x1d1),_0x376ec7['restore']();

},'onContinueButtonClick':function(){
var _0x46d50c=function(){
ig['game']['director']['jumpTo'](LevelMenu),this['kill']();

}['bind'](this);
this['moveOut'](_0x46d50c);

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
},'anchoredOffsetY':0x55
},0.2,{
'delay':0.5,'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start']();

},'moveOut':function(_0x547ac1){
this['btn_continue']['isLocked']=!0x0,this['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c,'overlayAlpha':0x0
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':_0x547ac1
})['start'](),this['btn_continue']['tween']({
'currentAnim':{
'alpha':0x0
},'anchoredOffsetY':0x12c
},0.2,{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.confetti')['requires']('impact.entity')['defines'](function(){
EntityConfetti=ig['Entity']['extend']({
'size':{
'x':0x0,'y':0x0
},'particles':[],'maxParticles':0x0,'particleLimit':0x12c,'anglex':0x0,'alpha':0x0,'active':!0x1,'zIndex':0x13,'init':function(_0x177fa3,_0x452412,_0x4e9a33){
this['parent'](_0x177fa3,_0x452412,_0x4e9a33),this['maxParticles']=0x64,_0x177fa3='255,0,0\x20255,0,0\x20255,0,0\x200,0,255\x200,0,255\x200,0,255\x20255,255,255\x20255,255,255'['split']('\x20'),_0x4e9a33['hp']&&_0x177fa3['push']('250,202,23');
for(_0x4e9a33=0x0;
_0x4e9a33<this['maxParticles'];
_0x4e9a33++)this['particles']['push']({
'x':Math['random']()*ig['system']['width'],'y':Math['random']()*ig['system']['height'],'r':this['randomInt'](0x14,0x3c),'d':Math['random']()*this['maxParticles']+0x5,'color':'rgba('+_0x177fa3[this['randomInt'](0x0,_0x177fa3['length']-0x1)]+',\x200.7)','tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':0.07*Math['random']()+0.05,'tiltAngle':0x0
});

},'randomInt':function(_0x9ec797,_0x59037e){
return Math['floor'](Math['random']()*(_0x59037e-_0x9ec797+0x1))+_0x9ec797;

},'update':function(){
if(this['active']){
this['anglex']+=0.01;
for(var _0x5be625=0x0;
_0x5be625<this['maxParticles'];
_0x5be625++){
var _0x46873f=this['particles'][_0x5be625];
_0x46873f['tiltAngle']+=_0x46873f['tiltAngleIncremental'],_0x46873f['y']+=(Math['cos'](this['anglex']+_0x46873f['d'])+0x1+_0x46873f['r']/0x2)/0x2,_0x46873f['x']+=Math['sin'](this['anglex']),_0x46873f['tilt']=0xf*Math['sin'](_0x46873f['tiltAngle']-_0x5be625/0x3);
if(_0x46873f['x']>ig['system']['width']+0x5||-0x5>_0x46873f['x']||_0x46873f['y']>ig['system']['height'])this['particles'][_0x5be625]=0x0<_0x5be625%0x5||0x0==_0x5be625%0x2?{
'x':Math['random']()*ig['system']['width'],'y':-0xa,'r':_0x46873f['r'],'d':_0x46873f['d'],'color':_0x46873f['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngle':_0x46873f['tiltAngle'],'tiltAngleIncremental':_0x46873f['tiltAngleIncremental']
}:0x0<Math['sin'](this['anglex'])?{
'x':-0x5,'y':Math['random']()*ig['system']['height'],'r':_0x46873f['r'],'d':_0x46873f['d'],'color':_0x46873f['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':_0x46873f['tiltAngleIncremental']
}:{
'x':ig['system']['width']+0x5,'y':Math['random']()*ig['system']['height'],'r':_0x46873f['r'],'d':_0x46873f['d'],'color':_0x46873f['color'],'tilt':Math['floor'](0xa*Math['random']())-0xa,'tiltAngleIncremental':_0x46873f['tiltAngleIncremental']
};

}this['parent']();

}
},'draw':function(){
this['active']&&(this['parent'](),this['manualDraw']());

},'manualDraw':function(){
var _0x5b4d2f=ig['system']['context'];
_0x5b4d2f['save'](),_0x5b4d2f['globalAlpha']=this['alpha'];
for(var _0x10c3a7=0x0;
_0x10c3a7<this['maxParticles'];
_0x10c3a7++){
var _0x251cf1=this['particles'][_0x10c3a7];
_0x5b4d2f['beginPath'](),_0x5b4d2f['lineWidth']=_0x251cf1['r']/0x2,_0x5b4d2f['strokeStyle']=_0x251cf1['color'],_0x5b4d2f['moveTo'](_0x251cf1['x']+_0x251cf1['tilt']+_0x251cf1['r']/0x4,_0x251cf1['y']),_0x5b4d2f['lineTo'](_0x251cf1['x']+_0x251cf1['tilt'],_0x251cf1['y']+_0x251cf1['tilt']+_0x251cf1['r']/0x4),_0x5b4d2f['stroke']();

}_0x5b4d2f['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-toggle','game.entities.ui.keyboard','game.entities.ui.letter-box','game.entities.ui.popup-win','game.entities.ui.popup-game-over','game.entities.ui.popup-instruction','game.entities.ui.popup-invalid-word','game.entities.ui.popup-finished','game.entities.confetti')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'size':{
'x':0x408,'y':0x578
},'anchorPivot':{
'x':0.5,'y':0.5
},'animSheet_btn_instruction':new ig['AnimationSheet']('media/graphics/game/btn-instruction.png',0x58,0x58),'animSheet_btn_giveup':new ig['AnimationSheet']('media/graphics/game/btn-give-up.png',0xe2,0x46),'animSheet_btn_sound_on':new ig['AnimationSheet']('media/graphics/game/btn-sound-on.png',0x57,0x58),'animSheet_btn_sound_off':new ig['AnimationSheet']('media/graphics/game/btn-sound-off.png',0x58,0x58),'animSheet_btn_skip':new ig['AnimationSheet']('media/graphics/game/btn-skip-puzzle.png',0x123,0x3c),'maxWordLength':0x5,'maxTry':0x6,'additionalTries':0x0,'hidden_word':'','player_answer':'','player_answers':[],'letterBoxes':[],'currentRow':0x0,'currentColumn':0x0,'backgroundColor':'#f4f4f9','typingAreaColor':'#f0f1f7','typingAreaStrokeColor':'#c4c0d3','typingAreaStrokeThickness':0x4,'score':0x0,'bestScore':0x0,'receiveInput':!0x0,'gameEnded':!0x1,'giveUp':!0x1,'letterCheckStates':[],'letterBoxStates':[],'letterBoxAnimState':0x0,'letterBoxAnimations':{
'none':0x0,'flip':0x1,'jump':0x2,'delete':0x3
},'letterBoxAnimInterval':0x0,'letterBoxAnimTimer':0x0,'letterBoxAnimColumn':0x0,'lastWidth':0x0,'lastHeight':0x0,'portraitScaling':!0x0,'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'curLevel':0x0,'init':function(_0x12204b,_0x2258ef,_0x2938a0){
this['parent'](_0x12204b,_0x2258ef,_0x2938a0),this['setAnchoredPosition'](0x0,0x0,'center-middle'),this['keyboard']=ig['game']['spawnEntity'](EntityKeyboard,0x0,0x0,{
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
}),_SETTINGS['RewardedAds']['Enabled']&&(this['btn_skip']=ig['game']['spawnEntity'](EntityButton,0x145,-0x172,{
'size':{
'x':0x123,'y':0x3c
},'anchorType':'bottom','animations':{
'normal':{
'animSheet':this['animSheet_btn_skip'],'frameTime':0x1,'sequence':[0x0],'stop':!0x0
}
},'normalColor':null,'onReleased':this['onSkipClick']['bind'](this),'maxPortraitAnchorScale':1.3566,'maxPortraitScale':1.3566,'portraitScaling':!0x0
})),_0x2938a0=this['maxWordLength'];
var _0x56b48b=this['maxTry'],_0x10319b=0x5,_0x4e1c59=0x43-0x43*_0x2938a0-_0x10319b*Math['floor'](0.5*_0x2938a0),_0x310ec3=0x43-0x43*_0x56b48b-_0x10319b*Math['floor'](0.5*_0x56b48b)-0x87,_0x10319b=0x86+_0x10319b;
for(_0x2258ef=0x0;
_0x2258ef<_0x56b48b;
_0x2258ef++){
this['letterBoxes']['push']([]);
for(_0x12204b=0x0;
_0x12204b<_0x2938a0;
_0x12204b++){
var _0xd6001c=ig['game']['spawnEntity'](EntityLetterBox,_0x4e1c59+_0x10319b*_0x12204b,_0x310ec3+_0x10319b*_0x2258ef,{
'portraitScaling':!0x0,'maxPortraitAnchorScale':1.5,'maxPortraitScale':1.5
});
this['letterBoxes'][_0x2258ef]['push'](_0xd6001c);

}
}this['nextWord'](),ig['game']['firstPlayTutorial']&&(ig['game']['firstPlayTutorial']=!0x1,this['showInstruction'](!0x0));
for(_0x12204b=0x0;
_0x12204b<this['maxWordLength'];
_0x12204b++)this['letterCheckStates']['push']({
'state':ig['game']['letterStates']['none'],'index':-0x1
}),this['letterBoxStates']['push'](ig['game']['letterStates']['none']);
var _0x113fc1=ig['game']['spawnEntity'](EntityScreenOverlay,0x0,0x0,{
'color':this['backgroundColor'],'alpha':0x1
});
_0x113fc1['fade'](0x1,0x0,0.25,function(){
_0x113fc1['kill']();

}['bind'](_0x113fc1)),ig['game']['sortEntitiesDeferred'](),this['score']=ig['game']['sessionData']['curScore'];

},'update':function(){
if(this['lastWidth']!==ig['system']['width']||this['lastHeight']!==ig['system']['height'])this['onResolutionChange'](),this['lastWidth']=ig['system']['width'],this['lastHeight']=ig['system']['height'];
this['parent'](),this['checkButtonInput'](),0x5>=this['currentRow']&&this['updateLetterBoxAnimation']();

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
var _0x5a834f=this['letterBoxes'][this['currentRow']][this['letterBoxAnimColumn']],_0x51f6c7=this['letterBoxStates'][this['letterBoxAnimColumn']];
_0x5a834f['flipHorizontal'](),_0x5a834f['changeStateOnTime'](!0x1,_0x51f6c7,0.1),this['letterBoxAnimColumn']++,this['letterBoxAnimTimer']=this['letterBoxAnimInterval'],this['keyboard']['changeButtonColor'](_0x5a834f['letter'],_0x51f6c7),_0x51f6c7===ig['game']['letterStates']['contain']||_0x51f6c7===ig['game']['letterStates']['correct']?ig['soundHandler']['sfxPlayer']['play']('letter'+this['letterBoxAnimColumn']):ig['soundHandler']['sfxPlayer']['play']('flip');

}
},'updateLetterBoxJump':function(){
this['letterBoxAnimColumn']>=this['maxWordLength']?(this['letterBoxAnimState']=this['letterBoxAnimations']['none'],this['showWin']()):(this['letterBoxes'][this['currentRow']][this['letterBoxAnimColumn']]['jump'](),this['letterBoxAnimColumn']++,this['letterBoxAnimTimer']=this['letterBoxAnimInterval']);

},'updateLetterBoxDelete':function(){
if(this['letterBoxAnimColumn']>=this['maxWordLength'])this['letterBoxAnimState']=this['letterBoxAnimations']['none'],this['receiveInput']=!0x0;
else{
var _0x183947=this['letterBoxes'][this['currentRow']][this['maxWordLength']-this['letterBoxAnimColumn']-0x1];
_0x183947['flipHorizontal'](),_0x183947['changeStateOnTime']('',ig['game']['letterStates']['none'],0.1),this['letterBoxAnimColumn']++,this['letterBoxAnimTimer']=this['letterBoxAnimInterval'];

}
},'playLetterBoxAnimation':function(_0x586c48,_0x3a8486){
this['letterBoxAnimState']=_0x586c48,this['letterBoxAnimTimer']=this['letterBoxAnimInterval']=_0x3a8486,this['letterBoxAnimColumn']=0x0;

},'draw':function(){
this['parent']();
var _0x2e9775=ig['system']['context'];
_0x2e9775['save'](),_0x2e9775['fillStyle']=this['backgroundColor'],_0x2e9775['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x2e9775['fillStyle']=this['typingAreaColor'],_0x2e9775['strokeStyle']=this['typingAreaStrokeColor'],_0x2e9775['lineWidth']=this['typingAreaStrokeThickness'],_0x2e9775['fillRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height']),_0x2e9775['strokeRect'](this['pos']['x'],0x0,this['size']['x'],ig['system']['height']),_0x2e9775['fillStyle']='#1b1044',_0x2e9775['textBaseline']='middle',_0x2e9775['textAlign']='center',_0x2e9775['font']='80px\x20poppins-medium',0x834<ig['system']['height']&&Math['min'](0x1,(ig['system']['height']-0x834)/0x2bc),_0x2e9775['fillText'](this['score'],0.5*ig['system']['width'],0x6e),_0x2e9775['font']='30px\x20poppins-medium',_0x2e9775['fillText'](_STRINGS['Game']['Puzzle']+'\x20'+(this['curLevel']+0x1)+'/10',0.5*ig['system']['width'],0x2d),_0x2e9775['restore']();

},'checkButtonInput':function(){
this['receiveInput']&&!this['gameEnded']&&(ig['input']['pressed']('A')?this['addLetter']('a'):ig['input']['pressed']('B')?this['addLetter']('b'):ig['input']['pressed']('C')?this['addLetter']('c'):ig['input']['pressed']('D')?this['addLetter']('d'):ig['input']['pressed']('E')?this['addLetter']('e'):ig['input']['pressed']('F')?this['addLetter']('f'):ig['input']['pressed']('G')?this['addLetter']('g'):ig['input']['pressed']('H')?this['addLetter']('h'):ig['input']['pressed']('I')?this['addLetter']('i'):ig['input']['pressed']('J')?this['addLetter']('j'):ig['input']['pressed']('K')?this['addLetter']('k'):ig['input']['pressed']('L')?this['addLetter']('l'):ig['input']['pressed']('M')?this['addLetter']('m'):ig['input']['pressed']('N')?this['addLetter']('n'):ig['input']['pressed']('O')?this['addLetter']('o'):ig['input']['pressed']('P')?this['addLetter']('p'):ig['input']['pressed']('Q')?this['addLetter']('q'):ig['input']['pressed']('R')?this['addLetter']('r'):ig['input']['pressed']('S')?this['addLetter']('s'):ig['input']['pressed']('T')?this['addLetter']('t'):ig['input']['pressed']('U')?this['addLetter']('u'):ig['input']['pressed']('V')?this['addLetter']('v'):ig['input']['pressed']('W')?this['addLetter']('w'):ig['input']['pressed']('X')?this['addLetter']('x'):ig['input']['pressed']('Y')?this['addLetter']('y'):ig['input']['pressed']('Z')?this['addLetter']('z'):ig['input']['pressed']('DELETE')?this['removeLetter']():ig['input']['pressed']('ENTER')&&this['checkAnswer']());

},'checkInput':function(_0x22fe6e){
this['receiveInput']&&!this['gameEnded']&&('ENTER'==_0x22fe6e?this['checkAnswer']():'DELETE'==_0x22fe6e?this['removeLetter']():this['addLetter'](_0x22fe6e));

},'addLetter':function(_0x4331d4){
if(!(this['currentColumn']>=this['maxWordLength'])){
this['player_answer']+=_0x4331d4['toLowerCase']();
var _0x114978=this['letterBoxes'][this['currentRow']][this['currentColumn']];
_0x114978['changeLetter'](_0x4331d4['toUpperCase']()),_0x114978['scaleUp'](),this['currentColumn']++,ig['soundHandler']['sfxPlayer']['play']('typing');

}
},'removeLetter':function(){
0x0>=this['currentColumn']||(this['player_answer']=this['player_answer']['slice'](0x0,this['player_answer']['length']-0x1),0x0<this['currentColumn']&&this['letterBoxes'][this['currentRow']][this['currentColumn']-0x1]['changeLetter'](''),this['currentColumn']--,ig['soundHandler']['sfxPlayer']['play']('typing'));

},'checkAnswer':function(){
if(this['player_answer']['length']==this['maxWordLength']){
if(-0x1<_PUZZLE_WORDS['indexOf'](this['player_answer'])||-0x1<_WORDS['indexOf'](this['player_answer'])){
for(var _0x273618=0x0;
_0x273618<this['maxWordLength'];
_0x273618++){
this['letterBoxStates'][_0x273618]=ig['game']['letterStates']['filled'];
var _0x10bffe=this['letterCheckStates'][_0x273618];
_0x10bffe['state']=ig['game']['letterStates']['none'],_0x10bffe['index']=-0x1;

}this['receiveInput']=!0x1;
for(var _0x549606=this['player_answer']['split'](''),_0x3e5a8d={

},_0x273618=0x0;
_0x273618<this['hidden_word']['length'];
_0x273618++)_0x3e5a8d[this['hidden_word'][_0x273618]]||(_0x3e5a8d[this['hidden_word'][_0x273618]]={
'occurance':0x0
}),_0x3e5a8d[this['hidden_word'][_0x273618]]['occurance']++;
for(_0x273618=0x0;
_0x273618<this['maxWordLength'];
_0x273618++)if(_0x10bffe=this['letterCheckStates'][_0x273618],_0x3e5a8d[_0x549606[_0x273618]]&&0x0==_0x3e5a8d[_0x549606[_0x273618]]['occurance']){
if(_0x10bffe['state']=ig['game']['letterStates']['none'],_0x10bffe['index']=-0x1,_0x549606[_0x273618]==this['hidden_word'][_0x273618]){
for(var _0x349019=0x0;
_0x349019<_0x273618;
_0x349019++)if(this['letterCheckStates'][_0x349019]['state']==ig['game']['letterStates']['contain']){
this['letterCheckStates'][_0x349019]['state']=ig['game']['letterStates']['none'],this['letterCheckStates'][_0x349019]['index']=-0x1,_0x10bffe['state']=ig['game']['letterStates']['correct'],_0x10bffe['index']=_0x273618,_0x549606[_0x273618]=null;
break;

}
}
}else _0x549606[_0x273618]==this['hidden_word'][_0x273618]?(_0x10bffe['state']=ig['game']['letterStates']['correct'],_0x10bffe['index']=_0x273618,_0x3e5a8d[_0x549606[_0x273618]]['occurance']--,_0x549606[_0x273618]=null):-0x1<this['hidden_word']['indexOf'](_0x549606[_0x273618])&&(_0x10bffe['state']=ig['game']['letterStates']['contain'],_0x10bffe['index']=_0x273618,_0x3e5a8d[_0x549606[_0x273618]]['occurance']--);
for(_0x273618=0x0;
_0x273618<this['maxWordLength'];
_0x273618++)_0x10bffe=this['letterCheckStates'][_0x273618],-0x1<_0x10bffe['index']&&this['letterBoxStates'][_0x10bffe['index']]!==ig['game']['letterStates']['correct']&&(this['letterBoxStates'][_0x10bffe['index']]=_0x10bffe['state']);
this['playLetterBoxAnimation'](this['letterBoxAnimations']['flip'],0.2);

}else this['showInvalidWord']();

}ig['soundHandler']['sfxPlayer']['play']('button');

},'clearLetters':function(){
this['player_answer']='';
for(var _0xc73370=this['maxWordLength'],_0x569d0b=this['maxTry'],_0x38709b=0x0;
_0x38709b<_0x569d0b;
_0x38709b++)for(var _0x558679=0x0;
_0x558679<_0xc73370;
_0x558679++){
var _0x572ab3=this['letterBoxes'][_0x38709b][_0x558679];
''!=_0x572ab3['letter']&&(_0x572ab3['flipHorizontal'](),_0x572ab3['changeStateOnTime']('',ig['game']['letterStates']['none'],0.1));

}this['receiveInput']=!0x0,ig['soundHandler']['sfxPlayer']['play']('flip');

},'clearRow':function(){
this['player_answer']='',this['currentColumn']=0x0,this['playLetterBoxAnimation'](this['letterBoxAnimations']['delete'],0.05),ig['soundHandler']['sfxPlayer']['play']('flip');

},'nextRow':function(){
this['currentRow']++,this['currentColumn']=0x0,this['player_answer']='',this['receiveInput']=!0x0,this['player_answers']['length']-this['additionalTries']>=this['maxTry']&&this['gameover']();

},'nextWord':function(){
this['curLevel']=ig['game']['sessionData']['level'],this['additionalTries']=0x0,this['hidden_word']=ig['game']['hiddenWordPool'][ig['game']['sessionData']['level']],this['clearLetters'](),this['player_answers']=[],this['receiveInput']=!0x0,this['btn_giveup']['isLocked']=!0x1,this['btn_skip']&&(this['btn_skip']['isLocked']=!0x1),this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['keyboard']['isLocked']=!0x1,this['currentColumn']=this['currentRow']=0x0,this['keyboard']['resetButtonState']();

},'correctAnswer':function(){
console['log']('CORERECT\x20ANSWER'),this['receiveInput']=!0x1,this['btn_giveup']['isLocked']=!0x0,this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['btn_skip']&&(this['btn_skip']['isLocked']=!0x0),this['keyboard']['isLocked']=!0x0,this['currentStageScore']=0x5+(this['maxTry']-this['currentRow']-0x1),this['score']+=this['currentStageScore'],this['bestScore']=ig['game']['sessionData']['score'],ig['game']['sessionData']['curScore']=this['score'],ig['game']['saveAll'](),this['playLetterBoxAnimation'](this['letterBoxAnimations']['jump'],0.1),ig['soundHandler']['sfxPlayer']['play']('win');

},'gameover':function(_0x205007){
this['disableControls'](),ig['game']['sessionData']['curScore']=this['score'],0xa>ig['game']['sessionData']['level']&&(ig['game']['sessionData']['level']+=0x1),ig['game']['saveAll'](),0xa<=ig['game']['sessionData']['level']?(this['bestScore']=ig['game']['sessionData']['score'],this['score']>this['bestScore']&&(this['bestScore']=this['score'],ig['game']['sessionData']['score']=this['score'],ig['game']['saveAll']()),this['popup_gameover']=ig['game']['spawnEntity'](EntityPopupFinished,0x0,0x0,{
'controller':this,'anchorType':'center-middle'
}),this['showConfetti']()):this['popup_gameover']=ig['game']['spawnEntity'](EntityPopupGameOver,0x0,0x0,{
'controller':this,'anchorType':'center-middle','giveUp':this['giveUp'],'title':_0x205007?_0x205007:_STRINGS['Game']['Incorrect']
}),ig['game']['sortEntitiesDeferred']();

},'clearLastRow':function(){

},'enableControls':function(){
this['gameEnded']=!0x1,this['receiveInput']=!0x0,this['btn_giveup']['isLocked']=!0x1,this['btn_skip']&&(this['btn_skip']['isLocked']=!0x1),this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['keyboard']['isLocked']=!0x1;

},'disableControls':function(){
this['gameEnded']=!0x0,this['receiveInput']=!0x1,this['btn_giveup']['isLocked']=!0x0,this['btn_skip']&&(this['btn_skip']['isLocked']=!0x0),this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['keyboard']['isLocked']=!0x0;

},'onGiveUpClick':function(){
this['giveUp']=!0x0,this['gameover'](_STRINGS['Game']['GiveUp']);

},'onSkipClick':function(){
this['disableControls'](),this['score']+=0xa,ig['game']['sessionData']['curScore']=this['score'],ig['game']['saveAll'](),this['showWin'](_STRINGS['Game']['PuzzleSkipped']);

},'showInstruction':function(_0x46b1b7){
this['receiveInput']=!0x1,this['btn_giveup']['isLocked']=!0x0,this['btn_skip']&&(this['btn_skip']['isLocked']=!0x0),this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['popup_instruction']=ig['game']['spawnEntity'](EntityPopupInstruction,0x0,0x0,{
'controller':this,'anchorType':'center-middle','tutorial':_0x46b1b7
}),ig['game']['sortEntitiesDeferred']();

},'hideInstruction':function(){
this['receiveInput']=!0x0,this['btn_giveup']['isLocked']=!0x1,this['btn_skip']&&(this['btn_skip']['isLocked']=!0x1),this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['popup_instruction']['moveOut']();

},'showInvalidWord':function(){
this['receiveInput']=!0x1;
if(!this['popup_invalid']['visible']){
this['popup_invalid']['show']();
for(var _0x28fbcc=0x0;
_0x28fbcc<this['maxWordLength'];
_0x28fbcc++)this['letterBoxes'][this['currentRow']][_0x28fbcc]['shake']();

}
},'hideInvalidWord':function(){
this['clearRow'](),this['popup_invalid']['hide']();

},'showSettings':function(){
this['receiveInput']=!0x1,this['btn_giveup']['isLocked']=!0x0,this['btn_skip']&&(this['btn_skip']['isLocked']=!0x0),this['btn_instruction']['isLocked']=!0x0,this['btn_sound']['isLocked']=!0x0,this['keyboard']['isLocked']=!0x0,this['popup_settings']=ig['game']['spawnEntity'](EntityPopupSettings,0x0,-0x53,{
'controller':this,'anchorType':'center-middle'
}),ig['game']['sortEntitiesDeferred']();

},'hideSettings':function(){
this['receiveInput']=!0x0,this['btn_giveup']['isLocked']=!0x1,this['btn_skip']&&(this['btn_skip']['isLocked']=!0x1),this['btn_instruction']['isLocked']=!0x1,this['btn_sound']['isLocked']=!0x1,this['keyboard']['isLocked']=!0x1,this['popup_settings']['moveOut']();

},'showWin':function(_0x530359){
this['disableControls'](),0xa>ig['game']['sessionData']['level']&&(ig['game']['sessionData']['level']+=0x1),ig['game']['saveAll'](),0xa<=ig['game']['sessionData']['level']?(this['bestScore']=ig['game']['sessionData']['score'],this['score']>this['bestScore']&&(this['bestScore']=this['score'],ig['game']['sessionData']['score']=this['score'],ig['game']['saveAll']()),this['popup_win']=ig['game']['spawnEntity'](EntityPopupFinished,0x0,0x0,{
'controller':this,'anchorType':'center-middle'
}),this['showConfetti']()):(this['popup_win']=ig['game']['spawnEntity'](EntityPopupWin,0x0,0x0,{
'controller':this,'anchorType':'center-middle','title':_0x530359?_0x530359:_STRINGS['Game']['Correct']
}),null==_0x530359&&this['showConfetti']()),ig['game']['sortEntitiesDeferred']();

},'extraRound':function(){
for(var _0x274911=0x1;
0x3>=_0x274911;
_0x274911++)setTimeout(function(){
this['currentRow']--,this['clearRow']();

}['bind'](this),0x4b*_0x274911*this['maxWordLength']);
setTimeout(function(){
this['additionalTries']+=0x3,this['enableControls']();

}['bind'](this),0x12c*this['maxWordLength']);

},'showConfetti':function(){
!0x1==this['confetti']['active']&&(this['confetti']['active']=!0x0,this['confetti']['alpha']=0x0,this['confetti']['tween']({
'alpha':0x1
},0.5)['start']());

},'hideConfetti':function(){
this['confetti']['active']&&this['confetti']['tween']({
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
this['setScale'](this['scale']['x'],this['scale']['y']),this['btn_instruction']['setScale'](this['btn_instruction']['scale']['x'],this['btn_instruction']['scale']['y']),this['btn_sound']['setScale'](this['btn_sound']['scale']['x'],this['btn_sound']['scale']['y']),this['btn_giveup']['setScale'](this['btn_giveup']['scale']['x'],this['btn_giveup']['scale']['y']),this['btn_skip']&&this['btn_skip']['setScale'](this['btn_skip']['scale']['x'],this['btn_skip']['scale']['y']),this['keyboard']['onResolutionChange']();
for(var _0x4efa67=this['maxWordLength'],_0x5228a5=this['maxTry'],_0x227fab=0x0;
_0x227fab<_0x5228a5;
_0x227fab++)for(var _0x451475=0x0;
_0x451475<_0x4efa67;
_0x451475++){
var _0x5649aa=this['letterBoxes'][_0x227fab][_0x451475];
_0x5649aa['setScale'](_0x5649aa['scale']['x']*_0x5649aa['boxScale']['x'],_0x5649aa['scale']['y']*_0x5649aa['boxScale']['y']);

}this['popup_gameover']&&this['popup_gameover']['setScale'](this['popup_gameover']['scale']['x'],this['popup_gameover']['scale']['y']);

},'toggleSound':function(){
ig['game']['sessionData']['sound']?(ig['game']['sessionData']['sound']=!0x1,ig['soundHandler']['muteSFX'](),ig['game']['sessionData']['music']=!0x1,ig['soundHandler']['muteBGM']()):(ig['game']['sessionData']['sound']=!0x0,ig['soundHandler']['unmuteSFX'](),ig['game']['sessionData']['music']=!0x0,ig['soundHandler']['unmuteBGM'](),ig['soundHandler']['sfxPlayer']['play']('button')),this['btn_sound']['isOn']=ig['game']['sessionData']['sound'],ig['game']['saveAll']();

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
'name':'MJS-Daily-Wordler','version':'1.0.0','frameworkVersion':'1.1.1','sessionData':{

},'io':null,'paused':![],'tweens':null,'firstPlayTutorial':!![],'letterStates':{
'none':0x0,'filled':0x1,'contain':0x2,'correct':0x3
},'portraitEntityScale':0x1,'hiddenWordPool':[],'startDate':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize'](),this['setupInput'](),this['checkPuzzle']();

},'checkPuzzle':function(){
var _0x4b9c03=new Date(),_0x4bac8f=_0x4b9c03['getFullYear'](),_0x104cd7=String(_0x4b9c03['getMonth']()+0x1)['padStart'](0x2,'0'),_0x1bf737=String(_0x4b9c03['getDate']())['padStart'](0x2,'0'),_0x32c391=_0x4bac8f+'-'+_0x104cd7+'-'+_0x1bf737;
this['getWordsForSelectedDate'](_0x32c391);

},'getWordsForSelectedDate':function(_0x339aac){
var _0x2fbcd5=_0x339aac,_0x3fd2ec=this['getDailyPuzzleWords'](_0x2fbcd5);
this['hiddenWordPool']=_0x3fd2ec;

},'getDailyPuzzleWords':function(_0x1f4864){
var _0x39e46e=new Date(_0x1f4864),_0x426bea=this['seededShuffle'](_PUZZLE_WORDS,this['name']),_0x1e63e2=_PUZZLE_WORDS['length'],_0x4b5c5f=0xa;
this['sessionData']['startDate']==undefined?(this['startDate']=new Date(),this['sessionData']['startDate']=this['startDate']['getTime'](),this['sessionData']['level']=0x0,this['sessionData']['curScore']=0x0,this['saveAll']()):this['startDate']=new Date(this['sessionData']['startDate']);
var _0x21e642=Math['floor']((_0x39e46e['getTime']()-this['startDate']['getTime']())/(0x18*0x3c*0x3c*0x3e8))+0x1,_0x2a2834=_0x21e642%Math['ceil'](_0x1e63e2/_0x4b5c5f);
_0x2a2834>this['sessionData']['prevDay']&&(this['sessionData']['prevDay']=_0x2a2834,this['sessionData']['level']=0x0,this['sessionData']['curScore']=0x0,this['saveAll']());
var _0x181dec=_0x2a2834*_0x4b5c5f,_0xda5bc=_0x426bea['slice'](_0x181dec,_0x181dec+_0x4b5c5f);
if(_0xda5bc['length']<_0x4b5c5f){
var _0x41e7c1=_0xda5bc['length'];
for(var _0x57258b=_0x41e7c1;
_0x57258b<_0x4b5c5f;
_0x57258b++){
_0xda5bc['push'](_0x426bea[_0x57258b-_0x41e7c1]);

}
}return _0xda5bc;

},'seededShuffle':function(_0x335a55,_0x2fbaed){
var _0x9d9c87=new Math['seedrandom'](_0x2fbaed),_0x423761=_0x335a55['slice']();
for(var _0x4610bc=_0x423761['length']-0x1;
_0x4610bc>0x0;
_0x4610bc--){
var _0x52344a=Math['floor'](_0x9d9c87()*(_0x4610bc+0x1)),_0x4119ea=_0x423761[_0x52344a];
_0x423761[_0x52344a]=_0x423761[_0x4610bc],_0x423761[_0x4610bc]=_0x4119ea;

}return _0x423761;

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![],'score':0x0,'curScore':0x0,'prevDay':0x0,'level':0x0,'startDate':null
};

},'setupInput':function(){
ig['input']['bind'](ig['KEY']['A'],'A'),ig['input']['bind'](ig['KEY']['B'],'B'),ig['input']['bind'](ig['KEY']['C'],'C'),ig['input']['bind'](ig['KEY']['D'],'D'),ig['input']['bind'](ig['KEY']['E'],'E'),ig['input']['bind'](ig['KEY']['F'],'F'),ig['input']['bind'](ig['KEY']['G'],'G'),ig['input']['bind'](ig['KEY']['H'],'H'),ig['input']['bind'](ig['KEY']['I'],'I'),ig['input']['bind'](ig['KEY']['J'],'J'),ig['input']['bind'](ig['KEY']['K'],'K'),ig['input']['bind'](ig['KEY']['L'],'L'),ig['input']['bind'](ig['KEY']['M'],'M'),ig['input']['bind'](ig['KEY']['N'],'N'),ig['input']['bind'](ig['KEY']['O'],'O'),ig['input']['bind'](ig['KEY']['P'],'P'),ig['input']['bind'](ig['KEY']['Q'],'Q'),ig['input']['bind'](ig['KEY']['R'],'R'),ig['input']['bind'](ig['KEY']['S'],'S'),ig['input']['bind'](ig['KEY']['T'],'T'),ig['input']['bind'](ig['KEY']['U'],'U'),ig['input']['bind'](ig['KEY']['V'],'V'),ig['input']['bind'](ig['KEY']['W'],'W'),ig['input']['bind'](ig['KEY']['X'],'X'),ig['input']['bind'](ig['KEY']['Y'],'Y'),ig['input']['bind'](ig['KEY']['Z'],'Z'),ig['input']['bind'](ig['KEY']['DELETE'],'DELETE'),ig['input']['bind'](ig['KEY']['BACKSPACE'],'DELETE'),ig['input']['bind'](ig['KEY']['ENTER'],'ENTER'),ig['input']['bind'](ig['KEY']['ESC'],'ESCAPE');

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x1cf3c7=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x1cf3c7,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x1cf3c7);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x666825){
console['log'](_0x666825);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGameplay]):this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x500d09){
console['log'](_0x500d09),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);
if(!this['sessionData']['sound'])ig['soundHandler']['muteSFX']();
if(!this['sessionData']['music'])ig['soundHandler']['muteBGM']();
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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

},'showOverlay':function(_0x25bdab){
for(i=0x0;
i<_0x25bdab['length'];
i++){
if($('#'+_0x25bdab[i]))$('#'+_0x25bdab[i])['show']();
if(document['getElementById'](_0x25bdab[i]))document['getElementById'](_0x25bdab[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x51f984){
for(i=0x0;
i<_0x51f984['length'];
i++){
if($('#'+_0x51f984[i]))$('#'+_0x51f984[i])['hide']();
if(document['getElementById'](_0x51f984[i]))document['getElementById'](_0x51f984[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['portraitEntityScale']=Math['max'](0x1,Math['min'](ig['system']['height']/ ig['system']['width'],0x2)),this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x2b28f7=0x0;
_0x2b28f7<this['entities']['length'];
_0x2b28f7++){
this['entities'][_0x2b28f7]['ignorePause']&&this['entities'][_0x2b28f7]['update']();

}
},'checkWhilePaused':function(){
var _0x8186bf={

};
for(var _0x50e1cf=0x0;
_0x50e1cf<this['entities']['length'];
_0x50e1cf++){
var _0x1c4a61=this['entities'][_0x50e1cf];
if(_0x1c4a61['ignorePause']){
if(_0x1c4a61['type']==ig['Entity']['TYPE']['NONE']&&_0x1c4a61['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x1c4a61['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x6e839a={

},_0x104653=Math['floor'](_0x1c4a61['pos']['x']/this['cellSize']),_0x2fdff7=Math['floor'](_0x1c4a61['pos']['y']/this['cellSize']),_0x46ea51=Math['floor']((_0x1c4a61['pos']['x']+_0x1c4a61['size']['x'])/this['cellSize'])+0x1,_0x3ec1ad=Math['floor']((_0x1c4a61['pos']['y']+_0x1c4a61['size']['y'])/this['cellSize'])+0x1;
for(var _0x2faac3=_0x104653;
_0x2faac3<_0x46ea51;
_0x2faac3++){
for(var _0x478716=_0x2fdff7;
_0x478716<_0x3ec1ad;
_0x478716++){
if(!_0x8186bf[_0x2faac3])_0x8186bf[_0x2faac3]={

},_0x8186bf[_0x2faac3][_0x478716]=[_0x1c4a61];
else{
if(!_0x8186bf[_0x2faac3][_0x478716])_0x8186bf[_0x2faac3][_0x478716]=[_0x1c4a61];
else{
var _0x27ac99=_0x8186bf[_0x2faac3][_0x478716];
for(var _0x38e5f3=0x0;
_0x38e5f3<_0x27ac99['length'];
_0x38e5f3++){
_0x1c4a61['touches'](_0x27ac99[_0x38e5f3])&&!_0x6e839a[_0x27ac99[_0x38e5f3]['id']]&&(_0x6e839a[_0x27ac99[_0x38e5f3]['id']]=!![],ig['Entity']['checkPair'](_0x1c4a61,_0x27ac99[_0x38e5f3]));

}_0x27ac99['push'](_0x1c4a61);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x3194a3,_0x593980,_0x3abff4){
var _0x3f0cc5=_0x3194a3['canvas'];
_0x3194a3['clearRect'](0x0,0x0,_0x593980,_0x3abff4),_0x3f0cc5['style']['display']='none',_0x3f0cc5['offsetHeight'],_0x3f0cc5['style']['display']='inherit';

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
},'debugCL':function(_0x28bf90){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x28bf90)):(this['debug']['length']<0x32?this['debug']['push'](_0x28bf90):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x28bf90)),this['debugLine']++),console['log'](_0x28bf90);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x2d678c=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x2d678c['save'](),_0x2d678c['textBaseline']='bottom',_0x2d678c['textAlign']='left',_0x2d678c['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x2d678c['fillStyle']=fillStyle||'#ffffff',_0x2d678c['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x2d678c['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1fe1cb=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1fe1cb,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1fe1cb,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});

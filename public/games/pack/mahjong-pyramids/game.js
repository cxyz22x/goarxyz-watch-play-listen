var _STRINGS={
Ad:{
Mobile:{
Preroll:{
ReadyIn:"The game is ready in ",Loading:"Your game is loading...",Close:"Close"
},Header:{
ReadyIn:"The game is ready in ",Loading:"Your game is loading...",Close:"Close"
},End:{
ReadyIn:"Advertisement ends in ",Loading:"Please wait ...",Close:"Close"
}
}
},Splash:{
Loading:"Loading ...",LogoLine1:"",LogoLine2:"",LogoLine3:"none"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time"
},Results:{
Title:"High score"
},
Tutorial:{
tute1:"Match the same tiles.;
Pause;
Reshuffle board;
Settings;
Level;
Score;
Moves available;
Timer".split(";
"),tute2:["Continue matching tiles."],tute3:["Power ups spawn after two matches.","Tap on them to activate."],tute4:["Note that tiles of the same color","can be matched in later levels. Enjoy!"],timeIncreasePowerUp:"Increase\ntime left.",autoCompletePowerUp:"Auto solve\n1 match.",addResetPowerUp:"Adds 1\nto resets."
}
},_COLORS={
red:"rgba(255,0,0,1)",redAlpha50:"rgba(255,0,0,0.50)",turq:"rgba(0,255,255,1)",
turqAlpha50:"rgba(0,255,255,0.5)",yellow:"rgba(255,255,0,1)",yellowAlpha50:"rgba(255,255,0,5)",green:"rgba(0,128,0,1)",lightgreen:"rgba(0,255,0,1)",black:"rgba(0,0,0,1)",white:"rgba(255,255,255,1)",whiteAlpha25:"rgba(255,255,255,0.25)",blue:"rgba(0,0,255,1)",blueAlpha50:"rgba(0,0,255,0.5)",gold:"rgba(255,215,0,1)",yellowAlpha50:"rgba(255,255,0,0.5)",orange:"rgba(255,146,0,1)",greyOptions:"rgba(56,46,38,1)",musicSound:"rgba(101,85,76,1)"
},_LAYOUTS={
one:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,1,2,2,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,2,0,0,1,2,2,1,0,0,2,2,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,2,0,0,2,3,3,2,0,0,2,2,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,2,3,3,2,0,0,1,1,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],two:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,0,0,0,2,2,2,2,0,0,0,2,2,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,2,2,0,0,0,2,2,2,2,0,0,0,2,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,2,2,1,1,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,2,2,1,1,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],three:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0]],four:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,2,3,3,3,3,3,3,2,2,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,2,3,3,3,3,3,3,2,2,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,2,2,0,0,0,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,2,2,1,0,1,1,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,2,2,1,0,1,1,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,2,2,1,0,0,0,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0]],five:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0],[0,0,0,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,2,1,0,0,0,0],[0,0,0,0,1,2,2,2,2,1,0,0,0,0,0,0,0,0,0,0,1,2,2,2,2,1,0,0,0,0],[0,0,0,0,1,1,1,2,2,1,0,0,0,0,0,0,0,0,0,0,1,2,2,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,2,2,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,2,2,0,0,2,2,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],six:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,2,2,3,3,0,1,1,0,3,3,2,2,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,2,2,3,3,0,1,1,0,3,3,2,2,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,0,2,2,1,2,2,2,2,1,2,2,0,2,2,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,2,2,0,2,2,1,2,2,2,2,1,2,2,0,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,1,2,2,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,1,2,2,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],eight:[[0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,2,2,1,1,1,2,2,1,0,0,0,0,1,1,1,1,1,1,2,2,0,0,0,
0,0,0],[0,0,0,0,2,2,1,1,1,2,2,1,0,0,0,0,1,1,1,1,1,1,2,2,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,2,2,2,2,1,2,2,1,0,0,2,2,2,2,1,1,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,2,2,2,2,1,2,2,1,0,0,2,2,2,2,1,1,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,2,2,2,2,1,1,1,1,0,0,2,2,2,2,1,1,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,2,2,2,2,1,1,1,1,0,0,2,2,2,2,1,1,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0]],nine:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,2,2,2,1,1,2,2,2,2,2,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,0,0,0,1,1,0,0,0,2,2,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,0,0,0,1,1,0,0,0,2,2,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,0,0,2,2,2,2,0,0,2,2,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,0,0,2,2,2,2,0,0,2,2,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,0,0,2,2,2,2,0,0,2,2,2,2,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,2,2,2,2,0,0,2,2,2,2,0,0,2,2,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,0,0,0,0,0,0,0,0,2,2,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,2,2,0,0,0,0,0,0,0,0,2,2,2,2,0,0,0,0,0,0,0]],seven:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,3,3,0,0,2,2,0,0,2,2,0,0,2,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,3,3,0,0,2,2,0,0,2,2,0,0,2,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,2,2,0,0,3,3,3,3,3,3,0,0,2,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,0,0,3,3,3,3,3,3,0,0,2,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,2,1,1,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,2,1,1,3,3,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,0,0,2,2,3,3,3,3,0,0,2,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,0,0,2,2,3,3,3,3,0,0,2,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],ten:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0],[0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,1,2,2,3,3,3,3,3,3,3,3,3,3,2,2,1,1,0,0,0,0,0,0],[0,0,0,0,1,1,1,1,2,2,3,2,2,3,3,3,3,2,2,3,2,2,1,1,1,1,0,0,0,0],[0,0,0,0,1,1,1,1,2,2,3,2,2,3,3,3,3,2,2,3,2,2,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,1,1,2,2,3,3,3,3,3,3,3,3,3,3,2,2,1,1,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],eleven:[[0,0,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,0,0],[0,0,0,0,2,3,3,3,3,2,0,0,0,0,0,0,0,0,0,0,2,3,3,3,3,2,0,0,0,0],[0,0,0,0,2,3,3,3,3,2,0,0,0,2,3,3,2,0,0,0,2,3,3,3,3,2,0,0,0,0],[0,0,0,0,2,2,2,2,2,2,0,0,0,2,3,3,2,0,0,0,2,2,2,2,2,2,0,0,0,0],[0,0,0,0,0,0,1,1,2,2,1,1,1,1,1,1,1,1,1,1,2,2,1,1,0,0,0,0,0,
0],[0,0,0,0,0,0,1,1,2,2,1,1,1,1,1,1,1,1,1,1,2,2,1,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,2,2,4,4,2,2,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,2,2,4,4,2,2,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,2,2,3,5,5,3,2,2,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,2,2,3,5,5,3,2,2,1,1,0,0,0,0,0,0,0,0,0]],twelve:[[0,0,0,0,0,2,2,3,3,0,0,0,2,2,0,0,2,2,0,0,0,3,3,2,2,0,0,0,0,0],[0,0,0,0,0,2,2,3,3,0,1,1,2,2,0,0,2,2,1,1,0,3,3,2,2,0,0,0,0,0],[0,0,0,0,0,0,0,2,2,0,1,1,0,1,1,1,1,0,1,1,0,2,2,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,2,2,3,3,0,0,1,1,1,1,0,0,3,3,2,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,3,3,1,1,2,2,2,2,1,1,3,3,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,3,2,2,0,0,1,1,2,2,2,2,1,1,0,0,2,2,3,3,0,0,0,0,0],[0,0,0,0,0,3,3,2,2,1,1,2,2,0,0,0,0,2,2,1,1,2,2,3,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,2,2,0,3,3,0,2,2,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,3,0,2,2,2,2,3,3,3,3,3,3,2,2,2,2,0,2,2,0,0,0,0,0],[0,0,0,0,0,3,3,0,2,2,2,2,3,3,0,0,3,3,2,2,2,2,0,2,2,0,0,0,0,0]]
},_EFFECTSPRITE={
path:"media/graphics/sprites/effect.png",sprites:[{
sx:254,
sy:603,sw:104,sh:107
},{
sx:445,sy:425,sw:144,sh:177
},{
sx:255,sy:0,sw:186,sh:163
},{
sx:254,sy:351,sw:190,sh:222
},{
sx:0,sy:351,sw:253,sh:297
},{
sx:0,sy:0,sw:254,sh:350
},{
sx:442,sy:0,sw:184,sh:237
},{
sx:255,sy:164,sw:164,sh:186
},{
sx:445,sy:238,sw:145,sh:186
},{
sx:590,sy:425,sw:135,sh:186
}]
},_TILESPRITES={
path:"media/graphics/sprites/pyramids-tiles.png",size:{
sw:57,sh:78
},numberOfTiles:42
},_UISPRITES={
path:"media/graphics/sprites/ui-stuff.png",size:{
w:659,h:693
},sprites:{
logo:[{
sx:0,sy:0,sw:546,sh:173
}],iball:[{
sx:503,
sy:537,sw:24,sh:38
}],button_play:[{
sx:478,sy:175.5,sw:117,sh:86
}],button_more_games:[{
sx:478,sy:273,sw:117,sh:86
}],button_info:[{
sx:599,sy:572.3,sw:55,sh:56
}],button_settings:[{
sx:475.5,sy:592,sw:117,sh:86
}],levelbtIncomplete:[{
sx:603.5,sy:230.5,sw:40,sh:46
}],levelbtComplete:[{
sx:603.5,sy:301.7,sw:40,sh:45
}],levelSelectBoard:[{
sx:0,sy:423,sw:329,sh:270
}],star:[{
sx:444.7,sy:341.5,sw:18,sh:18
}],timeBoard:[{
sx:327.5,sy:591.1,sw:144,sh:39
}],levelBoard:[{
sx:328,sy:635.7,sw:145,sh:40
}],scoreBoard:[{
sx:328,
sy:635.7,sw:145,sh:40
}],movesBoard:[{
sx:328,sy:635.7,sw:145,sh:40
}],pauseIngame:[{
sx:538,sy:369,sw:55,sh:55
}],hintIngame:[{
sx:599,sy:572.3,sw:55,sh:56
}],resetIngame:[{
sx:481.5,sy:370.5,sw:55,sh:56
}],settingsIngame:[{
sx:428,sy:369,sw:55,sh:56
}],clock:[{
sx:503,sy:537,sw:24,sh:38
}],timerBar:[{
sx:328,sy:677.3,sw:113,sh:10
}],resetPowerUp:[{
sx:600.7,sy:182,sw:51,sh:49
}],addTimePowerUp:[{
sx:600.7,sy:80.1,sw:51,sh:49
}],autoPowerUp:[{
sx:600.7,sy:132.3,sw:51,sh:49
}],levelComplete:[{
sx:328,sy:537,sw:176,sh:47
}],
levelFail:[{
sx:328,sy:512.3,sw:214,sh:25
}],borderScore:[{
sx:329,sy:476,sw:226,sh:36
}],crackBar:[{
sx:330,sy:584,sw:100,sh:5
}],iconMusicSound:[{
sx:504,sy:537.7,sw:22,sh:37
}],menuButton:[{
sx:594,sy:370.5,sw:55,sh:55
}],okButton:[{
sx:600.2,sy:629.9,sw:55,sh:56
}],replayButton:[{
sx:481.5,sy:370.5,sw:55,sh:56
}],noPossibleMoves:[{
sx:0,sy:175.5,sw:468,sh:164
}],timeUp:[{
sx:0,sy:346,sw:425,sh:78
}]
}
};
var _SETTINGS={
API:{
Enabled:!0,Log:{
Events:{
InitializeGame:!0,EndGame:!0,Level:{
Begin:!0,End:!0,Win:!0,Lose:!0,Draw:!0
}
}
}
},Ad:{
Mobile:{
Preroll:{
Enabled:!0,Duration:5,Width:300,Height:250,Rotation:{
Enabled:!1,Weight:{
MobileAdInGamePreroll:40,MobileAdInGamePreroll2:40,MobileAdInGamePreroll3:20
}
}
},Header:{
Enabled:!1,Duration:5,Width:320,Height:50,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameHeader:40,MobileAdInGameHeader2:40,MobileAdInGameHeader3:20
}
}
},Footer:{
Enabled:!1,Duration:5,Width:320,Height:50,
Rotation:{
Enabled:!1,Weight:{
MobileAdInGameFooter:40,MobileAdInGameFooter2:40,MobileAdInGameFooter3:20
}
}
},End:{
Enabled:!1,Duration:1,Width:300,Height:250,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameEnd:40,MobileAdInGameEnd2:40,MobileAdInGameEnd3:20
}
}
}
}
},Language:{
Default:"en"
},DeveloperBranding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!0,Link:"http://google.com",LinkEnabled:!0,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!0,Width:280,Height:34
}
},
MoreGames:{
Enabled:!1,Link:""
},Gamecenter:{
Enabled:!0
}
};
var MobileAdInGamePreroll={
ad_duration:_SETTINGS.Ad.Mobile.Preroll.Duration,ad_width:_SETTINGS.Ad.Mobile.Preroll.Width,ad_height:_SETTINGS.Ad.Mobile.Preroll.Height,ready_in:_STRINGS.Ad.Mobile.Preroll.ReadyIn,loading:_STRINGS.Ad.Mobile.Preroll.Loading,close:_STRINGS.Ad.Mobile.Preroll.Close+"&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
",Initialize:function(){
if(_SETTINGS.Ad.Mobile.Preroll.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,c=b.MobileAdInGamePreroll,d=
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGamePreroll":e<=d?this.selectedOverlayName="MobileAdInGamePreroll2":e<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
console.log("Ad rotating preroll enabled")
}else this.selectedOverlayName="MobileAdInGamePreroll",console.log("Ad rotating preroll disabled");
console.log("selected:",this.selectedOverlayName);
this.overlay=$("#"+this.selectedOverlayName);

this.box=$("#"+this.selectedOverlayName+"-Box");
this.game=$("#game");
this.boxContents={
footer:$("#"+this.selectedOverlayName+"-Box-Footer"),header:$("#"+this.selectedOverlayName+"-Box-Header"),close:$("#"+this.selectedOverlayName+"-Box-Close"),body:$("#"+this.selectedOverlayName+"-Box-Body")
};
this.box.width(this.ad_width);
this.box.height(this.ad_height);
this.box.css("left",(this.overlay.width()-this.box.width())/2);
this.box.css("top",(this.overlay.height()-this.box.height()-this.boxContents.header.height()-
this.boxContents.footer.height())/2);
this.overlay.show(this.Timer(this.ad_duration))
},Timer:function(b){
var c=b,d=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+c+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
c--;
0>c&&(clearInterval(d),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
MobileAdInGamePreroll.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();
this.overlay.hide()
}
};
var MobileAdInGameHeader={
ad_duration:_SETTINGS.Ad.Mobile.Header.Duration,ad_width:_SETTINGS.Ad.Mobile.Header.Width,ad_height:_SETTINGS.Ad.Mobile.Header.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Header.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameHeader":e<=d?this.selectedOverlayName="MobileAdInGameHeader2":
e<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(b){
var c=setInterval(function(){
b--;

0>b&&(MobileAdInGameHeader.div.hide(),clearInterval(c))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameFooter":e<=d?this.selectedOverlayName="MobileAdInGameFooter2":
e<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
console.log("Ad rotating footer enabled")
}else this.selectedOverlayName="MobileAdInGameFooter",console.log("Ad rotating footer disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",this.game.height()-this.div.height()-5);
this.div.show(this.Timer(this.ad_duration))
},
Timer:function(b){
var c=setInterval(function(){
b--;
0>b&&(MobileAdInGameFooter.div.hide(),clearInterval(c))
},1E3)
}
};
var MobileAdInGameEnd={
ad_duration:_SETTINGS.Ad.Mobile.End.Duration,ad_width:_SETTINGS.Ad.Mobile.End.Width,ad_height:_SETTINGS.Ad.Mobile.End.Height,ready_in:_STRINGS.Ad.Mobile.End.ReadyIn,loading:_STRINGS.Ad.Mobile.End.Loading,close:_STRINGS.Ad.Mobile.End.Close+"&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
",Initialize:function(){
if(_SETTINGS.Ad.Mobile.End.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.End.Rotation.Weight,c=b.MobileAdInGameEnd,d=c+b.MobileAdInGameEnd2,b=d+b.MobileAdInGameEnd3,
e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameEnd":e<=d?this.selectedOverlayName="MobileAdInGameEnd2":e<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
console.log("Ad rotating end enabled")
}else this.selectedOverlayName="MobileAdInGameEnd",console.log("Ad rotating end disabled");
console.log("selected:",this.selectedOverlayName);
this.overlay=$("#"+this.selectedOverlayName);
this.box=$("#"+this.selectedOverlayName+"-Box");
this.game=$("#game");

this.boxContents={
footer:$("#"+this.selectedOverlayName+"-Box-Footer"),header:$("#"+this.selectedOverlayName+"-Box-Header"),close:$("#"+this.selectedOverlayName+"-Box-Close"),body:$("#"+this.selectedOverlayName+"-Box-Body")
};
this.box.width(this.ad_width);
this.box.height(this.ad_height);
this.box.css("left",(this.overlay.width()-this.box.width())/2);
this.box.css("top",(this.overlay.height()-this.box.height()-this.boxContents.header.height()-this.boxContents.footer.height())/2);
this.overlay.show(this.Timer(this.ad_duration))
},
Timer:function(b){
var c=b,d=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+c+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
c--;
0>c&&(clearInterval(d),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
(function(b,c){
function d(b,n,p){
if(p===c&&1===b.nodeType)if(p="data-"+n.replace(tc,"-$1").toLowerCase(),p=b.getAttribute(p),"string"==typeof p){
try{
p="true"===p?!0:"false"===p?!1:"null"===p?null:+p+""===p?+p:uc.test(p)?f.parseJSON(p):p
}catch(d){

}f.data(b,n,p)
}else p=c;
return p
}function e(b){
for(var n in b)if(!("data"===n&&f.isEmptyObject(b[n]))&&"toJSON"!==n)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function u(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function y(b,
n){
do b=b[n];
while(b&&1!==b.nodeType);
return b
}function t(b,n,c){
n=n||0;
if(f.isFunction(n))return f.grep(b,function(b,v){
return!!n.call(b,v,b)===c
});
if(n.nodeType)return f.grep(b,function(b){
return b===n===c
});
if("string"==typeof n){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(n))return f.filter(n,d,!c);
n=f.filter(n,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,n)===c
})
}function x(b){
var n=xb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
n.length;
)b.createElement(n.pop());

return b
}function s(b,n){
if(1===n.nodeType&&f.hasData(b)){
var c,d,z;
d=f._data(b);
var C=f._data(n,d),r=d.events;
if(r)for(c in delete C.handle,C.events={

},r){
d=0;
for(z=r[c].length;
d<z;
d++)f.event.add(n,c,r[c][d])
}C.data&&(C.data=f.extend({

},C.data))
}
}function j(b,n){
var c;
1===n.nodeType&&(n.clearAttributes&&n.clearAttributes(),n.mergeAttributes&&n.mergeAttributes(b),c=n.nodeName.toLowerCase(),"object"===c?(n.parentNode&&(n.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(n.innerHTML)&&
(n.innerHTML=b.innerHTML)):"input"===c&&yb.test(b.type)?(n.defaultChecked=n.checked=b.checked,n.value!==b.value&&(n.value=b.value)):"option"===c?n.selected=b.defaultSelected:"input"===c||"textarea"===c?n.defaultValue=b.defaultValue:"script"===c&&n.text!==b.text&&(n.text=b.text),n.removeAttribute(f.expando))
}function m(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function q(b){
yb.test(b.type)&&(b.defaultChecked=
b.checked)
}function B(b,n){
if(n in b)return n;
for(var c=n.charAt(0).toUpperCase()+n.slice(1),f=n,d=zb.length;
d--;
)if(n=zb[d]+c,n in b)return n;
return f
}function O(b,n){
return b=n||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function J(b,n){
for(var c,d,z=[],C=0,r=b.length;
C<r;
C++)c=b[C],c.style&&(z[C]=f._data(c,"olddisplay"),n?(!z[C]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&O(c)&&(z[C]=f._data(c,"olddisplay",Q(c.nodeName)))):(d=R(c,"display"),!z[C]&&"none"!==
d&&f._data(c,"olddisplay",d)));
for(C=0;
C<r;
C++)if(c=b[C],c.style&&(!n||"none"===c.style.display||""===c.style.display))c.style.display=n?z[C]||"":"none";
return b
}function K(b,n,c){
return(b=wc.exec(n))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):n
}function va(b,n,c,d){
n=c===(d?"border":"content")?4:"width"===n?1:0;
for(var z=0;
4>n;
n+=2)"margin"===c&&(z+=f.css(b,c+ha[n],!0)),d?("content"===c&&(z-=parseFloat(R(b,"padding"+ha[n]))||0),"margin"!==c&&(z-=parseFloat(R(b,"border"+ha[n]+"Width"))||0)):(z+=parseFloat(R(b,
"padding"+ha[n]))||0,"padding"!==c&&(z+=parseFloat(R(b,"border"+ha[n]+"Width"))||0));
return z
}function E(b,n,c){
var d="width"===n?b.offsetWidth:b.offsetHeight,z=!0,C=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=R(b,n);
if(0>d||null==d)d=b.style[n];
if(Ba.test(d))return d;
z=C&&(f.support.boxSizingReliable||d===b.style[n]);
d=parseFloat(d)||0
}return d+va(b,n,c||(C?"border":"content"),z)+"px"
}function Q(b){
if(Za[b])return Za[b];
var n=f("<"+b+">").appendTo(D.body),c=n.css("display");

n.remove();
if("none"===c||""===c){
pa=D.body.appendChild(pa||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!qa||!pa.createElement)qa=(pa.contentWindow||pa.contentDocument).document,qa.write("<!doctype html><html><body>"),qa.close();
n=qa.body.appendChild(qa.createElement(b));
c=R(n,"display");
D.body.removeChild(pa)
}return Za[b]=c,c
}function N(b,n,c,d){
var z;
if(f.isArray(n))f.each(n,function(n,f){
c||xc.test(b)?d(b,f):N(b+"["+("object"==typeof f?n:"")+"]",f,c,d)
});
else if(!c&&
"object"===f.type(n))for(z in n)N(b+"["+z+"]",n[z],c,d);
else d(b,n)
}function ba(b){
return function(c,p){
"string"!=typeof c&&(p=c,c="*");
var d,z,C=c.toLowerCase().split(ia),r=0,e=C.length;
if(f.isFunction(p))for(;
r<e;
r++)d=C[r],(z=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[z?"unshift":"push"](p)
}
}function ca(b,n,p,f,d,C){
d=d||n.dataTypes[0];
C=C||{

};
C[d]=!0;
var r;
d=b[d];
for(var e=0,j=d?d.length:0,g=b===$a;
e<j&&(g||!r);
e++)r=d[e](n,p,f),"string"==typeof r&&(!g||C[r]?r=c:(n.dataTypes.unshift(r),
r=ca(b,n,p,f,r,C)));
return(g||!r)&&!C["*"]&&(r=ca(b,n,p,f,"*",C)),r
}function ja(b,n){
var p,d,z=f.ajaxSettings.flatOptions||{

};
for(p in n)n[p]!==c&&((z[p]?b:d||(d={

}))[p]=n[p]);
d&&f.extend(!0,b,d)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function Bb(){
return setTimeout(function(){
Ca=c
},0),Ca=f.now()
}function Cb(b,c,p){
var d,z=0,C=Da.length,r=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var c=Ca||Bb(),c=Math.max(0,j.startTime+j.duration-c),n=1-(c/j.duration||0),p=
0,d=j.tweens.length;
p<d;
p++)j.tweens[p].run(n);
return r.notifyWith(b,[j,n,c]),1>n&&d?c:(r.resolveWith(b,[j]),!1)
},j=r.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},p),originalProperties:c,originalOptions:p,startTime:Ca||Bb(),duration:p.duration,tweens:[],createTween:function(c,n){
var p=f.Tween(b,j.opts,c,n,j.opts.specialEasing[c]||j.opts.easing);
return j.tweens.push(p),p
},stop:function(c){
for(var n=0,p=c?j.tweens.length:0;
n<p;
n++)j.tweens[n].run(1);
return c?r.resolveWith(b,
[j,c]):r.rejectWith(b,[j,c]),this
}
});
c=j.props;
p=j.opts.specialEasing;
var g,m,q,l;
for(d in c)if(g=f.camelCase(d),m=p[g],q=c[d],f.isArray(q)&&(m=q[1],q=c[d]=q[0]),d!==g&&(c[g]=q,delete c[d]),(l=f.cssHooks[g])&&"expand"in l)for(d in q=l.expand(q),delete c[g],q)d in c||(c[d]=q[d],p[d]=m);
else p[g]=m;
for(;
z<C;
z++)if(d=Da[z].call(j,b,c,j.opts))return d;
var t=j;
f.each(c,function(b,v){
for(var c=(wa[b]||[]).concat(wa["*"]),n=0,p=c.length;
n<p&&!c[n].call(t,b,v);
n++);

});
return f.isFunction(j.opts.start)&&j.opts.start.call(b,
j),f.fx.timer(f.extend(e,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function T(b,c,p,d,f){
return new T.prototype.init(b,c,p,d,f)
}function Ea(b,c){
var p,d={
height:b
},f=0;
for(c=c?1:0;
4>f;
f+=2-c)p=ha[f],d["margin"+p]=d["padding"+p]=b;
return c&&(d.opacity=d.width=b),d
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Fa,D=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Eb)
},Ga=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ia=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,c){
return(c+"").toUpperCase()
},Ha=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ha,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ha),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,n,p){
var d,z;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Gc.exec(b);

if(d&&(d[1]||!n)){
if(d[1])return n=n instanceof f?n[0]:n,z=n&&n.nodeType?n.ownerDocument||n:D,b=f.parseHTML(d[1],z,!0),Hb.test(d[1])&&f.isPlainObject(n)&&this.attr.call(b,n,!0),f.merge(this,b);
if((n=D.getElementById(d[2]))&&n.parentNode){
if(n.id!==d[2])return p.find(b);
this.length=1;
this[0]=n
}return this.context=D,this.selector=b,this
}return!n||n.jquery?(n||p).find(b):this.constructor(n).find(b)
}return f.isFunction(b)?p.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,p){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+p:c&&(b.selector=this.selector+"."+c+"("+p+")"),b
},each:function(b,c){
return f.each(this,b,c)
},ready:function(b){
return f.ready.promise().done(b),
this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,p){
return b.call(c,p,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,
n,p,d,z,e,r=arguments[0]||{

},j=1,g=arguments.length,m=!1;
"boolean"==typeof r&&(m=r,r=arguments[1]||{

},j=2);
"object"!=typeof r&&!f.isFunction(r)&&(r={

});
for(g===j&&(r=this,--j);
j<g;
j++)if(null!=(b=arguments[j]))for(n in b)p=r[n],d=b[n],r!==d&&(m&&d&&(f.isPlainObject(d)||(z=f.isArray(d)))?(z?(z=!1,e=p&&f.isArray(p)?p:[]):e=p&&f.isPlainObject(p)?p:{

},r[n]=f.extend(m,e,d)):d!==c&&(r[n]=d));
return r
};
f.extend({
noConflict:function(v){
return b.$===f&&(b.$=Cc),v&&b.jQuery===f&&(b.jQuery=Bc),f
},isReady:!1,
readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!D.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Fa.resolveWith(D,[f]),f.fn.trigger&&f(D).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===f.type(b)
},isArray:Array.isArray||function(b){
return"array"===f.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Ib[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!ab.call(b,"constructor")&&!ab.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(n){
return!1
}for(var p in b);
return p===c||ab.call(b,p)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,p){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof c&&(p=c,c=0),c=c||D,(d=Hb.exec(b))?[c.createElement(d[1])]:(d=f.buildFragment([b],c,p?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=f.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Hc.test(v.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+v))();
f.error("Invalid JSON: "+v)
},parseXML:function(v){
var n,p;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(p=new DOMParser,n=p.parseFromString(v,"text/xml")):(n=new ActiveXObject("Microsoft.XMLDOM"),n.async="false",n.loadXML(v))
}catch(d){
n=c
}return(!n||!n.documentElement||n.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+v),n
},noop:function(){

},globalEval:function(v){
v&&Ec.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,n,p){
var d,z=0,e=b.length,r=e===c||f.isFunction(b);
if(p)if(r)for(d in b){
if(!1===n.apply(b[d],p))break
}else for(;
z<e&&!1!==n.apply(b[z++],p);
);
else if(r)for(d in b){
if(!1===n.call(b[d],d,b[d]))break
}else for(;
z<e&&!1!==n.call(b[z],z,b[z++]);
);
return b
},trim:bb&&!bb.call("\ufeff\u00a0")?function(b){
return null==b?"":bb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,c){
var p,d=c||[];
return null!=b&&(p=f.type(b),null==b.length||"string"===p||"function"===
p||"regexp"===p||f.isWindow(b)?Fb.call(d,b):f.merge(d,b)),d
},inArray:function(b,c,p){
var d;
if(c){
if(Gb)return Gb.call(c,b,p);
d=c.length;
for(p=p?0>p?Math.max(0,d+p):p:0;
p<d;
p++)if(p in c&&c[p]===b)return p
}return-1
},merge:function(b,n){
var p=n.length,d=b.length,f=0;
if("number"==typeof p)for(;
f<p;
f++)b[d++]=n[f];
else for(;
n[f]!==c;
)b[d++]=n[f++];
return b.length=d,b
},grep:function(b,c,p){
var d,f=[],e=0,r=b.length;
for(p=!!p;
e<r;
e++)d=!!c(b[e],e),p!==d&&f.push(b[e]);
return f
},map:function(b,n,p){
var d,
z,e=[],r=0,j=b.length;
if(b instanceof f||j!==c&&"number"==typeof j&&(0<j&&b[0]&&b[j-1]||0===j||f.isArray(b)))for(;
r<j;
r++)d=n(b[r],r,p),null!=d&&(e[e.length]=d);
else for(z in b)d=n(b[z],z,p),null!=d&&(e[e.length]=d);
return e.concat.apply([],e)
},guid:1,proxy:function(b,n){
var p,d,z;
return"string"==typeof n&&(p=b[n],n=b,b=p),f.isFunction(b)?(d=aa.call(arguments,2),z=function(){
return b.apply(n,d.concat(aa.call(arguments)))
},z.guid=b.guid=b.guid||f.guid++,z):c
},access:function(b,n,d,A,z,e,r){
var j,g=
null==d,m=0,q=b.length;
if(d&&"object"==typeof d){
for(m in d)f.access(b,n,m,d[m],1,e,A);
z=1
}else if(A!==c){
j=r===c&&f.isFunction(A);
g&&(j?(j=n,n=function(b,v,c){
return j.call(f(b),c)
}):(n.call(b,A),n=null));
if(n)for(;
m<q;
m++)n(b[m],d,j?A.call(b[m],m,n(b[m],d)):A,r);
z=1
}return z?b:g?n.call(b):q?n(b[0],d):e
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(v){
if(!Fa)if(Fa=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ha,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ha);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&D.documentElement
}catch(d){

}c&&c.doScroll&&function z(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(z,50)
}f.ready()
}
}()
}return Fa.promise(v)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ib["[object "+c+"]"]=c.toLowerCase()
});
Eb=f(D);
var Jb={

};
f.Callbacks=function(b){
var n;
if("string"==
typeof b){
if(!(n=Jb[b])){
n=b;
var d=Jb[n]={

};
n=(f.each(n.split(ia),function(b,v){
d[v]=!0
}),d)
}
}else n=f.extend({

},b);
b=n;
var A,z,e,r,j,g,m=[],q=!b.once&&[],l=function(c){
A=b.memory&&c;
z=!0;
g=r||0;
r=0;
j=m.length;
for(e=!0;
m&&g<j;
g++)if(!1===m[g].apply(c[0],c[1])&&b.stopOnFalse){
A=!1;
break
}e=!1;
m&&(q?q.length&&l(q.shift()):A?m=[]:t.disable())
},t={
add:function(){
if(m){
var c=m.length;
(function yc(c){
f.each(c,function(c,n){
var d=f.type(n);
"function"===d&&(!b.unique||!t.has(n))?m.push(n):n&&n.length&&"string"!==
d&&yc(n)
})
})(arguments);
e?j=m.length:A&&(r=c,l(A))
}return this
},remove:function(){
return m&&f.each(arguments,function(b,v){
for(var c;
-1<(c=f.inArray(v,m,c));
)m.splice(c,1),e&&(c<=j&&j--,c<=g&&g--)
}),this
},has:function(b){
return-1<f.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=q=A=c,this
},disabled:function(){
return!m
},lock:function(){
return q=c,A||t.disable(),this
},locked:function(){
return!q
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],m&&(!z||q)&&
(e?q.push(v):l(v)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!z
}
};
return t
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",A={
state:function(){
return d
},always:function(){
return z.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(v){
f.each(c,function(c,
n){
var d=n[0],p=b[c];
z[n[1]](f.isFunction(p)?function(){
var b=p.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[d+"With"](this===z?v:this,[b])
}:v[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,A):A
}
},z={

};
return A.pipe=A.then,f.each(c,function(b,v){
var f=v[2],e=v[3];
A[v[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
z[v[0]]=f.fire;
z[v[0]+"With"]=f.fireWith
}),A.promise(z),b&&b.call(z,z),z
},
when:function(b){
var c=0,d=aa.call(arguments),A=d.length,z=1!==A||b&&f.isFunction(b.promise)?A:0,e=1===z?b:f.Deferred(),r=function(b,v,c){
return function(n){
v[b]=this;
c[b]=1<arguments.length?aa.call(arguments):n;
c===j?e.notifyWith(v,c):--z||e.resolveWith(v,c)
}
},j,g,m;
if(1<A){
j=Array(A);
g=Array(A);
for(m=Array(A);
c<A;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(r(c,m,d)).fail(e.reject).progress(r(c,g,j)):--z
}return z||e.resolveWith(m,d),e.promise()
}
});
var Oc=f,cb,P,Ia,ka,Ja,Ka,U,la,La,db,
xa,Kb,L=D.createElement("div");
L.setAttribute("className","t");
L.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ia=L.getElementsByTagName("*");
ka=L.getElementsByTagName("a")[0];
ka.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ia||!Ia.length)cb={

};
else{
Ja=D.createElement("select");
Ka=Ja.appendChild(D.createElement("option"));
U=L.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===L.firstChild.nodeType,tbody:!L.getElementsByTagName("tbody").length,htmlSerialize:!!L.getElementsByTagName("link").length,
style:/top/.test(ka.getAttribute("style")),hrefNormalized:"/a"===ka.getAttribute("href"),opacity:/^0.5/.test(ka.style.opacity),cssFloat:!!ka.style.cssFloat,checkOn:"on"===U.value,optSelected:Ka.selected,getSetAttribute:"t"!==L.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ja.disabled=!0;
P.optDisabled=!Ka.disabled;
try{
delete L.test
}catch(Qd){
P.deleteExpando=!1
}!L.addEventListener&&L.attachEvent&&L.fireEvent&&(L.attachEvent("onclick",Kb=function(){
P.noCloneEvent=!1
}),L.cloneNode(!0).fireEvent("onclick"),L.detachEvent("onclick",Kb));
U=D.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
L.appendChild(U);
la=D.createDocumentFragment();
la.appendChild(L.lastChild);
P.checkClone=la.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
la.removeChild(U);
la.appendChild(L);
if(L.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})La="on"+db,(xa=La in L)||(L.setAttribute(La,"return;
"),xa="function"==typeof L[La]),P[db+"Bubbles"]=xa;
cb=(f(function(){
var v,c,d,f,z=D.getElementsByTagName("body")[0];
z&&(v=D.createElement("div"),v.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",z.insertBefore(v,z.firstChild),c=D.createElement("div"),v.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",xa=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",P.reliableHiddenOffsets=xa&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",
P.boxSizing=4===c.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==z.offsetTop,b.getComputedStyle&&(P.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,P.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,f=D.createElement("div"),f.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",c.style.width="1px",c.appendChild(f),P.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==c.offsetWidth,v.style.zoom=1),z.removeChild(v))
}),la.removeChild(L),Ia=ka=Ja=Ka=U=la=L=null,P)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,n,d,A){
if(f.acceptData(b)){
var z,e,r=f.expando,j="string"==typeof n,g=b.nodeType,m=g?f.cache:b,q=g?b[r]:b[r]&&r;
if(q&&m[q]&&(A||m[q].data)||!(j&&d===c)){
q||(g?b[r]=q=f.deletedIds.pop()||f.guid++:q=r);
m[q]||(m[q]={

},
g||(m[q].toJSON=f.noop));
if("object"==typeof n||"function"==typeof n)A?m[q]=f.extend(m[q],n):m[q].data=f.extend(m[q].data,n);
return z=m[q],A||(z.data||(z.data={

}),z=z.data),d!==c&&(z[f.camelCase(n)]=d),j?(e=z[n],null==e&&(e=z[f.camelCase(n)])):e=z,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var A,z,j,r=b.nodeType,g=r?f.cache:b,m=r?b[f.expando]:f.expando;
if(g[m]){
if(c&&(A=d?g[m]:g[m].data)){
f.isArray(c)||(c in A?c=[c]:(c=f.camelCase(c),c in A?c=[c]:c=c.split(" ")));
z=0;
for(j=c.length;
z<j;
z++)delete A[c[z]];

if(!(d?e:f.isEmptyObject)(A))return
}if(d||!(delete g[m].data,!e(g[m])))r?f.cleanData([b],!0):f.support.deleteExpando||g!=g.window?delete g[m]:g[m]=null
}
}
},_data:function(b,c,d){
return f.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
f.fn.extend({
data:function(b,n){
var p,A,z,e,r,j=this[0],g=0,m=null;
if(b===c){
if(this.length&&(m=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
z=j.attributes;
for(r=z.length;
g<
r;
g++)e=z[g].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(j,e,m[e]));
f._data(j,"parsedAttrs",!0)
}return m
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(p=b.split(".",2),p[1]=p[1]?"."+p[1]:"",A=p[1]+"!",f.access(this,function(n){
if(n===c)return m=this.triggerHandler("getData"+A,[p[0]]),m===c&&j&&(m=f.data(j,b),m=d(j,b,m)),m===c&&p[1]?this.data(p[0]):m;
p[1]=n;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+A,p);
f.data(this,b,n);
c.triggerHandler("changeData"+
A,p)
})
},null,n,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,d){
var A;
if(b)return c=(c||"fx")+"queue",A=f._data(b,c),d&&(!A||f.isArray(d)?A=f._data(b,c,f.makeArray(d)):A.push(d)),A||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),A=d.length,z=d.shift(),e=f._queueHooks(b,c),r=function(){
f.dequeue(b,c)
};
"inprogress"===z&&(z=d.shift(),A--);
z&&("fx"===c&&d.unshift("inprogress"),delete e.stop,z.call(b,r,e));

!A&&e&&e.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return f._data(b,d)||f._data(b,d,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,c+"queue",!0);
f.removeData(b,d,!0)
})
})
}
});
f.fn.extend({
queue:function(b,n){
var d=2;
return"string"!=typeof b&&(n=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):n===c?this:this.each(function(){
var c=f.queue(this,b,n);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,n){
var d=setTimeout(c,b);
n.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,n){
var d,A=1,e=f.Deferred(),j=this,r=this.length,g=function(){
--A||e.resolveWith(j,[j])
};
"string"!=typeof b&&(n=b,b=c);
for(b=b||"fx";
r--;
)(d=f._data(j[r],b+"queueHooks"))&&d.empty&&(A++,d.empty.add(g));
return g(),e.promise(n)
}
});
var ea,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,c){
return f.access(this,f.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,c){
return f.access(this,f.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(n){

}
})
},addClass:function(b){
var c,d,A,e,j,r,g;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ia);
d=0;
for(A=this.length;
d<A;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
j=" "+e.className+" ";
r=0;
for(g=c.length;
r<g;
r++)0>j.indexOf(" "+c[r]+" ")&&(j+=c[r]+" ");
e.className=f.trim(j)
}
}return this
},removeClass:function(b){
var n,
d,A,e,j,r,g;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
n=(b||"").split(ia);
r=0;
for(g=this.length;
r<g;
r++)if(A=this[r],1===A.nodeType&&A.className){
d=(" "+A.className+" ").replace(Nb," ");
e=0;
for(j=n.length;
e<j;
e++)for(;
0<=d.indexOf(" "+n[e]+" ");
)d=d.replace(" "+n[e]+" "," ");
A.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,A="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,j=0,r=f(this),g=c,m=b.split(ia);
e=m[j++];
)g=A?g:!r.hasClass(e),r[g?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var n,d,A,e=this[0];
if(arguments.length)return A=f.isFunction(b),this.each(function(d){
var p,e=f(this);
if(1===this.nodeType&&(A?p=b.call(this,d,e.val()):p=b,null==p?p="":"number"==typeof p?p+="":f.isArray(p)&&(p=f.map(p,function(b){
return null==b?"":b+""
})),n=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!n||!("set"in n)||n.set(this,p,"value")===c))this.value=p
});
if(e)return n=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],n&&"get"in n&&(d=n.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,A=b.selectedIndex,e=[],j=b.options,r="select-one"===b.type;
if(0>A)return null;
b=r?A:0;
for(d=r?A+1:j.length;
b<d;
b++)if(c=j[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(r)return c;
e.push(c)
}return r&&!e.length&&j.length?f(j[A]).val():e
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,n,d,A){
var e,j,r=b.nodeType;
if(b&&!(3===r||8===r||2===r)){
if(A&&f.isFunction(f.fn[n]))return f(b)[n](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,n,d);
(A=1!==r||!f.isXMLDoc(b))&&(n=n.toLowerCase(),j=f.attrHooks[n]||(Ob.test(n)?Lb:
ea));
if(d!==c){
if(null===d){
f.removeAttr(b,n);
return
}return j&&"set"in j&&A&&(e=j.set(b,d,n))!==c?e:(b.setAttribute(n,d+""),d)
}return j&&"get"in j&&A&&null!==(e=j.get(b,n))?e:(e=b.getAttribute(n),null===e?c:e)
}
},removeAttr:function(b,c){
var d,e,j,g,r=0;
if(c&&1===b.nodeType)for(e=c.split(ia);
r<e.length;
r++)(j=e[r])&&(d=f.propFix[j]||j,g=Ob.test(j),g||f.attr(b,j,""),b.removeAttribute(Pb?j:d),g&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Qc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ea&&f.nodeName(b,"button")?ea.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ea&&f.nodeName(b,"button"))return ea.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,n,d){
var e,j,g,r=b.nodeType;
if(b&&!(3===r||8===r||2===r))return g=1!==r||!f.isXMLDoc(b),g&&(n=f.propFix[n]||n,j=f.propHooks[n]),d!==c?j&&"set"in j&&(e=j.set(b,d,n))!==c?e:b[n]=d:j&&"get"in j&&null!==(e=j.get(b,n))?e:b[n]
},propHooks:{
tabIndex:{
get:function(b){
var n=b.getAttributeNode("tabindex");
return n&&n.specified?parseInt(n.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
n){
var d,e=f.prop(b,n);
return!0===e||"boolean"!=typeof e&&(d=b.getAttributeNode(n))&&!1!==d.nodeValue?n.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?f.removeAttr(b,d):(e=f.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ea=f.valHooks.button={
get:function(b,n){
var d;
return d=b.getAttributeNode(n),d&&(Mb[n]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=D.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,v){
if(""===v)return b.setAttribute(c,"auto"),v
}
})
}),f.attrHooks.contenteditable={
get:ea.get,set:function(b,c,d){
""===c&&(c="false");
ea.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,n){
f.attrHooks[n]=f.extend(f.attrHooks[n],{
get:function(b){
b=b.getAttribute(n,2);
return null===b?c:b
}
})
});
f.support.style||(f.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
}
});
f.support.optSelected||(f.propHooks.selected=f.extend(f.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
f.support.enctype||(f.propFix.enctype="encoding");
f.support.checkOn||f.each(["radio","checkbox"],function(){
f.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
f.each(["radio","checkbox"],function(){
f.valHooks[this]=f.extend(f.valHooks[this],
{
set:function(b,c){
if(f.isArray(c))return b.checked=0<=f.inArray(f(b).val(),c)
}
})
});
var eb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return f.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,d,p,e,j){
var g,r,m,q,l,t,F,x,B;
if(!(3===b.nodeType||8===b.nodeType||!d||!p||!(g=f._data(b)))){
p.handler&&(F=p,p=F.handler,j=F.selector);

p.guid||(p.guid=f.guid++);
(m=g.events)||(g.events=m={

});
(r=g.handle)||(g.handle=r=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
d=f.trim(Sb(d)).split(" ");
for(g=0;
g<d.length;
g++){
q=Qb.exec(d[g])||[];
l=q[1];
t=(q[2]||"").split(".").sort();
B=f.event.special[l]||{

};
l=(j?B.delegateType:B.bindType)||l;
B=f.event.special[l]||{

};
q=f.extend({
type:l,origType:q[1],data:e,handler:p,guid:p.guid,selector:j,needsContext:j&&f.expr.match.needsContext.test(j),
namespace:t.join(".")
},F);
x=m[l];
if(!x&&(x=m[l]=[],x.delegateCount=0,!B.setup||!1===B.setup.call(b,e,t,r)))b.addEventListener?b.addEventListener(l,r,!1):b.attachEvent&&b.attachEvent("on"+l,r);
B.add&&(B.add.call(b,q),q.handler.guid||(q.handler.guid=p.guid));
j?x.splice(x.delegateCount++,0,q):x.push(q);
f.event.global[l]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,j){
var g,r,m,q,l,t,F,x,B,u,s=f.hasData(b)&&f._data(b);
if(s&&(F=s.events)){
c=f.trim(Sb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(r=Qb.exec(c[g])||
[],m=q=r[1],r=r[2],m){
x=f.event.special[m]||{

};
m=(e?x.delegateType:x.bindType)||m;
B=F[m]||[];
l=B.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<B.length;
t++)u=B[t],(j||q===u.origType)&&(!d||d.guid===u.guid)&&(!r||r.test(u.namespace))&&(!e||e===u.selector||"**"===e&&u.selector)&&(B.splice(t--,1),u.selector&&B.delegateCount--,x.remove&&x.remove.call(b,u));
0===B.length&&l!==B.length&&((!x.teardown||!1===x.teardown.call(b,r,s.handle))&&f.removeEvent(b,
m,s.handle),delete F[m])
}else for(m in F)f.event.remove(b,m+c[g],d,e,!0);
f.isEmptyObject(F)&&(delete s.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,d,p,e){
if(!p||3!==p.nodeType&&8!==p.nodeType){
var j,g,r,m,q,l,t,F=v.type||v;
m=[];
if(!Rb.test(F+f.event.triggered)&&(0<=F.indexOf("!")&&(F=F.slice(0,-1),j=!0),0<=F.indexOf(".")&&(m=F.split("."),F=m.shift(),m.sort()),p&&!f.event.customEvent[F]||f.event.global[F]))if(v="object"==typeof v?v[f.expando]?
v:new f.Event(F,v):new f.Event(F),v.type=F,v.isTrigger=!0,v.exclusive=j,v.namespace=m.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>F.indexOf(":")?"on"+F:"",p){
if(v.result=c,v.target||(v.target=p),d=null!=d?f.makeArray(d):[],d.unshift(v),q=f.event.special[F]||{

},!(q.trigger&&!1===q.trigger.apply(p,d))){
t=[[p,q.bindType||F]];
if(!e&&!q.noBubble&&!f.isWindow(p)){
g=q.delegateType||F;
j=Rb.test(g+F)?p:p.parentNode;
for(r=p;
j;
j=j.parentNode)t.push([j,g]),
r=j;
r===(p.ownerDocument||D)&&t.push([r.defaultView||r.parentWindow||b,g])
}for(g=0;
g<t.length&&!v.isPropagationStopped();
g++)j=t[g][0],v.type=t[g][1],(l=(f._data(j,"events")||{

})[v.type]&&f._data(j,"handle"))&&l.apply(j,d),(l=m&&j[m])&&f.acceptData(j)&&l.apply&&!1===l.apply(j,d)&&v.preventDefault();
return v.type=F,!e&&!v.isDefaultPrevented()&&(!q._default||!1===q._default.apply(p.ownerDocument,d))&&("click"!==F||!f.nodeName(p,"a"))&&f.acceptData(p)&&m&&p[F]&&("focus"!==F&&"blur"!==F||0!==v.target.offsetWidth)&&
!f.isWindow(p)&&(r=p[m],r&&(p[m]=null),f.event.triggered=F,p[F](),f.event.triggered=c,r&&(p[m]=r)),v.result
}
}else for(g in p=f.cache,p)p[g].events&&p[g].events[F]&&f.event.trigger(v,d,p[g].handle.elem,!0)
}
},dispatch:function(v){
v=f.event.fix(v||b.event);
var d,p,e,j,g,r,m=(f._data(this,"events")||{

})[v.type]||[],q=m.delegateCount,l=aa.call(arguments),t=!v.exclusive&&!v.namespace,F=f.event.special[v.type]||{

},x=[];
l[0]=v;
v.delegateTarget=this;
if(!(F.preDispatch&&!1===F.preDispatch.call(this,v))){
if(q&&
(!v.button||"click"!==v.type))for(p=v.target;
p!=this;
p=p.parentNode||this)if(!0!==p.disabled||"click"!==v.type){
j={

};
g=[];
for(d=0;
d<q;
d++)e=m[d],r=e.selector,j[r]===c&&(j[r]=e.needsContext?0<=f(r,this).index(p):f.find(r,this,null,[p]).length),j[r]&&g.push(e);
g.length&&x.push({
elem:p,matches:g
})
}m.length>q&&x.push({
elem:this,matches:m.slice(q)
});
for(d=0;
d<x.length&&!v.isPropagationStopped();
d++){
j=x[d];
v.currentTarget=j.elem;
for(p=0;
p<j.matches.length&&!v.isImmediatePropagationStopped();
p++)if(e=j.matches[p],
t||!v.namespace&&!e.namespace||v.namespace_re&&v.namespace_re.test(e.namespace))v.data=e.data,v.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(j.elem,l),e!==c&&(v.result=e,!1===e&&(v.preventDefault(),v.stopPropagation()))
}return F.postDispatch&&F.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,e,j,g=d.button,r=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||D,e=f.documentElement,j=f.body,b.pageX=d.clientX+(e&&e.scrollLeft||j&&j.scrollLeft||0)-(e&&e.clientLeft||
j&&j.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||j&&j.scrollTop||0)-(e&&e.clientTop||j&&j.clientTop||0)),!b.relatedTarget&&r&&(b.relatedTarget=r===b.target?d.toElement:r),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,j=f.event.fixHooks[b.type]||{

},g=j.props?this.props.concat(j.props):this.props;
b=f.Event(e);
for(c=g.length;
c;
)d=g[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,j.filter?j.filter(b,e):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
f.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,e){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
e?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=D.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=l;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=l;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=l;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var v,d=b.relatedTarget,e=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=e.origType,v=e.handler.apply(this,arguments),b.type=c;
return v
}
}
});
f.support.submitBubbles||(f.event.special.submit={
setup:function(){
if(f.nodeName(this,"form"))return!1;
f.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=f.nodeName(b,"input")||f.nodeName(b,"button")?
b.form:c)&&!f._data(b,"_submit_attached")&&(f.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),f._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&f.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(f.nodeName(this,"form"))return!1;
f.event.remove(this,"._submit")
}
});
f.support.changeBubbles||(f.event.special.change={
setup:function(){
if(eb.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)f.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),f.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
f.event.simulate("change",this,b,!0)
});
return!1
}f.event.add(this,"beforeactivate._change",function(b){
b=b.target;
eb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!eb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,e=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===d++&&D.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&D.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,d,p,e,j){
var m,r;
if("object"==typeof b){
"string"!=typeof d&&(p=p||d,d=c);
for(r in b)this.on(r,d,p,b[r],j);
return this
}null==p&&null==e?(e=d,p=d=c):null==e&&("string"==typeof d?(e=p,p=c):(e=p,p=d,d=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===j&&(m=e,e=function(b){
return f().off(b),m.apply(this,arguments)
},e.guid=m.guid||(m.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,p,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,p){
var e,j;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,d,b[j]);
return this
}if(!1===d||"function"==typeof d)p=d,d=c;
return!1===p&&(p=g),this.each(function(){
f.event.remove(this,b,p,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return f(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return f(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,f){
return this.on(c,b,d,f)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
f.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return f.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||f.guid++,e=0,j=function(d){
var p=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,p+1),d.preventDefault(),c[p].apply(this,arguments)||!1
};
for(j.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(j)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Uc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Vc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Wc=b,G=function(b,c,d,f){
d=d||[];
c=c||X;
var e,j,r,g,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
r=Ma(c);
if(!r&&!f&&(e=Xc.exec(b)))if(g=e[1])if(9===m){
j=c.getElementById(g);
if(!j||!j.parentNode)return d;
if(j.id===g)return d.push(j),d
}else{
if(c.ownerDocument&&
(j=c.ownerDocument.getElementById(g))&&Tb(c,j)&&j.id===g)return d.push(j),d
}else{
if(e[2])return ra.apply(d,sa.call(c.getElementsByTagName(b),0)),d;
if((g=e[3])&&Ub&&c.getElementsByClassName)return ra.apply(d,sa.call(c.getElementsByClassName(g),0)),d
}return fb(b.replace(Na,"$1"),c,d,f,r)
},ya=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ma=function(b){
return Y(function(c){
return c=
+c,Y(function(d,f){
for(var e,j=b([],d.length,c),r=j.length;
r--;
)d[e=j[r]]&&(d[e]=!(f[e]=d[e]))
})
})
},Oa=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Qa=function(b,c){
var d,f,e,j,r,g,m;
if(r=Wb[H][b])return c?0:r.slice(0);
r=b;
g=[];
for(m=M.preFilter;
r;
){
if(!d||(f=Yc.exec(r)))f&&(r=r.slice(f[0].length)),g.push(e=[]);
d=!1;
if(f=Zc.exec(r))e.push(d=new Xb(f.shift())),r=r.slice(d.length),d.type=f[0].replace(Na," ");
for(j in M.filter)(f=Pa[j].exec(r))&&
(!m[j]||(f=m[j](f,X,!0)))&&(e.push(d=new Xb(f.shift())),r=r.slice(d.length),d.type=j,d.matches=f);
if(!d)break
}return c?r.length:r?G.error(b):Wb(b,g).slice(0)
},hb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,j=$c++;
return c.first?function(c,d,n){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,n)
}:function(c,d,n){
if(n)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,n))return c
}else for(var p,g=za+" "+j+" ",m=g+gb;
c=c[f];
)if(e||1===c.nodeType){
if((p=c[H])===m)return c.sizset;
if("string"==typeof p&&
0===p.indexOf(g)){
if(c.sizset)return c
}else{
c[H]=m;
if(b(c,d,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Ra=function(b,c,d,f,e){
for(var j,r=[],g=0,m=b.length,q=null!=c;
g<m;
g++)if(j=b[g])if(!d||d(j,f,e))r.push(j),q&&c.push(g);
return r
},jb=function(b,c,d,f,e,j){
return f&&!f[H]&&(f=jb(f)),e&&!e[H]&&(e=jb(e,j)),Y(function(j,g,m,q){
if(!j||!e){
var C,l,t=[],x=[],B=g.length;
if(!(l=j)){
l=c||"*";
var u=
m.nodeType?[m]:m,s=[];
C=0;
for(var y=u.length;
C<y;
C++)G(l,u[C],s,j);
l=s
}u=b&&(j||!c)?Ra(l,t,b,m,q):l;
s=d?e||(j?b:B||f)?[]:g:u;
d&&d(u,s,m,q);
if(f){
l=Ra(s,x);
f(l,[],m,q);
for(m=l.length;
m--;
)if(C=l[m])s[x[m]]=!(u[x[m]]=C)
}if(j)for(m=b&&s.length;
m--;
){
if(C=s[m])j[t[m]]=!(g[t[m]]=C)
}else s=Ra(s===g?s.splice(B,s.length):s),e?e(null,g,s,q):ra.apply(g,s)
}
})
},kb=function(b){
var c,d,f,e=b.length,j=M.relative[b[0].type];
d=j||M.relative[" "];
for(var g=j?1:0,m=hb(function(b){
return b===c
},d,!0),q=hb(function(b){
return-1<
Yb.call(c,b)
},d,!0),l=[function(b,d,v){
return!j&&(v||d!==Sa)||((c=d).nodeType?m(b,d,v):q(b,d,v))
}];
g<e;
g++)if(d=M.relative[b[g].type])l=[hb(ib(l),d)];
else{
d=M.filter[b[g].type].apply(null,b[g].matches);
if(d[H]){
for(f=++g;
f<e&&!M.relative[b[f].type];
f++);
return jb(1<g&&ib(l),1<g&&b.slice(0,g-1).join("").replace(Na,"$1"),d,g<f&&kb(b.slice(g,f)),f<e&&kb(b=b.slice(f)),f<e&&b.join(""))
}l.push(d)
}return ib(l)
},fb=function(b,c,d,f,e){
var j,g,m,q,l=Qa(b);
if(!f&&1===l.length){
g=l[0]=l[0].slice(0);
if(2<g.length&&
"ID"===(m=g[0]).type&&9===c.nodeType&&!e&&M.relative[g[1].type]){
c=M.find.ID(m.matches[0].replace(na,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(j=Pa.POS.test(b)?-1:g.length-1;
0<=j;
j--){
m=g[j];
if(M.relative[q=m.type])break;
if(q=M.find[q])if(f=q(m.matches[0].replace(na,""),lb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(j,1);
b=f.length&&g.join("");
if(!b)return ra.apply(d,sa.call(f,0)),d;
break
}
}
}return mb(b,l)(f,c,e,d,lb.test(b)),d
},Zb=function(){

},gb,nb,M,Ta,Ma,Tb,mb,ob,Aa,Sa,$b=!0,
H=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,za=0,$c=0,ad=[].pop,ra=[].push,sa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[H]=null==c||c,b
},pb=function(){
var b={

},c=[];
return Y(function(d,f){
return c.push(d)>M.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Na=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,na=/\\(?!\\)/g,
Pa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},fa=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=fa(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
}),fd=fa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=fa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=fa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=fa(function(b){
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(H).length===2+X.getElementsByName(H+0).length;
return nb=!X.getElementById(H),W.removeChild(b),c
});
try{
sa.call(W.childNodes,0)[0].nodeType
}catch(Rd){
sa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}G.matches=function(b,c){
return G(b,null,null,c)
};
G.matchesSelector=function(b,c){
return 0<G(c,null,null,[b]).length
};
Ta=G.getText=function(b){
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ta(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Ta(c);
return d
};
Ma=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=G.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
G.attr=function(b,c){
var d,f=Ma(b);
return f||(c=c.toLowerCase()),(d=M.attrHandle[c])?d(b):f||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
M=G.selectors={
cacheLength:50,createPseudo:Y,match:Pa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:nb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var f,e=[],j=0;
f=d[j];
j++)1===f.nodeType&&e.push(f);
return e
}return d
},NAME:hd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,d){
if("undefined"!==typeof c.getElementsByClassName&&!d)return c.getElementsByClassName(b)
}
},relative:{
">":{
dir:"parentNode",first:!0
}," ":{
dir:"parentNode"
},"+":{
dir:"previousSibling",first:!0
},"~":{
dir:"previousSibling"
}
},preFilter:{
ATTR:function(b){
return b[1]=b[1].replace(na,""),b[3]=(b[4]||b[5]||"").replace(na,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Pa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Qa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:nb?function(b){
return b=b.replace(na,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(na,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(na,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=ac[H][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=G.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,v;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
v=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(v++,b===c));
c=c.nextSibling);

}return v-=f,v===d||0===v%d&&0<=v/d
}:function(c){
var d=c;
switch(b){
case "only":case "first":for(;
d=d.previousSibling;
)if(1===
d.nodeType)return!1;
if("first"===b)return!0;
d=c;
case "last":for(;
d=d.nextSibling;
)if(1===d.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var d,f=M.pseudos[b]||M.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return f[H]?f(c):1<f.length?(d=[b,b,"",c],M.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var v,e=f(b,c),j=e.length;
j--;
)v=Yb.call(b,e[j]),b[v]=!(d[v]=e[j])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=mb(b.replace(Na,"$1"));

return f[H]?Y(function(b,c,d,v){
v=f(b,null,v,[]);
for(var n=b.length;
n--;
)if(d=v[n])b[n]=!(c[n]=d)
}):function(b,v,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:Y(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ta(c)).indexOf(b)
}
}),enabled:function(b){
return!1===b.disabled
},disabled:function(b){
return!0===b.disabled
},checked:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&!!b.checked||"option"===
c&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},parent:function(b){
return!M.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return cd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ya("radio"),checkbox:ya("checkbox"),
file:ya("file"),password:ya("password"),image:ya("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ma(function(){
return[0]
}),last:ma(function(b,c){
return[c-1]
}),eq:ma(function(b,
c,d){
return[0>d?d+c:d]
}),even:ma(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ma(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ma(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ma(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
ob=W.compareDocumentPosition?function(b,c){
return b===c?(Aa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return Aa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],j=[];
d=b.parentNode;
f=c.parentNode;
var g=d;
if(d===f)return Oa(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
g;
)e.unshift(g),g=g.parentNode;
for(g=f;
g;
)j.unshift(g),g=g.parentNode;
d=e.length;
f=j.length;
for(g=0;
g<d&&g<f;
g++)if(e[g]!==j[g])return Oa(e[g],j[g]);
return g===d?Oa(b,j[g],-1):Oa(e[g],c,1)
};
[0,0].sort(ob);
$b=!Aa;
G.uniqueSort=function(b){
var c,d=1;
Aa=$b;
b.sort(ob);
if(Aa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=G.compile=function(b,c){
var d,f=[],e=[],j=bc[H][b];
if(!j){
c||(c=Qa(b));
for(d=c.length;
d--;
)j=kb(c[d]),j[H]?f.push(j):e.push(j);
var g=0<f.length,m=0<e.length,q=function(b,c,d,v,n){
var j,p,l=[],t=0,C="0",x=b&&[],B=null!=n,s=Sa,u=b||m&&M.find.TAG("*",n&&c.parentNode||c),y=za+=null==s?1:Math.E;
for(B&&(Sa=c!==X&&c,gb=q.el);
null!=(n=u[C]);
C++){
if(m&&n){
for(j=0;
p=e[j];
j++)if(p(n,c,d)){
v.push(n);
break
}B&&(za=y,gb=
++q.el)
}g&&((n=!p&&n)&&t--,b&&x.push(n))
}t+=C;
if(g&&C!==t){
for(j=0;
p=f[j];
j++)p(x,l,c,d);
if(b){
if(0<t)for(;
C--;
)!x[C]&&!l[C]&&(l[C]=ad.call(v));
l=Ra(l)
}ra.apply(v,l);
B&&!b&&0<l.length&&1<t+f.length&&G.uniqueSort(v)
}return B&&(za=y,Sa=s),x
};
d=(q.el=0,g?Y(q):q);
j=bc(b,d)
}return j
};
if(X.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ua=[":active",":focus"],Va=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
fa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
fa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
fb=function(b,c,d,f,e){
if(!f&&!e&&(!Z||!Z.test(b))){
var j,g,m=!0,q=H;
g=c;
j=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
j=Qa(b);
(m=c.getAttribute("id"))?q=m.replace(jd,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(g=j.length;
g--;
)j[g]=q+j[g].join("");
g=lb.test(b)&&c.parentNode||c;
j=j.join(",")
}if(j)try{
return ra.apply(d,sa.call(g.querySelectorAll(j),0)),d
}catch(l){

}finally{
m||c.removeAttribute("id")
}
}return id(b,c,d,f,e)
};
Va&&
(fa(function(b){
dc=Va.call(b,"div");
try{
Va.call(b,"[test!='']:sizzle"),Ua.push("!=",qb)
}catch(c){

}
}),Ua=RegExp(Ua.join("|")),G.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!Ma(b)&&!Ua.test(c)&&(!Z||!Z.test(c)))try{
var d=Va.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<G(c,null,null,[b]).length
})
}M.pseudos.nth=M.pseudos.eq;
M.filters=Zb.prototype=M.pseudos;
M.setFilters=new Zb;
G.attr=f.attr;
f.find=G;
f.expr=G.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
G.uniqueSort;
f.text=G.getText;
f.isXMLDoc=G.isXML;
f.contains=G.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=f.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,j,g,m,q=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=q.length;
c<d;
c++)if(f.contains(q[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=m.length,f.find(b,this[c],m),0<c)for(j=e;
j<m.length;
j++)for(g=
0;
g<e;
g++)if(m[g]===m[j]){
m.splice(j--,1);
break
}return m
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(t(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(t(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,j=this.length,
g=[],m=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<j;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(u(d[0])||u(e[0])?e:f.unique(e))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
f.fn.andSelf=f.fn.addBack;
f.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return f.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return f.dir(b,"parentNode",d)
},next:function(b){
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
},nextAll:function(b){
return f.dir(b,
"nextSibling")
},prevAll:function(b){
return f.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return f.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return f.dir(b,"previousSibling",d)
},siblings:function(b){
return f.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return f.sibling(b.firstChild)
},contents:function(b){
return f.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:f.merge([],b.childNodes)
}
},function(b,c){
f.fn[b]=function(d,e){
var j=f.map(this,c,d);
return ld.test(b)||
(e=d),e&&"string"==typeof e&&(j=f.filter(e,j)),j=1<this.length&&!nd[b]?f.unique(j):j,1<this.length&&md.test(b)&&(j=j.reverse()),this.pushStack(j,b,aa.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var j=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
)1===b.nodeType&&j.push(b),b=b[d];
return j
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=x(D),tb=ic.appendChild(D.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
f.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(f.isFunction(b))return this.each(function(c){
f(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=f(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return f.isFunction(b)?this.each(function(c){
f(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=f(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=f.isFunction(b);
return this.each(function(d){
f(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
f.nodeName(this,"body")||
f(this).replaceWith(this.childNodes)
}).end()
},append:function(){
return this.domManip(arguments,!0,function(b){
(1===this.nodeType||11===this.nodeType)&&this.appendChild(b)
})
},prepend:function(){
return this.domManip(arguments,!0,function(b){
(1===this.nodeType||11===this.nodeType)&&this.insertBefore(b,this.firstChild)
})
},before:function(){
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,e=0;
null!=(d=this[e]);
e++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&f.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return f.clone(this,b,c)
})
},html:function(b){
return f.access(this,function(b){
var d=this[0]||{

},e=0,j=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(f.support.htmlSerialize||!sb.test(b))&&(f.support.leadingWhitespace||!rb.test(b))&&
!V[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
e<j;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(v){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return u(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),e=d.html();
d.replaceWith(b.call(this,c,e))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,e){
b=[].concat.apply([],b);
var j,g,m,r=0,q=b[0],l=[],t=this.length;
if(!f.support.checkClone&&1<t&&"string"==typeof q&&hc.test(q))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(q))return this.each(function(j){
var g=f(this);
b[0]=q.call(this,j,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
j=f.buildFragment(b,this,l);
m=j.fragment;

g=m.firstChild;
1===m.childNodes.length&&(m=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(j=j.cacheable||t-1;
r<t;
r++)e.call(d&&f.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===j?m:f.clone(m,!0,!0))
}m=g=null;
l.length&&f.each(l,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,e){
var j,g,m,r=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===D&&"<"===r.charAt(0)&&!sd.test(r)&&(f.support.checkClone||!hc.test(r))&&(f.support.html5Clone||!sb.test(r))&&(g=!0,j=f.fragments[r],m=j!==c),j||(j=d.createDocumentFragment(),f.clean(b,d,j,e),g&&(f.fragments[r]=m&&j)),{
fragment:j,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,j=0,g=[];
d=f(d);
var m=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
j<m;
j++)e=(0<j?this.clone(!0):this).get(),f(d[j])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,q,r;
f.support.html5Clone||f.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(r=tb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
j(b,r);
e=m(b);
g=m(r);
for(q=0;
e[q];
++q)g[q]&&j(e[q],g[q])
}if(c&&(s(b,r),d)){
e=m(b);
g=m(r);
for(q=0;
e[q];
++q)s(e[q],g[q])
}return r
},clean:function(b,c,d,e){
var j,g,m,l,t,B,s,u=c===D&&ic,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(j=0;
null!=(m=b[j]);
j++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(qd.test(m)){
u=u||x(c);
B=c.createElement("div");
u.appendChild(B);
m=m.replace(fc,"<$1></$2>");
g=(gc.exec(m)||["",""])[1].toLowerCase();
l=V[g]||V._default;
t=l[0];
for(B.innerHTML=l[1]+m+l[2];
t--;
)B=B.lastChild;
if(!f.support.tbody){
t=pd.test(m);
l="table"===g&&!t?B.firstChild&&B.firstChild.childNodes:"<table>"===l[1]&&!t?B.childNodes:[];
for(g=l.length-1;
0<=g;
--g)f.nodeName(l[g],"tbody")&&!l[g].childNodes.length&&l[g].parentNode.removeChild(l[g])
}!f.support.leadingWhitespace&&rb.test(m)&&B.insertBefore(c.createTextNode(rb.exec(m)[0]),
B.firstChild);
m=B.childNodes;
B.parentNode.removeChild(B)
}else m=c.createTextNode(m);
m.nodeType?y.push(m):f.merge(y,m)
}B&&(m=B=u=null);
if(!f.support.appendChecked)for(j=0;
null!=(m=y[j]);
j++)f.nodeName(m,"input")?q(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),q);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(j=0;
null!=(m=y[j]);
j++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(s=f.grep(f.merge([],m.getElementsByTagName("script")),b),y.splice.apply(y,[j+1,0].concat(s)),j+=s.length)
}return y
},cleanData:function(b,c){
for(var d,e,j,g,m=0,q=f.expando,l=f.cache,t=f.support.deleteExpando,B=f.event.special;
null!=(j=b[m]);
m++)if(c||f.acceptData(j))if(d=(e=j[q])&&l[e]){
if(d.events)for(g in d.events)B[g]?f.event.remove(j,g):f.removeEvent(j,g,d.handle);
l[e]&&(delete l[e],t?delete j[q]:j.removeAttribute?j.removeAttribute(q):j[q]=null,f.deletedIds.push(e))
}
}
});

var Wa,ga;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Wa=f.uaMatch(Ac.userAgent);
ga={

};
Wa.browser&&(ga[Wa.browser]=!0,ga.version=Wa.version);
ga.chrome?ga.webkit=!0:ga.webkit&&(ga.safari=!0);
f.browser=ga;
f.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,e){
return e&&e instanceof f&&!(e instanceof b)&&(e=b(e)),f.fn.init.call(this,d,e,c)
};
b.fn.init.prototype=b.fn;
var c=b(D);
return b
};
var R,pa,qa,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Ga+")(.*)$","i"),Ba=RegExp("^("+Ga+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Ga+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ha=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return J(this,!0)
},hide:function(){
return J(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:O(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=R(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,j){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,m,q,l=f.camelCase(d),t=b.style;
d=f.cssProps[l]||(f.cssProps[l]=B(t,l));
q=f.cssHooks[d]||f.cssHooks[l];
if(e===c)return q&&"get"in q&&(g=q.get(b,
!1,j))!==c?g:t[d];
m=typeof e;
"string"===m&&(g=yd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),m="number");
if(!(null==e||"number"===m&&isNaN(e)))if("number"===m&&!f.cssNumber[l]&&(e+="px"),!q||!("set"in q)||(e=q.set(b,e,j))!==c)try{
t[d]=e
}catch(x){

}
}
},css:function(b,d,e,j){
var g,m,q,l=f.camelCase(d);
return d=f.cssProps[l]||(f.cssProps[l]=B(b.style,l)),q=f.cssHooks[d]||f.cssHooks[l],q&&"get"in q&&(g=q.get(b,!0,j)),g===c&&(g=R(b,d)),"normal"===g&&d in kc&&(g=kc[d]),e||j!==c?(m=parseFloat(g),e||
f.isNumeric(m)?m||0:g):g
},swap:function(b,c,d){
var f,e={

};
for(f in c)e[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=e[f];
return d
}
});
b.getComputedStyle?R=function(c,d){
var e,j,g,m,q=b.getComputedStyle(c,null),l=c.style;
return q&&(e=q[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),Ba.test(e)&&jc.test(d)&&(j=l.width,g=l.minWidth,m=l.maxWidth,l.minWidth=l.maxWidth=l.width=e,e=q.width,l.width=j,l.minWidth=g,l.maxWidth=m)),e
}:D.documentElement.currentStyle&&(R=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],j=b.style;
return null==e&&j&&j[c]&&(e=j[c]),Ba.test(e)&&!wd.test(c)&&(d=j.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),j.left="fontSize"===c?"1em":e,e=j.pixelLeft+"px",j.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&xd.test(R(b,"display"))?f.swap(b,zd,function(){
return E(b,c,e)
}):E(b,c,e)
},set:function(b,
d,e){
return K(b,d,e?va(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,j=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
ub.test(g)?g.replace(ub,j):g+" "+j
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return R(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var e=R(b,c);
return Ba.test(e)?f(b).position()[c]+"px":e
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||R(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var f="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ha[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
jc.test(b)||(f.cssHooks[b+c].set=K)
});
var Bd=/%20/g,xc=/\[\]$/,lc=/\r?\n/g,Cd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Dd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Dd.test(this.nodeName)||Cd.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(lc,"\r\n")
}
}):{
name:c.name,value:d.replace(lc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var e,j=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
j[j.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)N(e,b[e],d,g);
return j.join("&").replace(Bd,"+")
};
var ta,oa,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=f.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
oa=zc.href
}catch(Sd){
oa=D.createElement("a"),oa.href="",oa=oa.href
}ta=nc.exec(oa.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var j,g,m,q=this,l=b.indexOf(" ");
return 0<=l&&(j=b.slice(l,b.length),b=b.slice(0,l)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&q.each(e,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
q.html(j?f("<div>").append(b.replace(Id,"")).find(j):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,j,g){
return f.isFunction(e)&&(g=g||j,j=e,e=c),f.ajax({
type:d,url:b,data:e,success:j,dataType:g
})
}
});
f.extend({
getScript:function(b,d){
return f.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return f.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?ja(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),ja(b,c),b
},ajaxSettings:{
url:oa,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ta[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":qc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":f.parseJSON,"text xml":f.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:ba($a),ajaxTransport:ba(pc),ajax:function(b,d){
function e(b,d,m,n){
var v,p,t,x,C,J=d;
if(2!==G){
G=2;
l&&clearTimeout(l);
q=c;
g=n||"";
I.readyState=0<b?4:0;
if(m){
x=s;
n=I;
var E,S,da,L,M=x.contents,N=x.dataTypes,Q=x.responseFields;
for(S in Q)S in m&&(n[Q[S]]=m[S]);
for(;
"*"===N[0];
)N.shift(),
E===c&&(E=x.mimeType||n.getResponseHeader("content-type"));
if(E)for(S in M)if(M[S]&&M[S].test(E)){
N.unshift(S);
break
}if(N[0]in m)da=N[0];
else{
for(S in m){
if(!N[0]||x.converters[S+" "+N[0]]){
da=S;
break
}L||(L=S)
}da=da||L
}x=m=da?(da!==N[0]&&N.unshift(da),m[da]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(C=I.getResponseHeader("Last-Modified"),C&&(f.lastModified[j]=C),C=I.getResponseHeader("Etag"),C&&(f.etag[j]=C)),304===b)J="notmodified",v=!0;
else{
var H;
a:{
v=s;
p=x;
var P,J=v.dataTypes.slice();

m=J[0];
E={

};
S=0;
v.dataFilter&&(p=v.dataFilter(p,v.dataType));
if(J[1])for(H in v.converters)E[H.toLowerCase()]=v.converters[H];
for(;
t=J[++S];
)if("*"!==t){
if("*"!==m&&m!==t){
H=E[m+" "+t]||E["* "+t];
if(!H)for(P in E)if(C=P.split(" "),C[1]===t&&(H=E[m+" "+C[0]]||E["* "+C[0]])){
!0===H?H=E[P]:!0!==E[P]&&(t=C[0],J.splice(S--,0,t));
break
}if(!0!==H)if(H&&v["throws"])p=H(p);
else try{
p=H(p)
}catch(R){
H={
state:"parsererror",error:H?R:"No conversion from "+m+" to "+t
};
break a
}
}m=t
}H={
state:"success",data:p
}
}v=
H;
J=v.state;
p=v.data;
t=v.error;
v=!t
}else if(t=J,!J||b)J="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||J)+"";
v?O.resolveWith(u,[p,J,I]):O.rejectWith(u,[I,J,t]);
I.statusCode(K);
K=c;
B&&y.trigger("ajax"+(v?"Success":"Error"),[I,s,v?p:t]);
D.fireWith(u,[I,J]);
B&&(y.trigger("ajaxComplete",[I,s]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var j,g,m,q,l,t,B,x,s=f.ajaxSetup({

},d),u=s.context||s,y=u!==s&&(u.nodeType||u instanceof f)?f(u):f.event,O=f.Deferred(),D=f.Callbacks("once memory"),
K=s.statusCode||{

},J={

},E={

},G=0,L="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
J[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?g:null
},getResponseHeader:function(b){
var d;
if(2===G){
if(!m)for(m={

};
d=Fd.exec(g);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(s.mimeType=b),this
},abort:function(b){
return b=b||L,q&&q.abort(b),e(0,b),this
}
};
O.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=D.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)K[c]=[K[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Ed,"").replace(Hd,ta[1]+"//");
s.dataTypes=f.trim(s.dataType||"*").toLowerCase().split(ia);
null==s.crossDomain&&(t=nc.exec(s.url.toLowerCase())||!1,s.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==ta.join(":")+(ta[3]?"":"http:"===ta[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=f.param(s.data,
s.traditional));
ca($a,s,d,I);
if(2===G)return I;
B=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Gd.test(s.type);
B&&0===f.active++&&f.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(mc.test(s.url)?"&":"?")+s.data,delete s.data),j=s.url,!1===s.cache)){
t=f.now();
var M=s.url.replace(Jd,"$1_="+t);
s.url=M+(M===s.url?(mc.test(s.url)?"&":"?")+"_="+t:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&I.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(j=j||s.url,
f.lastModified[j]&&I.setRequestHeader("If-Modified-Since",f.lastModified[j]),f.etag[j]&&I.setRequestHeader("If-None-Match",f.etag[j]));
I.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+qc+";
 q=0.01":""):s.accepts["*"]);
for(x in s.headers)I.setRequestHeader(x,s.headers[x]);
if(!s.beforeSend||!1!==s.beforeSend.call(u,I,s)&&2!==G){
L="abort";
for(x in{
success:1,error:1,complete:1
})I[x](s[x]);
if(q=ca(pc,s,d,I)){
I.readyState=1;
B&&y.trigger("ajaxSend",
[I,s]);
s.async&&0<s.timeout&&(l=setTimeout(function(){
I.abort("timeout")
},s.timeout));
try{
G=1,q.send(J,e)
}catch(N){
if(2>G)e(-1,N);
else throw N;

}
}else e(-1,"No Transport");
return I
}return I.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Kd=/\?/,Xa=/(=)\?(?=&|$)|\?\?/,Ld=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||f.expando+"_"+Ld++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,j){
var g,m,q,l=d.data,t=d.url,s=!1!==d.jsonp,x=s&&Xa.test(t),
B=s&&!x&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xa.test(l);
if("jsonp"===d.dataTypes[0]||x||B)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[g],x?d.url=t.replace(Xa,"$1"+g):B?d.data=l.replace(Xa,"$1"+g):s&&(d.url+=(Kd.test(t)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return q||f.error(g+" was not called"),q[0]
},d.dataTypes[0]="json",b[g]=function(){
q=arguments
},j.always(function(){
b[g]=
m;
d[g]&&(d.jsonpCallback=e.jsonpCallback,rc.push(g));
q&&f.isFunction(m)&&m(q[0]);
q=m=c
}),"script"
});
f.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return f.globalEval(b),b
}
}
});
f.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
f.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,f=
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(e,j){
d=D.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||j(200,"success")
};
f.insertBefore(d,f.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var ua,vb=b.ActiveXObject?function(){
for(var b in ua)ua[b](0,
1)
}:!1,Md=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Ab;
var wb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(j,g){
var m,q,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)l[q]=
d.xhrFields[q];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!j["X-Requested-With"]&&(j["X-Requested-With"]="XMLHttpRequest");
try{
for(q in j)l.setRequestHeader(q,j[q])
}catch(t){

}l.send(d.hasContent&&d.data||null);
e=function(b,j){
var q,p,t,s,x;
try{
if(e&&(j||4===l.readyState))if(e=c,m&&(l.onreadystatechange=f.noop,vb&&delete ua[m]),j)4!==l.readyState&&l.abort();
else{
q=l.status;
t=l.getAllResponseHeaders();
s={

};
(x=l.responseXML)&&x.documentElement&&(s.xml=x);
try{
s.text=
l.responseText
}catch(B){

}try{
p=l.statusText
}catch(u){
p=""
}!q&&d.isLocal&&!d.crossDomain?q=s.text?200:404:1223===q&&(q=204)
}
}catch(C){
j||g(-1,C)
}s&&g(q,p,s,t)
};
d.async?4===l.readyState?setTimeout(e,0):(m=++Md,vb&&(ua||(ua={

},f(b).unload(vb)),ua[m]=e),l.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Ca,Ya,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Ga+")([a-z%]*)$","i"),Pd=/queueHooks$/,Da=[function(b,c,d){
var e,j,g,m,q,l,t=this,s=b.style,x={

},B=[],u=b.nodeType&&O(b);
d.queue||
(q=f._queueHooks(b,"fx"),null==q.unqueued&&(q.unqueued=0,l=q.empty.fire,q.empty.fire=function(){
q.unqueued||l()
}),q.unqueued++,t.always(function(){
t.always(function(){
q.unqueued--;
f.queue(b,"fx").length||q.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===Q(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
f.support.shrinkWrapBlocks||t.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(e in c)j=c[e],Nd.exec(j)&&(delete c[e],j!==(u?"hide":"show")&&B.push(e));
if(j=B.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
u?f(b).show():t.done(function(){
f(b).hide()
});
t.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in x)f.style(b,c,x[c])
});
for(e=0;
e<j;
e++)c=B[e],m=t.createTween(c,u?g[c]:0),x[c]=g[c]||f.style(b,c),c in g||(g[c]=m.start,u&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],wa={
"*":[function(b,c){
var d,e,j=this.createTween(b,c),g=Od.exec(c),m=j.cur(),q=+m||0,l=1,t=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&q){
q=f.css(j.elem,b,!0)||d||1;
do l=l||".5",q/=l,f.style(j.elem,b,q+e);
while(l!==(l=j.cur()/m)&&1!==l&&--t)
}j.unit=e;
j.start=q;
j.end=g[1]?q+(g[1]+1)*d:d
}return j
}]
};
f.Animation=f.extend(Cb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,j=b.length;
e<j;
e++)d=b[e],wa[d]=wa[d]||
[],wa[d].unshift(c)
},prefilter:function(b,c){
c?Da.unshift(b):Da.push(b)
}
});
f.Tween=T;
T.prototype={
constructor:T,init:function(b,c,d,e,j,g){
this.elem=b;
this.prop=d;
this.easing=j||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=T.propHooks[this.prop];
return b&&b.get?b.get(this):T.propHooks._default.get(this)
},run:function(b){
var c,d=T.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):T.propHooks._default.set(this),this
}
};
T.prototype.init.prototype=T.prototype;
T.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=f.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
f.fx.step[b.prop]?f.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[f.cssProps[b.prop]]||f.cssHooks[b.prop])?f.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
T.propHooks.scrollTop=T.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,j,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(j)?d.apply(this,arguments):this.animate(Ea(c,!0),e,j,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(O).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var j=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Cb(this,f.extend({

},b),g);
j&&c.stop(!0)
};
return j||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var j=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,m=f._data(this);
if(d)m[d]&&m[d].stop&&j(m[d]);
else for(d in m)m[d]&&
m[d].stop&&Pd.test(d)&&j(m[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(e),c=!1,g.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ea("show"),slideUp:Ea("hide"),slideToggle:Ea("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,f){
return this.animate(c,b,d,f)
}
});
f.speed=function(b,c,d){
var e=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
e.duration=f.fx.off?0:"number"==typeof e.duration?e.duration:e.duration in f.fx.speeds?f.fx.speeds[e.duration]:f.fx.speeds._default;
if(null==e.queue||!0===e.queue)e.queue="fx";
return e.old=e.complete,e.complete=function(){
f.isFunction(e.old)&&e.old.call(this);
e.queue&&f.dequeue(this,e.queue)
},e
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=T.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Ya&&(Ya=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ya);
Ya=null
};
f.fx.speeds={
slow:600,fast:200,_default:400
};
f.fx.step={

};
f.expr&&f.expr.filters&&(f.expr.filters.animated=function(b){
return f.grep(f.timers,function(c){
return b===c.elem
}).length
});
var sc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,e,j,g,m,q,l,t={
top:0,left:0
},s=this[0],x=s&&s.ownerDocument;
if(x)return(e=x.body)===s?f.offset.bodyOffset(s):(d=x.documentElement,f.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(t=s.getBoundingClientRect()),j=Db(x),g=d.clientTop||e.clientTop||0,m=d.clientLeft||e.clientLeft||0,q=j.pageYOffset||d.scrollTop,l=j.pageXOffset||d.scrollLeft,{
top:t.top+q-g,left:t.left+l-m
}):t)
};
f.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return f.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(f.css(b,"marginTop"))||0,d+=parseFloat(f.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var e=f.css(b,"position");
"static"===e&&(b.style.position="relative");
var j=f(b),g=j.offset(),m=f.css(b,"top"),q=f.css(b,"left"),l={

},t={

},s,x;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[m,q])?(t=j.position(),s=t.top,x=t.left):(s=parseFloat(m)||0,x=parseFloat(q)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(l.top=c.top-g.top+s);
null!=c.left&&(l.left=c.left-g.left+x);
"using"in c?c.using.call(b,l):j.css(l)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,e.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||D.body;
b&&!sc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(j){
return f.access(this,function(b,j,g){
var m=Db(b);
if(g===c)return m?d in m?m[d]:m.document.documentElement[j]:b[j];
m?m.scrollTo(e?f(m).scrollLeft():g,e?g:f(m).scrollTop()):b[j]=g
},b,j,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,j){
f.fn[j]=function(j,g){
var m=arguments.length&&(e||"boolean"!=typeof j),q=e||(!0===j||!0===g?"margin":"border");
return f.access(this,function(d,e,j){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):j===c?f.css(d,e,j,q):f.style(d,e,j,q)
},d,m?j:c,m,null)
}
})
});
b.jQuery=b.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
})
})(window);

var portraitMode=!1,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

},coreDivsToResize=["game","play","orientate","bg"],advancedDivsToResize={
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+
20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
}
};

function adjustLayers(b){
for(i=0;
i<coreDivsToResize.length;
i++)ig.ua.mobile?($("#"+coreDivsToResize[i]).width(w),$("#"+coreDivsToResize[i]).height(h)):($("#"+coreDivsToResize[i]).width(destW),$("#"+coreDivsToResize[i]).height(destH),$("#"+coreDivsToResize[i]).css("left",b?0:w/2-destW/2));
for(key in advancedDivsToResize)try{
$("#"+key).width(w),$("#"+key).height(h),$("#"+key+"-Box").css("left",(w-advancedDivsToResize[key]["box-width"])/2),$("#"+key+"-Box").css("top",(h-advancedDivsToResize[key]["box-height"])/
2)
}catch(c){
console.log(c)
}$("#ajaxbar").width(w);
$("#ajaxbar").height(h)
}var minHeight=99999999;

function sizeHandler(){
if($("#game")){
w=window.innerWidth;
h=window.innerHeight;
ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),multiplierX=w/mobileWidth,multiplierY=h/mobileHeight,destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier,multiplierY=multiplierX=multiplier);
widthRatio=window.innerWidth/mobileWidth;
heightRatio=window.innerHeight/mobileHeight;
adjustLayers();

window.scrollTo(0,1);
for(var b=navigator.userAgent.split(" "),c=0;
c<b.length;
c++)b[c].substr(0,8)
}
}function orientationHandler(){
console.log("changing orientation ...");
ig.ua.mobile&&((portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)?($("#orientate").show(),$("#game").hide(),$("#bg").hide()):($("#orientate").hide(),$("#game").show(),$("#bg").show()));
sizeHandler()
}
function getCurrentMousePos(){
if(ig.ua.mobile)var b=ig.input.mouse.x/multiplierX,c=ig.input.mouse.y/multiplierY;
else b=ig.input.mouse.x/multiplierX,c=ig.input.mouse.y/multiplierY;
return{
x:b,y:c
}
}
function fixSamsungHandler(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchend",
function(b){
b.preventDefault();
return!1
},!1))
}window.addEventListener("resize",function(){
orientationHandler()
},!1);
window.addEventListener("orientationchange",function(){
orientationHandler()
},!1);
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
};
function getInternetExplorerVersion(){
var b=-1;
"Microsoft Internet Explorer"==navigator.appName&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/.exec(navigator.userAgent)&&(b=parseFloat(RegExp.$1));
return b
}var ie=getInternetExplorerVersion();

function getQueryVariable(b){
for(var c=window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].split("=");
if(decodeURIComponent(e[0])==b)return decodeURIComponent(e[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var e in b)this.settings[e]=b[e];
"[object Function]"===Object.prototype.toString.call(jukebox.Manager)&&(jukebox.Manager=new jukebox.Manager);
this.resource=this.isPlaying=null;
this.resource="[object Object]"===Object.prototype.toString.call(jukebox.Manager)?jukebox.Manager.getPlayableResource(this.settings.resources):
this.settings.resources[0]||null;
if(null===this.resource)throw"Your browser can't playback the given resources - or you have missed to include jukebox.Manager";
this.__init();
return this
};
jukebox.__jukeboxId=0;

jukebox.Player.prototype={
defaults:{
resources:[],autoplay:!1,spritemap:{

},flashMediaElement:"./swf/FlashMediaElement.swf",timeout:1E3
},__addToManager:function(){
!0!==this.__wasAddedToManager&&(jukebox.Manager.add(this),this.__wasAddedToManager=!0)
},__init:function(){
var b=this,c=this.settings,d={

},e;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(d=jukebox.Manager.features);
if(!0===d.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var g=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",g,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",g,!0);
g("timeout")
},c.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(e in this.HTML5API)this[e]=this.HTML5API[e];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(e in this.FLASHAPI)this[e]=this.FLASHAPI[e];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,e,g={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),l.appendChild(b);
c.outerHTML=l.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
g.play=!1;
g.loop=!1;
g.src=d+"?x="+(Date.now?Date.now():+new Date);
for(e in g)c.setAttribute(e,g[e]);
document.getElementsByTagName("body")[0].appendChild(c);
this.context=c
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var b=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
b,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(b-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(b,c){
if(null!==this.isPlaying&&!0!==c)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(b,this.id);
else{
var d=this.settings.spritemap,e;
if(void 0!==d[b])e=d[b].start;
else if("number"===typeof b){
e=b;
for(var g in d)if(e>=d[g].start&&e<=
d[g].end){
b=g;
break
}
}void 0!==e&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(e))
}
},stop:function(){
this.__lastPosition=0;
this.isPlaying=null;
this.backgroundMusic?this.backgroundHackForiOS():this.context.pause();
return!0
},pause:function(){
this.isPlaying=null;
this.__lastPosition=this.getCurrentTime();
this.context.pause();
return this.__lastPosition
},resume:function(b){
b="number"===
typeof b?b:this.__lastPosition;
if(null!==b)return this.play(b),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(b){
this.context.volume=b;
return 1E-4>Math.abs(this.context.volume-b)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(b){
try{
return this.context.currentTime=b,!0
}catch(c){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(b){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(b),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(b){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(b):!1
}
}
};

if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(b){
this.features={

};
this.codecs={

};
this.__players={

};
this.__playersLength=0;
this.__clones={

};
this.__queue=[];
this.settings={

};
for(var c in this.defaults)this.settings[c]=this.defaults[c];
if("[object Object]"===Object.prototype.toString.call(b))for(var d in b)this.settings[d]=b[d];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var b=window.Audio&&new Audio;
if(b&&b.canPlayType&&!1===this.settings.useFlash){
for(var c=[{
e:"3gp",m:["audio/3gpp","audio/amr"]
},{
e:"aac",m:["audio/aac","audio/aacp"]
},{
e:"amr",m:["audio/amr","audio/3gpp"]
},{
e:"caf",m:["audio/IMA-ADPCM","audio/x-adpcm",'audio/x-aiff;
 codecs="IMA-ADPCM, ADPCM"']
},{
e:"m4a",m:'audio/mp4{
audio/mp4;
 codecs="mp4a.40.2,avc1.42E01E"{
audio/mpeg4{
audio/mpeg4-generic{
audio/mp4a-latm{
audio/MP4A-LATM{
audio/x-m4a'.split("{
")
},
{
e:"mp3",m:["audio/mp3","audio/mpeg",'audio/mpeg;
 codecs="mp3"',"audio/MPA","audio/mpa-robust"]
},{
e:"mpga",m:["audio/MPA","audio/mpa-robust","audio/mpeg","video/mpeg"]
},{
e:"mp4",m:["audio/mp4","video/mp4"]
},{
e:"ogg",m:["application/ogg","audio/ogg",'audio/ogg;
 codecs="theora, vorbis"',"video/ogg",'video/ogg;
 codecs="theora, vorbis"']
},{
e:"wav",m:["audio/wave","audio/wav",'audio/wav;
 codecs="1"',"audio/x-wav","audio/x-pn-wav"]
},{
e:"webm",m:["audio/webm",'audio/webm;
 codecs="vorbis"',"video/webm"]
}],
d,e,g=0,l=c.length;
g<l;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var u=0,y=c[g].m.length;
u<y;
u++)if(d=c[g].m[u],""!==b.canPlayType(d)){
this.codecs[e]=d;
break
}else this.codecs[e]||(this.codecs[e]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
b.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(b.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(t){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(b){
return this.__players&&void 0!==this.__players[b]?this.__players[b]:null
},__getClone:function(b,c){
for(var d in this.__clones){
var e=this.__clones[d];
if(null===e.isPlaying&&e.origin===b)return e
}if("[object Object]"===Object.prototype.toString.call(c)){
d={

};
for(var g in c)d[g]=c[g];
d.autoplay=!1;
g=new jukebox.Player(d,b);
g.isClone=!0;
g.wasReady=!1;
return this.__clones[g.id]=g
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var b=this.__queue[0],c=this.__getPlayerById(b.origin);
if(null!==c){
var d=this.__getClone(b.origin,c.settings);
null!==d&&(!0===this.features.volume&&(c=this.__players[b.origin])&&d.setVolume(c.getVolume()),this.add(d),d.play(b.pointer,!0))
}this.__queue.splice(0,1)
}else for(d in this.__queue.length&&1===this.features.channels&&(b=this.__queue[0],c=this.__getPlayerById(b.origin),null!==c&&c.play(b.pointer,!0),this.__queue.splice(0,1)),this.__players)b=this.__players[d],
c=b.getCurrentTime()||0,b.isPlaying&&!1===b.wasReady?b.wasReady=b.setCurrentTime(b.isPlaying.start):b.isPlaying&&!0===b.wasReady?c>b.isPlaying.end&&(!0===b.isPlaying.loop?b.play(b.isPlaying.start,!0):b.stop()):b.isClone&&null===b.isPlaying?this.remove(b):void 0!==b.backgroundMusic&&null===b.isPlaying&&c>b.backgroundMusic.end&&b.backgroundHackForiOS()
},getPlayableResource:function(b){
"[object Array]"!==Object.prototype.toString.call(b)&&(b=[b]);
for(var c=0,d=b.length;
c<d;
c++){
var e=b[c],g=e.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return e
}return null
},add:function(b){
return b instanceof jukebox.Player&&void 0===this.__players[b.id]?(this.__playersLength++,this.__players[b.id]=b,!0):!1
},remove:function(b){
return b instanceof jukebox.Player&&void 0!==this.__players[b.id]?(this.__playersLength--,delete this.__players[b.id],!0):!1
},addToQueue:function(b,c){
return("string"===typeof b||"number"===typeof b)&&void 0!==this.__players[c]?(this.__queue.push({
pointer:b,origin:c
}),!0):!1
}
};

(function(){
var b={

},c=null,d=!0,e=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(g){
e=!0
}
}else d=!1,e=!0;
if(d){
var l="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
l.gain.value=1;
l.connect(c.destination)
}var u=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
u.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(l.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?l.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(l.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var y=new u,u=null;
if(!e)var u=new Audio,t={
mp3:!!u.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!u.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!u.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!u.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(u.canPlayType("audio/x-m4a;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(u.canPlayType("audio/x-mp4;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!u.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var x=function(b){
this._autoplay=b.autoplay||!1;
this._buffer=b.buffer||!1;
this._duration=b.duration||0;
this._format=b.format||null;
this._loop=b.loop||!1;
this._loaded=!1;
this._sprite=b.sprite||{

};
this._src=b.src||"";
this._pos3d=b.pos3d||[0,0,-0.5];
this._volume=void 0!==b.volume?b.volume:1;
this._urls=b.urls||[];
this._rate=b.rate||1;
this._onload=
[b.onload||function(){

}];
this._onloaderror=[b.onloaderror||function(){

}];
this._onend=[b.onend||function(){

}];
this._onpause=[b.onpause||function(){

}];
this._onplay=[b.onplay||function(){

}];
this._onendTimer=[];
this._webAudio=d&&!this._buffer;
this._audioNode=[];
this._webAudio&&this._setupAudioNode();
y._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var q=0;
q<d._urls.length;
q++){
var l,x;
if(d._format)l=d._format;
else if(x=d._urls[q].toLowerCase().split("?")[0],l=
(l=x.match(/.+\.([^?]+)(\?|$)/))&&2<=l.length?l:x.match(/data\:audio\/([^?]+);
/))l=l[1];
else{
d.on("loaderror");
return
}if(t[l]){
g=d._urls[q];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var u=g;
if(u in b)d._duration=b[u].duration,s(d);
else{
var K=new XMLHttpRequest;
K.open("GET",u,!0);
K.responseType="arraybuffer";
K.onload=function(){
c.decodeAudioData(K.response,function(c){
c&&(b[u]=c,s(d,c))
},function(){
d.on("loaderror")
})
};
K.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
K.send()
}catch(va){
K.onerror()
}
}
}else{
var E=new Audio;
d._audioNode.push(E);
E.src=g;
E._pos=0;
E.preload="auto";
E.volume=y._muted?0:d._volume*y.volume();
b[g]=d;
var Q=function(){
d._duration=Math.ceil(10*E.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
E.removeEventListener("canplaythrough",Q,!1)
};
E.addEventListener("canplaythrough",Q,!1);
E.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,e){
var g=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,e)
}),g;
if(!g._sprite[d])return"function"===typeof e&&e(),g;
g._inactiveNode(function(l){
l._sprite=d;
var t=0<l._pos?l._pos:g._sprite[d][0]/1E3,s=g._sprite[d][1]/1E3-l._pos,x=!(!g._loop&&!g._sprite[d][2]),u="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",E,Q={
id:u,sprite:d,loop:x
};
E=setTimeout(function(){
!g._webAudio&&x&&g.stop(Q.id,Q.timer).play(d,Q.id);
g._webAudio&&!x&&(g._nodeById(Q.id).paused=!0,g._nodeById(Q.id)._pos=0);
!g._webAudio&&!x&&g.stop(Q.id,Q.timer);
g.on("end",u)
},1E3*s);
g._onendTimer.push(E);
Q.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
E=g._sprite[d][0]/1E3;
var N=g._sprite[d][1]/1E3;
l.id=u;
l.paused=!1;
E=[x,E,N];
N=g._nodeById(u);
N.bufferSource=c.createBufferSource();
N.bufferSource.buffer=
b[g._src];
N.bufferSource.connect(N.panner);
N.bufferSource.loop=E[0];
E[0]&&(N.bufferSource.loopStart=E[1],N.bufferSource.loopEnd=E[1]+E[2]);
N.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,t,s):l.bufferSource.start(0,t,s)
}else if(4===l.readyState)l.id=u,l.currentTime=t,l.muted=y._muted,l.volume=g._volume*y.volume(),setTimeout(function(){
l.play()
},0);
else{
g._clearEndTimer(E);
var ba=d,ca=
e,ja=function(){
g.play(ba,ca);
l.removeEventListener("canplaythrough",ja,!1)
};
l.addEventListener("canplaythrough",ja,!1);
return g
}g.on("play");
"function"===typeof e&&e(u);
return g
});
return g
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var e=b?d._nodeById(b):d._activeNode();
if(e)if(e._pos=d.pos(null,b),d._webAudio){
if(!e.bufferSource||e.paused)return d;
e.paused=!0;
"undefined"===typeof e.bufferSource.stop?e.bufferSource.noteOff(0):
e.bufferSource.stop(0)
}else e.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var e=b?d._nodeById(b):d._activeNode();
if(e)if(e._pos=0,d._webAudio){
if(!e.bufferSource||e.paused)return d;
e.paused=!0;
"undefined"===typeof e.bufferSource.stop?e.bufferSource.noteOff(0):e.bufferSource.stop(0)
}else e.pause(),e.currentTime=0;
return d
},mute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.mute(b)
}),
c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=0:d.volume=0);
return c
},unmute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.unmute(b)
}),c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=c._volume:d.volume=c._volume);
return c
},volume:function(b,c){
var d=this;
b=parseFloat(b);
if(0<=b&&1>=b){
d._volume=b;
if(!d._loaded)return d.on("play",function(){
d.volume(b,c)
}),d;
var e=c?d._nodeById(c):d._activeNode();
e&&(d._webAudio?e.gain.value=b:e.volume=
b*y.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var e=this;
if(!e._loaded)return e.on("load",function(){
e.pos(b)
}),"number"===typeof b?e:e._pos||0;
b=parseFloat(b);
var g=d?e._nodeById(d):e._activeNode();
if(g)return 0<=b?(e.pause(d),g._pos=b,e.play(g._sprite,d),e):e._webAudio?g._pos+(c.currentTime-e._playStart):g.currentTime;
if(0<=b)return e;

for(g=0;
g<e._audioNode.length;
g++)if(e._audioNode[g].paused&&4===e._audioNode[g].readyState)return e._webAudio?e._audioNode[g]._pos:e._audioNode[g].currentTime
},pos3d:function(b,c,d,e){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,e)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var l=e?g._nodeById(e):g._activeNode();
l&&(g._pos3d=[b,c,d],l.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var l=this,t=Math.abs(b-c),s=b>c?"down":"up",t=t/0.01,x=d/t;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,e,g)
}),l;
l.volume(b,g);
for(var u=1;
u<=t;
u++)(function(){
var b=Math.round(1E3*(l._volume+("up"===s?0.01:-0.01)*u))/1E3;
setTimeout(function(){
l.volume(b,g);
b===c&&e&&e()
},x*u)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var g=this;
return g.fade(g._volume,b,c,function(){
d&&d();
g.pause(e);
g.on("end")
},e)
},_nodeById:function(b){
for(var c=
this._audioNode[0],d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].id===b){
c=this._audioNode[d];
break
}return c
},_activeNode:function(){
for(var b=null,c=0;
c<this._audioNode.length;
c++)if(!this._audioNode[c].paused){
b=this._audioNode[c];
break
}this._drainPool();
return b
},_inactiveNode:function(b){
for(var c=null,d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].paused&&4===this._audioNode[d].readyState){
b(this._audioNode[d]);
c=!0;
break
}this._drainPool();
if(!c){
var e;
this._webAudio?(e=this._setupAudioNode(),
b(e)):(this.load(),e=this._audioNode[this._audioNode.length-1],e.addEventListener("loadedmetadata",function(){
b(e)
}))
}
},_drainPool:function(){
var b=0,c;
for(c=0;
c<this._audioNode.length;
c++)this._audioNode[c].paused&&b++;
for(c=this._audioNode.length-1;
0<=c&&!(5>=b);
c--)this._audioNode[c].paused&&(this._webAudio&&this._audioNode[c].disconnect(0),b--,this._audioNode.splice(c,1))
},_clearEndTimer:function(b){
b=this._onendTimer.indexOf(b);
b=0<=b?b:0;
this._onendTimer[b]&&(clearTimeout(this._onendTimer[b]),
this._onendTimer.splice(b,1))
},_setupAudioNode:function(){
var b=this._audioNode,d=this._audioNode.length;
b[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
b[d].gain.value=this._volume;
b[d].paused=!0;
b[d]._pos=0;
b[d].readyState=4;
b[d].connect(l);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var e=0;
e<d.length;
e++)c?
d[e].call(this,c):d[e].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],e=c.toString(),g=0;
g<d.length;
g++)if(e===d[g].toString()){
d.splice(g,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var s=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&
(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:y,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=x);
window.Howler=y;
window.Howl=x
})();

(function(b){
Number.prototype.map=function(b,c,d,e){
return d+(e-d)*((this-b)/(c-b))
};
Number.prototype.limit=function(b,c){
return Math.min(c,Math.max(b,this))
};
Number.prototype.round=function(b){
b=Math.pow(10,b||0);
return Math.round(this*b)/b
};
Number.prototype.floor=function(){
return Math.floor(this)
};
Number.prototype.ceil=function(){
return Math.ceil(this)
};
Number.prototype.toInt=function(){
return this|0
};
Number.prototype.toRad=function(){
return this/180*Math.PI
};
Number.prototype.toDeg=function(){
return 180*
this/Math.PI
};
Array.prototype.erase=function(b){
for(var c=this.length;
c--;
)this[c]===b&&this.splice(c,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(b){
var c=this;
return function(){
var d=Array.prototype.slice.call(arguments);
return c.apply(b||null,d)
}
};
b.ig={
game:null,debug:null,version:"1.20",global:b,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:b.ImpactPrefix||"",
lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(b){
return"#"==b.charAt(0)?document.getElementById(b.substr(1)):document.getElementsByTagName(b)
},$new:function(b){
return document.createElement(b)
},copy:function(b){
if(!b||"object"!=typeof b||b instanceof HTMLElement||b instanceof ig.Class)return b;
if(b instanceof Array)for(var c=[],d=0,e=b.length;
d<e;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var e=c[d];
if("object"!=
typeof e||e instanceof HTMLElement||e instanceof ig.Class)b[d]=e;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=e instanceof Array?[]:{

};
ig.merge(b[d],e)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],e;
for(e in b)c.push(e);
c.sort();
for(e=0;
e<c.length;
e++)d.push(b[c[e]]);
return d
},setVendorAttribute:function(b,c,d){
var e=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+e]=b["moz"+e]=b["webkit"+e]=b["o"+e]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,e,g){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var u=l.getContext("2d");
ig.System.SCALE.CRISP(l,u);
var y=ig.getVendorAttribute(u,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(u,"getImageDataHD");
var J=b.width/y,K=b.height/y;
l.width=Math.ceil(J);
l.height=Math.ceil(K);
u.drawImage(b,
0,0,J,K);
return 1===y?u.getImageData(c,d,e,g):u.getImageDataHD(c,d,e,g)
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[b]&&ig.modules[b].body)throw"Module '"+b+"' is already defined";
ig._current={
name:b,requires:[],loaded:!1,body:null
};
ig.modules[b]=ig._current;
ig._loadQueue.push(ig._current);
return ig
},requires:function(){
ig._current.requires=Array.prototype.slice.call(arguments);
return ig
},defines:function(b){
ig._current.body=b;
ig._current=
null;
ig._initDOMReady()
},addResource:function(b){
ig.resources.push(b)
},setNocache:function(b){
ig.nocache=b?"?"+Date.now():""
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(b,c){
ig.modules[b]={
name:b,requires:[],loaded:!1,body:null
};
ig._waitForOnload++;
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,e=ig.$new("script");
e.type="text/javascript";
e.src=d;
e.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
e.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(e)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,g=0;
g<d.requires.length;
g++){
var l=d.requires[g];
ig.modules[l]?ig.modules[l].loaded||(e=!1):(e=!1,ig._loadScript(l,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
l=ig._loadQueue[c].requires;

for(g=0;
g<l.length;
g++)d=ig.modules[l[g]],(!d||!d.loaded)&&e.push(l[g]);
b.push(ig._loadQueue[c].name+" (requires: "+e.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+b.join("\n");

}
},_DOMReady:function(){
if(!ig.modules["dom.ready"].loaded){
if(!document.body)return setTimeout(ig._DOMReady,13);
ig.modules["dom.ready"].loaded=!0;
ig._waitForOnload--;
ig._execModules()
}return 0
},_boot:function(){
document.location.href.match(/\?nocache/)&&
ig.setNocache(!0);
ig.ua.pixelRatio=b.devicePixelRatio||1;
ig.ua.viewport={
width:b.innerWidth,height:b.innerHeight
};
ig.ua.screen={
width:b.screen.availWidth*ig.ua.pixelRatio,height:b.screen.availHeight*ig.ua.pixelRatio
};
ig.ua.iPhone=/iPhone/i.test(navigator.userAgent);
ig.ua.iPhone4=ig.ua.iPhone&&2==ig.ua.pixelRatio;
ig.ua.iPad=/iPad/i.test(navigator.userAgent);
ig.ua.android=/android/i.test(navigator.userAgent);
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);

ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in
b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],
d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var e=1,g={

};
b.ig.setAnimation=function(c,d){
var l=e++;
g[l]=!0;
var j=function(){
g[l]&&(b.requestAnimationFrame(j,d),c())
};
b.requestAnimationFrame(j,d);
return l
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,u=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&u.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=e;
return g
}
}(e,b[e])):c[e]=b[e]
};
b.ig.Class.extend=function(c){
function d(){
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
l=!0;
var g=new this;
l=!1;
for(var m in c)g[m]="function"==typeof c[m]&&"function"==typeof e[m]&&u.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(m,c[m]):c[m];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
return d
}
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(b){
return ig.Image.cache[b]||null
},init:function(b){
this.path=b;
this.load()
},load:function(b){
this.loaded?b&&b(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=b||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
ig.Image.cache[this.path]=this)
},reload:function(){
this.loaded=!1;
this.data=new Image;
this.data.onload=this.onload.bind(this);
this.data.src=this.path+"?"+Date.now()
},onload:function(){
this.width=this.data.width;
this.height=this.data.height;
this.loaded=!0;
1!=ig.system.scale&&this.resize(ig.system.scale);
this.loadCallback&&this.loadCallback(this.path,!0)
},onerror:function(){
this.failed=!0;
this.loadCallback&&this.loadCallback(this.path,!1)
},resize:function(b){
var c=this.width*b,d=this.height*b,e=ig.$new("canvas");

e.width=this.width;
e.height=this.height;
e=e.getContext("2d");
e.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var e=e.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var l=g.getContext("2d"),u=l.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var t=0;
t<c;
t++){
var x=4*(Math.floor(y/b)*this.width+Math.floor(t/b)),s=4*(y*c+t);
u.data[s]=e.data[x];
u.data[s+1]=e.data[x+1];
u.data[s+2]=e.data[x+2];
u.data[s+3]=e.data[x+3]
}l.putImageData(u,0,0);
this.data=
g
},draw:function(b,c,d,e,g,l){
if(this.loaded){
var u=ig.system.scale;
g=(g?g:this.width)*u;
l=(l?l:this.height)*u;
ig.system.context.drawImage(this.data,d?d*u:0,e?e*u:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,l,u){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var y=ig.system.scale,t=Math.floor(e*y),x=Math.floor(g*y),s=l?-1:1,j=u?-1:1;
if(l||u)ig.system.context.save(),ig.system.context.scale(s,j);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*y,Math.floor(d*e/this.width)*g*y,t,x,ig.system.getDrawPos(b)*s-(l?t:0),ig.system.getDrawPos(c)*j-(u?x:0),t,x);
(l||u)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var b in ig.Image.cache)ig.Image.cache[b].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(b){
this._loadMetrics(this.data);
this.parent(b)
},widthForString:function(b){
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var c=0,d=0;
d<b.length;
d++)c=Math.max(c,this._widthForLine(b[d]));
return c
}return this._widthForLine(b)
},_widthForLine:function(b){
for(var c=0,d=0;
d<b.length;
d++)c+=this.widthMap[b.charCodeAt(d)-this.firstChar]+
this.letterSpacing;
return c
},heightForString:function(b){
return b.split("\n").length*(this.height+this.lineSpacing)
},draw:function(b,c,d,e){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)e=b.charCodeAt(l),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,g=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var l=4*g+3;
0!=c.data[l]?e++:0==c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
}this.widthMap.push(e);
this.indices.push(g-e)
}
});
ig.Font.ALIGN={
LEFT:0,RIGHT:1,CENTER:2
}
});
ig.baked=!0;

ig.module("impact.sound").defines(function(){
ig.SoundManager=ig.Class.extend({
clips:{

},volume:1,format:null,init:function(){
for(var b=new Audio,c=0;
c<ig.Sound.use.length;
c++){
var d=ig.Sound.use[c];
if(b.canPlayType(d.mime)){
this.format=d;
break
}
}this.format||(ig.Sound.enabled=!1)
},load:function(b,c,d){
var e=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var g=new Audio(e);
g.load();

this.clips[b].push(g)
}return this.clips[b][0]
}var l=new Audio(e);
d&&(l.addEventListener("canplaythrough",function y(c){
l.removeEventListener("canplaythrough",y,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!0,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
return l
},get:function(b){
b=this.clips[b];
for(var c=0,d;
d=b[c++];
)if(d.paused||d.ended)return d.ended&&(d.currentTime=0),d;
b[0].pause();
b[0].currentTime=
0;
return b[0]
}
});
ig.Music=ig.Class.extend({
tracks:[],namedTracks:{

},currentTrack:null,currentIndex:0,random:!1,_volume:1,_loop:!1,_fadeInterval:0,_fadeTimer:null,_endedCallbackBound:null,init:function(){
this._endedCallbackBound=this._endedCallback.bind(this);
Object.defineProperty?(Object.defineProperty(this,"volume",{
get:this.getVolume.bind(this),set:this.setVolume.bind(this)
}),Object.defineProperty(this,"loop",{
get:this.getLooping.bind(this),set:this.setLooping.bind(this)
})):this.__defineGetter__&&
(this.__defineGetter__("volume",this.getVolume.bind(this)),this.__defineSetter__("volume",this.setVolume.bind(this)),this.__defineGetter__("loop",this.getLooping.bind(this)),this.__defineSetter__("loop",this.setLooping.bind(this)))
},add:function(b,c){
if(ig.Sound.enabled){
var d=ig.soundManager.load(b instanceof ig.Sound?b.path:b,!1);
d.loop=this._loop;
d.volume=this._volume;
d.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(d);
c&&(this.namedTracks[c]=d);
this.currentTrack||(this.currentTrack=
d)
}
},next:function(){
this.tracks.length&&(this.stop(),this.currentIndex=this.random?Math.floor(Math.random()*this.tracks.length):(this.currentIndex+1)%this.tracks.length,this.currentTrack=this.tracks[this.currentIndex],this.play())
},pause:function(){
this.currentTrack&&this.currentTrack.pause()
},stop:function(){
if(this.currentTrack){
this.currentTrack.pause();
try{
this.currentTrack.currentTime=0
}catch(b){
console.log(b)
}
}
},play:function(b){
if(b&&this.namedTracks[b])b=this.namedTracks[b],b!=this.currentTrack&&
(this.stop(),this.currentTrack=b);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(b){
this._loop=b;
for(var c in this.tracks)this.tracks[c].loop=b
},getVolume:function(){
return this._volume
},setVolume:function(b){
this._volume=b.limit(0,1);
for(var c in this.tracks)this.tracks[c].volume=this._volume
},fadeOut:function(b){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(b),this._fadeInterval=setInterval(this._fadeStep.bind(this),
50))
},_fadeStep:function(){
var b=this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=b?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):this.currentTrack.volume=b
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(b,c){
this.path=b;
this.multiChannel=!1!==c;
this.load()
},load:function(b){
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,
this.multiChannel,b):ig.addResource(this):b&&b(this.path,!0)
},play:function(){
ig.Sound.enabled&&(this.currentClip=ig.soundManager.get(this.path),this.currentClip.volume=ig.soundManager.volume*this.volume,this.currentClip.play())
},stop:function(){
this.currentClip&&(this.currentClip.pause(),this.currentClip.currentTime=0)
}
});
ig.Sound.FORMAT={
MP3:{
ext:"mp3",mime:"audio/mpeg"
},M4A:{
ext:"m4a",mime:"audio/mp4;
 codecs=mp4a"
},OGG:{
ext:"ogg",mime:"audio/ogg;
 codecs=vorbis"
},WEBM:{
ext:"webm",mime:"audio/webm;
 codecs=vorbis"
},
CAF:{
ext:"caf",mime:"audio/x-caf"
}
};
ig.Sound.use=[ig.Sound.FORMAT.MP3,ig.Sound.FORMAT.OGG];
ig.Sound.channels=4;
ig.Sound.enabled=!0
});
ig.baked=!0;

ig.module("impact.loader").requires("impact.image","impact.font","impact.sound").defines(function(){
ig.Loader=ig.Class.extend({
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(b,c){
this.gameClass=b;
this.resources=c;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var d=0;
d<this.resources.length;
d++)this._unloaded.push(this.resources[d].path)
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var b=
0;
b<this.resources.length;
b++)this.loadResource(this.resources[b]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.end()
},loadResource:function(b){
b.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId))
},draw:function(){

},_loadCallback:function(b,c){
if(c)this._unloaded.erase(b);
else throw"Failed to load resource: "+b;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&setTimeout(this.end.bind(this),250)
}
})
});

ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(b){
this.last=this.base=ig.Timer.time;
this.target=b||0
},set:function(b){
this.target=b||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var b=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:b
},delta:function(){
return(this.pausedAt||ig.Timer.time)-this.base-this.target
},pause:function(){
this.pausedAt||(this.pausedAt=
ig.Timer.time)
},unpause:function(){
this.pausedAt&&(this.base+=ig.Timer.time-this.pausedAt,this.pausedAt=0)
}
});
ig.Timer._last=0;
ig.Timer.time=0;
ig.Timer.timeScale=1;
ig.Timer.maxStep=0.05;
ig.Timer.step=function(){
var b=Date.now();
ig.Timer.time+=Math.min((b-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=b
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,bgcanvas:null,bgcontext:null,init:function(b,c,d,e,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.bgcanvas=ig.$("#bgcanvas");
this.resize(d,e,g);
this.context=this.canvas.getContext("2d");
this.bgcontext=this.bgcanvas.getContext("2d");

this.getDrawPos=ig.System.drawMode
},resize:function(b,c,d){
this.width=b;
this.height=c;
this.scale=d||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight;
this.bgcanvas.width=this.realWidth;
this.bgcanvas.height=this.realHeight
},setGame:function(b){
this.running?this.newGameClass=b:this.setGameNow(b)
},setGameNow:function(b){
ig.game=new b;
ig.system.setDelegate(ig.game)
},setDelegate:function(b){
if("function"==
typeof b.run)this.delegate=b,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";

},stopRunLoop:function(){
ig.clearAnimation(this.animationId);
this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
this.running=!0
},clear:function(b){
this.context.fillStyle=b;
this.context.fillRect(0,0,this.realWidth,this.realHeight)
},run:function(){
ig.Timer.step();
this.tick=this.clock.tick();
this.delegate.run();
ig.input.clearPressed();

this.newGameClass&&(this.setGameNow(this.newGameClass),this.newGameClass=null)
},getDrawPos:null
});
ig.System.DRAW={
AUTHENTIC:function(b){
return Math.round(b)*this.scale
},SMOOTH:function(b){
return Math.round(b*this.scale)
},SUBPIXEL:function(b){
return b*this.scale
}
};
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",!1);
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";

b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",!0);
b.style.imageRendering="";
b.style.msInterpolationMode=""
}
};
ig.System.scaleMode=ig.System.SCALE.SMOOTH
});
ig.baked=!0;

ig.module("impact.input").defines(function(){
ig.KEY={
MOUSE1:-1,MOUSE2:-3,MWHEEL_UP:-4,MWHEEL_DOWN:-5,BACKSPACE:8,TAB:9,ENTER:13,PAUSE:19,CAPS:20,ESC:27,SPACE:32,PAGE_UP:33,PAGE_DOWN:34,END:35,HOME:36,LEFT_ARROW:37,UP_ARROW:38,RIGHT_ARROW:39,DOWN_ARROW:40,INSERT:45,DELETE:46,_0:48,_1:49,_2:50,_3:51,_4:52,_5:53,_6:54,_7:55,_8:56,_9:57,A:65,B:66,C:67,D:68,E:69,F:70,G:71,H:72,I:73,J:74,K:75,L:76,M:77,N:78,O:79,P:80,Q:81,R:82,S:83,T:84,U:85,V:86,W:87,X:88,Y:89,Z:90,NUMPAD_0:96,NUMPAD_1:97,NUMPAD_2:98,
NUMPAD_3:99,NUMPAD_4:100,NUMPAD_5:101,NUMPAD_6:102,NUMPAD_7:103,NUMPAD_8:104,NUMPAD_9:105,MULTIPLY:106,ADD:107,SUBSTRACT:109,DECIMAL:110,DIVIDE:111,F1:112,F2:113,F3:114,F4:115,F5:116,F6:117,F7:118,F8:119,F9:120,F10:121,F11:122,F12:123,SHIFT:16,CTRL:17,ALT:18,PLUS:187,COMMA:188,MINUS:189,PERIOD:190
};
ig.Input=ig.Class.extend({
bindings:{

},actions:{

},presses:{

},locks:{

},delayedKeyup:{

},isUsingMouse:!1,isUsingKeyboard:!1,isUsingAccelerometer:!1,mouse:{
x:0,y:0
},accel:{
x:0,y:0,z:0
},initMouse:function(){
if(!this.isUsingMouse){
this.isUsingMouse=
!0;
var b=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",b,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",b,!1);
ig.system.canvas.addEventListener("contextmenu",this.contextmenu.bind(this),!1);
ig.system.canvas.addEventListener("mousedown",this.keydown.bind(this),!1);
ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1);
ig.ua.touchDevice&&(ig.system.canvas.addEventListener("touchstart",
this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.canvas.addEventListener("MSPointerDown",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.canvas.style.msTouchAction="none",ig.system.bgcanvas.addEventListener("touchstart",this.keydown.bind(this),
!1),ig.system.bgcanvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.bgcanvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.bgcanvas.addEventListener("MSPointerDown",this.keydown.bind(this),!1),ig.system.bgcanvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.bgcanvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.bgcanvas.style.msTouchAction="none");
ig.system.bgcanvas.addEventListener("mousewheel",b,!1);
ig.system.bgcanvas.addEventListener("DOMMouseScroll",
b,!1);
ig.system.bgcanvas.addEventListener("contextmenu",this.contextmenu.bind(this),!1);
ig.system.bgcanvas.addEventListener("mousedown",this.keydown.bind(this),!1);
ig.system.bgcanvas.addEventListener("mouseup",this.keyup.bind(this),!1);
ig.system.bgcanvas.addEventListener("mousemove",this.mousemove.bind(this),!1)
}
},initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),
!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",this.devicemotion.bind(this),!1)
},mousewheel:function(b){
var c=this.bindings[0<(b.wheelDelta?b.wheelDelta:-1*b.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
c&&(this.actions[c]=!0,this.presses[c]=!0,this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
},mousemove:function(b){
for(var c=ig.system.canvas,d=0,e=0;
null!=c;
)d+=c.offsetLeft,e+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;

b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-e)/ig.system.scale
},contextmenu:function(b){
this.bindings[ig.KEY.MOUSE2]&&(b.stopPropagation(),b.preventDefault())
},keydown:function(b){
if("text"!=b.target.type){
var c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1;
("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b);
if(c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),
b.stopPropagation(),b.preventDefault()
}
},keyup:function(b){
if("text"!=b.target.type){
var c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
c&&(this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
}
},devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
},bind:function(b,c){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,c){
var d=ig.$(b),e=this;
d.addEventListener("touchstart",function(b){
e.touchStart(b,c)
},
!1);
d.addEventListener("touchend",function(b){
e.touchEnd(b,c)
},!1)
},unbind:function(b){
this.delayedKeyup[this.bindings[b]]=!0;
this.bindings[b]=null
},unbindAll:function(){
this.bindings={

};
this.actions={

};
this.presses={

};
this.locks={

};
this.delayedKeyup={

}
},state:function(b){
return this.actions[b]
},pressed:function(b){
return this.presses[b]
},released:function(b){
return this.delayedKeyup[b]
},clearPressed:function(){
for(var b in this.delayedKeyup)this.actions[b]=!1,this.locks[b]=!1;
this.delayedKeyup={

};

this.presses={

}
},touchStart:function(b,c){
this.actions[c]=!0;
this.presses[c]=!0;
b.stopPropagation();
b.preventDefault();
return!1
},touchEnd:function(b,c){
this.delayedKeyup[c]=!0;
b.stopPropagation();
b.preventDefault();
return!1
}
})
});
ig.baked=!0;

ig.module("impact.sound-handler").defines(function(){
ig.SoundHandler=ig.Class.extend({
formats:{
ogg:".ogg",mp3:".mp3"
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},storedVolume:{
music:1,sound:1
},voSoundsToLoad:[],SOUNDKEY:"MpyramidsSound",sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},
{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},{
name:"ding",path:"media/audio/pyramidsding"
},{
name:"click",path:"media/audio/pyramidsclick"
},{
name:"fail",path:"media/audio/pyramidsfail"
},{
name:"success",path:"media/audio/pyramidssuccess"
},{
name:"match",path:"media/audio/pyramidsmatch"
},{
name:"alert",path:"media/audio/pyramidsalert"
}],debug:!1,soundPos:{
x:230,minX:140,maxX:230
},musicPos:{
x:230,minX:140,maxX:230
},init:function(){
this.initSfx();
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=
this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",function(b){
b.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.game&&ig.game.webaudioPlugin&&
ig.game.webaudioPlugin.stop();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.game&&ig.game.webaudioPlugin&&ig.game.webaudioPlugin.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=
!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var e=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[e,c],onload:d
}):new Howl({
urls:[e,c]
})
},_muteSounds:function(){
for(i=0;
i<ig.resources.length;
i++)ig.resources[i].multiChannel&&ig.resources[i].stop();
Howler.mute();
this.debug&&console.log("Sounds muted")
},_unMuteSounds:function(){
Howler.unmute();
ig.Sound.enabled=!0;
this.debug&&console.log("Sounds can play")
},_muteBackgroundMusic:function(){
ig.game&&
ig.game.webaudioPlugin.mute();
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.game&&ig.game.webaudioPlugin.unmute(),this.debug&&console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),
this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})
},
initSfx:function(){
for(index=0;
index<this.sfxSoundsToLoad.length;
index++){
var b=function(b){
this.sfxSoundLoaded.push(this[b])
}.bind(this,this.sfxSoundsToLoad[index].name);
this.addSound(this.sfxSoundsToLoad[index].name,this.sfxSoundsToLoad[index].path,b)
}
},initVoSfx:function(){
for(index=0;
index<this.voSoundsToLoad.length;
index++){
var b=function(b){
this.voSoundLoaded.push(this[b])
}.bind(this,this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,
b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/bgm.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||
(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
}else this.silentCounter=null;
this.prevTime=this.jukebox.player.getCurrentTime()
}
},setSoundVolume:function(b){
this.storedVolume.sound=b;
Howler.volume(b)
},
setMusicVolume:function(b){
ig.ua.mobile?(ig.game.webaudioPlugin.volume(b),this.storedVolume.music=b):(ig.music.play(),this.storedVolume.music=b,ig.music.volume=b)
},adjustSound:function(){
var b=(this.soundPos.x-this.soundPos.minX)/(this.soundPos.maxX-this.soundPos.minX);
0>=b?(this._muteSounds(),this.muted=!0,this.setForceMuted(!0)):(this.setSoundVolume(1*b),this._unMuteSounds(),this.muted=!1,this.setForceMuted(!1))
},adjustMusic:function(){
var b=(this.musicPos.x-this.musicPos.minX)/(this.musicPos.maxX-
this.musicPos.minX);
0>=b?(this.stopBackgroundMusic(),this.setForceMuted(!0),this.muted=!0):(this.setMusicVolume(1*b),this.playBackgroundMusic(),this.setForceMuted(!1),this.muted=!1)
},saveSoundPositions:function(){
if(this.supports_local_storage()){
var b=""+this.SOUNDKEY,c=JSON.stringify({
soundPos:this.soundPos,musicPos:this.musicPos
});
ig.game.storage.isSet(b);
ig.game.storage.set(b,c)
}
},loadSoundPositions:function(){
if(this.supports_local_storage()){
var b=""+this.SOUNDKEY,c=ig.game.storage.get(b);
ig.game.storage.isSet(b)&&
(b=JSON.parse(c),this.soundPos=b.soundPos,this.musicPos=b.musicPos,this.adjustSound(),this.adjustMusic())
}
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
}
})
});
function getHiddenProp(){
var b=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var c=0;
c<b.length;
c++)if(b[c]+"Hidden"in document)return b[c]+"Hidden";
return null
}
function isHidden(){
var b=getHiddenProp();
return!b?!1:document[b]
}var visProp=getHiddenProp();
if(visProp){
var evtname=visProp.replace(/[H|h]idden/,"")+"visibilitychange";
document.addEventListener(evtname,visChange)
}window.addEventListener("pagehide",function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
},!1);
window.addEventListener("pageshow",function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},!1);

function visChange(){
isHidden()?ig.soundHandler&&ig.soundHandler.focusBlurMute():(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.focusBlurUnmute())
}ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,e,g,l,u){
ig.system=new ig.System(b,d,e,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (u||ig.Loader)(c,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(b,c,d){
this.width=c;
this.height=d;
this.image=new ig.Image(b)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,e){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!e;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.reset();
this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(b){
this.timer.set(this.frameTime*-b);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var b=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(b/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:b%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(b,c){
var d=Math.max(this.sheet.width,this.sheet.height);
b>ig.system.width||c>ig.system.height||(0>b+d||0>c+d)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(b,c,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(b+this.pivot.x),ig.system.getDrawPos(c+this.pivot.y)),ig.system.context.rotate(this.angle),
this.sheet.image.drawTile(-this.pivot.x,-this.pivot.y,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y),ig.system.context.restore()),1!=this.alpha&&(ig.system.context.globalAlpha=1))
}
})
});
ig.baked=!0;

ig.module("impact.entity").requires("impact.animation","impact.impact").defines(function(){
ig.Entity=ig.Class.extend({
id:0,settings:{

},size:{
x:16,y:16
},offset:{
x:0,y:0
},posMP:{
x:0,y:0
},posML:{
x:0,y:0
},enableReposition:!1,pos:{
x:0,y:0
},last:{
x:0,y:0
},vel:{
x:0,y:0
},accel:{
x:0,y:0
},friction:{
x:0,y:0
},maxVel:{
x:100,y:100
},zIndex:0,gravityFactor:1,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

},animSheet:null,currentAnim:null,health:10,type:0,checkAgainst:0,collides:0,_killed:!1,inView:!0,slopeStanding:{
min:(44).toRad(),
max:(136).toRad()
},init:function(b,c,d){
this.id=++ig.Entity._lastId;
this.pos.x=b;
this.pos.y=c;
ig.merge(this,d)
},addAnim:function(b,c,d,e){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,e);
this.anims[b]=c;
this.currentAnim||(this.currentAnim=c);
return c
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,
this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var b=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(b);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(b,c,d,e){
return c?(b+c*ig.system.tick).limit(-e,e):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-e,e)
},handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&
(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*
c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos=b.pos
},reposition:function(){
ig.ua.mobile&&this.enableReposition&&(portraitMode?(this.pos.x=this.posMP.x,this.pos.y=this.posMP.y):(this.pos.x=this.posML.x,this.pos.y=this.posML.y))
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},
receiveDamage:function(b){
this.health-=b;
0>=this.health&&this.kill()
},touches:function(b){
return!(this.pos.x>=b.pos.x+b.size.x||this.pos.x+this.size.x<=b.pos.x||this.pos.y>=b.pos.y+b.size.y||this.pos.y+this.size.y<=b.pos.y)
},distanceTo:function(b){
var c=this.pos.x+this.size.x/2-(b.pos.x+b.size.x/2);
b=this.pos.y+this.size.y/2-(b.pos.y+b.size.y/2);
return Math.sqrt(c*c+b*b)
},angleTo:function(b){
return Math.atan2(b.pos.y+b.size.y/2-(this.pos.y+this.size.y/2),b.pos.x+b.size.x/2-(this.pos.x+this.size.x/
2))
},check:function(){

},collideWith:function(){

},ready:function(){

}
});
ig.Entity._lastId=0;
ig.Entity.COLLIDES={
NEVER:0,LITE:1,PASSIVE:2,ACTIVE:4,FIXED:8
};
ig.Entity.TYPE={
NONE:0,A:1,B:2,BOTH:3
};
ig.Entity.checkPair=function(b,c){
b.checkAgainst&c.type&&b.check(c);
c.checkAgainst&b.type&&c.check(b);
b.collides&&c.collides&&b.collides+c.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(b,c)
};
ig.Entity.solveCollision=function(b,c){
var d=null;
if(b.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=
b;
else if(c.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)d=c;
b.last.x+b.size.x>c.last.x&&b.last.x<c.last.x+c.size.x?(b.last.y<c.last.y?ig.Entity.seperateOnYAxis(b,c,d):ig.Entity.seperateOnYAxis(c,b,d),b.collideWith(c,"y"),c.collideWith(b,"y")):b.last.y+b.size.y>c.last.y&&b.last.y<c.last.y+c.size.y&&(b.last.x<c.last.x?ig.Entity.seperateOnXAxis(b,c,d):ig.Entity.seperateOnXAxis(c,b,d),b.collideWith(c,"x"),c.collideWith(b,"x"))
};
ig.Entity.seperateOnXAxis=function(b,c,d){
var e=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-e:e,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-e/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,e/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var e=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(b,c){
this.tilesize=b;
this.data=c;
this.height=c.length;
this.width=c[0].length
},getTile:function(b,c){
var d=Math.floor(b/this.tilesize),e=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=e&&e<this.height?this.data[e][d]:0
},setTile:function(b,c,d){
b=Math.floor(b/this.tilesize);
c=Math.floor(c/this.tilesize);
0<=b&&b<this.width&&0<=c&&c<this.height&&(this.data[c][b]=
d)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,g,l,u,y){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<x)for(var s=g/x,j=l/x,m=0;
m<x&&(s||j)&&!(this._traceStep(t,
b,c,s,j,u,y,g,l,m),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=s=0),t.collision.y&&(l=j=0),t.collision.slope);
m++);
else this._traceStep(t,b,c,g,l,u,y,g,l,0);
return t
},_traceStep:function(b,c,g,l,u,y,t,x,s,j){
b.pos.x+=l;
b.pos.y+=u;
var m=0;
if(l){
var q=0<l?y:0,B=0>l?this.tilesize:0,m=Math.max(Math.floor(g/this.tilesize),0),O=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
l=Math.floor((b.pos.x+q)/this.tilesize);
var J=Math.floor((c+q)/this.tilesize);
if(0<j||l==J||0>J||J>=this.width)J=-1;
if(0<=l&&l<this.width)for(var K=
m;
K<O&&!(-1!=J&&(m=this.data[K][J],1<m&&m<=this.lastSlope&&this._checkTileDef(b,m,c,g,x,s,y,t,J,K)));
K++)if(m=this.data[K][l],1==m||m>this.lastSlope||1<m&&this._checkTileDef(b,m,c,g,x,s,y,t,l,K)){
if(1<m&&m<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=m;
c=b.pos.x=l*this.tilesize-q+B;
x=0;
break
}
}if(u){
q=0<u?t:0;
u=0>u?this.tilesize:0;
m=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
K=Math.floor((b.pos.y+q)/this.tilesize);

O=Math.floor((g+q)/this.tilesize);
if(0<j||K==O||0>O||O>=this.height)O=-1;
if(0<=K&&K<this.height)for(l=m;
l<B&&!(-1!=O&&(m=this.data[O][l],1<m&&m<=this.lastSlope&&this._checkTileDef(b,m,c,g,x,s,y,t,l,O)));
l++)if(m=this.data[K][l],1==m||m>this.lastSlope||1<m&&this._checkTileDef(b,m,c,g,x,s,y,t,l,K)){
if(1<m&&m<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=m;
b.pos.y=K*this.tilesize-q+u;
break
}
}
},_checkTileDef:function(b,c,g,l,u,y,t,x,s,j){
var m=this.tiledef[c];
if(!m)return!1;
c=(m[2]-
m[0])*this.tilesize;
var q=(m[3]-m[1])*this.tilesize,B=m[4];
t=g+u+(0>q?t:0)-(s+m[0])*this.tilesize;
x=l+y+(0<c?x:0)-(j+m[1])*this.tilesize;
if(0<c*x-q*t){
if(0>u*-q+y*c)return B;
s=Math.sqrt(c*c+q*q);
j=q/s;
s=-c/s;
var O=t*j+x*s,m=j*O,O=s*O;
if(m*m+O*O>=u*u+y*y)return B||0.5>c*(x-y)-q*(t-u);
b.pos.x=g+u-m;
b.pos.y=l+y-O;
b.collision.slope={
x:c,y:q,nx:j,ny:s
};
return!0
}return!1
}
});
var b=1/3,c=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,c,!0],6:[0,c,1,b,!0],7:[0,b,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[c,1,1,0,!0],43:[b,1,c,0,!0],54:[0,1,b,0,!0],27:[0,0,1,b,!0],28:[0,b,1,c,!0],29:[0,c,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,b,1,!0],44:[b,0,c,1,!0],55:[c,0,1,1,!0],16:[1,b,0,0,!0],17:[1,c,0,b,!0],18:[1,1,0,c,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[b,1,0,0,!0],41:[c,1,b,0,!0],52:[1,1,c,0,!0],38:[1,c,0,1,!0],39:[1,b,0,c,!0],40:[1,0,
0,b,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,c,1,!0],42:[c,0,b,1,!0],53:[b,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(b,c,g,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+l
},tile:{
x:0,y:0
}
}
}
}
});
ig.baked=!0;

ig.module("impact.background-map").requires("impact.map","impact.image").defines(function(){
ig.BackgroundMap=ig.Map.extend({
tiles:null,scroll:{
x:0,y:0
},distance:1,repeat:!1,tilesetName:"",foreground:!1,enabled:!0,preRender:!1,preRenderedChunks:null,chunkSize:512,debugChunks:!1,anims:{

},init:function(b,c,d){
this.parent(b,c);
this.setTileset(d)
},setTileset:function(b){
this.tilesetName=b instanceof ig.Image?b.path:b;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(b,
c){
this.scroll.x=b/this.distance;
this.scroll.y=c/this.distance
},preRenderMapToChunks:function(){
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,u=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=d;
t.height=e;
d=ig.system.context;
ig.system.context=t.getContext("2d");
for(e=0;
e<g;
e++)for(var x=0;
x<l;
x++)if(e+b<this.width&&x+c<this.height){
var s=this.data[x+c][e+b];

s&&this.tiles.drawTile(e*this.tilesize-u,x*this.tilesize-y,s-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),u=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,u),l=Math.min(l,y));
for(var t=0;
e<l;
e++){
for(var x=0,s=d;
s<g;
s++){
var j=this.preRenderedChunks[e%y][s%u],m=-b+s*this.chunkSize-x,q=-c+e*this.chunkSize-t;
ig.system.context.drawImage(j,m,q);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(m,q,this.chunkSize,this.chunkSize));
this.repeat&&j.width<this.chunkSize&&m+j.width<ig.system.realWidth&&(x=this.chunkSize-j.width,g++)
}this.repeat&&j.height<this.chunkSize&&q+j.height<ig.system.realHeight&&(t=this.chunkSize-j.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,u=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-l,t=-1,l=-l-this.tilesize;
l<y;
t++,l+=this.tilesize){
var x=t+e;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var s=-1,j=u;
j<g;
s++,j+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(j,l):this.tiles.drawTile(j,l,b-1,this.tilesize)
}
}
}
})
});
ig.baked=!0;

ig.module("impact.game").requires("impact.impact","impact.entity","impact.collision-map","impact.background-map").defines(function(){
ig.Game=ig.Class.extend({
clearColor:"#000000",gravity:0,screen:{
x:0,y:0
},_rscreen:{
x:0,y:0
},entities:[],namedEntities:{

},collisionMap:ig.CollisionMap.staticNoCollision,backgroundMaps:[],backgroundAnims:{

},autoSort:!1,sortBy:null,cellSize:64,_deferredKill:[],_levelToLoad:null,_doSortEntities:!1,entitiesOnScreen:[],staticInstantiate:function(){
this.sortBy=this.sortBy||
ig.Game.SORT.Z_INDEX;
ig.game=this;
return null
},loadLevelWithoutEntities:function(b){
this.screen={
x:0,y:0
};
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(var c=0;
c<b.layer.length;
c++){
var d=b.layer[c];
if("collision"==d.name)this.collisionMap=new ig.CollisionMap(d.tilesize,d.data);
else{
var e=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
e.anims=this.backgroundAnims[d.tilesetName]||{

};
e.repeat=d.repeat;
e.distance=d.distance;
e.foreground=!!d.foreground;
e.preRender=
!!d.preRender;
e.name=d.name;
this.backgroundMaps.push(e)
}
}
},loadLevel:function(b){
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var c=0;
c<b.entities.length;
c++){
var d=b.entities[c];
this.spawnEntity(d.type,d.x,d.y,d.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(c=0;
c<b.layer.length;
c++)if(d=b.layer[c],"collision"==d.name)this.collisionMap=new ig.CollisionMap(d.tilesize,d.data);
else{
var e=new ig.BackgroundMap(d.tilesize,
d.data,d.tilesetName);
e.anims=this.backgroundAnims[d.tilesetName]||{

};
e.repeat=d.repeat;
e.distance=d.distance;
e.foreground=!!d.foreground;
e.preRender=!!d.preRender;
e.name=d.name;
this.backgroundMaps.push(e)
}for(c=0;
c<this.entities.length;
c++)this.entities[c].ready()
},loadLevelDeferred:function(b){
this._levelToLoad=b
},getMapByName:function(b){
if("collision"==b)return this.collisionMap;
for(var c=0;
c<this.backgroundMaps.length;
c++)if(this.backgroundMaps[c].name==b)return this.backgroundMaps[c];
return null
},
getEntityByName:function(b){
return this.namedEntities[b]
},getEntitiesByType:function(b){
b="string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var e=this.entities[d];
e instanceof b&&!e._killed&&c.push(e)
}return c
},spawnEntity:function(b,c,d,e){
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,e||{

});
this.entities.push(b);
b.name&&(this.namedEntities[b.name]=b);
return b
},sortEntities:function(){
this.entities.sort(this.sortBy)
},
sortEntitiesDeferred:function(){
this._doSortEntities=!0
},removeEntity:function(b){
b.name&&delete this.namedEntities[b.name];
b._killed=!0;
b.type=ig.Entity.TYPE.NONE;
b.checkAgainst=ig.Entity.TYPE.NONE;
b.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(b)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
if(this._doSortEntities||this.autoSort)this.sortEntities(),this._doSortEntities=!1;
this.updateEntities();

this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);
this._deferredKill=[];
for(var c in this.backgroundAnims){
var b=this.backgroundAnims[c],d;
for(d in b)b[d].update()
}
},updateEntities:function(){
for(;
0<this.entitiesOnScreen.length;
)this.entitiesOnScreen.pop();
for(var b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
c._killed||(c.update(),c.inView&&this.entitiesOnScreen.push(c))
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);

this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var b;
for(b=0;
b<this.backgroundMaps.length;
b++){
var c=this.backgroundMaps[b];
if(c.foreground)break;
c.setScreenPos(this.screen.x,this.screen.y);
c.draw()
}this.drawEntities();
for(b;
b<this.backgroundMaps.length;
b++)c=this.backgroundMaps[b],c.setScreenPos(this.screen.x,this.screen.y),c.draw()
},drawEntities:function(){
for(var b=0;
b<this.entitiesOnScreen.length;
b++)this.entitiesOnScreen[b].draw()
},
checkEntities:function(){
for(var b={

},c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var e={

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,u=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<l;
y++)for(var t=g;
t<u;
t++)if(b[y])if(b[y][t]){
for(var x=b[y][t],s=0;
s<x.length;
s++)d.touches(x[s])&&!e[x[s].id]&&(e[x[s].id]=
!0,ig.Entity.checkPair(d,x[s]));
x.push(d)
}else b[y][t]=[d];
else b[y]={

},b[y][t]=[d]
}
}
});
ig.Game.SORT={
Z_INDEX:function(b,c){
return b.zIndex-c.zIndex
},POS_X:function(b,c){
return b.pos.x+b.size.x-(c.pos.x+c.size.x)
},POS_Y:function(b,c){
return b.pos.y+b.size.y-(c.pos.y+c.size.y)
}
}
});
ig.baked=!0;

ig.module("impact.debug.menu").requires("dom.ready","impact.system").defines(function(){
ig.System.inject({
run:function(){
ig.debug.beforeRun();
this.parent();
ig.debug.afterRun()
},setGameNow:function(b){
this.parent(b);
ig.debug.ready()
}
});
ig.Debug=ig.Class.extend({
options:{

},panels:{

},numbers:{

},container:null,panelMenu:null,activePanel:null,debugTime:0,debugTickAvg:0.016,debugRealTime:Date.now(),init:function(){
this.container=ig.$new("div");
this.container.className="ig_debug";
ig.$("body")[0].appendChild(this.container);

this.panelMenu=ig.$new("div");
this.panelMenu.innerHTML='<div class="ig_debug_head">Impact.Debug:</div>';
this.panelMenu.className="ig_debug_panel_menu";
this.container.appendChild(this.panelMenu);
this.numberContainer=ig.$new("div");
this.numberContainer.className="ig_debug_stats";
this.panelMenu.appendChild(this.numberContainer);
window.console&&window.console.log&&window.console.assert&&(ig.log=console.log.bind?console.log.bind(console):console.log,ig.assert=console.assert.bind?console.assert.bind(console):
console.assert);
ig.show=this.showNumber.bind(this)
},addNumber:function(b){
var c=ig.$new("span");
this.numberContainer.appendChild(c);
this.numberContainer.appendChild(document.createTextNode(b));
this.numbers[b]=c
},showNumber:function(b,c,d){
this.numbers[b]||this.addNumber(b,d);
this.numbers[b].textContent=c
},addPanel:function(b){
var c=new b.type(b.name,b.label);
if(b.options)for(var d=0;
d<b.options.length;
d++){
var e=b.options[d];
c.addOption(new ig.DebugOption(e.name,e.object,e.property))
}this.panels[c.name]=
c;
c.container.style.display="none";
this.container.appendChild(c.container);
b=ig.$new("div");
b.className="ig_debug_menu_item";
b.textContent=c.label;
b.addEventListener("click",function(){
this.togglePanel(c)
}.bind(this),!1);
c.menuItem=b;
e=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
e=!0;
break
}
}e||this.panelMenu.appendChild(b)
},showPanel:function(b){
this.togglePanel(this.panels[b])
},togglePanel:function(b){
b!=
this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className="ig_debug_menu_item",this.activePanel=null);
var c="block"!=b.container.style.display;
b.toggle(c);
b.menuItem.className="ig_debug_menu_item"+(c?" active":"");
c&&(this.activePanel=b)
},ready:function(){
for(var b in this.panels)this.panels[b].ready()
},beforeRun:function(){
var b=Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(b-this.debugRealTime);
this.debugRealTime=b;
this.activePanel&&this.activePanel.beforeRun()
},
afterRun:function(){
var b=Date.now()-this.debugRealTime;
this.debugTime=0.8*this.debugTime+0.2*b;
this.activePanel&&this.activePanel.afterRun();
this.showNumber("ms",this.debugTime.toFixed(2));
this.showNumber("fps",Math.round(1E3/this.debugTickAvg));
this.showNumber("draws",ig.Image.drawCount);
ig.game&&ig.game.entities&&this.showNumber("entities",ig.game.entities.length);
ig.Image.drawCount=0
}
});
ig.DebugPanel=ig.Class.extend({
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(b,
c){
this.name=b;
this.label=c;
this.container=ig.$new("div");
this.container.className="ig_debug_panel "+this.name
},toggle:function(b){
this.active=b;
this.container.style.display=b?"block":"none"
},addPanel:function(b){
this.panels.push(b);
this.container.appendChild(b.container)
},addOption:function(b){
this.options.push(b);
this.container.appendChild(b.container)
},ready:function(){

},beforeRun:function(){

},afterRun:function(){

}
});
ig.DebugOption=ig.Class.extend({
name:"",labelName:"",className:"ig_debug_option",
label:null,mark:null,container:null,active:!1,colors:{
enabled:"#fff",disabled:"#444"
},init:function(b,c,d){
this.name=b;
this.object=c;
this.property=d;
this.active=this.object[this.property];
this.container=ig.$new("div");
this.container.className="ig_debug_option";
this.label=ig.$new("span");
this.label.className="ig_debug_label";
this.label.textContent=this.name;
this.mark=ig.$new("span");
this.mark.className="ig_debug_label_mark";
this.container.appendChild(this.mark);
this.container.appendChild(this.label);

this.container.addEventListener("click",this.click.bind(this),!1);
this.setLabel()
},setLabel:function(){
this.mark.style.backgroundColor=this.active?this.colors.enabled:this.colors.disabled
},click:function(b){
this.active=!this.active;
this.object[this.property]=this.active;
this.setLabel();
b.stopPropagation();
b.preventDefault();
return!1
}
});
ig.debug=new ig.Debug
});
ig.baked=!0;

ig.module("impact.debug.entities-panel").requires("impact.debug.menu","impact.entity").defines(function(){
ig.Entity.inject({
colors:{
names:"#fff",velocities:"#0f0",boxes:"#f00"
},draw:function(){
this.parent();
ig.Entity._debugShowBoxes&&(ig.system.context.strokeStyle=this.colors.boxes,ig.system.context.lineWidth=1,ig.system.context.strokeRect(ig.system.getDrawPos(this.pos.x-ig.game.screen.x)-0.5,ig.system.getDrawPos(this.pos.y-ig.game.screen.y)-0.5,this.size.x*ig.system.scale,this.size.y*ig.system.scale));

if(ig.Entity._debugShowVelocities){
var b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2;
this._debugDrawLine(this.colors.velocities,b,c,b+this.vel.x,c+this.vel.y)
}if(ig.Entity._debugShowNames&&(this.name&&(ig.system.context.fillStyle=this.colors.names,ig.system.context.fillText(this.name,ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y))),"object"==typeof this.target))for(var d in this.target)(b=ig.game.getEntityByName(this.target[d]))&&this._debugDrawLine(this.colors.names,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,b.pos.x+b.size.x/2,b.pos.y+b.size.y/2)
},_debugDrawLine:function(b,c,d,e,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(e-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
ig.system.context.stroke();
ig.system.context.closePath()
}
});
ig.Entity._debugEnableChecks=
!0;
ig.Entity._debugShowBoxes=!1;
ig.Entity._debugShowVelocities=!1;
ig.Entity._debugShowNames=!1;
ig.Entity.oldCheckPair=ig.Entity.checkPair;
ig.Entity.checkPair=function(b,c){
ig.Entity._debugEnableChecks&&ig.Entity.oldCheckPair(b,c)
};
ig.debug.addPanel({
type:ig.DebugPanel,name:"entities",label:"Entities",options:[{
name:"Checks & Collisions",object:ig.Entity,property:"_debugEnableChecks"
},{
name:"Show Collision Boxes",object:ig.Entity,property:"_debugShowBoxes"
},{
name:"Show Velocities",object:ig.Entity,
property:"_debugShowVelocities"
},{
name:"Show Names & Targets",object:ig.Entity,property:"_debugShowNames"
}]
})
});
ig.baked=!0;

ig.module("impact.debug.maps-panel").requires("impact.debug.menu","impact.game","impact.background-map").defines(function(){
ig.Game.inject({
loadLevel:function(b){
this.parent(b);
ig.debug.panels.maps.load(this)
}
});
ig.DebugMapsPanel=ig.DebugPanel.extend({
maps:[],mapScreens:[],init:function(b,c){
this.parent(b,c);
this.load()
},load:function(b){
this.options=[];
this.panels=[];
if(!b||!b.backgroundMaps.length)this.container.innerHTML="<em>No Maps Loaded</em>";
else{
this.maps=b.backgroundMaps;
this.mapScreens=
[];
this.container.innerHTML="";
for(b=0;
b<this.maps.length;
b++){
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),e=new ig.$new("strong");
e.textContent=b+": "+c.tiles.path;
d.container.appendChild(e);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var e=ig.system.scale,g=ig.$new("canvas"),
l=g.getContext("2d"),u=c.tiles.width*e,y=c.tiles.height*e,t=u/c.tilesize;
l.drawImage(c.tiles.data,0,0,u,y,0,0,t,y/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*e;
l.height=c.height*e;
var x=l.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,u,y));
for(y=u=0;
y<c.width;
y++)for(var s=0;
s<c.height;
s++)(u=c.data[s][y])&&x.drawImage(g,Math.floor((u-1)*e%t),Math.floor((u-1)*e/t)*e,e,e,y*e,s*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
t=ig.$new("div");
t.className="ig_debug_map_screen";
t.style.width=ig.system.width/c.tilesize*e-2+"px";
t.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=t;
g.appendChild(l);
g.appendChild(t);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,l%=d.height);
e.style.left=g*b+
"px";
e.style.top=l*b+"px"
}
}
}
});
ig.debug.addPanel({
type:ig.DebugMapsPanel,name:"maps",label:"Background Maps"
})
});
ig.baked=!0;

ig.module("impact.debug.graph-panel").requires("impact.debug.menu","impact.system","impact.game","impact.image").defines(function(){
ig.Game.inject({
draw:function(){
ig.graph.beginClock("draw");
this.parent();
ig.graph.endClock("draw")
},update:function(){
ig.graph.beginClock("update");
this.parent();
ig.graph.endClock("update")
},checkEntities:function(){
ig.graph.beginClock("checks");
this.parent();
ig.graph.endClock("checks")
}
});
ig.DebugGraphPanel=ig.DebugPanel.extend({
clocks:{

},marks:[],textY:0,height:128,
ms:64,timeBeforeRun:0,init:function(b,c){
this.parent(b,c);
this.mark16ms=(this.height-16*(this.height/this.ms)).round();
this.mark33ms=(this.height-33*(this.height/this.ms)).round();
this.msHeight=this.height/this.ms;
this.graph=ig.$new("canvas");
this.graph.width=window.innerWidth;
this.graph.height=this.height;
this.container.appendChild(this.graph);
this.ctx=this.graph.getContext("2d");
this.ctx.fillStyle="#444";
this.ctx.fillRect(0,this.mark16ms,this.graph.width,1);
this.ctx.fillRect(0,this.mark33ms,this.graph.width,
1);
this.addGraphMark("16ms",this.mark16ms);
this.addGraphMark("33ms",this.mark33ms);
this.addClock("draw","Draw","#13baff");
this.addClock("update","Entity Update","#bb0fff");
this.addClock("checks","Entity Checks & Collisions","#a2e908");
this.addClock("lag","System Lag","#f26900");
ig.mark=this.mark.bind(this);
ig.graph=this
},addGraphMark:function(b,c){
var d=ig.$new("span");
d.className="ig_debug_graph_mark";
d.textContent=b;
d.style.top=c.round()+"px";
this.container.appendChild(d)
},addClock:function(b,c,
d){
var e=ig.$new("span");
e.className="ig_debug_legend_color";
e.style.backgroundColor=d;
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(e);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(g);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:g
}
},beginClock:function(b,
c){
this.clocks[b].start=Date.now()+(c||0)
},endClock:function(b){
b=this.clocks[b];
b.current=Math.round(Date.now()-b.start);
b.avg=0.8*b.avg+0.2*b.current
},mark:function(b,c){
this.active&&this.marks.push({
msg:b,color:c||"#fff"
})
},beforeRun:function(){
this.endClock("lag");
this.timeBeforeRun=Date.now()
},afterRun:function(){
var b=Date.now()-this.timeBeforeRun;
this.beginClock("lag",Math.max(1E3/ig.system.fps-b,0));
var b=this.graph.width-1,c=this.height;
this.ctx.drawImage(this.graph,-1,0);
this.ctx.fillStyle=
"#000";
this.ctx.fillRect(b,0,1,this.height);
this.ctx.fillStyle="#444";
this.ctx.fillRect(b,this.mark16ms,1,1);
this.ctx.fillStyle="#444";
this.ctx.fillRect(b,this.mark33ms,1,1);
for(var d in this.clocks){
var e=this.clocks[d];
e.html.textContent=e.avg.toFixed(2);
if(e.color&&0<e.current){
this.ctx.fillStyle=e.color;
var g=e.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
e.current=0
}
}this.ctx.textAlign="right";
this.ctx.textBaseline="top";
this.ctx.globalAlpha=0.5;
for(d=0;
d<this.marks.length;
d++)c=this.marks[d],
this.ctx.fillStyle=c.color,this.ctx.fillRect(b,0,1,this.height),c.msg&&(this.ctx.fillText(c.msg,b-1,this.textY),this.textY=(this.textY+8)%32);
this.ctx.globalAlpha=1;
this.marks=[]
}
});
ig.debug.addPanel({
type:ig.DebugGraphPanel,name:"graph",label:"Performance"
})
});
ig.baked=!0;
ig.module("impact.debug.debug").requires("impact.debug.entities-panel","impact.debug.maps-panel","impact.debug.graph-panel").defines(function(){

});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashImage:new ig.Image("media/graphics/splash/desktop/mpcover.jpg"),loadImage:new ig.Image("media/graphics/splash/loading.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",
b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
ig.system.context.fillText("test",-50,-50);

this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b,c,d,e;
ig.ua.mobile?(b=180,c=24,d=0.5*ig.system.width-b/2,e=420):(b=250,c=30,d=0.5*ig.system.width-b/2,e=380);
this.splashImage.draw(0,0);
var g=b*this._drawStatus;
0.95<this._drawStatus&&(g=1*b);
var l=ig.system.context;
l.drawImage(this.loadImage.data,0,0,261,25,d,e,b,c);
l.drawImage(this.loadImage.data,0,25,261,25,d,e,g,c)
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(b){
for(var c=0;
c<this.length;
++c)if(this[c]===b)return c;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var b=[],c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),this.tweens[c].complete||b.push(this.tweens[c]);
this.tweens=
b
}
};
ig.Entity.prototype.tween=function(b,c,d){
b=new ig.Tween(this,b,c,d);
this.tweens.push(b);
return b
};
ig.Entity.prototype.pauseTweens=function(){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].resume()
};
ig.Entity.prototype.stopTweens=function(b){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].stop(b)
};
ig.Tween=function(b,c,d,e){
var g={

},l={

},u={

},y=0,t=!1,x=!1,s=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,e);
this.loopNum=this.loopCount;
this.chain=function(b){
s=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,e){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(e[b]=d[b]);
else for(subprop in d[b])e[b]||(e[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],e[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,u,b,l)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,g){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+e[b]*g:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],g)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!x)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in u)this.propUpdate(property,b,g,u,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
y=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,u,b,l);
y=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,y+=d,this.update());
this.complete=!0
}
};
ig.Tween.Loop={
Revert:1,Reverse:2
};
ig.Tween.Easing={
Linear:{

},Quadratic:{

},Cubic:{

},Quartic:{

},Quintic:{

},Sinusoidal:{

},Exponential:{

},Circular:{

},Elastic:{

},Back:{

},Bounce:{

}
};
ig.Tween.Easing.Linear.EaseNone=function(b){
return b
};
ig.Tween.Easing.Quadratic.EaseIn=function(b){
return b*b
};
ig.Tween.Easing.Quadratic.EaseOut=function(b){
return-b*(b-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(b){
return 1>(b*=2)?0.5*b*b:-0.5*(--b*(b-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(b){
return b*b*b
};
ig.Tween.Easing.Cubic.EaseOut=function(b){
return--b*b*b+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b:0.5*((b-=2)*b*b+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(b){
return b*b*b*b
};
ig.Tween.Easing.Quartic.EaseOut=function(b){
return-(--b*b*b*b-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b*b:-0.5*((b-=2)*b*b*b-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(b){
return b*b*b*b*b
};
ig.Tween.Easing.Quintic.EaseOut=function(b){
return(b-=1)*b*b*b*b+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b*b*b:0.5*((b-=2)*b*b*b*b+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(b){
return-Math.cos(b*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(b){
return Math.sin(b*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(b){
return-0.5*(Math.cos(Math.PI*b)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(b){
return 0==b?0:Math.pow(2,
10*(b-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(b){
return 1==b?1:-Math.pow(2,-10*b)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(b){
return 0==b?0:1==b?1:1>(b*=2)?0.5*Math.pow(2,10*(b-1)):0.5*(-Math.pow(2,-10*(b-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(b){
return-(Math.sqrt(1-b*b)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(b){
return Math.sqrt(1- --b*b)
};
ig.Tween.Easing.Circular.EaseInOut=function(b){
return 1>(b/=0.5)?-0.5*(Math.sqrt(1-b*b)-1):0.5*(Math.sqrt(1-(b-=2)*b)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/e)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;

e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e)+1
};
ig.Tween.Easing.Back.EaseIn=function(b){
return b*b*(2.70158*b-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(b){
return(b-=1)*b*(2.70158*b+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*(3.5949095*b-2.5949095):0.5*((b-=2)*b*(3.5949095*b+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(b){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-b)
};
ig.Tween.Easing.Bounce.EaseOut=function(b){
return(b/=1)<1/2.75?7.5625*b*b:b<2/2.75?7.5625*(b-=1.5/2.75)*b+0.75:b<2.5/2.75?7.5625*(b-=2.25/2.75)*b+0.9375:7.5625*(b-=2.625/2.75)*b+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(b){
return 0.5>b?0.5*ig.Tween.Easing.Bounce.EaseIn(2*b):0.5*ig.Tween.Easing.Bounce.EaseOut(2*b-1)+0.5
}
});
ig.baked=!0;

ig.module("plugins.url-parameters").defines(function(){
ig.UrlParameters=ig.Class.extend({
init:function(){
switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var b=getQueryVariable("webview");
if(b)switch(b){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(b=getQueryVariable("debug"))switch(b){
case "true":ig.game.showDebugMenu(),console.log("debug mode")
}switch(getQueryVariable("view")){
case "stats":ig.game.resetPlayerStats(),ig.game.endGame()
}getQueryVariable("ad")
}
})
});

ig.baked=!0;
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/audio/pyramidsbgm.mp3","media/audio/pyramidsbgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:10,loop:!0
}
}
})
}
})
});
ig.baked=!0;

ig.module("plugins.director").requires("impact.impact").defines(function(){
ig.Director=ig.Class.extend({
init:function(b,c){
this.game=b;
this.levels=[];
this.currentLevel=0;
this.append(c)
},loadLevel:function(b){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
this.currentLevel=b;
this.game.loadLevel(this.levels[b]);
return!0
},loadLevelWithoutEntities:function(b){
this.currentLevel=b;
this.game.loadLevelWithoutEntities(this.levels[b]);
return!0
},append:function(b){
newLevels=[];
return"object"===
typeof b?(b.constructor===[].constructor?newLevels=b:newLevels[0]=b,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(b){
var c=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==b&&(c=i);
return 0<=c?this.loadLevel(c):!1
},firstLevel:function(){
return this.loadLevel(0)
},lastLevel:function(){
return this.loadLevel(this.levels.length-
1)
},reloadLevel:function(){
return this.loadLevel(this.currentLevel)
}
})
});
ig.baked=!0;

ig.module("plugins.impact-storage").requires("impact.game").defines(function(){
ig.Storage=ig.Class.extend({
staticInstantiate:function(){
return!ig.Storage.instance?null:ig.Storage.instance
},init:function(){
ig.Storage.instance=this
},isCapable:function(){
return"undefined"!==typeof window.localStorage
},isSet:function(b){
return null!==this.get(b)
},initUnset:function(b,c){
null===this.get(b)&&this.set(b,c)
},get:function(b){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(b))
}catch(c){
return window.localStorage.getItem(b)
}
},
getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},getBool:function(b){
return!!this.get(b)
},key:function(b){
return this.isCapable()?window.localStorage.key(b):null
},set:function(b,c){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(b,JSON.stringify(c))
}catch(d){
console.log(d)
}
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},remove:function(b){
if(!this.isCapable())return null;
window.localStorage.removeItem(b)
},clear:function(){
if(!this.isCapable())return null;

window.localStorage.clear()
}
})
});
ig.baked=!0;

ig.module("plugins.webaudio-music-player").defines(function(){
WebaudioMusicPlayer=ig.Class.extend({
bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,this.isSupported=!0
}catch(c){
console.log("Web Audio API not supported in this browser.");
return
}ig.ua.iOS&&
this.initIOSWebAudioUnlock();
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
var d="start",e="stop",g=this.webaudio.context.createBufferSource();
"function"!==typeof g.start&&(d="noteOn");
this.webaudio.compatibility.start=d;
"function"!==typeof g.stop&&(e="noteOff");
this.webaudio.compatibility.stop=e;
for(var l in b){
this.soundList[l]=l;
d=b[l].path;
b=d+"."+ig.Sound.FORMAT.MP3.ext;
var u=d+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?
ig.ua.iOS&&(u=b):(d=navigator.userAgent.toLowerCase(),-1!=d.indexOf("safari")&&-1>=d.indexOf("chrome")&&(u=b));
var y=new XMLHttpRequest;
y.open("GET",u,!0);
y.responseType="arraybuffer";
y.onload=function(){
this.webaudio.context.decodeAudioData(y.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+u+'".')
})
}.bind(this);
y.send();
break
}
},initIOSWebAudioUnlock:function(){
webaudio=this.webaudio;

var b=function(){
var c=webaudio.context,d=c.createBuffer(1,1,22050),e=c.createBufferSource();
e.buffer=d;
e.connect(c.destination);
"undefined"===typeof e.start?e.noteOn(0):e.start(0);
setTimeout(function(){
(e.playbackState===e.PLAYING_STATE||e.playbackState===e.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
},0)
};
window.addEventListener("touchend",b,!1)
},play:function(){
if(this.isSupported)if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=
this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
var b=0;
this.pausedTime&&(b=this.pausedTime);
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),
this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported&&this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=
!1,this.pausedTime=this.webaudio.context.currentTime%this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
},volume:function(b){
this.isSupported&&this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=b)
},getVolume:function(){
return!this.isSupported||!this.webaudio.gainNode?0:this.webaudio.gainNode.gain.value
},mute:function(){
!1==this.muteFlag&&(this.muteFlag=
!0,this.bgmPlaying&&this.stop())
},unmute:function(){
!0==this.muteFlag&&(this.muteFlag=!1,this.play())
}
})
});
this.START_BRANDING_SPLASH;
ig.baked=!0;

ig.module("plugins.branding.splash").requires("impact.impact","impact.entity").defines(function(){
ig.BrandingSplash=ig.Class.extend({
init:function(){
ig.game.spawnEntity(EntityBranding,0,0)
}
});
EntityBranding=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},animSheet:new ig.AnimationSheet("branding/yiv-256x256.png",256,256),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.size={
x:this.animSheet.width,y:this.animSheet.height
},this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0));

this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-this.size.y)/2;
b=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
c=this.tween({

},2.5,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
b.chain(c);
b.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},
doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");

if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,u=h/2-destH/2,console.log(l,u),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+
c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.fillRect(0,0,ig.system.width,
ig.system.height);
this.parent()
}
})
});
this.END_BRANDING_SPLASH;
ig.baked=!0;

ig.module("game.entities.branding-logo-placeholder").requires("impact.entity").defines(function(){
EntityBrandingLogoPlaceholder=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(b,c,d){
this.parent(b,c,d);
if(d)switch(console.log("settings found ... using that div layer name"),b=d.div_layer_name,console.log("settings.centralize:",d.centralize),d.centralize){
case "true":console.log("centralize true");
centralize=!0;
break;
case "false":console.log("centralize false");

centralize=!1;
break;
default:console.log("default ... centralize false"),centralize=!1
}else b="branding-logo",centralize=!1;
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:b,centralize:centralize
})
}catch(e){
console.log(e)
}this.kill()
}
}
})
});
this.START_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.branding-logo").requires("impact.entity").defines(function(){
EntityBrandingLogo=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),size:{
x:32,y:32
},zIndex:10001,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,d&&d.centralize&&(this.pos.x=ig.system.width/
2-this.size.x/2,console.log("centralize true ... centering branded logo ..."))):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
d?(console.log("branding settings found ... using that div layer name"),b=d.div_layer_name):b="branding-logo";
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,u=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,u=h/2-destH/2,console.log(l,u),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
this.END_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,
c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,
u=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=
this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-shield").requires("impact.entity").defines(function(){
EntityOpeningShield=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/opening/shield.png"),mIconImage:new ig.Image("media/graphics/opening/m_icon.png"),titleImage:new ig.Image("media/graphics/opening/title.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.openingSound)
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.updateOriginalShieldOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawOriginalShieldOpening())
},updateOriginalShieldOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&
(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=
null);
this.titleTimer&&0<this.titleTimer.delta()&&(11>this.titleAnim?(this.titleAnim++,this.titleTimer.reset()):(this.titleTimer=null,this.nextLevelTimer=new ig.Timer(1)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawOriginalShieldOpening:function(){
if(this.moveTimer){
var b=ig.system.context;
b.save();
var c=ig.system.width/2,d=ig.system.height/2;
b.translate(c,d);
b.rotate(this.move*Math.PI/180);
b.beginPath();

b.moveTo(0,0);
for(var e=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
b.translate(-c,-d);
c=b.createRadialGradient(c,d,100,c,d,250);
c.addColorStop(0,"rgba(255,255,255,0.1)");
c.addColorStop(1,"rgba(0,0,0,0)");
b.fillStyle=c;
b.fill();
b.restore()
}this.shieldImage.drawTile(ig.system.width/2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,
166,160),this.titleImage.drawTile(ig.system.width/2-204,ig.system.height/2+100,this.titleAnim,409,76));
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("plugins.components.in-game").requires("impact.entity").defines(function(){
EntityInGame=ig.Entity.extend({
size:{
x:48,y:48
},debug:!1,currentZIndex:0,ignoreInView:!1,additionalOffset:{
widthRight:0,widthLeft:-260,heightAbove:-140,heightBelow:200
},name:"in game",uisprites:new ig.Image(_UISPRITES.path),zIndex:5,GAMEKEY:"Mpyramids",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.ignoreInView||(this.inView=this.pos.x<this.additionalOffset.widthLeft||this.pos.x>ig.system.width||
this.pos.y<this.additionalOffset.heightAbove||this.pos.y>ig.system.height+this.additionalOffset.heightBelow?!1:!0)
},setSize:function(b,c){
this.size.x=b;
this.size.y=c
},setPos:function(b,c){
this.pos.x=b;
this.pos.y=c
},adjustPos:function(b,c){
this.pos.x-=b;
this.pos.y-=c
},adjustTargetPos:function(b,c){
this.targetPt.x-=b;
this.targetPt.y-=c
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},
checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/multiplierX,c=ig.input.mouse.y/multiplierY;
else b=ig.input.mouse.x/multiplierX,c=ig.input.mouse.y/multiplierY;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("plugins.components.screen").requires("plugins.components.in-game").defines(function(){
EntityScreen=EntityInGame.extend({
size:{
x:48,y:48
},ignoreInView:!0,name:"screen",fadeScreen:null,init:function(b,c,d){
this.parent(b,c,d)
},defineFadeController:function(){
this.fadeScreen=ig.game.spawnEntity(EntityFadeController,0,0);
ig.game.sortEntitiesDeferred()
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-kitty").requires("plugins.components.screen").defines(function(){
EntityOpeningKitty=EntityScreen.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),inView:!0,kittyImageSize:{
w:218,h:325
},kittyTitleImageSize:{
w:380,h:37
},init:function(b,c,d){
this.parent(b,c,d);
this.defineFadeController();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.nextLevel()
}
},
ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kittyopeningSound)
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),this.kill()
},update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();
ig.global.wm||this.drawKittyOpening()
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));

this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer));
this.nextLevelTimer&&1<=this.nextLevelTimer.delta()&&this.fadeScreen.startFadeOutTimer()
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
b=
ig.system.context;
3<this.kittyAnim?b.drawImage(this.kittyImage.data,218*(this.kittyAnim-4),this.kittyImageSize.h,this.kittyImageSize.w,this.kittyImageSize.h,ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyImageSize.w,this.kittyImageSize.h):b.drawImage(this.kittyImage.data,218*this.kittyAnim,0,this.kittyImageSize.w,this.kittyImageSize.h,ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyImageSize.w,this.kittyImageSize.h);

b.drawImage(this.kittyTitleImage.data,0,37*this.kittyAnim,this.kittyTitleImageSize.w,this.kittyTitleImageSize.h,ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyTitleImageSize.w,this.kittyTitleImageSize.h)
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>
c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(b,c,d){
this.parent(b,c,d);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var l=w/2-destW/2,u=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier));
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+g.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+g.id).height();
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},hovered:function(){
this.isHovering=!0;
this.dehoverOthers()
},dehoverOthers:function(){
var b=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<b.length;
i++)b[i]!=this&&(b[i].isHovering=!1)
},deselectOthers:function(){
var b=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<b.length;
i++)b[i]!=this&&(b[i].isSelected=!1)
},update:function(){
this.parent();
this.canSelectTimer&&0<
this.canSelectTimer.delta()&&(this.canSelect=!0,this.canSelectTimer=null)
}
})
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.controller.fade-controller").requires("plugins.components.screen").defines(function(){
EntityFadeController=EntityScreen.extend({
size:{
x:48,y:48
},name:"fadeController",zIndex:580,fadeInTimer:null,fadeOutTimer:null,startingAlpha:1,fadeTimeStep:0.03,fadeStep:0.05,timeToFade:4,fadeInCallback:null,fadeOutCallback:null,init:function(b,c,d){
this.parent(b,c,d);
this.timeToFade=0.2;
this.fadeStep=1/(this.timeToFade/this.fadeTimeStep);
this.startFadeInTimer()
},update:function(){
this.parent();

this.fadeIn();
this.fadeOut()
},draw:function(){
this.parent();
ig.global.wm||this.fadeDraw()
},fadeIn:function(){
this.fadeInTimer&&this.fadeInTimer.delta()>this.fadeTimeStep&&(this.debug&&console.log("startingAlpha:"+this.startingAlpha),0.05<this.startingAlpha-this.fadeStep?(this.startingAlpha-=0.05,this.fadeInTimer.reset()):(this.startingAlpha=0,this.terminateFadeIn(),this.fadeInCallback&&this.fadeInCallback()))
},fadeOut:function(){
this.fadeOutTimer&&this.fadeOutTimer.delta()>this.fadeTimeStep&&(this.debug&&
console.log("startingAlpha:"+this.startingAlpha),1>this.startingAlpha+this.fadeStep?(this.startingAlpha+=0.05,this.fadeOutTimer.reset()):(this.startingAlpha=1,this.terminateFadeOut(),this.fadeOutCallback&&this.fadeOutCallback()))
},fadeDraw:function(){
ig.global.wm||ig.system.clear("rgba(0, 0, 0, "+this.startingAlpha+")")
},startFadeInTimer:function(){
null==this.fadeInTimer&&(this.fadeInTimer=new ig.Timer)
},startFadeOutTimer:function(){
null==this.fadeOutTimer&&(this.fadeOutTimer=new ig.Timer)
},terminateFadeIn:function(){
this.fadeInTimer=
null
},terminateFadeOut:function(){
this.fadeOutTimer=null
}
})
});
ig.baked=!0;

ig.module("plugins.components.button").requires("plugins.components.in-game").defines(function(){
EntityButton=EntityInGame.extend({
oriSize:{
x:86,y:41
},sizeArrow:{
x:10,y:10
},zIndex:120,ignoreInView:!0,inView:!0,hoverable:!1,hover:!1,clickState:[!1,!1,!1,!1],clickStates:{
click:0,hover:1,hold:2,release:3
},clickTimer:null,debug:!1,redirectable:!0,ignoreUpdate:!1,hide:!1,clickable:!0,sizeFont:20,oriFontSize:20,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.tweenThis&&this.tween({
pos:{
x:this.tweenX,
y:this.tweenY
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},setOriSize:function(b,c){
this.oriSize.x=b;
this.oriSize.y=c
},update:function(){
this.parent();
if(!this.hide&&!ig.game.paused&&this.clickable){
if((this.oriSize.x==this.size.x||this.size.y==this.oriSize.y)&&ig.input.pressed("click")&&this.checkOverlapWithPointer())this.onAClick();
if(this.hoverable&&this.checkHover())this.onAHover();
this.redirectable&&this.clickTimer&&0.1<this.clickTimer.delta()&&
(this.size.x=this.oriSize.x,this.size.y=this.oriSize.y,this.sizeFont=this.oriFontSize,this.clickTimer=null,this.ignoreUpdate||this.redirect())
}else this.checkClickOnPause()
},checkHover:function(){
return this.checkOverlapWithPointer()?this.clickState[this.clickStates.hover]=!0:this.clickState[this.clickStates.hover]=!1
},onAClick:function(){
this.debug&&console.log("click "+this.name);
"powerup"!=this.entType?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click):ig.soundHandler.playSound(ig.soundHandler.SOUNDID.alert);

this.clickState[this.clickStates.click]=!0;
this.clickState[this.clickStates.release]=!1;
this.oriSize.x=this.size.x;
this.oriSize.y=this.size.y;
this.size.x*=this.clickScale;
this.size.y*=this.clickScale;
this.sizeFont*=this.clickScale;
null==this.clickTimer&&(this.clickTimer=new ig.Timer)
},onAHover:function(){
this.debug&&console.log("hover "+this.name)
},onRelease:function(){
this.debug&&console.log("release "+this.name);
this.size.x=this.oriSize.x;
this.size.y=this.oriSize.y;
this.sizeFont=this.oriFontSize;

this.clickState[this.clickStates.click]=!1;
this.clickState[this.clickStates.release]=!0;
this.clickTimer&&(this.redirect(),this.clickTimer=null)
},onHold:function(){
this.debug&&console.log("hold "+this.name)
},readjustScale:function(b,c){
this.newScale.x=b;
this.newScale.y=c;
this.size.x=this.oriSize.x*this.newScale.x;
this.size.y=this.oriSize.y*this.newScale.y;
this.sizeArrow.x=this.oriSize.arrowX*this.newScale.x;
this.sizeArrow.y=this.oriSize.arrowY*this.newScale.y
},redirect:function(){
this.clickTimer=null
},
checkClickOnPause:function(){
if(ig.game.paused&&this.clickable)if(ig.input.pressed("click")){
if(this.checkOverlapWithPointer())this.onAClick()
}else if(ig.input.released("click"))this.onRelease()
},disableButton:function(){
this.clickable=!1
},enableButton:function(){
this.clickable=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.level-button").requires("plugins.components.button").defines(function(){
EntityLevelButton=EntityButton.extend({
size:{
x:48,y:48
},newScale:{
x:1,y:1
},name:"levelButton",clickScale:0.9,state:0,levelNumber:1,completeLevel:!1,zIndex:250,levelTextOffset:{
x:14,y:22
},init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.levelbtIncomplete[this.state].sw;
this.size.y=_UISPRITES.sprites.levelbtIncomplete[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.levelbtIncomplete[this.state].sw;

this.oriSize.y=_UISPRITES.sprites.levelbtIncomplete[this.state].sh;
d.level&&(this.levelNumber=d.level);
this.supports_local_storage()&&(this.completeLevel=ig.game.storage.isSet(""+this.GAMEKEY+this.levelNumber)?!0:!1)
},setDone:function(){
this.completeLevel=!0
},draw:function(){
this.parent();
this.drawButton()
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelbtIncomplete[this.state].sx,_UISPRITES.sprites.levelIncomplete[this.state].sy,
_UISPRITES.sprites.levelbtIncomplete[this.state].sw,_UISPRITES.sprites.levelIncomplete[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):(10<=this.levelNumber&&(this.levelTextOffset.x=12),this.completeLevel?b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelbtComplete[this.state].sx,_UISPRITES.sprites.levelbtComplete[this.state].sy,_UISPRITES.sprites.levelbtComplete[this.state].sw,_UISPRITES.sprites.levelbtComplete[this.state].sh,this.pos.x,this.pos.y,
this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelbtIncomplete[this.state].sx,_UISPRITES.sprites.levelbtIncomplete[this.state].sy,_UISPRITES.sprites.levelbtIncomplete[this.state].sw,_UISPRITES.sprites.levelbtIncomplete[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y),b.font=""+this.sizeFont+"px VNI-pari",b.fillStyle=_COLORS.orange,b.fillText(this.levelNumber,this.pos.x+this.levelTextOffset.x,this.pos.y+this.levelTextOffset.y))
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.level-select-menu").requires("plugins.components.screen","game.entities.buttons.level-button").defines(function(){
EntityLevelSelectMenu=EntityScreen.extend({
size:{
x:48,y:48
},controller:null,state:0,zIndex:200,starOffsetPos:{
x1:32,x2:119,x3:207,y:5
},maxRow:3,maxCol:4,levelButtons:[],levelButtonsPosition:[[{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
}],[{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
}],[{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
}]],levelButtonsOffset:{
spacingX:60,spacingY:60,
x:55,y:55
},init:function(b,c,d){
this.parent(b,c,d);
d.controller&&(this.controller=d.controller);
this.size.x=_UISPRITES.sprites.levelSelectBoard[this.state].sw;
this.size.y=_UISPRITES.sprites.levelSelectBoard[this.state].sh;
this.defineLevelButtons()
},update:function(){
this.parent();
this.updateLevelButtonsPosition()
},draw:function(){
this.parent();
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,
_UISPRITES.sprites.levelSelectBoard[this.state].sw,_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):(b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,_UISPRITES.sprites.levelSelectBoard[this.state].sw,_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y),this.drawStarsFeature(b))
},drawStarsFeature:function(b){
b.drawImage(this.uisprites.data,
_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x1,this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh);
b.drawImage(this.uisprites.data,_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x2,
this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh);
b.drawImage(this.uisprites.data,_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x3,this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh)
},defineLevelButtons:function(){
var b=1;
this.levelButtons=[];

for(var c=0;
c<this.maxRow;
c++){
this.levelButtons.push([]);
for(var d=0;
d<this.maxCol;
d++)this.levelButtonsPosition[c][d]={
x:this.pos.x+this.levelButtonsOffset.x+this.levelButtonsOffset.spacingX*d,y:this.pos.y+this.levelButtonsOffset.y+this.levelButtonsOffset.spacingY*c
},ig.game.levelsCompleted[c][d]=!1,this.levelButtons[c].push(ig.game.spawnEntity(EntityLevelButton,this.levelButtonsPosition[c][d].x,this.levelButtonsPosition[c][d].y,{
level:b
})),this.levelButtons[c][d].redirect=function(b){
ig.game.level=
b.levelNumber;
this.disableLevelButtons();
this.controller.fadeScreen.startFadeOutTimer()
}.bind(this,this.levelButtons[c][d]),b++
}
},setLevelButtonDone:function(b){
for(var c=1,d=0;
d<this.maxRow;
d++)for(var e=0;
e<this.maxCol;
e++)c==b&&(this.levelButtons[d][e].setDone(),c++)
},updateLevelButtonsPosition:function(){
for(var b=0;
b<this.maxRow;
b++)for(var c=0;
c<this.maxCol;
c++){
this.levelButtonsPosition[b][c]={
x:this.pos.x+this.levelButtonsOffset.x+this.levelButtonsOffset.spacingX*c,y:this.pos.y+this.levelButtonsOffset.y+
this.levelButtonsOffset.spacingY*b
};
var d=this.levelButtonsPosition[b][c].y;
this.levelButtons[b][c].pos.x=this.levelButtonsPosition[b][c].x;
this.levelButtons[b][c].pos.y=d
}
},disableLevelButtons:function(){
for(var b=0;
b<this.maxRow;
b++)for(var c=0;
c<this.maxCol;
c++)this.levelButtons[b][c].disableButton()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.music-button").requires("plugins.components.button").defines(function(){
EntityMusicButton=EntityButton.extend({
size:{
x:48,y:48
},state:0,zIndex:550,volume:1,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.uisprites.data,_UISPRITES.sprites.iconMusicSound[this.state].sx,_UISPRITES.sprites.iconMusicSound[this.state].sy,_UISPRITES.sprites.iconMusicSound[this.state].sw,_UISPRITES.sprites.iconMusicSound[this.state].sh,
this.pos.x,this.pos.y,_UISPRITES.sprites.iconMusicSound[this.state].sw,_UISPRITES.sprites.iconMusicSound[this.state].sh)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.sound-button").requires("plugins.components.button").defines(function(){
EntitySoundButton=EntityButton.extend({
size:{
x:48,y:48
},state:0,zIndex:550,volume:1,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.uisprites.data,_UISPRITES.sprites.iconMusicSound[this.state].sx,_UISPRITES.sprites.iconMusicSound[this.state].sy,_UISPRITES.sprites.iconMusicSound[this.state].sw,_UISPRITES.sprites.iconMusicSound[this.state].sh,
this.pos.x,this.pos.y,_UISPRITES.sprites.iconMusicSound[this.state].sw,_UISPRITES.sprites.iconMusicSound[this.state].sh)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.return-menu-button").requires("plugins.components.button").defines(function(){
EntityReturnMenuButton=EntityButton.extend({
size:{
x:48,y:48
},newScale:{
x:1,y:1
},name:"returnMainMenuButton",clickScale:0.9,state:0,zIndex:550,levelTextOffset:{
x:14,y:22
},init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.menuButton[this.state].sw;
this.size.y=_UISPRITES.sprites.menuButton[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.menuButton[this.state].sw;
this.oriSize.y=
_UISPRITES.sprites.menuButton[this.state].sh
},redirect:function(){
ig.game.director.jumpTo(LevelMenu)
},draw:function(){
this.parent();
this.drawButton()
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.menuButton[this.state].sx,_UISPRITES.sprites.menuButton[this.state].sy,_UISPRITES.sprites.menuButton[this.state].sw,_UISPRITES.sprites.menuButton[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):
b.drawImage(this.uisprites.data,_UISPRITES.sprites.menuButton[this.state].sx,_UISPRITES.sprites.menuButton[this.state].sy,_UISPRITES.sprites.menuButton[this.state].sw,_UISPRITES.sprites.menuButton[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.options-controller").requires("plugins.components.screen","game.entities.buttons.music-button","game.entities.buttons.sound-button","game.entities.buttons.return-menu-button").defines(function(){
EntityOptionsController=EntityScreen.extend({
size:{
x:48,y:48
},controller:null,state:0,zIndex:400,starOffsetPos:{
x1:32,x2:119,x3:207,y:5
},okayButton:null,soundButton:null,musicButton:null,buttonOffset:{
x1:70,x2:208,x3:188,y:170
},soundInitialPos:{
x:160
},musicInitialPos:{
x:160
},
buttonDragFlags:{
sound:!1,music:!1
},soundClicks:0,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.levelSelectBoard[this.state].sw;
this.size.y=_UISPRITES.sprites.levelSelectBoard[this.state].sh;
d.score&&(this.score=d.score);
d.level&&(this.level=d.level);
this.soundButton=ig.game.spawnEntity(EntitySoundButton,b,this.pos.y+60);
this.musicButton=ig.game.spawnEntity(EntityMusicButton,b,this.pos.y+120);
ig.game.sortEntitiesDeferred();
null==this.okayButton&&(this.okayButton=ig.game.spawnEntity(EntityOkayButton,
b,c));
null==this.returnMenuButton&&(this.returnMenuButton=ig.game.spawnEntity(EntityReturnMenuButton,b,c));
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.returnMenuButton&&(this.returnMenuButton.pos.x!=this.pos.x+this.buttonOffset.x1&&(this.returnMenuButton.pos.x=this.pos.x+this.buttonOffset.x1),this.returnMenuButton.pos.y!=this.pos.y+this.buttonOffset.y&&(this.returnMenuButton.pos.y=this.pos.y+this.buttonOffset.y));
this.musicSoundHandler();
this.okayButton.pos.x!=this.pos.x+
this.buttonOffset.x2&&(this.okayButton.pos.x=this.pos.x+this.buttonOffset.x2);
this.okayButton.pos.y!=this.pos.y+this.buttonOffset.y&&(this.okayButton.pos.y=this.pos.y+this.buttonOffset.y)
},draw:function(){
this.parent();
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,_UISPRITES.sprites.levelSelectBoard[this.state].sw,_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x-
ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):(b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,_UISPRITES.sprites.levelSelectBoard[this.state].sw,_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y),b.font="22px VNI-pari",b.fillStyle=_COLORS.green,b.textBaseline="alphabetic",b.fillText("OPTIONS",this.pos.x+120,this.pos.y+30),b.textBaseline=
"alphabetic",this.drawSoundButton(b),this.drawMusicButton(b))
},setReturnMenuButtonRedirect:function(b){
this.returnMenuButton&&(this.returnMenuButton.redirect=b)
},killReturnMenuButton:function(){
this.returnMenuButton.kill()
},setOkayButtonRedirect:function(b){
this.okayButton&&(this.okayButton.redirect=b)
},disableButtons:function(){
this.returnMenuButton.disableButton();
this.okayButton.disableButton()
},drawSoundButton:function(b){
b.font="22px VNI-pari";
b.fillStyle=_COLORS.musicSound;
b.textBaseline="alphabetic";

b.fillText("Sound",this.pos.x+40,this.pos.y+90);
b.textBaseline="alphabetic";
b.drawImage(this.uisprites.data,_UISPRITES.sprites.crackBar[this.state].sx,_UISPRITES.sprites.crackBar[this.state].sy,_UISPRITES.sprites.crackBar[this.state].sw,_UISPRITES.sprites.crackBar[this.state].sh,this.pos.x+150,this.pos.y+80,_UISPRITES.sprites.crackBar[this.state].sw,_UISPRITES.sprites.crackBar[this.state].sh)
},drawMusicButton:function(b){
b.font="22px VNI-pari";
b.fillStyle=_COLORS.musicSound;
b.textBaseline="alphabetic";

b.fillText("Music",this.pos.x+40,this.pos.y+145);
b.textBaseline="alphabetic";
b.drawImage(this.uisprites.data,_UISPRITES.sprites.crackBar[this.state].sx,_UISPRITES.sprites.crackBar[this.state].sy,_UISPRITES.sprites.crackBar[this.state].sw,_UISPRITES.sprites.crackBar[this.state].sh,this.pos.x+150,this.pos.y+135,_UISPRITES.sprites.crackBar[this.state].sw,_UISPRITES.sprites.crackBar[this.state].sh)
},musicSoundHandler:function(){
this.soundButton&&(this.soundButton.pos.x=this.pos.x+ig.soundHandler.soundPos.x);

this.musicButton&&(this.musicButton.pos.x=this.pos.x+ig.soundHandler.musicPos.x);
if(ig.input.pressed("click")){
if(this.soundButton.checkOverlapWithPointer()){
this.soundClicks++;
0==this.soundClicks%10&&(console.log(ig.game.autoplayMode),ig.game.autoplayMode=!ig.game.autoplayMode);
this.buttonDragFlags.sound=!0;
var b=getCurrentMousePos();
this.soundInitialPos=b
}this.musicButton.checkOverlapWithPointer()&&(this.buttonDragFlags.music=!0,this.musicInitialPos=b=getCurrentMousePos())
}if(ig.input.state("click")){
if(this.buttonDragFlags.sound){
var b=
getCurrentMousePos(),c=b.x-this.soundInitialPos.x;
this.moveButton(ig.soundHandler.soundPos,c);
this.soundInitialPos=b;
ig.soundHandler.adjustSound()
}this.buttonDragFlags.music&&(b=getCurrentMousePos(),c=b.x-this.musicInitialPos.x,this.moveButton(ig.soundHandler.musicPos,c),this.musicInitialPos=b,ig.soundHandler.adjustMusic())
}ig.input.released("click")&&(this.buttonDragFlags.sound&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.alert),this.buttonDragFlags.sound=!1),this.buttonDragFlags.music&&(this.buttonDragFlags.music=
!1),ig.soundHandler.saveSoundPositions())
},moveButton:function(b,c){
var d=b.x+c;
b.x=d<b.minX?b.minX:d>b.maxX?b.maxX:b.x+c
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.menu-controller").requires("plugins.components.screen","game.entities.controller.fade-controller","game.entities.controller.level-select-menu","game.entities.controller.options-controller").defines(function(){
EntityMenuController=EntityScreen.extend({
size:{
x:48,y:48
},name:"menuController",state:1,states:{
idle:1,levelSelect:2
},tweenTime:0.5,tweenX:{
inScreen:140,outScreen:650
},buttons:[],settingsEnt:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.levelSelectMenu=
ig.game.spawnEntity(EntityLevelSelectMenu,-374,104,{
controller:this
}),this.defineFadeController(),this.fadeScreen.fadeInCallback=function(){
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].enableButton()
}.bind(this))
},ready:function(){
this.buttons.push(ig.game.getEntityByName("playButton"));
this.buttons.push(ig.game.getEntityByName("buttonMoreGames"));
this.buttons.push(ig.game.getEntityByName("settingsButton"));
this.buttons[2].redirect=function(){
if(null==this.settingsEnt){
this.settingsEnt=ig.game.spawnEntity(EntityOptionsController,
-600,100);
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].disableButton();
this.settingsEnt.killReturnMenuButton();
this.settingsEnt.setOkayButtonRedirect(function(){
this.settingsEnt.tween({
pos:{
x:640
}
},0.5,{
onComplete:function(){
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].enableButton();
this.settingsEnt.kill();
this.settingsEnt=null
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this));
this.settingsEnt.tween({
pos:{
x:140
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}
}.bind(this);

for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].disableButton()
},tweenInLevelSelectMenu:function(){
this.levelSelectMenu.tween({
pos:{
x:this.tweenX.inScreen
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},tweenOutLevelSelectMenu:function(){
this.levelSelectMenu.tween({
pos:{
x:this.tweenX.outScreen
}
},this.tweenTime,{
onComplete:function(){
this.fadeScreen.startFadeOutTimer()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},disableButtons:function(){
for(var b=
0;
b<this.buttons.length;
b++)this.buttons[b].disableButton()
}
})
});
ig.baked=!0;

ig.module("game.entities.decals.logo").requires("plugins.components.in-game").defines(function(){
EntityLogo=EntityInGame.extend({
size:{
x:500,y:189
},state:0,skewX:0,scaleY:0,angle:0,velAngle:6.284,rangeOfMotion:0.05,rangeOfMotionTimer:null,name:"Logo",zIndex:20,rangeOfMotionTime:0.1,init:function(b,c,d){
this.parent(b,c,d);
this.rangeOfMotionTimer=new ig.Timer;
ig.global.wm||ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
ig.global.wm||(this.angle+=this.velAngle*ig.system.tick,this.skewX=
Math.sin(this.angle)*this.rangeOfMotion);
this.skewReduce()
},draw:function(){
this.parent();
var b=ig.system.context;
if(ig.global.wm)b.drawImage(this.uisprites.data,_UISPRITES.sprites.logo[this.state].sx,_UISPRITES.sprites.logo[this.state].sy,_UISPRITES.sprites.logo[this.state].sw,_UISPRITES.sprites.logo[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y);
else{
Math.tan(Math.atan(this.skewX)*this.pos.y);
b.setTransform(1,0,0,1,0,0);
var c=Math.sqrt(Math.pow(this.pos.x+
this.size.x,2)+Math.pow(this.pos.y+this.size.y,2)),c=Math.tan(Math.atan(this.skewX))*c;
b.fillRect(c,this.pos.y+this.size.y,4,4);
c-=this.pos.x;
b.setTransform(1,0,this.skewX,1,0,0);
b.drawImage(this.uisprites.data,_UISPRITES.sprites.logo[this.state].sx,_UISPRITES.sprites.logo[this.state].sy,_UISPRITES.sprites.logo[this.state].sw,_UISPRITES.sprites.logo[this.state].sh,this.pos.x-c-this.size.x/6,this.pos.y,this.size.x,this.size.y);
b.setTransform(1,0,0,1,0,0)
}
},skewReduce:function(){
this.rangeOfMotionTimer&&
this.rangeOfMotionTimer.delta()>this.rangeOfMotionTime&&(this.rangeOfMotion-=0.0010,0>=this.rangeOfMotion?(this.rangeOfMotion=0,this.rangeOfMotionTimer=null):this.rangeOfMotionTimer.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.play-button").requires("plugins.components.button").defines(function(){
EntityPlayButton=EntityButton.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"playButton",clickScale:0.9,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.button_play[this.state].sw;
this.size.y=_UISPRITES.sprites.button_play[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.button_play[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.button_play[this.state].sh
},draw:function(){
this.parent();

this.drawButton()
},redirect:function(){
var b=ig.game.getEntityByName("menuController");
b.fadeScreen.fadeOutTimer||b.state==b.states.levelSelect||(b.tweenInLevelSelectMenu(),b.disableButtons(),b.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelGame)
})
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_play[this.state].sx,_UISPRITES.sprites.button_play[this.state].sy,_UISPRITES.sprites.button_play[this.state].sw,_UISPRITES.sprites.button_play[this.state].sh,
this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_play[this.state].sx,_UISPRITES.sprites.button_play[this.state].sy,_UISPRITES.sprites.button_play[this.state].sw,_UISPRITES.sprites.button_play[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.settings-button").requires("plugins.components.button").defines(function(){
EntitySettingsButton=EntityButton.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"settingsButton",clickScale:0.9,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.button_settings[this.state].sw;
this.size.y=_UISPRITES.sprites.button_settings[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.button_settings[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.button_settings[this.state].sh
},
draw:function(){
this.parent();
this.drawButton()
},redirect:function(){

},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_settings[this.state].sx,_UISPRITES.sprites.button_settings[this.state].sy,_UISPRITES.sprites.button_settings[this.state].sw,_UISPRITES.sprites.button_settings[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_settings[this.state].sx,
_UISPRITES.sprites.button_settings[this.state].sy,_UISPRITES.sprites.button_settings[this.state].sw,_UISPRITES.sprites.button_settings[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.more-games-button").requires("plugins.components.button").defines(function(){
EntityMoreGamesButton=EntityButton.extend({
divId:"MarketJSMoreGames",divLink:_SETTINGS.MoreGames.Link,size:{
x:117,y:90
},newScale:{
x:1,y:1
},name:"buttonMoreGames",clickScale:0.9,state:0,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(this.size.x=_UISPRITES.sprites.button_more_games[this.state].sw,this.size.y=_UISPRITES.sprites.button_more_games[this.state].sh,
this.oriSize.x=_UISPRITES.sprites.button_more_games[this.state].sw,this.oriSize.y=_UISPRITES.sprites.button_more_games[this.state].sh,this.hoverable=!1,ig.global.wm||(document.getElementById(this.divId)?(this.showDiv(),$("#"+this.divId).show()):this.createClickableOutboundLayer(this.divId,this.divLink,"media/graphics/misc/invisible.png",_SETTINGS.MoreGames.NewWindow))):this.kill())
},hideDiv:function(){
var b=document.getElementById(this.divId);
b&&($("#"+this.divId).hide(),b.style.visibility="hidden",
this.clickable=!1)
},showDiv:function(){
var b=document.getElementById(this.divId);
b&&($("#"+this.divId).show(),b.style.visibility="visible",this.clickable=!0)
},enableButton:function(){
this.parent();
this.showDiv()
},disableButton:function(){
this.parent();
this.hideDiv()
},update:function(){
this.parent();
this.readjustDiv()
},draw:function(){
this.parent();
this.drawButton()
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_more_games[this.state].sx,
_UISPRITES.sprites.button_more_games[this.state].sy,_UISPRITES.sprites.button_more_games[this.state].sw,_UISPRITES.sprites.button_more_games[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_more_games[this.state].sx,_UISPRITES.sprites.button_more_games[this.state].sy,_UISPRITES.sprites.button_more_games[this.state].sw,_UISPRITES.sprites.button_more_games[this.state].sh,this.pos.x,this.pos.y,
this.size.x,this.size.y)
},readjustDiv:function(){
var b=$("#"+this.divId);
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth;
b&&b.left!=this.pos.x*d&&(b.css("left",this.pos.x*d),b.css("top",this.pos.y*c),b.css("width",this.size.x*d),b.css("height",this.size.y*c))
}else c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,b&&b.left!=c+this.pos.x*multiplier&&(b.css("left",c+this.pos.x*multiplier),b.css("top",d+this.pos.y*multiplier),
b.css("width",this.size.x*multiplier),b.css("height",this.size.y*multiplier))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
g.addEventListener("mousemove",ig.input.mousemove.bind(ig.input),!1);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
$("#"+g.id).css("zIndex","100");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",
this.pos.y*l);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,u=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+
c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.sparkle").requires("impact.entity").defines(function(){
EntitySparkle=ig.Entity.extend({
size:{
x:48,y:48
},vel:{
x:0,y:200
},effectSheet:new ig.Image(_EFFECTSPRITE.path),timerSpark:null,animNumber:0,zIndex:300,ignorePause:!0,toBeRemoved:!1,init:function(b,c,d){
this.parent(b,c,d);
this.timerSpark=new ig.Timer
},update:function(){
this.parent();
this.timerSpark&&0.05<this.timerSpark.delta()&&(this.animNumber++,this.animNumber>_EFFECTSPRITE.sprites.length-1&&(this.animNumber=
_EFFECTSPRITE.sprites.length-1,this.toBeRemoved=!0,this.kill()),this.timerSpark.reset())
},draw:function(){
this.parent();
this.animNumber<_EFFECTSPRITE.sprites.length&&ig.system.context.drawImage(this.effectSheet.data,_EFFECTSPRITE.sprites[this.animNumber].sx,_EFFECTSPRITE.sprites[this.animNumber].sy,_EFFECTSPRITE.sprites[this.animNumber].sw,_EFFECTSPRITE.sprites[this.animNumber].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.hud.cursor").requires("plugins.components.in-game","game.entities.effects.sparkle").defines(function(){
EntityCursor=EntityInGame.extend({
size:{
x:48,y:48
},zIndex:1400,clickImage:new ig.Image("media/graphics/sprites/cursor02.png"),idleImage:new ig.Image("media/graphics/sprites/cursor01.png"),ignorePause:!0,maxParticles:25,particleList:[],count:0,particleTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.particleTimer=new ig.Timer
},update:function(){
this.parent();
if(!ig.global.wm){
var b=
getCurrentMousePos();
this.pos.x=b.x;
this.pos.y=b.y
}this.count>=this.particleList.length?this.count=0:this.particleList[this.count].toBeRemoved&&this.particleList.splice(this.count,1);
this.count++
},draw:function(){
this.parent();
if(!ig.global.wm)if(ig.input.state("click")){
this.particleTimer&&0.2<this.particleTimer.delta()&&(this.particleList.length<this.maxParticles&&this.particleList.push(ig.game.spawnEntity(EntitySparkle,this.pos.x,this.pos.y)),this.particleTimer.reset());
var b=ig.system.context;

ig.ua.mobile||b.drawImage(this.clickImage.data,0,0,102,143,this.pos.x,this.pos.y,this.size.x,this.size.y)
}else b=ig.system.context,ig.ua.mobile||b.drawImage(this.idleImage.data,0,0,113,119,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.info-button").requires("plugins.components.button").defines(function(){
EntityInfoButton=EntityButton.extend({
size:{
x:48,y:48
},newScale:{
x:1,y:1
},name:"infoButton",clickScale:0.9,state:0,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.button_info[this.state].sw;
this.size.y=_UISPRITES.sprites.button_info[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.button_info[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.button_info[this.state].sh
},draw:function(){
this.parent()
},
redirect:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.controller.menu-controller","game.entities.decals.logo","game.entities.buttons.play-button","game.entities.buttons.settings-button","game.entities.buttons.more-games-button","game.entities.hud.cursor","game.entities.buttons.info-button").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuController",x:580,y:24
},{
type:"EntityLogo",x:76,y:92
},{
type:"EntityPlayButton",x:248,y:316
},{
type:"EntityInfoButton",x:92,y:196
},{
type:"EntitySettingsButton",
x:48,y:316
},{
type:"EntityMoreGamesButton",x:452,y:316
},{
type:"EntityCursor",x:0,y:48
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/menu-bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,
78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,
206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/sprites/menu-bg.jpg")]
});
ig.baked=!0;

ig.module("game.entities.buttons.reset-button").requires("plugins.components.button").defines(function(){
EntityResetButton=EntityButton.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"resetGameButton",clickScale:0.9,fontSize:18,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.resetIngame[this.state].sw;
this.size.y=_UISPRITES.sprites.resetIngame[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.resetIngame[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.resetIngame[this.state].sh;

ig.game.resetsAvailable=2
},draw:function(){
this.parent();
this.drawButton()
},addResets:function(){

},deductResets:function(){

},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.resetIngame[this.state].sx,_UISPRITES.sprites.resetIngame[this.state].sy,_UISPRITES.sprites.resetIngame[this.state].sw,_UISPRITES.sprites.resetIngame[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,_UISPRITES.sprites.resetIngame[this.state].sw,
_UISPRITES.sprites.resetIngame[this.state].sh):b.drawImage(this.uisprites.data,_UISPRITES.sprites.resetIngame[this.state].sx,_UISPRITES.sprites.resetIngame[this.state].sy,_UISPRITES.sprites.resetIngame[this.state].sw,_UISPRITES.sprites.resetIngame[this.state].sh,this.pos.x,this.pos.y,_UISPRITES.sprites.resetIngame[this.state].sw,_UISPRITES.sprites.resetIngame[this.state].sh)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.hint-button").requires("plugins.components.button").defines(function(){
EntityHintButton=EntityButton.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"hintGameButton",clickScale:0.9,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.hintIngame[this.state].sw;
this.size.y=_UISPRITES.sprites.hintIngame[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.hintIngame[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.hintIngame[this.state].sh
},draw:function(){
this.parent();

this.drawButton()
},redirect:function(){

},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.hintIngame[this.state].sx,_UISPRITES.sprites.hintIngame[this.state].sy,_UISPRITES.sprites.hintIngame[this.state].sw,_UISPRITES.sprites.hintIngame[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,_UISPRITES.sprites.hintIngame[this.state].sw,_UISPRITES.sprites.hintIngame[this.state].sh):b.drawImage(this.uisprites.data,_UISPRITES.sprites.hintIngame[this.state].sx,
_UISPRITES.sprites.hintIngame[this.state].sy,_UISPRITES.sprites.hintIngame[this.state].sw,_UISPRITES.sprites.hintIngame[this.state].sh,this.pos.x,this.pos.y,_UISPRITES.sprites.hintIngame[this.state].sw,_UISPRITES.sprites.hintIngame[this.state].sh)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.settings-game-button").requires("plugins.components.button").defines(function(){
EntitySettingsGameButton=EntityButton.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"settingsGameButton",clickScale:0.9,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.settingsIngame[this.state].sw;
this.size.y=_UISPRITES.sprites.settingsIngame[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.settingsIngame[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.settingsIngame[this.state].sh
},
draw:function(){
this.parent();
this.drawButton()
},redirect:function(){

},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.settingsIngame[this.state].sx,_UISPRITES.sprites.settingsIngame[this.state].sy,_UISPRITES.sprites.settingsIngame[this.state].sw,_UISPRITES.sprites.settingsIngame[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,_UISPRITES.sprites.settingsIngame[this.state].sw,_UISPRITES.sprites.settingsIngame[this.state].sh):
b.drawImage(this.uisprites.data,_UISPRITES.sprites.settingsIngame[this.state].sx,_UISPRITES.sprites.settingsIngame[this.state].sy,_UISPRITES.sprites.settingsIngame[this.state].sw,_UISPRITES.sprites.settingsIngame[this.state].sh,this.pos.x,this.pos.y,_UISPRITES.sprites.settingsIngame[this.state].sw,_UISPRITES.sprites.settingsIngame[this.state].sh)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.pause-button").requires("plugins.components.button").defines(function(){
EntityPauseButton=EntityButton.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"pauseGameButton",clickScale:0.9,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.pauseIngame[this.state].sw;
this.size.y=_UISPRITES.sprites.pauseIngame[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.pauseIngame[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.pauseIngame[this.state].sh
},
draw:function(){
this.parent();
this.drawButton()
},redirect:function(){

},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.pauseIngame[this.state].sx,_UISPRITES.sprites.pauseIngame[this.state].sy,_UISPRITES.sprites.pauseIngame[this.state].sw,_UISPRITES.sprites.pauseIngame[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,_UISPRITES.sprites.pauseIngame[this.state].sw,_UISPRITES.sprites.pauseIngame[this.state].sh):b.drawImage(this.uisprites.data,
_UISPRITES.sprites.pauseIngame[this.state].sx,_UISPRITES.sprites.pauseIngame[this.state].sy,_UISPRITES.sprites.pauseIngame[this.state].sw,_UISPRITES.sprites.pauseIngame[this.state].sh,this.pos.x,this.pos.y,_UISPRITES.sprites.pauseIngame[this.state].sw,_UISPRITES.sprites.pauseIngame[this.state].sh)
}
})
});
ig.baked=!0;

ig.module("game.entities.powerups.power-up").requires("plugins.components.button").defines(function(){
EntityPowerUp=EntityButton.extend({
currentTime:0,timeLeft:5,ttl:5,timer:null,tweenPos:null,clickedOnce:!1,powerUpFn:null,entType:"powerup",tweenOutAvail:!0,init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer;
d.tweenTo&&(this.tweenPos=d.tweenTo,this.tweenIn(this.tweenPos));
d.timeOff&&(this.timer=null)
},update:function(){
this.parent();
this.timer&&this.tweenOutAvail&&(this.timeLeft=this.ttl-
this.currentTime,this.currentTime=this.timer.delta(),0>this.timeLeft&&(this.timeLeft=0,this.tweenOut(this.tweenPos),this.tweenOutAvail=!1))
},tweenIn:function(b){
this.tween({
pos:{
x:b.x2,y:b.y2
}
},0.2,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},tweenOut:function(b){
this.tween({
pos:{
x:b.x1,y:b.y1
}
},0.2,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},setPowerUpFn:function(b){
this.powerUpFn=b
},drawTime:function(){
if(this.timer){
var b=
ig.system.context;
b.font="20px happyhell";
b.fillStyle=_COLORS.gold;
b.fillText(this.timeLeft.toFixed(2),this.pos.x+20,this.pos.y+80)
}else{
b=ig.system.context;
b.font="18px happyhell";
b.fillStyle=_COLORS.gold;
var c=20;
320<this.pos.x&&(c=-20);
for(var d=_STRINGS.Tutorial[this.name].split("\n"),e=0;
e<d.length;
e++)b.fillText(d[e],this.pos.x+c,this.pos.y+80+20*e)
}
},pauseTimer:function(){
this.timer&&this.timer.pause()
},unpauseTimer:function(){
this.timer&&this.timer.unpause()
}
})
});
ig.baked=!0;

ig.module("game.entities.powerups.add-reset").requires("game.entities.powerups.power-up").defines(function(){
EntityAddReset=EntityPowerUp.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"addResetPowerUp",clickScale:0.9,zIndex:250,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.resetPowerUp[this.state].sw;
this.size.y=_UISPRITES.sprites.resetPowerUp[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.resetPowerUp[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.resetPowerUp[this.state].sh
},
draw:function(){
this.parent();
this.drawButton();
this.drawTime()
},redirect:function(){
this.clickedOnce||(this.powerUpFn&&(this.powerUpFn(),this.tweenOut(this.tweenPos)),this.clickedOnce=!0)
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.resetPowerUp[this.state].sx,_UISPRITES.sprites.resetPowerUp[this.state].sy,_UISPRITES.sprites.resetPowerUp[this.state].sw,_UISPRITES.sprites.resetPowerUp[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-
ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.resetPowerUp[this.state].sx,_UISPRITES.sprites.resetPowerUp[this.state].sy,_UISPRITES.sprites.resetPowerUp[this.state].sw,_UISPRITES.sprites.resetPowerUp[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.gui-controller").requires("plugins.components.screen","game.entities.buttons.reset-button","game.entities.buttons.hint-button","game.entities.buttons.settings-game-button","game.entities.buttons.pause-button","game.entities.powerups.add-reset").defines(function(){
EntityGuiController=EntityScreen.extend({
size:{
x:48,y:48
},state:0,zIndex:570,levelBoardPos:{
x:170,y:10
},scoreBoardPos:{
x:330,y:10
},movesBoardPos:{
x:488,y:10
},timeBoardPos:{
x:10,y:8
},resetButton:null,hintButton:null,
settingsButton:null,pauseButton:null,buttonsPos:{
resetButton:{
x:503,y:417
},settingsButton:{
x:293,y:417
},pauseButton:{
x:78,y:417
}
},score:0,level:0,moves:0,time:0,buttonNames:{
resetButton:null,settingsButton:null,pauseButton:null
},maxTime:60,timer:null,barLength:0,addedTime:0,pauseDraw:!1,buttonsDisable:!1,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
d.level&&(this.level=d.level);
d.inputHandler&&(this.inputHandler=d.inputHandler);
this.barLength=_UISPRITES.sprites.timerBar[this.state].sw;
this.defineButtons();

this.timer=new ig.Timer;
this.pauseTimer()
},update:function(){
this.parent();
if(this.timer){
var b=this.timer.delta();
b-this.addedTime>this.maxTime?this.barLength=0:(b=1-(b-this.addedTime)/this.maxTime,0>b&&(b=0),this.barLength=b*_UISPRITES.sprites.timerBar[this.state].sw)
}
},addTime:function(b){
this.addedTime+=b
},updateScore:function(b){
this.score+=b
},saveScore:function(b,c){
if(this.supports_local_storage()){
var d=""+this.GAMEKEY+c;
ig.game.storage.isSet(d)?ig.game.storage.get(d)<b&&ig.game.storage.set(d,
b):ig.game.storage.set(d,b)
}
},getHighscore:function(){

},updateMoves:function(b){
this.moves=b
},checkTimeOver:function(){
return 0>=this.barLength?!0:!1
},pauseTimer:function(){
this.timer.pause()
},unpauseTimer:function(){
this.timer.unpause()
},updateTimer:function(){
this.timer.pausedAt&&this.timer.unpause()
},draw:function(){
this.parent();
this.drawTopBars();
this.pauseDraw&&(ig.system.context.fillStyle="rgba(0,0,0,0.5)",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height))
},drawTopBars:function(){
var b=
ig.system.context;
this.drawLevelBar(b);
this.drawScoreBar(b);
this.drawMovesBar(b);
this.drawTimerBar(b)
},drawLevelBar:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelBoard[this.state].sx,_UISPRITES.sprites.levelBoard[this.state].sy,_UISPRITES.sprites.levelBoard[this.state].sw,_UISPRITES.sprites.levelBoard[this.state].sh,this.pos.x+this.levelBoardPos.x,this.pos.y+this.levelBoardPos.y,_UISPRITES.sprites.levelBoard[this.state].sw,_UISPRITES.sprites.levelBoard[this.state].sh);
b.font=
"22px VNI-pari";
b.fillStyle=_COLORS.white;
b.textBaseline="alphabetic";
b.fillText("Level: "+this.level,this.pos.x+this.levelBoardPos.x+35,this.pos.y+this.levelBoardPos.y+25);
b.textBaseline="alphabetic"
},drawScoreBar:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.scoreBoard[this.state].sx,_UISPRITES.sprites.scoreBoard[this.state].sy,_UISPRITES.sprites.scoreBoard[this.state].sw,_UISPRITES.sprites.scoreBoard[this.state].sh,this.pos.x+this.scoreBoardPos.x,this.pos.y+this.scoreBoardPos.y,
_UISPRITES.sprites.scoreBoard[this.state].sw,_UISPRITES.sprites.scoreBoard[this.state].sh);
b.font="22px VNI-pari";
b.fillStyle=_COLORS.white;
b.textBaseline="alphabetic";
b.fillText("Score: "+this.score,this.pos.x+this.scoreBoardPos.x+20,this.pos.y+this.scoreBoardPos.y+25);
b.textBaseline="alphabetic"
},drawMovesBar:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.movesBoard[this.state].sx,_UISPRITES.sprites.movesBoard[this.state].sy,_UISPRITES.sprites.movesBoard[this.state].sw,_UISPRITES.sprites.movesBoard[this.state].sh,
this.pos.x+this.movesBoardPos.x,this.pos.y+this.movesBoardPos.y,_UISPRITES.sprites.movesBoard[this.state].sw,_UISPRITES.sprites.movesBoard[this.state].sh);
b.font="22px VNI-pari";
b.fillStyle=_COLORS.white;
b.textBaseline="alphabetic";
b.fillText("Moves: "+this.moves,this.pos.x+this.movesBoardPos.x+33,this.pos.y+this.movesBoardPos.y+25);
b.textBaseline="alphabetic"
},drawTimerBar:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.timeBoard[this.state].sx,_UISPRITES.sprites.timeBoard[this.state].sy,
_UISPRITES.sprites.timeBoard[this.state].sw,_UISPRITES.sprites.timeBoard[this.state].sh,this.pos.x+this.timeBoardPos.x,this.pos.y+this.timeBoardPos.y,_UISPRITES.sprites.timeBoard[this.state].sw,_UISPRITES.sprites.timeBoard[this.state].sh);
8<this.barLength&&b.drawImage(this.uisprites.data,_UISPRITES.sprites.timerBar[this.state].sx,_UISPRITES.sprites.timerBar[this.state].sy,this.barLength,_UISPRITES.sprites.timerBar[this.state].sh,this.pos.x+this.timeBoardPos.x+16.5,this.pos.y+this.timeBoardPos.y+17,
this.barLength,_UISPRITES.sprites.timerBar[this.state].sh);
b.drawImage(this.uisprites.data,_UISPRITES.sprites.clock[this.state].sx,_UISPRITES.sprites.clock[this.state].sy,_UISPRITES.sprites.clock[this.state].sw,_UISPRITES.sprites.clock[this.state].sh,this.pos.x+this.timeBoardPos.x+5,this.pos.y+this.timeBoardPos.y+5,_UISPRITES.sprites.clock[this.state].sw,_UISPRITES.sprites.clock[this.state].sh)
},defineButtons:function(){
this.resetButton=ig.game.spawnEntity(EntityResetButton,this.buttonsPos.resetButton.x,
this.buttonsPos.resetButton.y+300);
this.settingsButton=ig.game.spawnEntity(EntitySettingsGameButton,this.buttonsPos.settingsButton.x,this.buttonsPos.settingsButton.y+300);
this.pauseButton=ig.game.spawnEntity(EntityPauseButton,this.buttonsPos.pauseButton.x,this.buttonsPos.pauseButton.y+300,{
controller:this
});
this.setPauseRedirect(function(){
ig.game.paused=!ig.game.paused;
ig.game.paused?(this.pauseTimer(),this.inputHandler.pausePowerUpTimer(),this.pauseDraw=!0):(this.unpauseTimer(),this.inputHandler.unpausePowerUpTimer(),
this.pauseDraw=!1)
}.bind(this));
for(var b in this.buttonNames)this[b].tween({
pos:{
x:this.buttonsPos[b].x,y:this.buttonsPos[b].y
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},setPauseRedirect:function(b){
this.pauseButton&&(this.pauseButton.redirect=b)
},setResetRedirect:function(b){
this.resetButton&&(this.resetButton.redirect=b)
},setHintRedirect:function(){

},setSettingRedirect:function(b){
this.settingsButton&&(this.settingsButton.redirect=b)
},addResetsAvailable:function(){
this.resetButton.addResets()
},
deductResetsAvailable:function(){
this.resetButton.deductResets()
},getResetsAvailable:function(){
return ig.game.resetsAvailable
},disableButtons:function(){
this.resetButton.disableButton();
this.settingsButton.disableButton();
this.pauseButton.disableButton();
this.buttonsDisable=!0
},enableButtons:function(){
this.resetButton.enableButton();
this.settingsButton.enableButton();
this.pauseButton.enableButton();
this.buttonsDisable=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.data.tile").requires("plugins.components.in-game").defines(function(){
EntityTile=EntityInGame.extend({
size:{
x:42,y:60
},grid:{
pos:{
row:0,col:0,depth:0
},size:{
row:2,col:2
}
},zIndex:50,tileId:1,tileImage:new ig.Image(_TILESPRITES.path),sx:0,sy:0,clickedTileOffset:{
y:237
},clickedTile:!1,openTile:!1,tweening:!1,angle:0,alpha:1,incrementAlpha:!1,clickEffectTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.obtainSettings(d);
this.setSxSy(this.tileId);
this.clickEffectTimer=new ig.Timer
},
update:function(){
this.parent();
this.clickEffectTimer&&0.05<this.clickEffectTimer.delta()&&(this.angle+=2,this.incrementAlpha?(this.alpha+=0.05,1<this.alpha&&(this.alpha=1,this.incrementAlpha=!1)):(this.alpha-=0.05,0.5>this.alpha&&(this.alpha=0.5,this.incrementAlpha=!0)),this.clickEffectTimer.reset())
},draw:function(){
this.parent();
this.tweening&&this.drawTile(ig.system.context);
this.clickedTile&&this.drawClickEffect()
},drawClickEffect:function(){
for(var b=ig.system.context,c=this.pos.x+this.size.x/
2,d=this.pos.y+this.size.y/2,e=0;
9>e;
e++){
var g=2*Math.PI/9*e+1,l=2*Math.PI/9*e,u=35*Math.sin(g+this.angle*Math.PI/180)+c,g=35*Math.cos(g+this.angle*Math.PI/180)+d,y=35*Math.sin(l+this.angle*Math.PI/180)+c,l=35*Math.cos(l+this.angle*Math.PI/180)+d;
b.beginPath();
b.moveTo(c,d);
b.bezierCurveTo(u-10,g,y,l,c,d);
b.closePath();
u="rgba(255,146,0,"+this.alpha.toFixed(2)+")";
b.fillStyle=u;
b.fill()
}b.fillStyle=_COLORS.green;
b.globalCompositeOperation="destination-out";
b.beginPath();
b.arc(c,d,15,0,2*Math.PI,
!0);
b.closePath();
b.fill();
b.globalCompositeOperation="source-over"
},drawTile:function(b){
this.tileImage.loaded&&(this.openTile?b.drawImage(this.tileImage.data,this.sx,this.sy,_TILESPRITES.size.sw,_TILESPRITES.size.sh,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.tileImage.data,this.sx,this.sy+this.clickedTileOffset.y,_TILESPRITES.size.sw,_TILESPRITES.size.sh,this.pos.x,this.pos.y,this.size.x,this.size.y))
},drawTileOnBg:function(){
if(this.tileImage.loaded){
var b=ig.system.bgcontext;

this.openTile?b.drawImage(this.tileImage.data,this.sx,this.sy,_TILESPRITES.size.sw,_TILESPRITES.size.sh,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.tileImage.data,this.sx,this.sy+this.clickedTileOffset.y,_TILESPRITES.size.sw,_TILESPRITES.size.sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
},setSxSy:function(b){
14>=b?(this.sx=b*_TILESPRITES.size.sw-_TILESPRITES.size.sw,this.sy=0,this.tileId=b):14<b&&28>=b?(this.sx=(b-14)*_TILESPRITES.size.sw-_TILESPRITES.size.sw,this.sy=_TILESPRITES.size.sh,
this.tileId=b):28<b&&b<=_TILESPRITES.numberOfTiles&&(this.sx=(b-28)*_TILESPRITES.size.sw-_TILESPRITES.size.sw,this.sy=2*_TILESPRITES.size.sh,this.tileId=b)
},obtainSettings:function(b){
this.size.x=ig.game.tileSize.x;
this.size.y=ig.game.tileSize.y;
b.open&&(this.openTile=b.open);
b.row&&(this.grid.pos.row=b.row);
b.col&&(this.grid.pos.col=b.col);
b.depth&&(this.grid.pos.depth=b.depth,this.zIndex*=this.grid.pos.depth);
b.tileId&&(this.tileId=b.tileId)
},setOpen:function(b){
this.openTile=b
},setClick:function(b){
this.clickedTile=
b
},isBlueTile:function(){
return 30<this.tileId&&34>=this.tileId?!0:!1
},isGreenTile:function(){
return 34<this.tileId&&38>=this.tileId?!0:!1
},isOrangeTile:function(){
return 38<this.tileId&&42>=this.tileId?!0:!1
},copyTile:function(b,c,d){
return ig.game.spawnEntity(EntityTile,this.pos.x,this.pos.y,{
tileId:this.tileId,row:b,col:c,depth:d
})
},tweenTo:function(b,c,d,e,g){
this.tween({
pos:{
x:b,y:c
}
},d,{
onComplete:g,easing:e
}).start()
}
})
});
ig.baked=!0;

ig.module("plugins.components.game.systems.data.grid").requires("game.entities.data.tile").defines(function(){
Grid=ig.Class.extend({
level:0,tileLayout:[],gridDrawOffset:{
x:20,y:20
},pos:{
x:0,y:0
},blockOffsets:{
ul:{
row:0,col:0
},ur:{
row:0,col:1
},bl:{
row:1,col:0
},br:{
row:1,col:1
}
},layoutMaxLevel:0,currentTileLevel:0,offsetX:6,offsetY:6,listOfTiles:[],clickTile:null,openTiles:[],closeTiles:[],matchTiles:{

},numberOfTiles:0,controller:null,tileTweenTime:1,init:function(b,c,d,e){
this.pos.x=b;
this.pos.y=c;

this.controller=e;
this.level=d;
switch(this.level){
case 1:this.gridDrawOffset={
x:20,y:40
};
this.copyTileLayout(_LAYOUTS.one);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 2:this.gridDrawOffset={
x:25,y:35
};
this.copyTileLayout(_LAYOUTS.two);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 3:this.gridDrawOffset={
x:5,y:25
};
this.copyTileLayout(_LAYOUTS.three);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 4:this.gridDrawOffset={
x:-5,
y:55
};
this.copyTileLayout(_LAYOUTS.four);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 5:this.gridDrawOffset={
x:-10,y:25
};
this.copyTileLayout(_LAYOUTS.five);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 6:this.gridDrawOffset={
x:-15,y:50
};
this.copyTileLayout(_LAYOUTS.six);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 7:this.gridDrawOffset={
x:35,y:35
};
this.copyTileLayout(_LAYOUTS.seven);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);

break;
case 8:this.gridDrawOffset={
x:20,y:65
};
this.copyTileLayout(_LAYOUTS.eight);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 9:this.gridDrawOffset={
x:5,y:15
};
this.copyTileLayout(_LAYOUTS.nine);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 10:this.gridDrawOffset={
x:-15,y:35
};
this.copyTileLayout(_LAYOUTS.ten);
this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 11:this.gridDrawOffset={
x:-10,y:70
};
this.copyTileLayout(_LAYOUTS.eleven);

this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout);
break;
case 12:this.gridDrawOffset={
x:-10,y:75
},this.copyTileLayout(_LAYOUTS.twelve),this.layoutMaxLevel=this.getMaxLayoutLevel(this.tileLayout)
}
},copyTileLayout:function(b){
this.clearTileLayout();
for(var c=0;
c<b.length;
c++){
this.tileLayout.push([]);
for(var d=0;
d<b[c].length;
d++)this.tileLayout[c].push(0+b[c][d])
}
},clearTileLayout:function(){
for(;
0<this.tileLayout.length;
)this.tileLayout.pop()
},createTiles:function(){
this.numberOfTiles=0;

for(this.currentTileLevel=this.layoutMaxLevel;
0<this.currentTileLevel;
){
for(var b=0;
b<this.tileLayout.length-1;
b++)for(var c=0;
c<this.tileLayout[b].length;
c++)this.createTile(b,c);
this.currentTileLevel--
}
},createTile:function(b,c){
if(this.tileLayout[b+this.blockOffsets.ul.row][c+this.blockOffsets.ul.col]==this.currentTileLevel&&this.tileLayout[b+this.blockOffsets.ur.row][c+this.blockOffsets.ur.col]==this.currentTileLevel&&this.tileLayout[b+this.blockOffsets.br.row][c+this.blockOffsets.br.col]==this.currentTileLevel&&
this.tileLayout[b+this.blockOffsets.bl.row][c+this.blockOffsets.bl.col]==this.currentTileLevel){
var d=this.tileLayout[b][c];
this.listOfTiles[d-1]||(this.listOfTiles[d-1]=[]);
this.listOfTiles[d-1].push(ig.game.spawnEntity(EntityTile,Math.floor(this.pos.x+1*c/2*ig.game.tileSize.x-this.offsetX*this.currentTileLevel+this.offsetX+this.gridDrawOffset.x),Math.floor(this.pos.y+1*b/2*ig.game.tileSize.y-this.offsetY*this.currentTileLevel+this.offsetY+this.gridDrawOffset.y),{
row:b,col:c,depth:this.tileLayout[b][c],
open:!0
}));
this.numberOfTiles++;
this.tileLayout[b+this.blockOffsets.ul.row][c+this.blockOffsets.ul.col]--;
this.tileLayout[b+this.blockOffsets.ur.row][c+this.blockOffsets.ur.col]--;
this.tileLayout[b+this.blockOffsets.br.row][c+this.blockOffsets.br.col]--;
this.tileLayout[b+this.blockOffsets.bl.row][c+this.blockOffsets.bl.col]--
}
},viewOnlyOpenTiles:function(){
for(var b=0;
b<this.listOfTiles.length;
b++)for(var c=0;
c<this.listOfTiles[b].length;
c++)this.listOfTiles[b][c].setOpen(!1);
this.updateOpenList()
},
viewAllTiles:function(){
for(var b=0;
b<this.listOfTiles.length;
b++)for(var c=0;
c<this.listOfTiles[b].length;
c++)this.listOfTiles[b][c].setOpen(!0)
},removeTile:function(b,c,d){
for(var e=0;
e<this.listOfTiles.length;
e++)for(var g=0;
g<this.listOfTiles[e].length;
g++)if(this.listOfTiles[e][g].grid.pos.row==b&&this.listOfTiles[e][g].grid.pos.col==c&&this.listOfTiles[e][g].grid.pos.depth==d){
this.listOfTiles[e].splice(g,1);
1>this.listOfTiles[e].length&&this.listOfTiles.splice(e,1);
return
}
},drawAllTiles:function(){
for(var b=
0;
b<this.listOfTiles.length;
b++)for(var c=0;
c<this.listOfTiles[b].length;
c++)this.listOfTiles[b][c].drawTileOnBg()
},getMaxLayoutLevel:function(b){
for(var c=0,d=0;
d<b.length;
d++)for(var e=0;
e<b[d].length;
e++)b[d][e]>c&&(c=b[d][e]);
return c
},getOpenTileAtPoint:function(b,c){
for(var d=null,e=0;
e<this.openTiles.length;
e++)b>this.openTiles[e].pos.x&&b<this.openTiles[e].pos.x+this.openTiles[e].size.x&&(c>this.openTiles[e].pos.y&&c<this.openTiles[e].pos.y+this.openTiles[e].size.y)&&(d=this.openTiles[e]);

return d
},findHighestDepthTile:function(b){
for(var c=0,d=0,e=0;
e<b.length;
e++)b[e].grid.pos.depth>c&&(c=b[e].grid.pos.depth,d=e);
return 0>=c?null:b[d]
},updateOpenList:function(){
for(this.matchTiles={
orange:[],blue:[],green:[]
};
0<this.openTiles.length;
)this.openTiles.pop();
for(var b=0;
b<this.listOfTiles.length;
b++)for(var c=0;
c<this.listOfTiles[b].length;
c++)this.checkIfTileIsOpen(this.listOfTiles[b][c])&&(this.listOfTiles[b][c].setOpen(!0),this.listOfTiles[b][c].isOrangeTile()?this.matchTiles.orange.push(this.listOfTiles[b][c]):
this.listOfTiles[b][c].isBlueTile()?this.matchTiles.blue.push(this.listOfTiles[b][c]):this.listOfTiles[b][c].isGreenTile()?this.matchTiles.green.push(this.listOfTiles[b][c]):(this.matchTiles["tile"+this.listOfTiles[b][c].tileId]||(this.matchTiles["tile"+this.listOfTiles[b][c].tileId]=[]),this.matchTiles["tile"+this.listOfTiles[b][c].tileId].push(this.listOfTiles[b][c])),this.openTiles.push(this.listOfTiles[b][c]))
},checkIfTileIsOpen:function(b){
if(this.checkAbove(b))return!1;
var c=this.getTilesLeft(b),
d=this.getTilesRight(b);
return c&&d?(c=this.checkTilesDepthToCandidate(b,c),b=this.checkTilesDepthToCandidate(b,d),c&&b?!1:!0):!0
},getTilesLeft:function(b){
var c=b.grid.pos.row-1,d=b.grid.pos.col-2,e=b.grid.pos.row+1,g=b.grid.pos.col-2;
b=this.getTilesAtGrid(b.grid.pos.row,b.grid.pos.col-2);
if(0<b.length)return b;
c=this.getTilesAtGrid(c,d);
e=this.getTilesAtGrid(e,g);
return c.concat(e)
},getTilesRight:function(b){
var c=b.grid.pos.row-1,d=b.grid.pos.col+2,e=b.grid.pos.row+1,g=b.grid.pos.col+2;
b=this.getTilesAtGrid(b.grid.pos.row,
b.grid.pos.col+2);
if(0<b.length)return b;
c=this.getTilesAtGrid(c,d);
e=this.getTilesAtGrid(e,g);
return c.concat(e)
},getTilesAtGrid:function(b,c){
for(var d=[],e=0;
e<this.listOfTiles.length;
e++)for(var g=0;
g<this.listOfTiles[e].length;
g++)this.listOfTiles[e][g].grid.pos.row==b&&this.listOfTiles[e][g].grid.pos.col==c&&d.push(this.listOfTiles[e][g]);
return d
},getTileAtGrid:function(b,c,d){
d-=1;
if(d<this.listOfTiles.length)for(var e=0;
e<this.listOfTiles[d].length;
e++){
if(this.listOfTiles[d][e].grid.pos.row==
b&&this.listOfTiles[d][e].grid.pos.col==c)return this.listOfTiles[d][e]
}else return null
},checkTilesDepthToCandidate:function(b,c){
for(var d=0;
d<c.length;
d++)if(c[d].grid.pos.depth>=b.grid.pos.depth)return!0;
return!1
},checkAbove:function(b){
var c=b.grid.pos.row-1,d=b.grid.pos.col,e=b.grid.pos.depth+1,g=b.grid.pos.row-1,l=b.grid.pos.col+1,u=b.grid.pos.depth+1,y=b.grid.pos.row,t=b.grid.pos.col-1,x=b.grid.pos.depth+1,s=b.grid.pos.row,j=b.grid.pos.col,m=b.grid.pos.depth+1,q=b.grid.pos.row,B=b.grid.pos.col+
1,O=b.grid.pos.depth+1,J=b.grid.pos.row+1,K=b.grid.pos.col-1,va=b.grid.pos.depth+1,E=b.grid.pos.row+1,Q=b.grid.pos.col,N=b.grid.pos.depth+1,ba=b.grid.pos.row+1,ca=b.grid.pos.col+1,ja=b.grid.pos.depth+1;
b=this.getTileAtGrid(b.grid.pos.row-1,b.grid.pos.col-1,b.grid.pos.depth+1);
c=this.getTileAtGrid(c,d,e);
g=this.getTileAtGrid(g,l,u);
y=this.getTileAtGrid(y,t,x);
s=this.getTileAtGrid(s,j,m);
q=this.getTileAtGrid(q,B,O);
J=this.getTileAtGrid(J,K,va);
E=this.getTileAtGrid(E,Q,N);
ba=this.getTileAtGrid(ba,ca,
ja);
return b||c||g||y||s||q||J||E||ba?!0:!1
},printGridTiles:function(){
for(var b=0;
b<this.tileLayout.length;
b++)10>b?console.log("row:"+b+" ;
",this.tileLayout[b][0],this.tileLayout[b][1],this.tileLayout[b][2],this.tileLayout[b][3],this.tileLayout[b][4],this.tileLayout[b][5],this.tileLayout[b][6],this.tileLayout[b][7],this.tileLayout[b][8],this.tileLayout[b][9],this.tileLayout[b][10],this.tileLayout[b][11],this.tileLayout[b][12],this.tileLayout[b][13],this.tileLayout[b][14],this.tileLayout[b][15],
this.tileLayout[b][16],this.tileLayout[b][17],this.tileLayout[b][18],this.tileLayout[b][19],this.tileLayout[b][20],this.tileLayout[b][21],this.tileLayout[b][22],this.tileLayout[b][23],this.tileLayout[b][24],this.tileLayout[b][25],this.tileLayout[b][26],this.tileLayout[b][27],this.tileLayout[b][28],this.tileLayout[b][29]):console.log("row:"+b+";
",this.tileLayout[b][0],this.tileLayout[b][1],this.tileLayout[b][2],this.tileLayout[b][3],this.tileLayout[b][4],this.tileLayout[b][5],this.tileLayout[b][6],
this.tileLayout[b][7],this.tileLayout[b][8],this.tileLayout[b][9],this.tileLayout[b][10],this.tileLayout[b][11],this.tileLayout[b][12],this.tileLayout[b][13],this.tileLayout[b][14],this.tileLayout[b][15],this.tileLayout[b][16],this.tileLayout[b][17],this.tileLayout[b][18],this.tileLayout[b][19],this.tileLayout[b][20],this.tileLayout[b][21],this.tileLayout[b][22],this.tileLayout[b][23],this.tileLayout[b][24],this.tileLayout[b][25],this.tileLayout[b][26],this.tileLayout[b][27],this.tileLayout[b][28],
this.tileLayout[b][29])
},pairifyTiles:function(){
for(var b=0,c=1,d=0;
d<this.listOfTiles.length;
d++)for(var e=0;
e<this.listOfTiles[d].length;
e++)this.listOfTiles[d][e].setSxSy(c),b++,1<b&&(b=0,c++,c>_TILESPRITES.numberOfTiles&&(c=1))
},shuffleTiles:function(b){
for(var c=0;
c<this.listOfTiles.length;
c++)for(var d=0;
d<this.listOfTiles[c].length;
d++){
var e=Math.floor(Math.random()*this.listOfTiles.length),g=Math.floor(Math.random()*this.listOfTiles[e].length),l=Math.floor(Math.random()*this.listOfTiles.length),
u=Math.floor(Math.random()*this.listOfTiles[l].length);
if(this.listOfTiles[e][g]&&this.listOfTiles[l][u]){
var y=this.listOfTiles[e][g].tileId;
this.listOfTiles[e][g].setSxSy(this.listOfTiles[l][u].tileId);
this.listOfTiles[l][u].setSxSy(y)
}
}b&&b()
},tweenSpecificTile:function(b,c,d,e){
this.controller.tweening=!0;
c==this.listOfTiles.length-1&&b==this.listOfTiles[this.listOfTiles.length-1].length-1?this.listOfTiles[c][b].tweenTo(this.listOfTiles[c][b].pos.x+d,this.listOfTiles[c][b].pos.y+e,this.tileTweenTime,
ig.Tween.Easing.Cubic.EaseOut,function(){
this.controller.updateMoves();
this.controller.flagToRedraw1Frame();
this.controller.tweening=!1;
this.controller.finishTweenIn=!0
}.bind(this)):this.listOfTiles[c][b].tweenTo(this.listOfTiles[c][b].pos.x+d,this.listOfTiles[c][b].pos.y+e,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseOut,function(){

}.bind(this))
},checkMatchListForMatches:function(){
for(var b in this.matchTiles)if(2<=this.matchTiles[b].length)return!0;
return!1
},getMatchTile:function(b){
for(var c in this.matchTiles)if(2<=
this.matchTiles[c].length)return this.matchTiles[c][b-1]
},checkUnsolvableCase:function(){
return 1>=this.openTiles.length?!0:!1
},resolveLastTile:function(){
for(var b=this.openTiles[0],c=0;
c<this.listOfTiles.length;
c++)for(var d=0;
d<this.listOfTiles[c].length;
d++)if((this.listOfTiles[c][d].grid.pos.row!=b.grid.pos.row||this.listOfTiles[c][d].grid.pos.col!=b.grid.pos.col||this.listOfTiles[c][d].grid.pos.depth!=b.grid.pos.depth)&&this.listOfTiles[c][d].tileId==b.tileId)var e=this.listOfTiles[c][d];
b&&
e&&(this.removeTile(b.grid.pos.row,b.grid.pos.col,b.grid.pos.depth),this.removeTile(e.grid.pos.row,e.grid.pos.col,e.grid.pos.depth),b.tweenTo(b.pos.x,b.pos.y-600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,b)),e.tweenTo(e.pos.x,e.pos.y+600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,e)),b.tweening=!0,e.tweening=!0,this.updateOpenList())
},getNumberOfMoves:function(){
var b=0,c;
for(c in this.matchTiles)2<=this.matchTiles[c].length&&
b++;
return b
}
})
});
ig.baked=!0;
ig.module("plugins.components.io-handler").defines(function(){
IoHandler=ig.Class.extend({
controller:null,init:function(b){
this.controller=b
},handleInput:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.powerups.time-increase").requires("game.entities.powerups.power-up").defines(function(){
EntityTimeIncrease=EntityPowerUp.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"timeIncreasePowerUp",clickScale:0.9,zIndex:250,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.addTimePowerUp[this.state].sw;
this.size.y=_UISPRITES.sprites.addTimePowerUp[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.addTimePowerUp[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.addTimePowerUp[this.state].sh
},
draw:function(){
this.parent();
this.drawButton();
this.drawTime()
},redirect:function(){
this.clickedOnce||(this.powerUpFn&&(this.powerUpFn(),this.tweenOut(this.tweenPos)),this.clickedOnce=!0)
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.addTimePowerUp[this.state].sx,_UISPRITES.sprites.addTimePowerUp[this.state].sy,_UISPRITES.sprites.addTimePowerUp[this.state].sw,_UISPRITES.sprites.addTimePowerUp[this.state].sh,this.pos.x-ig.editor.screen.x,
this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.addTimePowerUp[this.state].sx,_UISPRITES.sprites.addTimePowerUp[this.state].sy,_UISPRITES.sprites.addTimePowerUp[this.state].sw,_UISPRITES.sprites.addTimePowerUp[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.powerups.auto-complete").requires("game.entities.powerups.power-up").defines(function(){
EntityAutoComplete=EntityPowerUp.extend({
size:{
x:48,y:48
},state:0,newScale:{
x:1,y:1
},name:"autoCompletePowerUp",clickScale:0.9,zIndex:250,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.autoPowerUp[this.state].sw;
this.size.y=_UISPRITES.sprites.autoPowerUp[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.autoPowerUp[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.autoPowerUp[this.state].sh
},
draw:function(){
this.parent();
this.drawButton();
this.drawTime()
},redirect:function(){
this.clickedOnce||(this.powerUpFn&&(this.powerUpFn(),this.tweenOut(this.tweenPos)),this.clickedOnce=!0)
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.autoPowerUp[this.state].sx,_UISPRITES.sprites.autoPowerUp[this.state].sy,_UISPRITES.sprites.autoPowerUp[this.state].sw,_UISPRITES.sprites.autoPowerUp[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-
ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.autoPowerUp[this.state].sx,_UISPRITES.sprites.autoPowerUp[this.state].sy,_UISPRITES.sprites.autoPowerUp[this.state].sw,_UISPRITES.sprites.autoPowerUp[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("plugins.components.game.handlers.input-handler").requires("plugins.components.io-handler","game.entities.effects.sparkle","game.entities.powerups.time-increase","game.entities.powerups.auto-complete","game.entities.powerups.add-reset").defines(function(){
InputHandler=IoHandler.extend({
firstClickedTile:null,secondClickedTile:null,removeFlag:!1,state:1,states:{
firstClick:1,secondClick:2,remove:3
},tileTweenTime:1,clickEffects:[],numberedScore:1,powerups:[],startAuto:!1,currentPos:1,autoTimes:0,
powerUpList:[],score:100,spawnPowerUpAllowed:!1,init:function(b){
this.parent(b);
ig.game.autoplayMode&&(this.autoTimes=100)
},handleInput:function(){
this.parent();
if(0>=this.autoTimes)switch(this.score=100,this.spawnPowerUpAllowed=!0,this.state){
case this.states.firstClick:this.checkClickFirstTile();
break;
case this.states.secondClick:this.checkClickSecondTile();
break;
case this.states.remove:this.removeMatch(),this.controller.grid.checkMatchListForMatches()||(this.controller.state=this.controller.states.noPossibleMoves)
}else switch(this.spawnPowerUpAllowed=
!1,this.score=50,this.state){
case this.states.firstClick:this.getFirstClickTileAuto();
break;
case this.states.secondClick:this.getSecondClickTileAuto();
break;
case this.states.remove:this.removeMatch(),this.controller.grid.checkMatchListForMatches()||(this.controller.state=this.controller.states.noPossibleMoves),this.autoTimes--
}
},getFirstClickTileAuto:function(){
this.controller.flagToRedraw1Frame();
var b=this.getSolvableTile(1);
if(b&&(this.firstClickedTile=b))this.firstClickedTile.setClick(!0),this.state=
this.states.secondClick
},getSecondClickTileAuto:function(){
this.controller.flagToRedraw1Frame();
var b=this.getSolvableTile(2);
if(this.firstClickedTile)if(b){
if(this.secondClickedTile=b)this.secondClickedTile.setClick(!0),this.state=this.states.remove,this.removeFlag=!0
}else this.firstClickedTile.setClick(!1),this.firstClickedTile=null,this.state=this.states.firstClick
},checkClickFirstTile:function(){
if(ig.input.pressed("click")){
this.controller.flagToRedraw1Frame();
var b=this.getClickedTile();
if(b&&
(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.match),this.firstClickedTile=b))this.firstClickedTile.setClick(!0),this.state=this.states.secondClick
}
},checkClickSecondTile:function(){
if(ig.input.pressed("click")){
this.controller.flagToRedraw1Frame();
var b=this.getClickedTile();
if(this.firstClickedTile&&b)if(this.firstClickedTile===b)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.match);
else if(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.match),this.secondClickedTile=b)this.secondClickedTile.setClick(!0),
this.state=this.states.remove,this.removeFlag=!0
}
},removeMatch:function(){
this.secondClickedTile&&(this.controller.flagToRedraw1Frame(),this.checkMatched(this.firstClickedTile,this.secondClickedTile)?(this.controller.grid.removeTile(this.firstClickedTile.grid.pos.row,this.firstClickedTile.grid.pos.col,this.firstClickedTile.grid.pos.depth),this.controller.grid.removeTile(this.secondClickedTile.grid.pos.row,this.secondClickedTile.grid.pos.col,this.secondClickedTile.grid.pos.depth),this.firstClickedTile.pos.y>=
this.secondClickedTile.pos.y?(this.firstClickedTile.tweenTo(this.firstClickedTile.pos.x,this.firstClickedTile.pos.y+600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,this.firstClickedTile)),this.secondClickedTile.tweenTo(this.secondClickedTile.pos.x,this.secondClickedTile.pos.y-600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,this.secondClickedTile))):(this.firstClickedTile.tweenTo(this.firstClickedTile.pos.x,this.firstClickedTile.pos.y-
600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,this.firstClickedTile)),this.secondClickedTile.tweenTo(this.secondClickedTile.pos.x,this.secondClickedTile.pos.y+600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,this.secondClickedTile))),this.firstClickedTile.setClick(!1),this.secondClickedTile.setClick(!1),ig.game.spawnEntity(EntitySparkle,this.firstClickedTile.pos.x,this.firstClickedTile.pos.y),ig.game.spawnEntity(EntitySparkle,
this.secondClickedTile.pos.x,this.secondClickedTile.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.ding),this.firstClickedTile.tweening=!0,this.secondClickedTile.tweening=!0,this.secondClickedTile=this.firstClickedTile=null,this.state=this.states.firstClick,this.controller.grid.updateOpenList(),this.controller.updateMoves(),this.controller.addScore(this.score),this.spawnPowerUpAllowed&&(1<this.numberedScore&&(this.spawnPowerUp(),this.numberedScore=0),this.numberedScore++)):(this.firstClickedTile.setClick(!1),
this.firstClickedTile=this.secondClickedTile,this.state=this.states.secondClick))
},getClickedTile:function(){
var b=getCurrentMousePos();
return this.controller.grid.getOpenTileAtPoint(b.x,b.y)
},getSolvableTile:function(b){
getCurrentMousePos();
return this.controller.grid.getMatchTile(b)
},checkMatched:function(b,c){
return b.tileId==c.tileId?!0:b.isGreenTile()&&c.isGreenTile()?!0:b.isBlueTile()&&c.isBlueTile()?!0:b.isOrangeTile()&&c.isOrangeTile()?!0:!1
},getPowerUpPos:function(){
var b=null;
switch(this.currentPos){
case 1:b=
{
x1:-80,y1:70,x2:10,y2:70
};
break;
case 2:b={
x1:660,y1:70,x2:550,y2:70
};
break;
case 3:b={
x1:660,y1:280,x2:550,y2:280
};
break;
case 4:b={
x1:-80,y1:280,x2:10,y2:280
}
}this.currentPos++;
4<this.currentPos&&(this.currentPos=1);
return b
},handleAutoComplete:function(){
this.autoTimes++
},handleAddReset:function(){
this.controller.addReset()
},handleTimeIncrease:function(){
this.controller.addTime(5)
},spawnPowerUp:function(){
var b=this.getPowerUpPos(),c=Math.floor(2*Math.random())+1;
2<ig.game.resetsAvailable&&(c=Math.floor(2*
Math.random())+1);
switch(c){
case 1:b=ig.game.spawnEntity(EntityTimeIncrease,b.x1,b.y1,{
tweenTo:b
});
b.setPowerUpFn(function(){
this.handleTimeIncrease()
}.bind(this,b));
this.powerUpList.push(b);
break;
case 2:b=ig.game.spawnEntity(EntityAutoComplete,b.x1,b.y1,{
tweenTo:b
});
b.setPowerUpFn(function(){
this.handleAutoComplete();
this.resetClicks()
}.bind(this));
this.powerUpList.push(b);
break;
case 3:b=ig.game.spawnEntity(EntityAddReset,b.x1,b.y1,{
tweenTo:b
}),b.setPowerUpFn(function(){
this.handleAddReset()
}.bind(this)),
this.powerUpList.push(b)
}ig.game.sortEntitiesDeferred()
},killAllPowerUps:function(){
for(;
0<this.powerUpList.length;
)this.powerUpList.pop().kill()
},resetClicks:function(){
this.firstClickedTile&&(this.firstClickedTile.setClick(!1),this.firstClickedTile=null);
this.secondClickedTile&&(this.secondClickedTile.setClick(!1),this.secondClickedTile=null);
this.state=this.states.firstClick
},pausePowerUpTimer:function(){
for(var b=0;
b<this.powerUpList.length;
b++)this.powerUpList[b].pauseTimer()
},unpausePowerUpTimer:function(){
for(var b=
0;
b<this.powerUpList.length;
b++)this.powerUpList[b].unpauseTimer()
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.level-select-ingame").requires("plugins.components.screen","game.entities.buttons.level-button").defines(function(){
EntityLevelSelectIngame=EntityScreen.extend({
size:{
x:48,y:48
},controller:null,state:0,zIndex:200,starOffsetPos:{
x1:32,x2:119,x3:207,y:5
},maxRow:6,maxCol:2,levelButtons:[],levelButtonsPosition:[[{
x:0,y:0
},{
x:0,y:0
}],[{
x:0,y:0
},{
x:0,y:0
}],[{
x:0,y:0
},{
x:0,y:0
}],[{
x:0,y:0
},{
x:0,y:0
}],[{
x:0,y:0
},{
x:0,y:0
}],[{
x:0,y:0
},{
x:0,y:0
}]],levelButtonsOffset:{
spacingX:45,
spacingY:50,x:20,y:50
},init:function(b,c,d){
this.parent(b,c,d);
d.controller&&(this.controller=d.controller);
this.size.x=_UISPRITES.sprites.levelSelectBoard[this.state].sw;
this.size.y=_UISPRITES.sprites.levelSelectBoard[this.state].sh;
this.defineLevelButtons()
},update:function(){
this.parent();
this.updateLevelButtonsPosition()
},draw:function(){
this.parent()
},drawStarsFeature:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,
_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x1,this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh);
b.drawImage(this.uisprites.data,_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x2,this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh);

b.drawImage(this.uisprites.data,_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x3,this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh)
},defineLevelButtons:function(){
var b=1;
this.levelButtons=[];
for(var c=0;
c<this.maxRow;
c++){
this.levelButtons.push([]);
for(var d=0;
d<this.maxCol;
d++)this.levelButtonsPosition[c][d]=
{
x:this.pos.x+this.levelButtonsOffset.x+this.levelButtonsOffset.spacingX*d,y:this.pos.y+this.levelButtonsOffset.y+this.levelButtonsOffset.spacingY*c
},this.levelButtons[c].push(ig.game.spawnEntity(EntityLevelButton,this.levelButtonsPosition[c][d].x,this.levelButtonsPosition[c][d].y,{
level:b
})),this.levelButtons[c][d].redirect=function(b){
b.completeLevel||(ig.game.level=b.levelNumber,this.disableLevelButtons(),this.controller.fadeScreen.startFadeOutTimer())
}.bind(this,this.levelButtons[c][d]),b++
}
},
setLevelButtonDone:function(b){
for(var c=1,d=0;
d<this.maxRow;
d++)for(var e=0;
e<this.maxCol;
e++)c==b&&(this.levelButtons[d][e].setDone(),c++)
},updateLevelButtonsPosition:function(){
for(var b=0;
b<this.maxRow;
b++)for(var c=0;
c<this.maxCol;
c++){
this.levelButtonsPosition[b][c]={
x:this.pos.x+this.levelButtonsOffset.x+this.levelButtonsOffset.spacingX*c,y:this.pos.y+this.levelButtonsOffset.y+this.levelButtonsOffset.spacingY*b
};
var d=this.levelButtonsPosition[b][c].y;
this.levelButtons[b][c].pos.x=this.levelButtonsPosition[b][c].x;

this.levelButtons[b][c].pos.y=d
}
},disableLevelButtons:function(){
for(var b=0;
b<this.maxRow;
b++)for(var c=0;
c<this.maxCol;
c++)this.levelButtons[b][c].disableButton()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.replay-button").requires("plugins.components.button").defines(function(){
EntityReplayButton=EntityButton.extend({
size:{
x:48,y:48
},newScale:{
x:1,y:1
},name:"replayButton",clickScale:0.9,state:0,zIndex:250,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.replayButton[this.state].sw;
this.size.y=_UISPRITES.sprites.replayButton[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.replayButton[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.replayButton[this.state].sh
},
draw:function(){
this.parent();
this.drawButton()
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.replayButton[this.state].sx,_UISPRITES.sprites.replayButton[this.state].sy,_UISPRITES.sprites.replayButton[this.state].sw,_UISPRITES.sprites.replayButton[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.replayButton[this.state].sx,_UISPRITES.sprites.replayButton[this.state].sy,
_UISPRITES.sprites.replayButton[this.state].sw,_UISPRITES.sprites.replayButton[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.okay-button").requires("plugins.components.button").defines(function(){
EntityOkayButton=EntityButton.extend({
size:{
x:48,y:48
},newScale:{
x:1,y:1
},name:"okButton",clickScale:0.9,state:0,zIndex:550,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=_UISPRITES.sprites.okButton[this.state].sw;
this.size.y=_UISPRITES.sprites.okButton[this.state].sh;
this.oriSize.x=_UISPRITES.sprites.okButton[this.state].sw;
this.oriSize.y=_UISPRITES.sprites.okButton[this.state].sh
},draw:function(){
this.parent();

this.drawButton()
},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.okButton[this.state].sx,_UISPRITES.sprites.okButton[this.state].sy,_UISPRITES.sprites.okButton[this.state].sw,_UISPRITES.sprites.okButton[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.okButton[this.state].sx,_UISPRITES.sprites.okButton[this.state].sy,_UISPRITES.sprites.okButton[this.state].sw,
_UISPRITES.sprites.okButton[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.level-fail").requires("plugins.components.screen","game.entities.buttons.replay-button","game.entities.buttons.okay-button","game.entities.buttons.return-menu-button").defines(function(){
EntityLevelFail=EntityScreen.extend({
size:{
x:48,y:48
},controller:null,state:0,zIndex:200,starOffsetPos:{
x1:32,x2:119,x3:207,y:5
},replayButton:null,okayButton:null,returnMenuButton:null,buttonOffset:{
x1:70,x2:208,x3:188,y:180
},init:function(b,c,d){
this.parent(b,c,d);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fail);

this.size.x=_UISPRITES.sprites.levelSelectBoard[this.state].sw;
this.size.y=_UISPRITES.sprites.levelSelectBoard[this.state].sh;
d.score&&(this.score=d.score);
d.level&&(this.level=d.level);
null==this.replayButton&&(this.replayButton=ig.game.spawnEntity(EntityReplayButton,b,c));
null==this.returnMenuButton&&(this.returnMenuButton=ig.game.spawnEntity(EntityReturnMenuButton,b,c));
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.returnMenuButton.pos.x!=this.pos.x+this.buttonOffset.x1&&
(this.returnMenuButton.pos.x=this.pos.x+this.buttonOffset.x1);
this.returnMenuButton.pos.y!=this.pos.y+this.buttonOffset.y&&(this.returnMenuButton.pos.y=this.pos.y+this.buttonOffset.y);
this.replayButton.pos.x!=this.pos.x+this.buttonOffset.x3&&(this.replayButton.pos.x=this.pos.x+this.buttonOffset.x3);
this.replayButton.pos.y!=this.pos.y+this.buttonOffset.y&&(this.replayButton.pos.y=this.pos.y+this.buttonOffset.y)
},draw:function(){
this.parent();
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,
_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,_UISPRITES.sprites.levelSelectBoard[this.state].sw,_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):(b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,_UISPRITES.sprites.levelSelectBoard[this.state].sw,_UISPRITES.sprites.levelSelectBoard[this.state].sh,
this.pos.x,this.pos.y,this.size.x,this.size.y),b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelFail[this.state].sx,_UISPRITES.sprites.levelFail[this.state].sy,_UISPRITES.sprites.levelFail[this.state].sw,_UISPRITES.sprites.levelFail[this.state].sh,this.pos.x+60,this.pos.y+40,_UISPRITES.sprites.levelFail[this.state].sw,_UISPRITES.sprites.levelFail[this.state].sh))
},setReplayButtonRedirect:function(b){
this.replayButton&&(this.replayButton.redirect=b)
},setOkayButtonRedirect:function(b){
this.okayButton&&
(this.okayButton.redirect=b)
},setReturnMenuButtonRedirect:function(b){
this.returnMenuButton&&(this.returnMenuButton.redirect=b)
},disableButtons:function(){
this.replayButton.disableButton();
this.returnMenuButton.disableButton()
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.level-complete").requires("plugins.components.screen","game.entities.buttons.replay-button","game.entities.buttons.okay-button","game.entities.buttons.return-menu-button").defines(function(){
EntityLevelComplete=EntityScreen.extend({
size:{
x:48,y:48
},controller:null,state:0,zIndex:200,starOffsetPos:{
x1:32,x2:119,x3:207,y:5
},score:0,highscore:0,replayButton:null,okayButton:null,returnMenuButton:null,buttonOffset:{
x1:40,x2:135,x3:230,y:180
},init:function(b,c,d){
this.parent(b,
c,d);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.success);
this.size.x=_UISPRITES.sprites.levelSelectBoard[this.state].sw;
this.size.y=_UISPRITES.sprites.levelSelectBoard[this.state].sh;
d.score&&(this.score=d.score);
d.level&&(this.level=d.level);
null==this.okayButton&&(this.okayButton=ig.game.spawnEntity(EntityOkayButton,b,c));
null==this.returnMenuButton&&(this.returnMenuButton=ig.game.spawnEntity(EntityReturnMenuButton,b,c));
null==this.replayButton&&(this.replayButton=ig.game.spawnEntity(EntityReplayButton,
b,c));
this.supports_local_storage()?(b=""+this.GAMEKEY+this.level,this.highscore=ig.game.storage.isSet(b)?ig.game.storage.get(b):0):this.highscore=0;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.returnMenuButton&&(this.returnMenuButton.pos.x!=this.pos.x+this.buttonOffset.x1&&(this.returnMenuButton.pos.x=this.pos.x+this.buttonOffset.x1),this.returnMenuButton.pos.y!=this.pos.y+this.buttonOffset.y&&(this.returnMenuButton.pos.y=this.pos.y+this.buttonOffset.y));
this.okayButton&&
(this.okayButton.pos.x!=this.pos.x+this.buttonOffset.x2&&(this.okayButton.pos.x=this.pos.x+this.buttonOffset.x2),this.okayButton.pos.y!=this.pos.y+this.buttonOffset.y&&(this.okayButton.pos.y=this.pos.y+this.buttonOffset.y));
this.replayButton&&(this.replayButton.pos.x!=this.pos.x+this.buttonOffset.x3&&(this.replayButton.pos.x=this.pos.x+this.buttonOffset.x3),this.replayButton.pos.y!=this.pos.y+this.buttonOffset.y&&(this.replayButton.pos.y=this.pos.y+this.buttonOffset.y))
},draw:function(){
this.parent();

var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,_UISPRITES.sprites.levelSelectBoard[this.state].sw,_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):(b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,_UISPRITES.sprites.levelSelectBoard[this.state].sw,
_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y),this.drawStarsFeature(b),b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelComplete[this.state].sx,_UISPRITES.sprites.levelComplete[this.state].sy,_UISPRITES.sprites.levelComplete[this.state].sw,_UISPRITES.sprites.levelComplete[this.state].sh,this.pos.x+80,this.pos.y+40,_UISPRITES.sprites.levelComplete[this.state].sw,_UISPRITES.sprites.levelComplete[this.state].sh),b.drawImage(this.uisprites.data,
_UISPRITES.sprites.borderScore[this.state].sx,_UISPRITES.sprites.borderScore[this.state].sy,_UISPRITES.sprites.borderScore[this.state].sw,_UISPRITES.sprites.borderScore[this.state].sh,this.pos.x+50,this.pos.y+100,_UISPRITES.sprites.borderScore[this.state].sw,_UISPRITES.sprites.borderScore[this.state].sh),b.font="22px VNI-pari",b.fillStyle=_COLORS.musicSound,b.textBaseline="alphabetic",b.fillText("Score",this.pos.x+60,this.pos.y+125),b.font="22px Arial",b.fillText(":",this.pos.x+175,this.pos.y+125),
b.font="22px VNI-pari",b.textAlign="right",b.fillText(this.score,this.pos.x+230,this.pos.y+125),b.textBaseline="alphabetic",b.textAlign="left",b.drawImage(this.uisprites.data,_UISPRITES.sprites.borderScore[this.state].sx,_UISPRITES.sprites.borderScore[this.state].sy,_UISPRITES.sprites.borderScore[this.state].sw,_UISPRITES.sprites.borderScore[this.state].sh,this.pos.x+50,this.pos.y+140,_UISPRITES.sprites.borderScore[this.state].sw,_UISPRITES.sprites.borderScore[this.state].sh),b.font="22px VNI-pari",
b.fillStyle=_COLORS.musicSound,b.textBaseline="alphabetic",b.fillText("High Score",this.pos.x+60,this.pos.y+165),b.font="22px Arial",b.fillText(":",this.pos.x+175,this.pos.y+165),b.font="22px VNI-pari",b.textAlign="right",b.fillText(this.highscore,this.pos.x+230,this.pos.y+165),b.textBaseline="alphabetic",b.textAlign="left")
},drawStarsFeature:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,
_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x1,this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh);
b.drawImage(this.uisprites.data,_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x2,this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh);

b.drawImage(this.uisprites.data,_UISPRITES.sprites.star[this.state].sx,_UISPRITES.sprites.star[this.state].sy,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh,this.pos.x+this.starOffsetPos.x3,this.pos.y+this.starOffsetPos.y,_UISPRITES.sprites.star[this.state].sw,_UISPRITES.sprites.star[this.state].sh)
},setReplayButtonRedirect:function(b){
this.replayButton&&(this.replayButton.redirect=b)
},setOkayButtonRedirect:function(b){
this.okayButton&&(this.okayButton.redirect=b)
},
setReturnMenuButtonRedirect:function(b){
this.returnMenuButton&&(this.returnMenuButton.redirect=b)
},disableButtons:function(){
this.replayButton.disableButton();
this.okayButton.disableButton();
this.returnMenuButton.disableButton()
}
})
});
ig.baked=!0;

ig.module("game.entities.hud.time-over").requires("plugins.components.in-game").defines(function(){
EntityTimeOver=EntityInGame.extend({
size:{
x:48,y:48
},zIndex:250,state:0,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.uisprites.data,_UISPRITES.sprites.timeUp[this.state].sx,_UISPRITES.sprites.timeUp[this.state].sy,_UISPRITES.sprites.timeUp[this.state].sw,_UISPRITES.sprites.timeUp[this.state].sh,this.pos.x,this.pos.y,_UISPRITES.sprites.timeUp[this.state].sw,
_UISPRITES.sprites.timeUp[this.state].sh)
}
})
});
ig.baked=!0;

ig.module("game.entities.hud.no-possible-moves").requires("plugins.components.in-game").defines(function(){
EntityNoPossibleMoves=EntityInGame.extend({
size:{
x:48,y:48
},zIndex:250,state:0,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.uisprites.data,_UISPRITES.sprites.noPossibleMoves[this.state].sx,_UISPRITES.sprites.noPossibleMoves[this.state].sy,_UISPRITES.sprites.noPossibleMoves[this.state].sw,_UISPRITES.sprites.noPossibleMoves[this.state].sh,
this.pos.x,this.pos.y,_UISPRITES.sprites.noPossibleMoves[this.state].sw,_UISPRITES.sprites.noPossibleMoves[this.state].sh)
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.game-controller").requires("plugins.components.screen","game.entities.controller.gui-controller","plugins.components.game.systems.data.grid","plugins.components.game.handlers.input-handler","game.entities.controller.level-select-ingame","game.entities.hud.cursor","game.entities.controller.options-controller","game.entities.controller.level-fail","game.entities.controller.level-complete","game.entities.hud.time-over","game.entities.hud.no-possible-moves","game.entities.effects.sparkle").defines(function(){
EntityGameController=
EntityScreen.extend({
size:{
x:48,y:48
},zIndex:10,name:"gameController",fadeScreen:null,state:1,tweenInTileState:2,reshuffleTileState:5,states:{
start:1,run:2,win:3,reshuffle:4,tweenTileOut:5,tweenTileIn:6,solve:7,idle:8,timeOver:9,settings:10,lose:11,noPossibleMoves:12
},grid:null,inputHandler:null,guiController:null,bgImage:new ig.Image("media/graphics/sprites/game-bg.jpg"),levelSelectInGamePos:{
x:540,y:-40
},tweenInTimer:new ig.Timer,tweenInTime:0.05,currentTileLevel:0,currentTileNumber:0,idleTimer:new ig.Timer,
reshuffleCases:0,flagRedraw:!1,tweening:!1,tweenDistance:{
x:0,y:600
},finishTweenIn:!1,hintOn:!1,levelSuccess:null,levelFail:null,optionsControl:null,timeOverEnt:null,noPossibleMovesEnt:null,settingsEnt:null,particleTimer:null,maxParticles:20,particleList:[],count:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.defineFadeController(),this.defineInputHandler(),this.fadeScreen.fadeInCallback=function(){
this.guiController=ig.game.spawnEntity(EntityGuiController,0,-50,{
level:ig.game.level,
inputHandler:this.inputHandler
});
this.updateMoves();
this.guiController.tween({
pos:{
y:0
}
},1,{
onComplete:function(){
this.guiController.setResetRedirect(function(){
if(this.state==this.states.run&&this.finishTweenIn&&0<this.guiController.getResetsAvailable()||this.state==this.states.noPossibleMoves&&0<this.guiController.getResetsAvailable())this.noPossibleMovesEnt&&(this.noPossibleMovesEnt.kill(),this.noPossibleMovesEnt=null),this.state=this.states.reshuffle,this.guiController.deductResetsAvailable()
}.bind(this));

this.guiController.setSettingRedirect(function(){
this.state=this.states.settings
}.bind(this))
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.defineCursor()
}.bind(this))
},ready:function(){
this.defineGrid(ig.game.level);
this.grid.viewOnlyOpenTiles()
},update:function(){
this.parent();
switch(this.state){
case this.states.start:this.grid&&(this.grid.checkMatchListForMatches()?(this.reshuffleCases=0,this.state=this.states.tweenTileIn):(this.grid.shuffleTiles(),this.grid.updateOpenList(),
this.reshuffleCases++));
break;
case this.states.idle:this.flagToRedraw1Frame();
this.idleTimer&&1<this.idleTimer.delta()&&(this.state=this.states.tweenTileIn);
break;
case this.states.run:this.tweening?this.flagToRedraw1Frame():(this.guiController.buttonsDisable&&this.guiController.enableButtons(),this.inputHandler.handleInput(),this.updateTimer());
if(this.checkTimeOver()||this.checkWinCondition()||this.checkUnsolvableCondition())return;
break;
case this.states.win:this.gameWin();
break;
case this.states.reshuffle:this.gameReshuffle();

break;
case this.states.tweenTileOut:this.flagToRedraw1Frame();
if(this.checkFinishTween()){
this.grid.shuffleTiles();
this.grid.updateOpenList();
this.grid.checkMatchListForMatches()?(this.reshuffleCases=0,this.state=this.states.idle,this.resetTileCount(),this.idleTimer.reset()):(this.grid.shuffleTiles(),this.grid.updateOpenList(),this.reshuffleCases++);
return
}this.tweenInTimer&&this.tweenInTimer.delta()>this.tweenInTime&&(this.tweenTiles(this.tweenDistance.x,-this.tweenDistance.y),this.tweenInTimer.reset());

break;
case this.states.tweenTileIn:this.flagToRedraw1Frame();
if(this.checkFinishTween()){
this.resetTileCount();
this.state=this.tweenInTileState;
this.finishTweenIn=!1;
return
}this.tweenInTimer&&this.tweenInTimer.delta()>this.tweenInTime&&(this.tweenTiles(this.tweenDistance.x,this.tweenDistance.y),this.tweenInTimer.reset());
break;
case this.states.solve:this.automaticSolve();
this.checkWinCondition();
break;
case this.states.timeOver:this.timeOver();
break;
case this.states.settings:this.tweenInSettings();

break;
case this.states.noPossibleMoves:this.noPossibleMoves();
break;
case this.states.lose:this.gameLose()
}this.flagRedraw&&(this.redrawGrid(),this.flagRedraw=!1)
},draw:function(){
this.parent();
ig.system.context.clearRect(0,0,ig.system.realWidth,ig.system.realHeight)
},updateTimer:function(){
this.guiController&&this.guiController.updateTimer()
},checkTimeOver:function(){
return this.guiController&&this.guiController.checkTimeOver()?(this.state=this.states.timeOver,!0):!1
},tweenTile:function(b,c){
this.grid.listOfTiles[this.currentTileLevel]&&
(this.currentTileNumber>this.grid.listOfTiles[this.currentTileLevel].length-1?(this.currentTileNumber=0,this.currentTileLevel++):(this.grid.tweenSpecificTile(this.currentTileNumber,this.currentTileLevel,b,c),this.currentTileNumber++))
},checkFinishTween:function(){
return this.currentTileLevel>this.grid.listOfTiles.length-1?!0:!1
},defineInputHandler:function(){
this.inputHandler=new InputHandler(this)
},defineGrid:function(b){
this.grid=new Grid(this.pos.x,this.pos.y-this.tweenDistance.y,b,this);
this.grid.createTiles();

this.grid.pairifyTiles();
this.grid.shuffleTiles();
this.grid.updateOpenList()
},drawBg:function(){
ig.system.bgcontext.drawImage(this.bgImage.data,0,0,ig.system.realWidth,ig.system.realHeight,this.pos.x,this.pos.y,ig.system.realWidth,ig.system.realHeight)
},redrawGrid:function(){
ig.system.bgcontext.clearRect(0,0,ig.system.realWidth,ig.system.realHeight);
this.drawBg();
this.grid.drawAllTiles()
},gameWin:function(){
null==this.levelSuccess&&(this.inputHandler.killAllPowerUps(),this.guiController.saveScore(this.guiController.score,
this.guiController.level),this.guiController.disableButtons(),this.flagToRedraw1Frame(),this.levelSuccess=ig.game.spawnEntity(EntityLevelComplete,-600,100,{
score:this.guiController.score,level:this.guiController.level
}),this.levelSuccess.setReturnMenuButtonRedirect(function(){
this.levelSuccess.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelMenu)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelSuccess.setOkayButtonRedirect(function(){
ig.game.level++;

12<ig.game.level&&(ig.game.level=12);
this.levelSuccess.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelGame)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelSuccess.setReplayButtonRedirect(function(){
this.levelSuccess.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelGame)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelSuccess.tween({
pos:{
x:140
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},
gameLose:function(){
null==this.levelFail&&(this.inputHandler.killAllPowerUps(),this.guiController.disableButtons(),this.flagToRedraw1Frame(),this.levelFail=ig.game.spawnEntity(EntityLevelFail,-600,100),this.levelFail.setReturnMenuButtonRedirect(function(){
this.levelFail.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelMenu)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelFail.setReplayButtonRedirect(function(){
this.levelFail.disableButtons();
this.fadeScreen.fadeOutCallback=
function(){
ig.game.director.jumpTo(LevelGame)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelFail.tween({
pos:{
x:140
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},gameReshuffle:function(){
this.reshuffleTiles()
},reshuffleTiles:function(){
this.guiController&&this.guiController.disableButtons();
this.state=this.reshuffleTileState;
this.reshuffleTileState=this.states.tweenTileOut
},resetTileCount:function(){
this.currentTileLevel=this.currentTileNumber=
0
},flagToRedraw1Frame:function(){
this.pauseTimer();
this.flagRedraw=!0
},checkUnsolvableCondition:function(){
return this.grid.checkUnsolvableCase()?(this.state=this.states.solve,!0):!1
},checkWinCondition:function(){
return 0>=this.grid.listOfTiles.length?(this.state=this.states.win,!0):!1
},automaticSolve:function(){
this.grid.resolveLastTile();
this.state=this.states.run
},tweenTiles:function(b,c){
this.tweenTile(b,c);
this.tweenTile(b,c);
this.tweenTile(b,c);
this.tweenTile(b,c)
},defineCursor:function(){
ig.game.spawnEntity(EntityCursor,
0,0)
},pauseTimer:function(){
this.guiController&&this.guiController.pauseTimer()
},unpauseTimer:function(){
this.guiController&&this.guiController.unpauseTimer()
},setMaxTime:function(b){
this.guiController&&this.guiController.setMaxTime(b)
},addScore:function(b){
this.guiController&&this.guiController.updateScore(b)
},updateMoves:function(){
this.guiController&&this.guiController.updateMoves(this.grid.getNumberOfMoves())
},addTime:function(b){
this.guiController&&this.guiController.addTime(b)
},addReset:function(){
this.guiController&&
this.guiController.addResetsAvailable()
},timeOver:function(){
null==this.timeOverEnt&&(this.pauseTimer(),this.timeOverEnt=ig.game.spawnEntity(EntityTimeOver,110,-600),this.timeOverEnt.tween({
pos:{
y:150
}
},1.5,{
onComplete:function(){
this.timeOverEnt.tween({
pos:{
y:480
}
},0.5,{
onComplete:function(){
this.state=this.states.lose;
this.timeOverEnt.kill();
this.timeOverEnt=null
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},noPossibleMoves:function(){
0<
ig.game.resetsAvailable&&(this.particleTimer&&0.8<this.particleTimer.delta()&&(this.particleList.length<this.maxParticles&&this.particleList.push(ig.game.spawnEntity(EntitySparkle,Math.floor(this.guiController.resetButton.pos.x+this.guiController.resetButton.size.x/2),this.guiController.resetButton.pos.y)),this.particleTimer.reset()),this.count>=this.particleList.length?this.count=0:this.particleList[this.count].toBeRemoved&&this.particleList.splice(this.count,1),this.count++);
null==this.noPossibleMovesEnt&&
(this.particleTimer=new ig.Timer,this.guiController.disableButtons(),this.pauseTimer(),this.noPossibleMovesEnt=ig.game.spawnEntity(EntityNoPossibleMoves,110,-600),this.noPossibleMovesEnt.tween({
pos:{
y:150
}
},1.5,{
onComplete:function(){
this.noPossibleMovesEnt.tween({
pos:{
y:480
}
},0.5,{
onComplete:function(){
0<this.guiController.getResetsAvailable()?(this.guiController.enableButtons(),this.guiController.resetButton.redirect()):(this.noPossibleMovesEnt.kill(),this.noPossibleMovesEnt=null,this.state=this.states.lose)
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},tweenInSettings:function(){
null==this.settingsEnt&&(this.guiController.disableButtons(),this.pauseTimer(),this.settingsEnt=ig.game.spawnEntity(EntityOptionsController,-600,100),this.settingsEnt.setReturnMenuButtonRedirect(function(){
this.settingsEnt.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelMenu)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),
this.settingsEnt.setOkayButtonRedirect(function(){
this.settingsEnt.tween({
pos:{
x:640
}
},0.5,{
onComplete:function(){
this.settingsEnt.kill();
this.settingsEnt=null;
this.guiController.enableButtons();
this.state=this.states.run
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this)),this.settingsEnt.tween({
pos:{
x:140
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.controller.game-controller").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("plugins.components.game.handlers.tutorial-input-handler").requires("plugins.components.io-handler","game.entities.effects.sparkle","game.entities.powerups.time-increase","game.entities.powerups.auto-complete","game.entities.powerups.add-reset").defines(function(){
TutorialInputHandler=IoHandler.extend({
firstClickedTile:null,secondClickedTile:null,removeFlag:!1,state:1,states:{
firstClick:1,secondClick:2,remove:3
},tileTweenTime:1,clickEffects:[],numberedScore:1,powerups:[],startAuto:!1,currentPos:1,
autoTimes:0,powerUpList:[],score:100,spawnPowerUpAllowed:!1,randomPowerUp:1,particleTimer:null,particleList:[],count:0,maxParticles:20,init:function(b){
this.parent(b);
this.particleTimer=new ig.Timer
},handleInput:function(){
this.parent();
if(this.particleTimer&&0.8<this.particleTimer.delta()){
if(this.particleList.length<this.maxParticles)for(var b=0;
b<this.powerUpList.length;
b++)this.particleList.push(ig.game.spawnEntity(EntitySparkle,this.powerUpList[b].pos.x,this.powerUpList[b].pos.y));
this.particleTimer.reset()
}this.count>=
this.particleList.length?this.count=0:this.particleList[this.count].toBeRemoved&&this.particleList.splice(this.count,1);
this.count++;
if(0>=this.autoTimes)switch(this.score=100,this.spawnPowerUpAllowed=!0,this.state){
case this.states.firstClick:this.checkClickFirstTile();
break;
case this.states.secondClick:this.checkClickSecondTile();
break;
case this.states.remove:this.removeMatch(),this.controller.grid.checkMatchListForMatches()||(this.controller.state=this.controller.states.noPossibleMoves)
}else switch(this.spawnPowerUpAllowed=
!1,this.score=50,this.state){
case this.states.firstClick:this.getFirstClickTileAuto();
break;
case this.states.secondClick:this.getSecondClickTileAuto();
break;
case this.states.remove:this.removeMatch(),this.controller.grid.checkMatchListForMatches()||(this.controller.state=this.controller.states.noPossibleMoves),this.autoTimes--
}
},getFirstClickTileAuto:function(){
this.controller.flagToRedraw1Frame();
var b=this.getSolvableTile(1);
if(b&&(this.firstClickedTile=b))this.firstClickedTile.setClick(!0),this.state=
this.states.secondClick
},getSecondClickTileAuto:function(){
this.controller.flagToRedraw1Frame();
var b=this.getSolvableTile(2);
if(this.firstClickedTile)if(b){
if(this.secondClickedTile=b)this.secondClickedTile.setClick(!0),this.state=this.states.remove,this.removeFlag=!0
}else this.firstClickedTile.setClick(!1),this.firstClickedTile=null,this.state=this.states.firstClick
},checkClickFirstTile:function(){
if(ig.input.pressed("click")){
this.controller.flagToRedraw1Frame();
var b=this.getClickedTile();
if(b&&
(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.match),this.firstClickedTile=b))this.firstClickedTile.setClick(!0),this.state=this.states.secondClick
}
},checkClickSecondTile:function(){
if(ig.input.pressed("click")){
this.controller.flagToRedraw1Frame();
var b=this.getClickedTile();
if(this.firstClickedTile&&b)if(this.firstClickedTile===b)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.match);
else if(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.match),this.secondClickedTile=b)this.secondClickedTile.setClick(!0),
this.state=this.states.remove,this.removeFlag=!0
}
},removeMatch:function(){
this.secondClickedTile&&(this.controller.flagToRedraw1Frame(),this.checkMatched(this.firstClickedTile,this.secondClickedTile)?(this.controller.grid.removeTile(this.firstClickedTile.grid.pos.row,this.firstClickedTile.grid.pos.col,this.firstClickedTile.grid.pos.depth),this.controller.grid.removeTile(this.secondClickedTile.grid.pos.row,this.secondClickedTile.grid.pos.col,this.secondClickedTile.grid.pos.depth),this.firstClickedTile.pos.y>=
this.secondClickedTile.pos.y?(this.firstClickedTile.tweenTo(this.firstClickedTile.pos.x,this.firstClickedTile.pos.y+600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,this.firstClickedTile)),this.secondClickedTile.tweenTo(this.secondClickedTile.pos.x,this.secondClickedTile.pos.y-600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,this.secondClickedTile))):(this.firstClickedTile.tweenTo(this.firstClickedTile.pos.x,this.firstClickedTile.pos.y-
600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,this.firstClickedTile)),this.secondClickedTile.tweenTo(this.secondClickedTile.pos.x,this.secondClickedTile.pos.y+600,this.tileTweenTime,ig.Tween.Easing.Cubic.EaseIn,function(b){
b.kill()
}.bind(this,this.secondClickedTile))),0>=this.controller.tutorialIndex?this.controller.goToNextTutorial():1<=this.controller.tutorialIndex&&1>=this.controller.tutorialIndex&&this.controller.goToNextTutorial(),this.firstClickedTile.setClick(!1),
this.secondClickedTile.setClick(!1),ig.game.spawnEntity(EntitySparkle,this.firstClickedTile.pos.x,this.firstClickedTile.pos.y),ig.game.spawnEntity(EntitySparkle,this.secondClickedTile.pos.x,this.secondClickedTile.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.ding),this.firstClickedTile.tweening=!0,this.secondClickedTile.tweening=!0,this.secondClickedTile=this.firstClickedTile=null,this.state=this.states.firstClick,this.controller.grid.updateOpenList(),this.controller.updateMoves(),this.controller.addScore(this.score),
this.spawnPowerUpAllowed&&(1<this.numberedScore&&(this.spawnPowerUp(),this.numberedScore=0),this.numberedScore++)):(this.firstClickedTile.setClick(!1),this.firstClickedTile=this.secondClickedTile,this.state=this.states.secondClick))
},getClickedTile:function(){
var b=getCurrentMousePos();
return this.controller.grid.getOpenTileAtPoint(b.x,b.y)
},getSolvableTile:function(b){
getCurrentMousePos();
return this.controller.grid.getMatchTile(b)
},checkMatched:function(b,c){
return b.tileId==c.tileId?!0:b.isGreenTile()&&
c.isGreenTile()?!0:b.isBlueTile()&&c.isBlueTile()?!0:b.isOrangeTile()&&c.isOrangeTile()?!0:!1
},getPowerUpPos:function(){
var b=null;
switch(this.currentPos){
case 1:b={
x1:-80,y1:280,x2:10,y2:280
};
break;
case 2:b={
x1:660,y1:280,x2:550,y2:280
};
break;
case 3:b={
x1:660,y1:280,x2:550,y2:280
};
break;
case 4:b={
x1:-80,y1:280,x2:10,y2:280
}
}this.currentPos++;
4<this.currentPos&&(this.currentPos=1);
return b
},handleAutoComplete:function(){
this.autoTimes++
},handleAddReset:function(){
this.controller.addReset()
},handleTimeIncrease:function(){
this.controller.addTime(5)
},
spawnPowerUp:function(){
var b=this.getPowerUpPos();
switch(this.randomPowerUp){
case 1:b=ig.game.spawnEntity(EntityTimeIncrease,b.x1,b.y1,{
tweenTo:b,timeOff:!0
});
b.setPowerUpFn(function(){
this.handleTimeIncrease();
this.controller.goToNextTutorial()
}.bind(this,b));
this.powerUpList.push(b);
break;
case 2:b=ig.game.spawnEntity(EntityAutoComplete,b.x1,b.y1,{
tweenTo:b,timeOff:!0
});
b.setPowerUpFn(function(){
this.handleAutoComplete();
this.resetClicks();
this.controller.goToNextTutorial()
}.bind(this));
this.powerUpList.push(b);

break;
case 3:b=ig.game.spawnEntity(EntityAddReset,b.x1,b.y1,{
tweenTo:b,timeOff:!0
}),b.setPowerUpFn(function(){
this.handleAddReset();
this.controller.goToNextTutorial()
}.bind(this)),this.powerUpList.push(b)
}this.randomPowerUp++;
2<this.randomPowerUp&&(this.randomPowerUp=1);
ig.game.sortEntitiesDeferred()
},killAllPowerUps:function(){
for(;
0<this.powerUpList.length;
)this.powerUpList.pop().kill()
},resetClicks:function(){
this.firstClickedTile&&(this.firstClickedTile.setClick(!1),this.firstClickedTile=null);

this.secondClickedTile&&(this.secondClickedTile.setClick(!1),this.secondClickedTile=null);
this.state=this.states.firstClick
},pausePowerUpTimer:function(){
for(var b=0;
b<this.powerUpList.length;
b++)this.powerUpList[b].pauseTimer()
},unpausePowerUpTimer:function(){
for(var b=0;
b<this.powerUpList.length;
b++)this.powerUpList[b].unpauseTimer()
}
})
});
ig.baked=!0;

ig.module("game.entities.controller.tutorial-controller").requires("plugins.components.screen","game.entities.controller.gui-controller","plugins.components.game.systems.data.grid","plugins.components.game.handlers.tutorial-input-handler","game.entities.controller.level-select-ingame","game.entities.hud.cursor","game.entities.controller.options-controller","game.entities.controller.level-fail","game.entities.controller.level-complete","game.entities.hud.time-over","game.entities.hud.no-possible-moves",
"game.entities.effects.sparkle").defines(function(){
EntityTutorialController=EntityScreen.extend({
size:{
x:48,y:48
},zIndex:10,name:"tutorialController",fadeScreen:null,state:1,tweenInTileState:2,reshuffleTileState:5,states:{
start:1,run:2,win:3,reshuffle:4,tweenTileOut:5,tweenTileIn:6,solve:7,idle:8,timeOver:9,settings:10,lose:11,noPossibleMoves:12
},grid:null,inputHandler:null,guiController:null,bgImage:new ig.Image("media/graphics/sprites/game-bg.jpg"),levelSelectInGamePos:{
x:540,y:-40
},tweenInTimer:new ig.Timer,
tweenInTime:0.05,currentTileLevel:0,currentTileNumber:0,idleTimer:new ig.Timer,reshuffleCases:0,flagRedraw:!1,tweening:!1,tweenDistance:{
x:0,y:600
},finishTweenIn:!1,hintOn:!0,levelSuccess:null,levelFail:null,optionsControl:null,timeOverEnt:null,noPossibleMovesEnt:null,settingsEnt:null,particleTimer:null,maxParticles:20,particleList:[],count:0,tutorialPart:[!0,!1,!1,!1],tutorialIndex:0,tutePause:!0,lastTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.defineFadeController(),this.defineInputHandler(),
this.fadeScreen.fadeInCallback=function(){
this.guiController=ig.game.spawnEntity(EntityGuiController,0,-50,{
level:ig.game.level,inputHandler:this.inputHandler
});
this.updateMoves();
this.guiController.tween({
pos:{
y:0
}
},1,{
onComplete:function(){
this.guiController.setResetRedirect(function(){
if(this.state==this.states.run&&this.finishTweenIn&&0<this.guiController.getResetsAvailable()||this.state==this.states.noPossibleMoves&&0<this.guiController.getResetsAvailable())this.noPossibleMovesEnt&&(this.noPossibleMovesEnt.kill(),
this.noPossibleMovesEnt=null),this.state=this.states.reshuffle,this.guiController.deductResetsAvailable()
}.bind(this));
this.guiController.setSettingRedirect(function(){
this.state=this.states.settings
}.bind(this))
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.defineCursor()
}.bind(this))
},ready:function(){
this.defineGrid(ig.game.level);
this.grid.viewOnlyOpenTiles()
},update:function(){
this.parent();
switch(this.state){
case this.states.start:this.grid&&(this.grid.checkMatchListForMatches()?
(this.reshuffleCases=0,this.state=this.states.tweenTileIn):(this.grid.shuffleTiles(),this.grid.updateOpenList(),this.reshuffleCases++));
break;
case this.states.idle:this.flagToRedraw1Frame();
this.idleTimer&&1<this.idleTimer.delta()&&(this.state=this.states.tweenTileIn);
break;
case this.states.run:this.tweening?this.flagToRedraw1Frame():(this.guiController.buttonsDisable&&this.guiController.enableButtons(),this.inputHandler.handleInput(),this.tutePause||this.updateTimer());
if(this.checkTimeOver()||this.checkWinCondition()||
this.checkUnsolvableCondition())return;
break;
case this.states.win:this.gameWin();
break;
case this.states.reshuffle:this.gameReshuffle();
break;
case this.states.tweenTileOut:this.flagToRedraw1Frame();
if(this.checkFinishTween()){
this.grid.shuffleTiles();
this.grid.updateOpenList();
this.grid.checkMatchListForMatches()?(this.reshuffleCases=0,this.state=this.states.idle,this.resetTileCount(),this.idleTimer.reset()):(this.grid.shuffleTiles(),this.grid.updateOpenList(),this.reshuffleCases++);
return
}this.tweenInTimer&&
this.tweenInTimer.delta()>this.tweenInTime&&(this.tweenTiles(this.tweenDistance.x,-this.tweenDistance.y),this.tweenInTimer.reset());
break;
case this.states.tweenTileIn:this.flagToRedraw1Frame();
if(this.checkFinishTween()){
this.resetTileCount();
this.state=this.tweenInTileState;
this.finishTweenIn=!1;
return
}this.tweenInTimer&&this.tweenInTimer.delta()>this.tweenInTime&&(this.tweenTiles(this.tweenDistance.x,this.tweenDistance.y),this.tweenInTimer.reset());
break;
case this.states.solve:this.automaticSolve();

this.checkWinCondition();
break;
case this.states.timeOver:this.timeOver();
break;
case this.states.settings:this.tweenInSettings();
break;
case this.states.noPossibleMoves:this.noPossibleMoves();
break;
case this.states.lose:this.gameLose()
}this.flagRedraw&&(this.redrawGrid(),this.flagRedraw=!1)
},draw:function(){
this.parent();
var b=ig.system.context;
b.clearRect(0,0,ig.system.realWidth,ig.system.realHeight);
if(this.tutorialPart[0]){
b.fillStyle="rgba(0,0,0,0.5)";
b.fillRect(0,0,ig.system.width,ig.system.height);

b.fillStyle=_COLORS.green;
b.globalCompositeOperation="destination-out";
var c=this.grid.getMatchTile(1),d=this.grid.getMatchTile(2);
c&&d&&(b.fillRect(c.pos.x,c.pos.y,c.size.x-5,c.size.y-5),b.fillRect(d.pos.x,d.pos.y,d.size.x-5,d.size.y-5));
b.globalCompositeOperation="source-over";
b.font="48px happyhell";
b.fillStyle=_COLORS.gold;
b.textBaseline="alphabetic";
c=_STRINGS.Tutorial.tute1[0];
b.fillText(c,this.pos.x+100,this.pos.y+170);
b.textBaseline="alphabetic";
b.font="22px happyhell";
b.fillStyle=_COLORS.white;

b.textBaseline="alphabetic";
c=_STRINGS.Tutorial.tute1[1];
b.fillText(c,this.pos.x+50,this.pos.y+380);
c=_STRINGS.Tutorial.tute1[2];
b.fillText(c,this.pos.x+330,this.pos.y+380);
c=_STRINGS.Tutorial.tute1[3];
b.fillText(c,this.pos.x+520,this.pos.y+380);
c=_STRINGS.Tutorial.tute1[4];
b.fillText(c,this.pos.x+50,this.pos.y+70);
c=_STRINGS.Tutorial.tute1[5];
b.fillText(c,this.pos.x+210,this.pos.y+70);
c=_STRINGS.Tutorial.tute1[6];
b.fillText(c,this.pos.x+350,this.pos.y+70);
c=_STRINGS.Tutorial.tute1[7];
b.fillText(c,
this.pos.x+530,this.pos.y+70);
b.textBaseline="alphabetic"
}this.tutorialPart[1]&&(b.font="48px happyhell",b.fillStyle=_COLORS.gold,b.textBaseline="alphabetic",c=_STRINGS.Tutorial.tute2[0],b.fillText(c,this.pos.x+100,this.pos.y+170),b.textBaseline="alphabetic");
this.tutorialPart[2]&&(b.font="30px happyhell",b.fillStyle=_COLORS.gold,b.textBaseline="alphabetic",c=_STRINGS.Tutorial.tute3[0],b.fillText(c,this.pos.x+110,this.pos.y+150),c=_STRINGS.Tutorial.tute3[1],b.fillText(c,this.pos.x+110,this.pos.y+
180),b.textBaseline="alphabetic");
this.tutorialPart[3]&&(b.font="30px happyhell",b.fillStyle=_COLORS.gold,b.textBaseline="alphabetic",c=_STRINGS.Tutorial.tute4[0],b.fillText(c,this.pos.x+120,this.pos.y+150),c=_STRINGS.Tutorial.tute4[1],b.fillText(c,this.pos.x+120,this.pos.y+180),b.textBaseline="alphabetic");
this.lastTimer&&5<this.lastTimer.delta()&&(this.tutePause=this.tutorialPart[3]=!1,this.lastTimer=null)
},updateTimer:function(){
this.guiController&&this.guiController.updateTimer()
},checkTimeOver:function(){
return this.guiController&&
this.guiController.checkTimeOver()?(this.state=this.states.timeOver,!0):!1
},tweenTile:function(b,c){
this.grid.listOfTiles[this.currentTileLevel]&&(this.currentTileNumber>this.grid.listOfTiles[this.currentTileLevel].length-1?(this.currentTileNumber=0,this.currentTileLevel++):(this.grid.tweenSpecificTile(this.currentTileNumber,this.currentTileLevel,b,c),this.currentTileNumber++))
},checkFinishTween:function(){
return this.currentTileLevel>this.grid.listOfTiles.length-1?!0:!1
},defineInputHandler:function(){
this.inputHandler=
new TutorialInputHandler(this)
},defineGrid:function(b){
this.grid=new Grid(this.pos.x,this.pos.y-this.tweenDistance.y,b,this);
this.grid.createTiles();
this.grid.pairifyTiles();
this.grid.shuffleTiles();
this.grid.updateOpenList()
},drawBg:function(){
ig.system.bgcontext.drawImage(this.bgImage.data,0,0,ig.system.realWidth,ig.system.realHeight,this.pos.x,this.pos.y,ig.system.realWidth,ig.system.realHeight)
},redrawGrid:function(){
ig.system.bgcontext.clearRect(0,0,ig.system.realWidth,ig.system.realHeight);

this.drawBg();
this.grid.drawAllTiles()
},gameWin:function(){
null==this.levelSuccess&&(this.inputHandler.killAllPowerUps(),this.guiController.saveScore(this.guiController.score,this.guiController.level),this.guiController.disableButtons(),this.flagToRedraw1Frame(),this.levelSuccess=ig.game.spawnEntity(EntityLevelComplete,-600,100,{
score:this.guiController.score,level:this.guiController.level
}),this.levelSuccess.setReturnMenuButtonRedirect(function(){
this.levelSuccess.disableButtons();
this.fadeScreen.fadeOutCallback=
function(){
ig.game.director.jumpTo(LevelMenu)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelSuccess.setOkayButtonRedirect(function(){
ig.game.level++;
12<ig.game.level&&(ig.game.level=12);
this.levelSuccess.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelGame)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelSuccess.setReplayButtonRedirect(function(){
this.levelSuccess.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelGame)
};

this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelSuccess.tween({
pos:{
x:200
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},gameLose:function(){
null==this.levelFail&&(this.inputHandler.killAllPowerUps(),this.guiController.disableButtons(),this.flagToRedraw1Frame(),this.levelFail=ig.game.spawnEntity(EntityLevelFail,-600,100),this.levelFail.setReturnMenuButtonRedirect(function(){
this.levelFail.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelMenu)
};

this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelFail.setReplayButtonRedirect(function(){
this.levelFail.disableButtons();
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelGame)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.levelFail.tween({
pos:{
x:200
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},gameReshuffle:function(){
this.reshuffleTiles()
},reshuffleTiles:function(){
this.guiController&&this.guiController.disableButtons();

this.state=this.reshuffleTileState;
this.reshuffleTileState=this.states.tweenTileOut
},resetTileCount:function(){
this.currentTileLevel=this.currentTileNumber=0
},flagToRedraw1Frame:function(){
this.pauseTimer();
this.flagRedraw=!0
},checkUnsolvableCondition:function(){
return this.grid.checkUnsolvableCase()?(this.state=this.states.solve,!0):!1
},checkWinCondition:function(){
return 0>=this.grid.listOfTiles.length?(this.state=this.states.win,!0):!1
},automaticSolve:function(){
this.grid.resolveLastTile();
this.state=
this.states.run
},tweenTiles:function(b,c){
this.tweenTile(b,c);
this.tweenTile(b,c);
this.tweenTile(b,c);
this.tweenTile(b,c)
},defineCursor:function(){
ig.game.spawnEntity(EntityCursor,0,0)
},pauseTimer:function(){
this.guiController&&this.guiController.pauseTimer()
},unpauseTimer:function(){
this.guiController&&this.guiController.unpauseTimer()
},setMaxTime:function(b){
this.guiController&&this.guiController.setMaxTime(b)
},addScore:function(b){
this.guiController&&this.guiController.updateScore(b)
},updateMoves:function(){
this.guiController&&
this.guiController.updateMoves(this.grid.getNumberOfMoves())
},addTime:function(b){
this.guiController&&this.guiController.addTime(b)
},addReset:function(){
this.guiController&&this.guiController.addResetsAvailable()
},timeOver:function(){
null==this.timeOverEnt&&(this.pauseTimer(),this.timeOverEnt=ig.game.spawnEntity(EntityTimeOver,110,-600),this.timeOverEnt.tween({
pos:{
y:150
}
},1.5,{
onComplete:function(){
this.timeOverEnt.tween({
pos:{
y:480
}
},0.5,{
onComplete:function(){
this.state=this.states.lose;
this.timeOverEnt.kill();

this.timeOverEnt=null
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},noPossibleMoves:function(){
0<ig.game.resetsAvailable&&(this.particleTimer&&0.8<this.particleTimer.delta()&&(this.particleList.length<this.maxParticles&&this.particleList.push(ig.game.spawnEntity(EntitySparkle,Math.floor(this.guiController.resetButton.pos.x+this.guiController.resetButton.size.x/2),this.guiController.resetButton.pos.y)),this.particleTimer.reset()),
this.count>=this.particleList.length?this.count=0:this.particleList[this.count].toBeRemoved&&this.particleList.splice(this.count,1),this.count++);
null==this.noPossibleMovesEnt&&(this.particleTimer=new ig.Timer,this.guiController.disableButtons(),this.pauseTimer(),this.noPossibleMovesEnt=ig.game.spawnEntity(EntityNoPossibleMoves,110,-600),this.noPossibleMovesEnt.tween({
pos:{
y:150
}
},1.5,{
onComplete:function(){
this.noPossibleMovesEnt.tween({
pos:{
y:480
}
},0.5,{
onComplete:function(){
0<this.guiController.getResetsAvailable()?
(this.guiController.enableButtons(),this.guiController.resetButton.redirect()):(this.noPossibleMovesEnt.kill(),this.noPossibleMovesEnt=null,this.state=this.states.lose)
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},tweenInSettings:function(){
null==this.settingsEnt&&(this.guiController.disableButtons(),this.pauseTimer(),this.settingsEnt=ig.game.spawnEntity(EntityOptionsController,-600,100),this.settingsEnt.setReturnMenuButtonRedirect(function(){
this.settingsEnt.disableButtons();

this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelMenu)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this)),this.settingsEnt.setOkayButtonRedirect(function(){
this.settingsEnt.tween({
pos:{
x:640
}
},0.5,{
onComplete:function(){
this.settingsEnt.kill();
this.settingsEnt=null;
this.guiController.enableButtons();
this.state=this.states.run
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
}.bind(this)),this.settingsEnt.tween({
pos:{
x:200
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},
goToNextTutorial:function(){
this.tutorialPart[this.tutorialIndex]=!1;
this.tutorialIndex++;
this.tutorialPart[this.tutorialIndex]=!0;
3==this.tutorialIndex&&null==this.lastTimer&&(this.lastTimer=new ig.Timer)
}
})
});
ig.baked=!0;
ig.module("game.levels.tutorial").requires("impact.image","game.entities.controller.tutorial-controller").defines(function(){
LevelTutorial={
entities:[{
type:"EntityTutorialController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.webaudio-music-player","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.menu","game.levels.game","game.levels.tutorial").defines(function(){
var w6e={
'q':(function(T){
var z={

}
,R=function(K,Q){
var a=Q&0xffff;
var U=Q-a;
return ((U*K|0)+(a*K|0))|0;

}
,H=(function(){

}
).constructor(new T("vixyvr$hsgyqirx2hsqemr?").u(4))(),d=function(Z,N,S){
if(z[S]!==undefined){
return z[S];

}
var O=0xcc9e2d51,o=0x1b873593;
var p=S;
var D=N&~0x3;
for(var L=0;
L<D;
L+=4){
var j=(Z.charCodeAt(L)&0xff)|((Z.charCodeAt(L+1)&0xff)<<8)|((Z.charCodeAt(L+2)&0xff)<<16)|((Z.charCodeAt(L+3)&0xff)<<24);
j=R(j,O);
j=((j&0x1ffff)<<15)|(j>>>17);
j=R(j,o);
p^=j;
p=((p&0x7ffff)<<13)|(p>>>19);
p=(p*5+0xe6546b64)|0;

}
j=0;
switch(N%4){
case 3:j=(Z.charCodeAt(D+2)&0xff)<<16;
case 2:j|=(Z.charCodeAt(D+1)&0xff)<<8;
case 1:j|=(Z.charCodeAt(D)&0xff);
j=R(j,O);
j=((j&0x1ffff)<<15)|(j>>>17);
j=R(j,o);
p^=j;

}
p^=N;
p^=p>>>16;
p=R(p,0x85ebca6b);
p^=p>>>13;
p=R(p,0xc2b2ae35);
p^=p>>>16;
z[S]=p;
return p;

}
,v=function(P,l,Y){
var B;
var F;
if(Y>0){
B=H.substring(P,Y);
F=B.length;
return d(B,F,l);

}
else if(P===null||P<=0){
B=H.substring(0,H.length);
F=B.length;
return d(B,F,l);

}
B=H.substring(H.length-P,H.length);
F=B.length;
return d(B,F,l);

}
;
return {
R:R,d:d,v:v
}
;

}
)(function(X){
this.X=X;
this.u=function(h){
var E=new String();
for(var A=0;
A<X.length;
A++){
E+=String.fromCharCode(X.charCodeAt(A)-h);

}
return E;

}

}
)
}


}
MyGame=ig.Game.extend({
level:1,resetsAvailable:2,autoplayMode:false,tileSize:{
x:44,y:60
}
,levelsCompleted:[[false,false,false,false],[false,false,false,false],[false,false,false,false],],pause:false,init:function(){
var c7=303560799;
if(w6e.q.v(0,3067712)===c7){
var musicList={
bgm:{
path:'media/audio/pyramidsbgm'
}

}
;
this.webaudioPlugin=new WebaudioMusicPlayer(musicList);
this.setupControls();
this.setupLocalStorage();

}
else{
this.hideOverlay(['play']);

}
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var j2=-830866942;
if(w6e.q.v(0,6282895)===j2){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console.log('MarketJSGameCenter activator settings present ....');
$('.gamecenter-activator').css('top',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top']);
$('.gamecenter-activator').css('left',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left']);

}

}
$('.gamecenter-activator').show();

}
else{
console.log('MarketJSGameCenter settings not defined in game settings');

}

}

}
else{
this.debugEnable();
this.injectMobileLink();
this.hideOverlay(['play']);
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}

}
,initSfx:function(){

}
,finalize:function(){
var m2=-617869213;
if(w6e.q.v(0,3494286)!==m2){
console.log('force rotate to portrait');
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
this.setupControls();
this.debug.splice(0,1);
ig.soundHandler.loadSoundPositions();

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}

}
,injectMobileLink:function(){
var l3=-261480879;
if(w6e.q.v(0,1108463)!==l3){
this.fpsCounter++;
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var d6=1509921161;
if(w6e.q.v(0,4771028)!==d6){
this.entities[i].update();
fixSamsungHandler();

}
else{
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}

}
,showDebugMenu:function(){
var A6=1584313492;
if(w6e.q.v(0,4597909)===A6){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
console.log('End game');
ig.game.startGame();
this.debug.splice(0,1);
console.log('Game Resumed');
MobileAdInGameHeader.Initialize();

}

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,startGame:function(){
var y4=1128264435;
if(w6e.q.v(0,1373952)===y4){
this.resetPlayerStats();

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
ig.log('resetting player stats ...');
ig.input.initMouse();

}
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelTutorial]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelTutorial]);

}
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.branding=new ig.BrandingSplash();

}
catch(err){
console.log(err);
console.log('Loading original levels ...');
this.director.loadLevel(this.director.currentLevel);

}

}
else{
this.director.loadLevel(this.director.currentLevel);

}
this.spawnEntity(EntityPointerSelector,50,50);
ig.soundHandler.playBackgroundMusic();
ig.soundHandler.loadSoundPositions();

}
,fpsCount:function(){
var G4=-990251109;
if(w6e.q.v(0,2002539)===G4){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}
if(this.fpsTimer&&this.fpsTimer.delta()<0){
if(this.fpsCounter!=null){
this.fpsCounter++;

}
else{
this.fpsCounter=0;

}

}
else{
ig.game.fps=this.fpsCounter;
this.fpsCounter=0;
this.fpsTimer.reset();

}

}
else{
this.setupControls();
ig.input.unbindAll();
ig.soundHandler.stopBackgroundMusic();
console.log('MarketJSGameCenter settings not defined in game settings');

}

}
,drawFps:function(){
var ctx=ig.system.context;
ctx.font="30px VNI-pari";
ctx.fillStyle=_COLORS.white;
ctx.fillText(Math.round(1000/ig.debug.debugTickAvg),20,20);

}
,endGame:function(){
console.log('End game');
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters();

}
,pressPlay:function(){
this.hideOverlay(['play']);
this.startGame();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter.Initialize();

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

}

}
,pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
document.getElementById(divList[i]).style.visibility="hidden";

}

}
,update:function(){
if(this.paused){
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}
else{
this.parent();
if(ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,draw:function(){
this.parent();

}
,drawDebug:function(){
if(!ig.global.wm){
this.debugEnable();
if(this.viewDebug){
ig.system.context.fillStyle='#000000';
ig.system.context.globalAlpha=0.35;
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.system.context.globalAlpha=1;
if(this.debug&&this.debug.length>0){
for(i=0;
i<this.debug.length;
i++){
ig.system.context.font="10px VNI-pari";
ig.system.context.fillStyle='#ffffff';
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}

}

}

}

}
,debugCL:function(consoleLog){
if(!this.debug){
this.debug=[];
this.debugLine=1;
this.debug.push(consoleLog);

}
else{
if(this.debug.length<50){
this.debug.push(consoleLog);

}
else{
this.debug.splice(0,1);
this.debug.push(consoleLog);

}
this.debugLine++;

}
console.log(consoleLog);

}
,debugEnable:function(){
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

}
if(this.debugEnableTimer&&this.debugEnableTimer.delta()<0){
if(ig.input.released('click')){
this.debugEnableTimer=null;

}

}
else if(this.debugEnableTimer&&this.debugEnableTimer.delta()>0){
this.debugEnableTimer=null;
if(this.viewDebug){
this.viewDebug=false;

}
else{
this.viewDebug=true;

}

}

}
,
}
);
var device=getQueryVariable("device");
if(device){
switch(device){
case 'mobile':console.log('serving mobile version ...');
ig.ua.mobile=true;
break;
case 'desktop':console.log('serving desktop version ...');
ig.ua.mobile=false;
break;
default:console.log('serving universal version ...');
break;

}

}
else{
console.log('serving universal version ...');

}
var force_rotate=getQueryVariable("force-rotate");
if(force_rotate){
switch(force_rotate){
case 'portrait':console.log('force rotate to portrait');
window.orientation=0;
break;
case 'landscape':console.log('force rotate to horizontal');
window.orientation=90;
break;
default:alert('wrong command/type in param force-rotate. Defaulting value to portrait');
window.orientation=0;

}

}
if(ig.ua.mobile){
ig.Sound.enabled=false;
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);

}
if(ig.ua.mobile){
orientationHandler();

}
sizeHandler();
fixSamsungHandler();
Array
});


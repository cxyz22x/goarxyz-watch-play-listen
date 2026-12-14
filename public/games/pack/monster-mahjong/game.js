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
path:"media/graphics/sprites/monster-tiles.png",size:{
sw:57,sh:79
},numberOfTiles:42
},_UISPRITES={
path:"media/graphics/sprites/ui-stuff.png",size:{
w:700,h:700
},sprites:{
logo:[{
sx:11,sy:138,sw:500,sh:189
}],
nelly:[{
sx:112,sy:343,sw:127,sh:141
}],nessie:[{
sx:12,sy:343,sw:97,sh:141
}],momo:[{
sx:253,sy:384,sw:77,sh:98
}],slugcor:[{
sx:348,sy:343,sw:129,sh:140
}],dumo:[{
sx:483,sy:321,sw:147,sh:157
}],iball:[{
sx:26,sy:510,sw:84,sh:119
}],button_play:[{
sx:6,sy:3,sw:87,sh:113
}],button_more_games:[{
sx:107,sy:6,sw:117,sh:90
}],button_info:[{
sx:251,sy:4,sw:118,sh:113
}],button_settings:[{
sx:383,sy:6,sw:114,sh:101
}],levelbtIncomplete:[{
sx:788,sy:13,sw:41,sh:48
}],levelbtComplete:[{
sx:836,sy:12,sw:41,sh:48
}],levelSelectBoard:[{
sx:513,
sy:3,sw:263,sh:271
}],star:[{
sx:893,sy:20,sw:27,sh:28
}],timeBoard:[{
sx:147,sy:510,sw:139,sh:55
}],levelBoard:[{
sx:295,sy:513,sw:139,sh:51
}],scoreBoard:[{
sx:441,sy:512,sw:174,sh:51
}],movesBoard:[{
sx:624,sy:510,sw:135,sh:52
}],pauseIngame:[{
sx:142,sy:571,sw:136,sh:130
}],hintIngame:[{
sx:302,sy:576,sw:112,sh:117
}],resetIngame:[{
sx:420,sy:580,sw:116,sh:110
}],settingsIngame:[{
sx:571,sy:573,sw:110,sh:117
}],clock:[{
sx:657,sy:453,sw:40,sh:40
}],timerBar:[{
sx:652,sy:414,sw:93,sh:22
}],resetPowerUp:[{
sx:659,sy:305,
sw:66,sh:69
}],addTimePowerUp:[{
sx:738,sy:305,sw:64,sh:64
}],autoPowerUp:[{
sx:824,sy:303,sw:64,sh:64
}],levelComplete:[{
sx:798,sy:108,sw:138,sh:49
}],levelFail:[{
sx:788,sy:174,sw:159,sh:29
}],borderScore:[{
sx:694,sy:580,sw:216,sh:38
}],crackBar:[{
sx:783,sy:517,sw:135,sh:22
}],iconMusicSound:[{
sx:787,sy:446,sw:46,sh:49
}],menuButton:[{
sx:709,sy:626,sw:53,sh:48
}],okButton:[{
sx:773,sy:623,sw:54,sh:51
}],replayButton:[{
sx:838,sy:623,sw:51,sh:51
}],noPossibleMoves:[{
sx:472,sy:688,sw:453,sh:228
}],timeUp:[{
sx:30,
sy:723,sw:426,sh:160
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
}function q(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function z(b,
n){
do b=b[n];
while(b&&1!==b.nodeType);
return b
}function t(b,n,c){
n=n||0;
if(f.isFunction(n))return f.grep(b,function(b,u){
return!!n.call(b,u,b)===c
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
}function y(b,n){
if(1===n.nodeType&&f.hasData(b)){
var c,d,v;
d=f._data(b);
var A=f._data(n,d),s=d.events;
if(s)for(c in delete A.handle,A.events={

},s){
d=0;
for(v=s[c].length;
d<v;
d++)f.event.add(n,c,s[c][d])
}A.data&&(A.data=f.extend({

},A.data))
}
}function j(b,n){
var c;
1===n.nodeType&&(n.clearAttributes&&n.clearAttributes(),n.mergeAttributes&&n.mergeAttributes(b),c=n.nodeName.toLowerCase(),"object"===c?(n.parentNode&&(n.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(n.innerHTML)&&
(n.innerHTML=b.innerHTML)):"input"===c&&yb.test(b.type)?(n.defaultChecked=n.checked=b.checked,n.value!==b.value&&(n.value=b.value)):"option"===c?n.selected=b.defaultSelected:"input"===c||"textarea"===c?n.defaultValue=b.defaultValue:"script"===c&&n.text!==b.text&&(n.text=b.text),n.removeAttribute(f.expando))
}function m(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function r(b){
yb.test(b.type)&&(b.defaultChecked=
b.checked)
}function C(b,n){
if(n in b)return n;
for(var c=n.charAt(0).toUpperCase()+n.slice(1),f=n,d=zb.length;
d--;
)if(n=zb[d]+c,n in b)return n;
return f
}function O(b,n){
return b=n||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function I(b,n){
for(var c,d,v=[],A=0,s=b.length;
A<s;
A++)c=b[A],c.style&&(v[A]=f._data(c,"olddisplay"),n?(!v[A]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&O(c)&&(v[A]=f._data(c,"olddisplay",Q(c.nodeName)))):(d=R(c,"display"),!v[A]&&"none"!==
d&&f._data(c,"olddisplay",d)));
for(A=0;
A<s;
A++)if(c=b[A],c.style&&(!n||"none"===c.style.display||""===c.style.display))c.style.display=n?v[A]||"":"none";
return b
}function J(b,n,c){
return(b=wc.exec(n))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):n
}function va(b,n,c,d){
n=c===(d?"border":"content")?4:"width"===n?1:0;
for(var v=0;
4>n;
n+=2)"margin"===c&&(v+=f.css(b,c+ha[n],!0)),d?("content"===c&&(v-=parseFloat(R(b,"padding"+ha[n]))||0),"margin"!==c&&(v-=parseFloat(R(b,"border"+ha[n]+"Width"))||0)):(v+=parseFloat(R(b,
"padding"+ha[n]))||0,"padding"!==c&&(v+=parseFloat(R(b,"border"+ha[n]+"Width"))||0));
return v
}function E(b,c,p){
var d="width"===c?b.offsetWidth:b.offsetHeight,v=!0,A=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=R(b,c);
if(0>d||null==d)d=b.style[c];
if(Ba.test(d))return d;
v=A&&(f.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+va(b,c,p||(A?"border":"content"),v)+"px"
}function Q(b){
if(Za[b])return Za[b];
var c=f("<"+b+">").appendTo(D.body),p=c.css("display");

c.remove();
if("none"===p||""===p){
pa=D.body.appendChild(pa||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!qa||!pa.createElement)qa=(pa.contentWindow||pa.contentDocument).document,qa.write("<!doctype html><html><body>"),qa.close();
c=qa.body.appendChild(qa.createElement(b));
p=R(c,"display");
D.body.removeChild(pa)
}return Za[b]=p,p
}function N(b,c,p,d){
var v;
if(f.isArray(c))f.each(c,function(c,n){
p||xc.test(b)?d(b,n):N(b+"["+("object"==typeof n?c:"")+"]",n,p,d)
});
else if(!p&&
"object"===f.type(c))for(v in c)N(b+"["+v+"]",c[v],p,d);
else d(b,c)
}function ba(b){
return function(c,p){
"string"!=typeof c&&(p=c,c="*");
var d,v,A=c.toLowerCase().split(ia),s=0,e=A.length;
if(f.isFunction(p))for(;
s<e;
s++)d=A[s],(v=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[v?"unshift":"push"](p)
}
}function ca(b,n,p,f,d,A){
d=d||n.dataTypes[0];
A=A||{

};
A[d]=!0;
var s;
d=b[d];
for(var e=0,j=d?d.length:0,g=b===$a;
e<j&&(g||!s);
e++)s=d[e](n,p,f),"string"==typeof s&&(!g||A[s]?s=c:(n.dataTypes.unshift(s),
s=ca(b,n,p,f,s,A)));
return(g||!s)&&!A["*"]&&(s=ca(b,n,p,f,"*",A)),s
}function ja(b,n){
var p,d,v=f.ajaxSettings.flatOptions||{

};
for(p in n)n[p]!==c&&((v[p]?b:d||(d={

}))[p]=n[p]);
d&&f.extend(!0,b,d)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function Bb(){
return setTimeout(function(){
Ca=c
},0),Ca=f.now()
}function Cb(b,c,p){
var d,v=0,A=Da.length,s=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var c=Ca||Bb(),c=Math.max(0,j.startTime+j.duration-c),n=1-(c/j.duration||0),p=
0,d=j.tweens.length;
p<d;
p++)j.tweens[p].run(n);
return s.notifyWith(b,[j,n,c]),1>n&&d?c:(s.resolveWith(b,[j]),!1)
},j=s.promise({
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
return c?s.resolveWith(b,
[j,c]):s.rejectWith(b,[j,c]),this
}
});
c=j.props;
p=j.opts.specialEasing;
var g,m,r,l;
for(d in c)if(g=f.camelCase(d),m=p[g],r=c[d],f.isArray(r)&&(m=r[1],r=c[d]=r[0]),d!==g&&(c[g]=r,delete c[d]),(l=f.cssHooks[g])&&"expand"in l)for(d in r=l.expand(r),delete c[g],r)d in c||(c[d]=r[d],p[d]=m);
else p[g]=m;
for(;
v<A;
v++)if(d=Da[v].call(j,b,c,j.opts))return d;
var t=j;
f.each(c,function(b,u){
for(var c=(wa[b]||[]).concat(wa["*"]),n=0,p=c.length;
n<p&&!c[n].call(t,b,u);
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
var d,v;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Gc.exec(b);

if(d&&(d[1]||!n)){
if(d[1])return n=n instanceof f?n[0]:n,v=n&&n.nodeType?n.ownerDocument||n:D,b=f.parseHTML(d[1],v,!0),Hb.test(d[1])&&f.isPlainObject(n)&&this.attr.call(b,n,!0),f.merge(this,b);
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
n,p,d,v,A,s=arguments[0]||{

},e=1,j=arguments.length,g=!1;
"boolean"==typeof s&&(g=s,s=arguments[1]||{

},e=2);
"object"!=typeof s&&!f.isFunction(s)&&(s={

});
for(j===e&&(s=this,--e);
e<j;
e++)if(null!=(b=arguments[e]))for(n in b)p=s[n],d=b[n],s!==d&&(g&&d&&(f.isPlainObject(d)||(v=f.isArray(d)))?(v?(v=!1,A=p&&f.isArray(p)?p:[]):A=p&&f.isPlainObject(p)?p:{

},s[n]=f.extend(g,A,d)):d!==c&&(s[n]=d));
return s
};
f.extend({
noConflict:function(u){
return b.$===f&&(b.$=Cc),u&&b.jQuery===f&&(b.jQuery=Bc),f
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
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Hc.test(u.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var n,p;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(p=new DOMParser,n=p.parseFromString(u,"text/xml")):(n=new ActiveXObject("Microsoft.XMLDOM"),n.async="false",n.loadXML(u))
}catch(d){
n=c
}return(!n||!n.documentElement||n.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),n
},noop:function(){

},globalEval:function(u){
u&&Ec.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,n,p){
var d,v=0,A=b.length,s=A===c||f.isFunction(b);
if(p)if(s)for(d in b){
if(!1===n.apply(b[d],p))break
}else for(;
v<A&&!1!==n.apply(b[v++],p);
);
else if(s)for(d in b){
if(!1===n.call(b[d],d,b[d]))break
}else for(;
v<A&&!1!==n.call(b[v],v,b[v++]);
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
var d,f=[],A=0,s=b.length;
for(p=!!p;
A<s;
A++)d=!!c(b[A],A),p!==d&&f.push(b[A]);
return f
},map:function(b,n,p){
var d,
v,A=[],s=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
s<e;
s++)d=n(b[s],s,p),null!=d&&(A[A.length]=d);
else for(v in b)d=n(b[v],v,p),null!=d&&(A[A.length]=d);
return A.concat.apply([],A)
},guid:1,proxy:function(b,n){
var p,d,v;
return"string"==typeof n&&(p=b[n],n=b,b=p),f.isFunction(b)?(d=aa.call(arguments,2),v=function(){
return b.apply(n,d.concat(aa.call(arguments)))
},v.guid=b.guid=b.guid||f.guid++,v):c
},access:function(b,n,p,d,v,e,s){
var j,g=
null==p,m=0,r=b.length;
if(p&&"object"==typeof p){
for(m in p)f.access(b,n,m,p[m],1,e,d);
v=1
}else if(d!==c){
j=s===c&&f.isFunction(d);
g&&(j?(j=n,n=function(b,u,c){
return j.call(f(b),c)
}):(n.call(b,d),n=null));
if(n)for(;
m<r;
m++)n(b[m],p,j?d.call(b[m],m,n(b[m],p)):d,s);
v=1
}return v?b:g?n.call(b):r?n(b[0],p):e
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Fa)if(Fa=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ha,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ha);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&D.documentElement
}catch(p){

}c&&c.doScroll&&function v(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(v,50)
}f.ready()
}
}()
}return Fa.promise(u)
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
var p=Jb[n]={

};
n=(f.each(n.split(ia),function(b,u){
p[u]=!0
}),p)
}
}else n=f.extend({

},b);
b=n;
var d,v,e,s,j,g,m=[],r=!b.once&&[],l=function(c){
d=b.memory&&c;
v=!0;
g=s||0;
s=0;
j=m.length;
for(e=!0;
m&&g<j;
g++)if(!1===m[g].apply(c[0],c[1])&&b.stopOnFalse){
d=!1;
break
}e=!1;
m&&(r?r.length&&l(r.shift()):d?m=[]:t.disable())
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
e?j=m.length:d&&(s=c,l(d))
}return this
},remove:function(){
return m&&f.each(arguments,function(b,u){
for(var c;
-1<(c=f.inArray(u,m,c));
)m.splice(c,1),e&&(c<=j&&j--,c<=g&&g--)
}),this
},has:function(b){
return-1<f.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=r=d=c,this
},disabled:function(){
return!m
},lock:function(){
return r=c,d||t.disable(),this
},locked:function(){
return!r
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],m&&(!v||r)&&
(e?r.push(u):l(u)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!v
}
};
return t
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",B={
state:function(){
return d
},always:function(){
return v.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(c,function(c,
n){
var d=n[0],p=b[c];
v[n[1]](f.isFunction(p)?function(){
var b=p.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===v?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,B):B
}
},v={

};
return B.pipe=B.then,f.each(c,function(b,u){
var f=u[2],e=u[3];
B[u[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
v[u[0]]=f.fire;
v[u[0]+"With"]=f.fireWith
}),B.promise(v),b&&b.call(v,v),v
},
when:function(b){
var c=0,d=aa.call(arguments),B=d.length,v=1!==B||b&&f.isFunction(b.promise)?B:0,e=1===v?b:f.Deferred(),s=function(b,u,c){
return function(n){
u[b]=this;
c[b]=1<arguments.length?aa.call(arguments):n;
c===j?e.notifyWith(u,c):--v||e.resolveWith(u,c)
}
},j,g,m;
if(1<B){
j=Array(B);
g=Array(B);
for(m=Array(B);
c<B;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(s(c,m,d)).fail(e.reject).progress(s(c,g,j)):--v
}return v||e.resolveWith(m,d),e.promise()
}
});
var Oc=f,cb,P,Ia,ka,Ja,Ka,U,la,La,db,
xa,Kb,K=D.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ia=K.getElementsByTagName("*");
ka=K.getElementsByTagName("a")[0];
ka.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ia||!Ia.length)cb={

};
else{
Ja=D.createElement("select");
Ka=Ja.appendChild(D.createElement("option"));
U=K.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ka.getAttribute("style")),hrefNormalized:"/a"===ka.getAttribute("href"),opacity:/^0.5/.test(ka.style.opacity),cssFloat:!!ka.style.cssFloat,checkOn:"on"===U.value,optSelected:Ka.selected,getSetAttribute:"t"!==K.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ja.disabled=!0;
P.optDisabled=!Ka.disabled;
try{
delete K.test
}catch(Qd){
P.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Kb=function(){
P.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Kb));
U=D.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
K.appendChild(U);
la=D.createDocumentFragment();
la.appendChild(K.lastChild);
P.checkClone=la.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
la.removeChild(U);
la.appendChild(K);
if(K.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})La="on"+db,(xa=La in K)||(K.setAttribute(La,"return;
"),xa="function"==typeof K[La]),P[db+"Bubbles"]=xa;
cb=(f(function(){
var u,c,d,f,v=D.getElementsByTagName("body")[0];
v&&(u=D.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",v.insertBefore(u,v.firstChild),c=D.createElement("div"),u.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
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
P.boxSizing=4===c.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==v.offsetTop,b.getComputedStyle&&(P.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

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
zoom:1",P.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==c.offsetWidth,u.style.zoom=1),v.removeChild(u))
}),la.removeChild(K),Ia=ka=Ja=Ka=U=la=K=null,P)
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
},data:function(b,n,d,B){
if(f.acceptData(b)){
var v,e,s=f.expando,j="string"==typeof n,g=b.nodeType,m=g?f.cache:b,r=g?b[s]:b[s]&&s;
if(r&&m[r]&&(B||m[r].data)||!(j&&d===c)){
r||(g?b[s]=r=f.deletedIds.pop()||f.guid++:r=s);
m[r]||(m[r]={

},
g||(m[r].toJSON=f.noop));
if("object"==typeof n||"function"==typeof n)B?m[r]=f.extend(m[r],n):m[r].data=f.extend(m[r].data,n);
return v=m[r],B||(v.data||(v.data={

}),v=v.data),d!==c&&(v[f.camelCase(n)]=d),j?(e=v[n],null==e&&(e=v[f.camelCase(n)])):e=v,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var B,v,j,s=b.nodeType,g=s?f.cache:b,m=s?b[f.expando]:f.expando;
if(g[m]){
if(c&&(B=d?g[m]:g[m].data)){
f.isArray(c)||(c in B?c=[c]:(c=f.camelCase(c),c in B?c=[c]:c=c.split(" ")));
v=0;
for(j=c.length;
v<j;
v++)delete B[c[v]];

if(!(d?e:f.isEmptyObject)(B))return
}if(d||!(delete g[m].data,!e(g[m])))s?f.cleanData([b],!0):f.support.deleteExpando||g!=g.window?delete g[m]:g[m]=null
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
var p,B,v,e,s,j=this[0],g=0,m=null;
if(b===c){
if(this.length&&(m=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
v=j.attributes;
for(s=v.length;
g<
s;
g++)e=v[g].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(j,e,m[e]));
f._data(j,"parsedAttrs",!0)
}return m
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(p=b.split(".",2),p[1]=p[1]?"."+p[1]:"",B=p[1]+"!",f.access(this,function(n){
if(n===c)return m=this.triggerHandler("getData"+B,[p[0]]),m===c&&j&&(m=f.data(j,b),m=d(j,b,m)),m===c&&p[1]?this.data(p[0]):m;
p[1]=n;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+B,p);
f.data(this,b,n);
c.triggerHandler("changeData"+
B,p)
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
var B;
if(b)return c=(c||"fx")+"queue",B=f._data(b,c),d&&(!B||f.isArray(d)?B=f._data(b,c,f.makeArray(d)):B.push(d)),B||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),B=d.length,v=d.shift(),e=f._queueHooks(b,c),s=function(){
f.dequeue(b,c)
};
"inprogress"===v&&(v=d.shift(),B--);
v&&("fx"===c&&d.unshift("inprogress"),delete e.stop,v.call(b,s,e));

!B&&e&&e.empty.fire()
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
var d,B=1,v=f.Deferred(),e=this,s=this.length,j=function(){
--B||v.resolveWith(e,[e])
};
"string"!=typeof b&&(n=b,b=c);
for(b=b||"fx";
s--;
)(d=f._data(e[s],b+"queueHooks"))&&d.empty&&(B++,d.empty.add(j));
return j(),v.promise(n)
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
var c,d,B,v,e,s,j;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ia);
d=0;
for(B=this.length;
d<B;
d++)if(v=this[d],1===v.nodeType)if(!v.className&&1===c.length)v.className=b;
else{
e=" "+v.className+" ";
s=0;
for(j=c.length;
s<j;
s++)0>e.indexOf(" "+c[s]+" ")&&(e+=c[s]+" ");
v.className=f.trim(e)
}
}return this
},removeClass:function(b){
var n,
d,B,v,e,s,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
n=(b||"").split(ia);
s=0;
for(j=this.length;
s<j;
s++)if(B=this[s],1===B.nodeType&&B.className){
d=(" "+B.className+" ").replace(Nb," ");
v=0;
for(e=n.length;
v<e;
v++)for(;
0<=d.indexOf(" "+n[v]+" ");
)d=d.replace(" "+n[v]+" "," ");
B.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,B="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var v,e=0,s=f(this),j=c,g=b.split(ia);
v=g[e++];
)j=B?j:!s.hasClass(v),s[j?"addClass":"removeClass"](v);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var n,d,B,v=this[0];
if(arguments.length)return B=f.isFunction(b),this.each(function(d){
var p,v=f(this);
if(1===this.nodeType&&(B?p=b.call(this,d,v.val()):p=b,null==p?p="":"number"==typeof p?p+="":f.isArray(p)&&(p=f.map(p,function(b){
return null==b?"":b+""
})),n=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!n||!("set"in n)||n.set(this,p,"value")===c))this.value=p
});
if(v)return n=f.valHooks[v.type]||f.valHooks[v.nodeName.toLowerCase()],n&&"get"in n&&(d=n.get(v,
"value"))!==c?d:(d=v.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var c,d,B=b.selectedIndex,v=[],e=b.options,s="select-one"===b.type;
if(0>B)return null;
b=s?B:0;
for(d=s?B+1:e.length;
b<d;
b++)if(c=e[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(s)return c;
v.push(c)
}return s&&!v.length&&e.length?f(e[B]).val():v
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,n,d,B){
var e,j,s=b.nodeType;
if(b&&!(3===s||8===s||2===s)){
if(B&&f.isFunction(f.fn[n]))return f(b)[n](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,n,d);
(B=1!==s||!f.isXMLDoc(b))&&(n=n.toLowerCase(),j=f.attrHooks[n]||(Ob.test(n)?Lb:
ea));
if(d!==c){
if(null===d){
f.removeAttr(b,n);
return
}return j&&"set"in j&&B&&(e=j.set(b,d,n))!==c?e:(b.setAttribute(n,d+""),d)
}return j&&"get"in j&&B&&null!==(e=j.get(b,n))?e:(e=b.getAttribute(n),null===e?c:e)
}
},removeAttr:function(b,c){
var d,B,e,j,s=0;
if(c&&1===b.nodeType)for(B=c.split(ia);
s<B.length;
s++)(e=B[s])&&(d=f.propFix[e]||e,j=Ob.test(e),j||f.attr(b,e,""),b.removeAttribute(Pb?e:d),j&&d in b&&(b[d]=!1))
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
var B,e,j,s=b.nodeType;
if(b&&!(3===s||8===s||2===s))return j=1!==s||!f.isXMLDoc(b),j&&(n=f.propFix[n]||n,e=f.propHooks[n]),d!==c?e&&"set"in e&&(B=e.set(b,d,n))!==c?B:b[n]=d:e&&"get"in e&&null!==(B=e.get(b,n))?B:b[n]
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
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),f.attrHooks.contenteditable={
get:ea.get,set:function(b,c,d){
""===c&&(c="false");
ea.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,d){
f.attrHooks[d]=f.extend(f.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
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
add:function(b,d,p,e,v){
var j,s,g,m,r,l,t,x,C;
if(!(3===b.nodeType||8===b.nodeType||!d||!p||!(j=f._data(b)))){
p.handler&&(t=p,p=t.handler,v=t.selector);

p.guid||(p.guid=f.guid++);
(g=j.events)||(j.events=g={

});
(s=j.handle)||(j.handle=s=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(s.elem,arguments):c
},s.elem=b);
d=f.trim(Sb(d)).split(" ");
for(j=0;
j<d.length;
j++){
m=Qb.exec(d[j])||[];
r=m[1];
l=(m[2]||"").split(".").sort();
C=f.event.special[r]||{

};
r=(v?C.delegateType:C.bindType)||r;
C=f.event.special[r]||{

};
m=f.extend({
type:r,origType:m[1],data:e,handler:p,guid:p.guid,selector:v,needsContext:v&&f.expr.match.needsContext.test(v),
namespace:l.join(".")
},t);
x=g[r];
if(!x&&(x=g[r]=[],x.delegateCount=0,!C.setup||!1===C.setup.call(b,e,l,s)))b.addEventListener?b.addEventListener(r,s,!1):b.attachEvent&&b.attachEvent("on"+r,s);
C.add&&(C.add.call(b,m),m.handler.guid||(m.handler.guid=p.guid));
v?x.splice(x.delegateCount++,0,m):x.push(m);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,v){
var j,s,g,m,r,l,t,x,C,y,q=f.hasData(b)&&f._data(b);
if(q&&(t=q.events)){
c=f.trim(Sb(c||"")).split(" ");
for(j=0;
j<c.length;
j++)if(s=Qb.exec(c[j])||
[],g=m=s[1],s=s[2],g){
x=f.event.special[g]||{

};
g=(e?x.delegateType:x.bindType)||g;
C=t[g]||[];
r=C.length;
s=s?RegExp("(^|\\.)"+s.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(l=0;
l<C.length;
l++)y=C[l],(v||m===y.origType)&&(!d||d.guid===y.guid)&&(!s||s.test(y.namespace))&&(!e||e===y.selector||"**"===e&&y.selector)&&(C.splice(l--,1),y.selector&&C.delegateCount--,x.remove&&x.remove.call(b,y));
0===C.length&&r!==C.length&&((!x.teardown||!1===x.teardown.call(b,s,q.handle))&&f.removeEvent(b,
g,q.handle),delete t[g])
}else for(g in t)f.event.remove(b,g+c[j],d,e,!0);
f.isEmptyObject(t)&&(delete q.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,d,p,e){
if(!p||3!==p.nodeType&&8!==p.nodeType){
var j,g,s,m,r,l,t,L=u.type||u;
m=[];
if(!Rb.test(L+f.event.triggered)&&(0<=L.indexOf("!")&&(L=L.slice(0,-1),j=!0),0<=L.indexOf(".")&&(m=L.split("."),L=m.shift(),m.sort()),p&&!f.event.customEvent[L]||f.event.global[L]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(L,u):new f.Event(L),u.type=L,u.isTrigger=!0,u.exclusive=j,u.namespace=m.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>L.indexOf(":")?"on"+L:"",p){
if(u.result=c,u.target||(u.target=p),d=null!=d?f.makeArray(d):[],d.unshift(u),r=f.event.special[L]||{

},!(r.trigger&&!1===r.trigger.apply(p,d))){
t=[[p,r.bindType||L]];
if(!e&&!r.noBubble&&!f.isWindow(p)){
g=r.delegateType||L;
j=Rb.test(g+L)?p:p.parentNode;
for(s=p;
j;
j=j.parentNode)t.push([j,g]),
s=j;
s===(p.ownerDocument||D)&&t.push([s.defaultView||s.parentWindow||b,g])
}for(g=0;
g<t.length&&!u.isPropagationStopped();
g++)j=t[g][0],u.type=t[g][1],(l=(f._data(j,"events")||{

})[u.type]&&f._data(j,"handle"))&&l.apply(j,d),(l=m&&j[m])&&f.acceptData(j)&&l.apply&&!1===l.apply(j,d)&&u.preventDefault();
return u.type=L,!e&&!u.isDefaultPrevented()&&(!r._default||!1===r._default.apply(p.ownerDocument,d))&&("click"!==L||!f.nodeName(p,"a"))&&f.acceptData(p)&&m&&p[L]&&("focus"!==L&&"blur"!==L||0!==u.target.offsetWidth)&&
!f.isWindow(p)&&(s=p[m],s&&(p[m]=null),f.event.triggered=L,p[L](),f.event.triggered=c,s&&(p[m]=s)),u.result
}
}else for(g in p=f.cache,p)p[g].events&&p[g].events[L]&&f.event.trigger(u,d,p[g].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var d,p,e,j,g,s,m=(f._data(this,"events")||{

})[u.type]||[],r=m.delegateCount,l=aa.call(arguments),t=!u.exclusive&&!u.namespace,L=f.event.special[u.type]||{

},x=[];
l[0]=u;
u.delegateTarget=this;
if(!(L.preDispatch&&!1===L.preDispatch.call(this,u))){
if(r&&
(!u.button||"click"!==u.type))for(p=u.target;
p!=this;
p=p.parentNode||this)if(!0!==p.disabled||"click"!==u.type){
j={

};
g=[];
for(d=0;
d<r;
d++)e=m[d],s=e.selector,j[s]===c&&(j[s]=e.needsContext?0<=f(s,this).index(p):f.find(s,this,null,[p]).length),j[s]&&g.push(e);
g.length&&x.push({
elem:p,matches:g
})
}m.length>r&&x.push({
elem:this,matches:m.slice(r)
});
for(d=0;
d<x.length&&!u.isPropagationStopped();
d++){
j=x[d];
u.currentTarget=j.elem;
for(p=0;
p<j.matches.length&&!u.isImmediatePropagationStopped();
p++)if(e=j.matches[p],
t||!u.namespace&&!e.namespace||u.namespace_re&&u.namespace_re.test(e.namespace))u.data=e.data,u.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(j.elem,l),e!==c&&(u.result=e,!1===e&&(u.preventDefault(),u.stopPropagation()))
}return L.postDispatch&&L.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,e,j,g=d.button,s=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||D,e=f.documentElement,j=f.body,b.pageX=d.clientX+(e&&e.scrollLeft||j&&j.scrollLeft||0)-(e&&e.clientLeft||
j&&j.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||j&&j.scrollTop||0)-(e&&e.clientTop||j&&j.clientTop||0)),!b.relatedTarget&&s&&(b.relatedTarget=s===b.target?d.toElement:s),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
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
var u,d=b.relatedTarget,e=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=e.origType,u=e.handler.apply(this,arguments),b.type=c;
return u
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
var m,s;
if("object"==typeof b){
"string"!=typeof d&&(p=p||d,d=c);
for(s in b)this.on(s,d,p,b[s],j);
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
var Wc=b,F=function(b,c,d,f){
d=d||[];
c=c||X;
var e,j,s,g,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
s=Ma(c);
if(!s&&!f&&(e=Xc.exec(b)))if(g=e[1])if(9===m){
j=c.getElementById(g);
if(!j||!j.parentNode)return d;
if(j.id===g)return d.push(j),d
}else{
if(c.ownerDocument&&
(j=c.ownerDocument.getElementById(g))&&Tb(c,j)&&j.id===g)return d.push(j),d
}else{
if(e[2])return ra.apply(d,sa.call(c.getElementsByTagName(b),0)),d;
if((g=e[3])&&Ub&&c.getElementsByClassName)return ra.apply(d,sa.call(c.getElementsByClassName(g),0)),d
}return fb(b.replace(Na,"$1"),c,d,f,s)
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
for(var e,j=b([],d.length,c),s=j.length;
s--;
)d[e=j[s]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,j,s,g,m;
if(s=Wb[G][b])return c?0:s.slice(0);
s=b;
g=[];
for(m=M.preFilter;
s;
){
if(!d||(f=Yc.exec(s)))f&&(s=s.slice(f[0].length)),g.push(e=[]);
d=!1;
if(f=Zc.exec(s))e.push(d=new Xb(f.shift())),s=s.slice(d.length),d.type=f[0].replace(Na," ");
for(j in M.filter)(f=Pa[j].exec(s))&&
(!m[j]||(f=m[j](f,X,!0)))&&(e.push(d=new Xb(f.shift())),s=s.slice(d.length),d.type=j,d.matches=f);
if(!d)break
}return c?s.length:s?F.error(b):Wb(b,g).slice(0)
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
if((p=c[G])===m)return c.sizset;
if("string"==typeof p&&
0===p.indexOf(g)){
if(c.sizset)return c
}else{
c[G]=m;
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
for(var j,s=[],g=0,m=b.length,r=null!=c;
g<m;
g++)if(j=b[g])if(!d||d(j,f,e))s.push(j),r&&c.push(g);
return s
},jb=function(b,c,d,f,e,j){
return f&&!f[G]&&(f=jb(f)),e&&!e[G]&&(e=jb(e,j)),Y(function(j,g,m,r){
if(!j||!e){
var A,l,t=[],x=[],C=g.length;
if(!(l=j)){
l=c||"*";
var y=
m.nodeType?[m]:m,q=[];
A=0;
for(var z=y.length;
A<z;
A++)F(l,y[A],q,j);
l=q
}y=b&&(j||!c)?Ra(l,t,b,m,r):l;
q=d?e||(j?b:C||f)?[]:g:y;
d&&d(y,q,m,r);
if(f){
l=Ra(q,x);
f(l,[],m,r);
for(m=l.length;
m--;
)if(A=l[m])q[x[m]]=!(y[x[m]]=A)
}if(j)for(m=b&&q.length;
m--;
){
if(A=q[m])j[t[m]]=!(g[t[m]]=A)
}else q=Ra(q===g?q.splice(C,q.length):q),e?e(null,g,q,r):ra.apply(g,q)
}
})
},kb=function(b){
var c,d,f,e=b.length,j=M.relative[b[0].type];
d=j||M.relative[" "];
for(var g=j?1:0,m=hb(function(b){
return b===c
},d,!0),r=hb(function(b){
return-1<
Yb.call(c,b)
},d,!0),l=[function(b,d,u){
return!j&&(u||d!==Sa)||((c=d).nodeType?m(b,d,u):r(b,d,u))
}];
g<e;
g++)if(d=M.relative[b[g].type])l=[hb(ib(l),d)];
else{
d=M.filter[b[g].type].apply(null,b[g].matches);
if(d[G]){
for(f=++g;
f<e&&!M.relative[b[f].type];
f++);
return jb(1<g&&ib(l),1<g&&b.slice(0,g-1).join("").replace(Na,"$1"),d,g<f&&kb(b.slice(g,f)),f<e&&kb(b=b.slice(f)),f<e&&b.join(""))
}l.push(d)
}return ib(l)
},fb=function(b,c,d,f,e){
var j,g,m,r,l=Qa(b);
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
if(M.relative[r=m.type])break;
if(r=M.find[r])if(f=r(m.matches[0].replace(na,""),lb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(j,1);
b=f.length&&g.join("");
if(!b)return ra.apply(d,sa.call(f,0)),d;
break
}
}
}return mb(b,l)(f,c,e,d,lb.test(b)),d
},Zb=function(){

},gb,nb,M,Ta,Ma,Tb,mb,ob,Aa,Sa,$b=!0,
G=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,za=0,$c=0,ad=[].pop,ra=[].push,sa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[G]=null==c||c,b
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
b.id=G+0;
b.innerHTML="<a name='"+G+"'></a><div name='"+G+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(G).length===2+X.getElementsByName(G+0).length;
return nb=!X.getElementById(G),W.removeChild(b),c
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
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ta=F.getText=function(b){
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
Ma=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=F.contains=W.contains?function(b,c){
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
F.attr=function(b,c){
var d,f=Ma(b);
return f||(c=c.toLowerCase()),(d=M.attrHandle[c])?d(b):f||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
M=F.selectors={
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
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
var c=ac[G][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=F.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,u;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
u=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(u++,b===c));
c=c.nextSibling);

}return u-=f,u===d||0===u%d&&0<=u/d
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
var d,f=M.pseudos[b]||M.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return f[G]?f(c):1<f.length?(d=[b,b,"",c],M.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var u,e=f(b,c),p=e.length;
p--;
)u=Yb.call(b,e[p]),b[u]=!(d[u]=e[p])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=mb(b.replace(Na,"$1"));

return f[G]?Y(function(b,c,d,u){
u=f(b,null,u,[]);
for(var n=b.length;
n--;
)if(d=u[n])b[n]=!(c[n]=d)
}):function(b,u,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<F(b,c).length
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
F.uniqueSort=function(b){
var c,d=1;
Aa=$b;
b.sort(ob);
if(Aa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=F.compile=function(b,c){
var d,f=[],e=[],j=bc[G][b];
if(!j){
c||(c=Qa(b));
for(d=c.length;
d--;
)j=kb(c[d]),j[G]?f.push(j):e.push(j);
var g=0<f.length,m=0<e.length,r=function(b,c,d,u,n){
var j,p,l=[],A=0,t="0",x=b&&[],C=null!=n,q=Sa,y=b||m&&M.find.TAG("*",n&&c.parentNode||c),z=za+=null==q?1:Math.E;
for(C&&(Sa=c!==X&&c,gb=r.el);
null!=(n=y[t]);
t++){
if(m&&n){
for(j=0;
p=e[j];
j++)if(p(n,c,d)){
u.push(n);
break
}C&&(za=z,gb=
++r.el)
}g&&((n=!p&&n)&&A--,b&&x.push(n))
}A+=t;
if(g&&t!==A){
for(j=0;
p=f[j];
j++)p(x,l,c,d);
if(b){
if(0<A)for(;
t--;
)!x[t]&&!l[t]&&(l[t]=ad.call(u));
l=Ra(l)
}ra.apply(u,l);
C&&!b&&0<l.length&&1<A+f.length&&F.uniqueSort(u)
}return C&&(za=z,Sa=q),x
};
d=(r.el=0,g?Y(r):r);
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
var j,g,m=!0,r=G;
g=c;
j=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
j=Qa(b);
(m=c.getAttribute("id"))?r=m.replace(jd,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(g=j.length;
g--;
)j[g]=r+j[g].join("");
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
}),Ua=RegExp(Ua.join("|")),F.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!Ma(b)&&!Ua.test(c)&&(!Z||!Z.test(c)))try{
var d=Va.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<F(c,null,null,[b]).length
})
}M.pseudos.nth=M.pseudos.eq;
M.filters=Zb.prototype=M.pseudos;
M.setFilters=new Zb;
F.attr=f.attr;
f.find=F;
f.expr=F.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
F.uniqueSort;
f.text=F.getText;
f.isXMLDoc=F.isXML;
f.contains=F.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=f.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,j,g,m,r=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=r.length;
c<d;
c++)if(f.contains(r[c],this))return!0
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
return this.pushStack(q(d[0])||q(e[0])?e:f.unique(e))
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
return z(b,"nextSibling")
},prev:function(b){
return z(b,"previousSibling")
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
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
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
}catch(u){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var j,g,m,s=0,r=b[0],l=[],t=this.length;
if(!f.support.checkClone&&1<t&&"string"==typeof r&&hc.test(r))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(r))return this.each(function(j){
var g=f(this);
b[0]=r.call(this,j,d?g.html():c);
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
s<t;
s++)e.call(d&&f.nodeName(this[s],"table")?this[s].getElementsByTagName("tbody")[0]||this[s].appendChild(this[s].ownerDocument.createElement("tbody")):this[s],s===j?m:f.clone(m,!0,!0))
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
var j,g,m,s=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof s&&512>s.length&&d===D&&"<"===s.charAt(0)&&!sd.test(s)&&(f.support.checkClone||!hc.test(s))&&(f.support.html5Clone||!sb.test(s))&&(g=!0,j=f.fragments[s],m=j!==c),j||(j=d.createDocumentFragment(),f.clean(b,d,j,e),g&&(f.fragments[s]=m&&j)),{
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
var e,g,r,s;
f.support.html5Clone||f.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?s=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(s=tb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
j(b,s);
e=m(b);
g=m(s);
for(r=0;
e[r];
++r)g[r]&&j(e[r],g[r])
}if(c&&(y(b,s),d)){
e=m(b);
g=m(s);
for(r=0;
e[r];
++r)y(e[r],g[r])
}return s
},clean:function(b,c,d,e){
var j,g,m,l,t,C,q,y=c===D&&ic,z=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(j=0;
null!=(m=b[j]);
j++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(qd.test(m)){
y=y||x(c);
C=c.createElement("div");
y.appendChild(C);
m=m.replace(fc,"<$1></$2>");
g=(gc.exec(m)||["",""])[1].toLowerCase();
l=V[g]||V._default;
t=l[0];
for(C.innerHTML=l[1]+m+l[2];
t--;
)C=C.lastChild;
if(!f.support.tbody){
t=pd.test(m);
l="table"===g&&!t?C.firstChild&&C.firstChild.childNodes:"<table>"===l[1]&&!t?C.childNodes:[];
for(g=l.length-1;
0<=g;
--g)f.nodeName(l[g],"tbody")&&!l[g].childNodes.length&&l[g].parentNode.removeChild(l[g])
}!f.support.leadingWhitespace&&rb.test(m)&&C.insertBefore(c.createTextNode(rb.exec(m)[0]),
C.firstChild);
m=C.childNodes;
C.parentNode.removeChild(C)
}else m=c.createTextNode(m);
m.nodeType?z.push(m):f.merge(z,m)
}C&&(m=C=y=null);
if(!f.support.appendChecked)for(j=0;
null!=(m=z[j]);
j++)f.nodeName(m,"input")?r(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),r);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(j=0;
null!=(m=z[j]);
j++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(q=f.grep(f.merge([],m.getElementsByTagName("script")),b),z.splice.apply(z,[j+1,0].concat(q)),j+=q.length)
}return z
},cleanData:function(b,c){
for(var d,e,j,g,m=0,r=f.expando,l=f.cache,t=f.support.deleteExpando,C=f.event.special;
null!=(j=b[m]);
m++)if(c||f.acceptData(j))if(d=(e=j[r])&&l[e]){
if(d.events)for(g in d.events)C[g]?f.event.remove(j,g):f.removeEvent(j,g,d.handle);
l[e]&&(delete l[e],t?delete j[r]:j.removeAttribute?j.removeAttribute(r):j[r]=null,f.deletedIds.push(e))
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
return I(this,!0)
},hide:function(){
return I(this)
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
var g,m,r,l=f.camelCase(d),t=b.style;
d=f.cssProps[l]||(f.cssProps[l]=C(t,l));
r=f.cssHooks[d]||f.cssHooks[l];
if(e===c)return r&&"get"in r&&(g=r.get(b,
!1,j))!==c?g:t[d];
m=typeof e;
"string"===m&&(g=yd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),m="number");
if(!(null==e||"number"===m&&isNaN(e)))if("number"===m&&!f.cssNumber[l]&&(e+="px"),!r||!("set"in r)||(e=r.set(b,e,j))!==c)try{
t[d]=e
}catch(x){

}
}
},css:function(b,d,e,j){
var g,m,r,l=f.camelCase(d);
return d=f.cssProps[l]||(f.cssProps[l]=C(b.style,l)),r=f.cssHooks[d]||f.cssHooks[l],r&&"get"in r&&(g=r.get(b,!0,j)),g===c&&(g=R(b,d)),"normal"===g&&d in kc&&(g=kc[d]),e||j!==c?(m=parseFloat(g),e||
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
var e,j,g,m,r=b.getComputedStyle(c,null),l=c.style;
return r&&(e=r[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),Ba.test(e)&&jc.test(d)&&(j=l.width,g=l.minWidth,m=l.maxWidth,l.minWidth=l.maxWidth=l.width=e,e=r.width,l.width=j,l.minWidth=g,l.maxWidth=m)),e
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
return J(b,d,e?va(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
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
jc.test(b)||(f.cssHooks[b+c].set=J)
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
var j,g,m,r=this,l=b.indexOf(" ");
return 0<=l&&(j=b.slice(l,b.length),b=b.slice(0,l)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&r.each(e,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
r.html(j?f("<div>").append(b.replace(Id,"")).find(j):b)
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
var u,p,t,x,A,I=d;
if(2!==F){
F=2;
l&&clearTimeout(l);
r=c;
g=n||"";
H.readyState=0<b?4:0;
if(m){
x=q;
n=H;
var E,S,da,K,M=x.contents,N=x.dataTypes,Q=x.responseFields;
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
}K||(K=S)
}da=da||K
}x=m=da?(da!==N[0]&&N.unshift(da),m[da]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(A=H.getResponseHeader("Last-Modified"),A&&(f.lastModified[j]=A),A=H.getResponseHeader("Etag"),A&&(f.etag[j]=A)),304===b)I="notmodified",u=!0;
else{
var G;
a:{
u=q;
p=x;
var P,I=u.dataTypes.slice();

m=I[0];
E={

};
S=0;
u.dataFilter&&(p=u.dataFilter(p,u.dataType));
if(I[1])for(G in u.converters)E[G.toLowerCase()]=u.converters[G];
for(;
t=I[++S];
)if("*"!==t){
if("*"!==m&&m!==t){
G=E[m+" "+t]||E["* "+t];
if(!G)for(P in E)if(A=P.split(" "),A[1]===t&&(G=E[m+" "+A[0]]||E["* "+A[0]])){
!0===G?G=E[P]:!0!==E[P]&&(t=A[0],I.splice(S--,0,t));
break
}if(!0!==G)if(G&&u["throws"])p=G(p);
else try{
p=G(p)
}catch(R){
G={
state:"parsererror",error:G?R:"No conversion from "+m+" to "+t
};
break a
}
}m=t
}G={
state:"success",data:p
}
}u=
G;
I=u.state;
p=u.data;
t=u.error;
u=!t
}else if(t=I,!I||b)I="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||I)+"";
u?O.resolveWith(y,[p,I,H]):O.rejectWith(y,[H,I,t]);
H.statusCode(J);
J=c;
C&&z.trigger("ajax"+(u?"Success":"Error"),[H,q,u?p:t]);
D.fireWith(y,[H,I]);
C&&(z.trigger("ajaxComplete",[H,q]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var j,g,m,r,l,t,C,x,q=f.ajaxSetup({

},d),y=q.context||q,z=y!==q&&(y.nodeType||y instanceof f)?f(y):f.event,O=f.Deferred(),D=f.Callbacks("once memory"),
J=q.statusCode||{

},I={

},E={

},F=0,K="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
I[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!m)for(m={

};
d=Fd.exec(g);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(q.mimeType=b),this
},abort:function(b){
return b=b||K,r&&r.abort(b),e(0,b),this
}
};
O.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=D.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)J[c]=[J[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Ed,"").replace(Hd,ta[1]+"//");
q.dataTypes=f.trim(q.dataType||"*").toLowerCase().split(ia);
null==q.crossDomain&&(t=nc.exec(q.url.toLowerCase())||!1,q.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==ta.join(":")+(ta[3]?"":"http:"===ta[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=f.param(q.data,
q.traditional));
ca($a,q,d,H);
if(2===F)return H;
C=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Gd.test(q.type);
C&&0===f.active++&&f.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(mc.test(q.url)?"&":"?")+q.data,delete q.data),j=q.url,!1===q.cache)){
t=f.now();
var M=q.url.replace(Jd,"$1_="+t);
q.url=M+(M===q.url?(mc.test(q.url)?"&":"?")+"_="+t:"")
}(q.data&&q.hasContent&&!1!==q.contentType||d.contentType)&&H.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(j=j||q.url,
f.lastModified[j]&&H.setRequestHeader("If-Modified-Since",f.lastModified[j]),f.etag[j]&&H.setRequestHeader("If-None-Match",f.etag[j]));
H.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+qc+";
 q=0.01":""):q.accepts["*"]);
for(x in q.headers)H.setRequestHeader(x,q.headers[x]);
if(!q.beforeSend||!1!==q.beforeSend.call(y,H,q)&&2!==F){
K="abort";
for(x in{
success:1,error:1,complete:1
})H[x](q[x]);
if(r=ca(pc,q,d,H)){
H.readyState=1;
C&&z.trigger("ajaxSend",
[H,q]);
q.async&&0<q.timeout&&(l=setTimeout(function(){
H.abort("timeout")
},q.timeout));
try{
F=1,r.send(I,e)
}catch(N){
if(2>F)e(-1,N);
else throw N;

}
}else e(-1,"No Transport");
return H
}return H.abort()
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
var g,m,r,l=d.data,t=d.url,q=!1!==d.jsonp,x=q&&Xa.test(t),
C=q&&!x&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xa.test(l);
if("jsonp"===d.dataTypes[0]||x||C)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[g],x?d.url=t.replace(Xa,"$1"+g):C?d.data=l.replace(Xa,"$1"+g):q&&(d.url+=(Kd.test(t)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return r||f.error(g+" was not called"),r[0]
},d.dataTypes[0]="json",b[g]=function(){
r=arguments
},j.always(function(){
b[g]=
m;
d[g]&&(d.jsonpCallback=e.jsonpCallback,rc.push(g));
r&&f.isFunction(m)&&m(r[0]);
r=m=c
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
var m,r,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(r in d.xhrFields)l[r]=
d.xhrFields[r];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!j["X-Requested-With"]&&(j["X-Requested-With"]="XMLHttpRequest");
try{
for(r in j)l.setRequestHeader(r,j[r])
}catch(t){

}l.send(d.hasContent&&d.data||null);
e=function(b,j){
var r,p,t,q,x;
try{
if(e&&(j||4===l.readyState))if(e=c,m&&(l.onreadystatechange=f.noop,vb&&delete ua[m]),j)4!==l.readyState&&l.abort();
else{
r=l.status;
t=l.getAllResponseHeaders();
q={

};
(x=l.responseXML)&&x.documentElement&&(q.xml=x);
try{
q.text=
l.responseText
}catch(C){

}try{
p=l.statusText
}catch(y){
p=""
}!r&&d.isLocal&&!d.crossDomain?r=q.text?200:404:1223===r&&(r=204)
}
}catch(A){
j||g(-1,A)
}q&&g(r,p,q,t)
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
var e,j,g,m,r,l,t=this,q=b.style,x={

},C=[],y=b.nodeType&&O(b);
d.queue||
(r=f._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,l=r.empty.fire,r.empty.fire=function(){
r.unqueued||l()
}),r.unqueued++,t.always(function(){
t.always(function(){
r.unqueued--;
f.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[q.overflow,q.overflowX,q.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===Q(b.nodeName)?q.display="inline-block":q.zoom=1));
d.overflow&&(q.overflow="hidden",
f.support.shrinkWrapBlocks||t.done(function(){
q.overflow=d.overflow[0];
q.overflowX=d.overflow[1];
q.overflowY=d.overflow[2]
}));
for(e in c)j=c[e],Nd.exec(j)&&(delete c[e],j!==(y?"hide":"show")&&C.push(e));
if(j=C.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
y?f(b).show():t.done(function(){
f(b).hide()
});
t.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in x)f.style(b,c,x[c])
});
for(e=0;
e<j;
e++)c=C[e],m=t.createTween(c,y?g[c]:0),x[c]=g[c]||f.style(b,c),c in g||(g[c]=m.start,y&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],wa={
"*":[function(b,c){
var d,e,j=this.createTween(b,c),g=Od.exec(c),m=j.cur(),r=+m||0,l=1,t=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&r){
r=f.css(j.elem,b,!0)||d||1;
do l=l||".5",r/=l,f.style(j.elem,b,r+e);
while(l!==(l=j.cur()/m)&&1!==l&&--t)
}j.unit=e;
j.start=r;
j.end=g[1]?r+(g[1]+1)*d:d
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
var d,e,j,g,m,r,l,t={
top:0,left:0
},q=this[0],x=q&&q.ownerDocument;
if(x)return(e=x.body)===q?f.offset.bodyOffset(q):(d=x.documentElement,f.contains(d,q)?("undefined"!=typeof q.getBoundingClientRect&&(t=q.getBoundingClientRect()),j=Db(x),g=d.clientTop||e.clientTop||0,m=d.clientLeft||e.clientLeft||0,r=j.pageYOffset||d.scrollTop,l=j.pageXOffset||d.scrollLeft,{
top:t.top+r-g,left:t.left+l-m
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
var j=f(b),g=j.offset(),m=f.css(b,"top"),r=f.css(b,"left"),l={

},t={

},q,x;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[m,r])?(t=j.position(),q=t.top,x=t.left):(q=parseFloat(m)||0,x=parseFloat(r)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(l.top=c.top-g.top+q);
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
var m=arguments.length&&(e||"boolean"!=typeof j),r=e||(!0===j||!0===g?"margin":"border");
return f.access(this,function(d,e,j){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):j===c?f.css(d,e,j,r):f.style(d,e,j,r)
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
ig.ua.mobile||$("#tempdiv").hide();
for(var b=navigator.userAgent.split(" "),c=null,d=0;
d<b.length;
d++)"Version/"==b[d].substr(0,8)&&(c=b[d]);
b=window.chrome;
-1<navigator.userAgent.indexOf("Chrome")&&null==c?ig.ua.mobile&&null!==b&&void 0!==b&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),90==
Math.abs(window.orientation)&&(c=document.body.offsetHeight,c<minHeight&&(minHeight=c),c=portraitMode?document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&$("#scrollDown").hide()
}),
window.addEventListener("resize",function(){
0==window.orientation&&$("#scrollDown").hide();
if(90==Math.abs(window.orientation)){
var b=portraitMode?document.getElementById("orientate"):document.getElementById("game"),c=document.getElementById("tempdiv");
b.clientHeight+c.clientHeight>minHeight?$("#scrollDown").hide():$("#scrollDown").show()
}
})):($("#scrollDown").hide(),$("#tempdiv").hide())
}
}
function orientationHandler(){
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
document.ontouchmove=function(){
window.scrollTo(0,1)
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var q=0,z=c[g].m.length;
q<z;
q++)if(d=c[g].m[q],""!==b.canPlayType(d)){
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
}var q=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
q.prototype={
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
var z=new q,q=null;
if(!e)var q=new Audio,t={
mp3:!!q.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!q.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!q.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!q.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(q.canPlayType("audio/x-m4a;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(q.canPlayType("audio/x-mp4;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!q.canPlayType('audio/webm;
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
z._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var r=0;
r<d._urls.length;
r++){
var l,q;
if(d._format)l=d._format;
else if(q=d._urls[r].toLowerCase().split("?")[0],l=
(l=q.match(/.+\.([^?]+)(\?|$)/))&&2<=l.length?l:q.match(/data\:audio\/([^?]+);
/))l=l[1];
else{
d.on("loaderror");
return
}if(t[l]){
g=d._urls[r];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var x=g;
if(x in b)d._duration=b[x].duration,y(d);
else{
var J=new XMLHttpRequest;
J.open("GET",x,!0);
J.responseType="arraybuffer";
J.onload=function(){
c.decodeAudioData(J.response,function(c){
c&&(b[x]=c,y(d,c))
},function(){
d.on("loaderror")
})
};
J.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
J.send()
}catch(va){
J.onerror()
}
}
}else{
var E=new Audio;
d._audioNode.push(E);
E.src=g;
E._pos=0;
E.preload="auto";
E.volume=z._muted?0:d._volume*z.volume();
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
var t=0<l._pos?l._pos:g._sprite[d][0]/1E3,q=g._sprite[d][1]/1E3-l._pos,x=!(!g._loop&&!g._sprite[d][2]),y="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",E,Q={
id:y,sprite:d,loop:x
};
E=setTimeout(function(){
!g._webAudio&&x&&g.stop(Q.id,Q.timer).play(d,Q.id);
g._webAudio&&!x&&(g._nodeById(Q.id).paused=!0,g._nodeById(Q.id)._pos=0);
!g._webAudio&&!x&&g.stop(Q.id,Q.timer);
g.on("end",y)
},1E3*q);
g._onendTimer.push(E);
Q.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
E=g._sprite[d][0]/1E3;
var N=g._sprite[d][1]/1E3;
l.id=y;
l.paused=!1;
E=[x,E,N];
N=g._nodeById(y);
N.bufferSource=c.createBufferSource();
N.bufferSource.buffer=
b[g._src];
N.bufferSource.connect(N.panner);
N.bufferSource.loop=E[0];
E[0]&&(N.bufferSource.loopStart=E[1],N.bufferSource.loopEnd=E[1]+E[2]);
N.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,t,q):l.bufferSource.start(0,t,q)
}else if(4===l.readyState)l.id=y,l.currentTime=t,l.muted=z._muted,l.volume=g._volume*z.volume(),setTimeout(function(){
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
"function"===typeof e&&e(y);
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
b*z.volume());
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
var l=this,t=Math.abs(b-c),q=b>c?"down":"up",t=t/0.01,x=d/t;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,e,g)
}),l;
l.volume(b,g);
for(var y=1;
y<=t;
y++)(function(){
var b=Math.round(1E3*(l._volume+("up"===q?0.01:-0.01)*y))/1E3;
setTimeout(function(){
l.volume(b,g);
b===c&&e&&e()
},x*y)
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
c=z._howls.indexOf(this);
null!==c&&0<=c&&z._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var y=function(b,c){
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
Howler:z,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=z,exports.Howl=x);
window.Howler=z;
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
var q=l.getContext("2d");
ig.System.SCALE.CRISP(l,q);
var z=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var I=b.width/z,J=b.height/z;
l.width=Math.ceil(I);
l.height=Math.ceil(J);
q.drawImage(b,
0,0,I,J);
return 1===z?q.getImageData(c,d,e,g):q.getImageDataHD(c,d,e,g)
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
var l=!1,q=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&q.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
for(var m in c)g[m]="function"==typeof c[m]&&"function"==typeof e[m]&&q.test(c[m])?function(b,c){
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
d.inject=z;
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
for(var l=g.getContext("2d"),q=l.getImageData(0,0,c,d),z=0;
z<d;
z++)for(var t=0;
t<c;
t++){
var x=4*(Math.floor(z/b)*this.width+Math.floor(t/b)),y=4*(z*c+t);
q.data[y]=e.data[x];
q.data[y+1]=e.data[x+1];
q.data[y+2]=e.data[x+2];
q.data[y+3]=e.data[x+3]
}l.putImageData(q,0,0);
this.data=
g
},draw:function(b,c,d,e,g,l){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
l=(l?l:this.height)*q;
ig.system.context.drawImage(this.data,d?d*q:0,e?e*q:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,l,q){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var z=ig.system.scale,t=Math.floor(e*z),x=Math.floor(g*z),y=l?-1:1,j=q?-1:1;
if(l||q)ig.system.context.save(),ig.system.context.scale(y,j);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*z,Math.floor(d*e/this.width)*g*z,t,x,ig.system.getDrawPos(b)*y-(l?t:0),ig.system.getDrawPos(c)*j-(q?x:0),t,x);
(l||q)&&ig.system.context.restore();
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
d&&(l.addEventListener("canplaythrough",function z(c){
l.removeEventListener("canplaythrough",z,!1);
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
},voSoundsToLoad:[],SOUNDKEY:"MJongSound",sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",
path:"media/audio/opening/kittyopening"
},{
name:"ding",path:"media/audio/ding"
},{
name:"click",path:"media/audio/click"
},{
name:"fail",path:"media/audio/fail"
},{
name:"success",path:"media/audio/success"
},{
name:"match",path:"media/audio/match"
},{
name:"alert",path:"media/audio/alert"
}],debug:!1,soundPos:{
x:180,minX:100,maxX:180
},musicPos:{
x:180,minX:100,maxX:180
},init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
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
this.bgmPlaying&&
(ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):(ig.music.pause(),ig.music.volume=0),this.bgmPlaying=!1)
},playBackgroundMusic:function(){
this.bgmPlaying||(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):(ig.music.play(),ig.music.volume=1),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||
!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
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
i++)ig.resources[i].multiChannel&&
ig.resources[i].stop();
Howler.mute();
this.debug&&console.log("Sounds muted")
},_unMuteSounds:function(){
Howler.unmute();
ig.Sound.enabled=!0;
this.debug&&console.log("Sounds can play")
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this.stopBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this.playBackgroundMusic(),
ig.soundHandler.loadSoundPositions(),this.muted=!1)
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
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):
this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
},setSoundVolume:function(b){
this.storedVolume.sound=b;
Howler.volume(b)
},
setMusicVolume:function(b){
ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(b),this.storedVolume.music=b):(ig.music.play(),this.storedVolume.music=b,ig.music.volume=b)
},adjustSound:function(){
var b=(this.soundPos.x-this.soundPos.minX)/(this.soundPos.maxX-this.soundPos.minX);
0>=b?(this._muteSounds(),this.muted=!0,this.setForceMuted(!0)):(this.setSoundVolume(1*
b),this._unMuteSounds(),this.muted=!1,this.setForceMuted(!1))
},adjustMusic:function(){
var b=(this.musicPos.x-this.musicPos.minX)/(this.musicPos.maxX-this.musicPos.minX);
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
ig.game.storage.isSet(b)&&(b=JSON.parse(c),this.soundPos=b.soundPos,this.musicPos=b.musicPos,this.adjustSound(),this.adjustMusic())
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
}function isHidden(){
var b=getHiddenProp();
return!b?!1:document[b]
}var visProp=getHiddenProp();
if(visProp){
var evtname=visProp.replace(/[H|h]idden/,"")+"visibilitychange";
document.addEventListener(evtname,visChange)
}
function visChange(){
isHidden()?ig.soundHandler&&ig.soundHandler.focusBlurMute():(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.focusBlurUnmute())
}ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,e,g,l,q){
ig.system=new ig.System(b,d,e,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (q||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,g,l,q,z){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<x)for(var y=g/x,j=l/x,m=0;
m<x&&(y||j)&&!(this._traceStep(t,
b,c,y,j,q,z,g,l,m),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=y=0),t.collision.y&&(l=j=0),t.collision.slope);
m++);
else this._traceStep(t,b,c,g,l,q,z,g,l,0);
return t
},_traceStep:function(b,c,g,l,q,z,t,x,y,j){
b.pos.x+=l;
b.pos.y+=q;
var m=0;
if(l){
var r=0<l?z:0,C=0>l?this.tilesize:0,m=Math.max(Math.floor(g/this.tilesize),0),O=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
l=Math.floor((b.pos.x+r)/this.tilesize);
var I=Math.floor((c+r)/this.tilesize);
if(0<j||l==I||0>I||I>=this.width)I=-1;
if(0<=l&&l<this.width)for(var J=
m;
J<O&&!(-1!=I&&(m=this.data[J][I],1<m&&m<=this.lastSlope&&this._checkTileDef(b,m,c,g,x,y,z,t,I,J)));
J++)if(m=this.data[J][l],1==m||m>this.lastSlope||1<m&&this._checkTileDef(b,m,c,g,x,y,z,t,l,J)){
if(1<m&&m<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=m;
c=b.pos.x=l*this.tilesize-r+C;
x=0;
break
}
}if(q){
r=0<q?t:0;
q=0>q?this.tilesize:0;
m=Math.max(Math.floor(b.pos.x/this.tilesize),0);
C=Math.min(Math.ceil((b.pos.x+z)/this.tilesize),this.width);
J=Math.floor((b.pos.y+r)/this.tilesize);

O=Math.floor((g+r)/this.tilesize);
if(0<j||J==O||0>O||O>=this.height)O=-1;
if(0<=J&&J<this.height)for(l=m;
l<C&&!(-1!=O&&(m=this.data[O][l],1<m&&m<=this.lastSlope&&this._checkTileDef(b,m,c,g,x,y,z,t,l,O)));
l++)if(m=this.data[J][l],1==m||m>this.lastSlope||1<m&&this._checkTileDef(b,m,c,g,x,y,z,t,l,J)){
if(1<m&&m<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=m;
b.pos.y=J*this.tilesize-r+q;
break
}
}
},_checkTileDef:function(b,c,g,l,q,z,t,x,y,j){
var m=this.tiledef[c];
if(!m)return!1;
c=(m[2]-
m[0])*this.tilesize;
var r=(m[3]-m[1])*this.tilesize,C=m[4];
t=g+q+(0>r?t:0)-(y+m[0])*this.tilesize;
x=l+z+(0<c?x:0)-(j+m[1])*this.tilesize;
if(0<c*x-r*t){
if(0>q*-r+z*c)return C;
y=Math.sqrt(c*c+r*r);
j=r/y;
y=-c/y;
var O=t*j+x*y,m=j*O,O=y*O;
if(m*m+O*O>=q*q+z*z)return C||0.5>c*(x-z)-r*(t-q);
b.pos.x=g+q-m;
b.pos.y=l+z-O;
b.collision.slope={
x:c,y:r,nx:j,ny:y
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
var g=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,z=c*this.chunkSize/ig.system.scale%this.tilesize;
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
var y=this.data[x+c][e+b];

y&&this.tiles.drawTile(e*this.tilesize-q,x*this.tilesize-z,y-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,z=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),l=Math.min(l,z));
for(var t=0;
e<l;
e++){
for(var x=0,y=d;
y<g;
y++){
var j=this.preRenderedChunks[e%z][y%q],m=-b+y*this.chunkSize-x,r=-c+e*this.chunkSize-t;
ig.system.context.drawImage(j,m,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(m,r,this.chunkSize,this.chunkSize));
this.repeat&&j.width<this.chunkSize&&m+j.width<ig.system.realWidth&&(x=this.chunkSize-j.width,g++)
}this.repeat&&j.height<this.chunkSize&&r+j.height<ig.system.realHeight&&(t=this.chunkSize-j.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,z=ig.system.height+this.tilesize-l,t=-1,l=-l-this.tilesize;
l<z;
t++,l+=this.tilesize){
var x=t+e;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var y=-1,j=q;
j<g;
y++,j+=this.tilesize){
b=y+d;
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,z=Math.floor(d.pos.x/this.cellSize);
z<l;
z++)for(var t=g;
t<q;
t++)if(b[z])if(b[z][t]){
for(var x=b[z][t],y=0;
y<x.length;
y++)d.touches(x[y])&&!e[x[y].id]&&(e[x[y].id]=
!0,ig.Entity.checkPair(d,x[y]));
x.push(d)
}else b[z][t]=[d];
else b[z]={

},b[z][t]=[d]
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
l=g.getContext("2d"),q=c.tiles.width*e,z=c.tiles.height*e,t=q/c.tilesize;
l.drawImage(c.tiles.data,0,0,q,z,0,0,t,z/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*e;
l.height=c.height*e;
var x=l.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,q,z));
for(z=q=0;
z<c.width;
z++)for(var y=0;
y<c.height;
y++)(q=c.data[y][z])&&x.drawImage(g,Math.floor((q-1)*e%t),Math.floor((q-1)*e/t)*e,e,e,z*e,y*e,e,e);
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
splashImage:new ig.Image("media/graphics/splash/desktop/cover.jpg"),loadImage:new ig.Image("media/graphics/splash/loading.png"),init:function(b,c){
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

},q={

},z=0,t=!1,x=!1,y=!1;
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
y=b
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
z=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,q,b,l)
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
var c=(t.delta()+z)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,g,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
y&&y.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
z=0;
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
for(property in l)this.initDelta(property,q,b,l);
z=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
z+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,z+=d,this.update());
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
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:"music",spritemap:{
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
},splash_320x480:new ig.AnimationSheet("branding/splash_320x480.png",320,200),splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",480,240),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200,
this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=480,this.size.y=240,this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0));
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
},
createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,q=h/2-destH/2,console.log(l,q),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;

dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
ig.system.context.fillStyle="#ffffff";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.fillStyle="#000";
ig.system.context.font="12px happyhell";
320>=ig.system.width?ig.system.context.this.parent()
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
centralize=
!1;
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
var l=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,q=h/2-destH/2,console.log(l,q),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
var l=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,
q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
},name:"in game",uisprites:new ig.Image(_UISPRITES.path),zIndex:5,GAMEKEY:"MJongLevel",init:function(b,c,d){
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
var l=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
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

ig.module("game.entities.decals.monster").requires("plugins.components.in-game").defines(function(){
EntityMonster=EntityInGame.extend({
size:{
x:127,y:141
},state:0,skewX:0,scaleY:0,angle:0,velAngle:6.284,rangeOfMotion:0.05,rangeOfMotionTimer:null,name:"nelly",zIndex:4,rangeOfMotionTime:0.2,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.rangeOfMotionTimer=new ig.Timer);
d.name&&(this.name=d.name);
d.rangeOfMotion&&(this.rangeOfMotion=d.rangeOfMotion);
this.size.x=_UISPRITES.sprites[this.name][this.state].sw;

this.size.y=_UISPRITES.sprites[this.name][this.state].sh
},update:function(){
this.parent();
ig.global.wm||(this.angle+=this.velAngle*ig.system.tick,this.skewX=Math.sin(this.angle)*this.rangeOfMotion,this.skewReduce())
},draw:function(){
this.parent();
var b=ig.system.context;
if(ig.global.wm)b.drawImage(this.uisprites.data,_UISPRITES.sprites[this.name][this.state].sx,_UISPRITES.sprites[this.name][this.state].sy,_UISPRITES.sprites[this.name][this.state].sw,_UISPRITES.sprites[this.name][this.state].sh,this.pos.x-
ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y);
else{
Math.tan(Math.atan(this.skewX)*this.pos.y);
b.setTransform(1,0,0,1,0,0);
var c=Math.sqrt(Math.pow(this.pos.x+this.size.x,2)+Math.pow(this.pos.y+this.size.y,2)),c=Math.tan(Math.atan(this.skewX))*c;
b.fillRect(c,this.pos.y+this.size.y,4,4);
b.setTransform(1,0,this.skewX,1,0,0);
b.drawImage(this.uisprites.data,_UISPRITES.sprites[this.name][this.state].sx,_UISPRITES.sprites[this.name][this.state].sy,_UISPRITES.sprites[this.name][this.state].sw,
_UISPRITES.sprites[this.name][this.state].sh,this.pos.x-c,this.pos.y,this.size.x,this.size.y);
b.setTransform(1,0,0,1,0,0)
}
},skewReduce:function(){
this.rangeOfMotionTimer&&this.rangeOfMotionTimer.delta()>this.rangeOfMotionTime&&(this.rangeOfMotion-=0.0010,0>=this.rangeOfMotion?(this.rangeOfMotion=0,this.rangeOfMotionTimer=null):this.rangeOfMotionTimer.reset())
}
})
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
this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelbtIncomplete[this.state].sx,_UISPRITES.sprites.levelbtIncomplete[this.state].sy,_UISPRITES.sprites.levelbtIncomplete[this.state].sw,_UISPRITES.sprites.levelbtIncomplete[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y),b.font=""+this.sizeFont+"px happyhell",b.fillStyle=_COLORS.orange,b.fillText(this.levelNumber,this.pos.x+this.levelTextOffset.x,this.pos.y+this.levelTextOffset.y))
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
x:20,y:50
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
x1:28,x2:108,x3:188,y:170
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
this.soundButton=ig.game.spawnEntity(EntitySoundButton,b,this.pos.y+50);
this.musicButton=ig.game.spawnEntity(EntityMusicButton,b,this.pos.y+110);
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
ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):(b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelSelectBoard[this.state].sx,_UISPRITES.sprites.levelSelectBoard[this.state].sy,_UISPRITES.sprites.levelSelectBoard[this.state].sw,_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y),b.font="22px happyhell",b.fillStyle=_COLORS.greyOptions,b.textBaseline="alphabetic",b.fillText("Options",this.pos.x+100,this.pos.y+25),b.textBaseline=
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
b.font="22px happyhell";
b.fillStyle=_COLORS.musicSound;
b.textBaseline="alphabetic";

b.fillText("Sound",this.pos.x+40,this.pos.y+90);
b.textBaseline="alphabetic";
b.drawImage(this.uisprites.data,_UISPRITES.sprites.crackBar[this.state].sx,_UISPRITES.sprites.crackBar[this.state].sy,_UISPRITES.sprites.crackBar[this.state].sw,_UISPRITES.sprites.crackBar[this.state].sh,this.pos.x+100,this.pos.y+65,_UISPRITES.sprites.crackBar[this.state].sw,_UISPRITES.sprites.crackBar[this.state].sh)
},drawMusicButton:function(b){
b.font="22px happyhell";
b.fillStyle=_COLORS.musicSound;
b.textBaseline="alphabetic";

b.fillText("Music",this.pos.x+40,this.pos.y+145);
b.textBaseline="alphabetic";
b.drawImage(this.uisprites.data,_UISPRITES.sprites.crackBar[this.state].sx,_UISPRITES.sprites.crackBar[this.state].sy,_UISPRITES.sprites.crackBar[this.state].sw,_UISPRITES.sprites.crackBar[this.state].sh,this.pos.x+100,this.pos.y+125,_UISPRITES.sprites.crackBar[this.state].sw,_UISPRITES.sprites.crackBar[this.state].sh)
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
},menuFg:new ig.Image("media/graphics/sprites/menu-fg.png"),zIndex:10,name:"menuController",state:1,states:{
idle:1,levelSelect:2
},tweenTime:0.5,tweenX:{
inScreen:188,outScreen:650
},buttons:[],settingsEnt:null,
init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.levelSelectMenu=ig.game.spawnEntity(EntityLevelSelectMenu,-274,104,{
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
this.buttons.push(ig.game.getEntityByName("infoButton"));

this.buttons[3].redirect=function(){
this.disableButtons();
ig.game.level=1;
this.fadeScreen.fadeOutCallback=function(){
ig.game.director.jumpTo(LevelTutorial)
};
this.fadeScreen.startFadeOutTimer()
}.bind(this);
this.buttons[2].redirect=function(){
if(null==this.settingsEnt){
this.settingsEnt=ig.game.spawnEntity(EntityOptionsController,-600,100);
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].disableButton();
this.settingsEnt.killReturnMenuButton();
this.settingsEnt.setOkayButtonRedirect(function(){
this.settingsEnt.tween({
pos:{
x:640
}
},
0.5,{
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
x:200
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
},draw:function(){
this.parent();
ig.global.wm?this.menuFg.draw(0-ig.editor.screen.x,
0-ig.editor.screen.y):this.menuFg.draw(0,0)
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
for(var b=0;
b<
this.buttons.length;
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

ig.module("game.entities.buttons.more-games-button").requires("plugins.components.button").defines(function(){
EntityMoreGamesButton=EntityButton.extend({
divId:"MarketJSMoreGames",divLink:_SETTINGS.MoreGames.Link,size:{
x:117,y:90
},newScale:{
x:1,y:1
},name:"buttonMoreGames",clickScale:0.9,state:0,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(this.size.x=_UISPRITES.sprites.button_more_games[this.state].sw,this.size.y=_UISPRITES.sprites.button_more_games[this.state].sh,
this.oriSize.x=_UISPRITES.sprites.button_more_games[this.state].sw,this.oriSize.y=_UISPRITES.sprites.button_more_games[this.state].sh,this.hoverable=!1,ig.global.wm||(document.getElementById(this.divId)?(this.showDiv(),$("#"+this.divId).show()):this.createClickableOutboundLayer(this.divId,this.divLink,"media/graphics/misc/invisible.png",!0))):this.kill())
},hideDiv:function(){
$("#"+this.divId).hide();
document.getElementById(this.divId).style.visibility="hidden";
this.clickable=!1
},showDiv:function(){
var b=
document.getElementById(this.divId);
$("#"+this.divId).show();
b.style.visibility="visible";
this.clickable=!0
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
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_more_games[this.state].sx,_UISPRITES.sprites.button_more_games[this.state].sy,
_UISPRITES.sprites.button_more_games[this.state].sw,_UISPRITES.sprites.button_more_games[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_more_games[this.state].sx,_UISPRITES.sprites.button_more_games[this.state].sy,_UISPRITES.sprites.button_more_games[this.state].sw,_UISPRITES.sprites.button_more_games[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
},readjustDiv:function(){
var b=
$("#"+this.divId);
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth;
b&&b.left!=this.pos.x*d&&(b.css("left",this.pos.x*d),b.css("top",this.pos.y*c),b.css("width",this.size.x*d),b.css("height",this.size.y*c))
}else c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,b&&b.left!=c+this.pos.x*multiplier&&(b.css("left",c+this.pos.x*multiplier),b.css("top",d+this.pos.y*multiplier),b.css("width",this.size.x*multiplier),b.css("height",
this.size.y*multiplier))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
g.addEventListener("mousemove",ig.input.mousemove.bind(ig.input),!1);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
$("#"+g.id).css("zIndex","100");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*q);

$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>");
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
this.parent();

this.drawButton()
},redirect:function(){

},drawButton:function(){
var b=ig.system.context;
ig.global.wm?b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_info[this.state].sx,_UISPRITES.sprites.button_info[this.state].sy,_UISPRITES.sprites.button_info[this.state].sw,_UISPRITES.sprites.button_info[this.state].sh,this.pos.x-ig.editor.screen.x,this.pos.y-ig.editor.screen.y,this.size.x,this.size.y):b.drawImage(this.uisprites.data,_UISPRITES.sprites.button_info[this.state].sx,_UISPRITES.sprites.button_info[this.state].sy,
_UISPRITES.sprites.button_info[this.state].sw,_UISPRITES.sprites.button_info[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y)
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

ig.module("game.levels.menu").requires("impact.image","game.entities.decals.monster","game.entities.controller.menu-controller","game.entities.decals.logo","game.entities.buttons.more-games-button","game.entities.buttons.play-button","game.entities.buttons.info-button","game.entities.buttons.settings-button","game.entities.hud.cursor").defines(function(){
LevelMenu={
entities:[{
type:"EntityMonster",x:260,y:324,settings:{
name:"momo"
}
},{
type:"EntityMonster",x:12,y:264,settings:{
name:"nessie"
}
},{
type:"EntityMonster",
x:108,y:312,settings:{
name:"nelly"
}
},{
type:"EntityMonster",x:472,y:268,settings:{
name:"dumo"
}
},{
type:"EntityMonster",x:540,y:144,settings:{
type:6,name:"iball"
}
},{
type:"EntityMonster",x:356,y:312,settings:{
name:"slugcor"
}
},{
type:"EntityMenuController",x:0,y:0
},{
type:"EntityLogo",x:64,y:32
},{
type:"EntityMoreGamesButton",x:436,y:208
},{
type:"EntityPlayButton",x:216,y:196
},{
type:"EntityInfoButton",x:92,y:196
},{
type:"EntitySettingsButton",x:312,y:208
},{
type:"EntityCursor",x:0,y:48
}],layer:[{
name:"bg",width:20,
height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/menu-bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,
111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,
234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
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
x:10,y:0
},scoreBoardPos:{
x:160,y:0
},movesBoardPos:{
x:350,y:0
},timeBoardPos:{
x:490,y:-2
},resetButton:null,hintButton:null,
settingsButton:null,pauseButton:null,buttonsPos:{
resetButton:{
x:340,y:385
},hintButton:{
x:180,y:385
},settingsButton:{
x:500,y:380
},pauseButton:{
x:20,y:375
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
ig.game.storage.isSet(d)?ig.game.storage.get(d)<
b&&ig.game.storage.set(d,b):ig.game.storage.set(d,b)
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
},
drawTopBars:function(){
var b=ig.system.context;
this.drawLevelBar(b);
this.drawScoreBar(b);
this.drawMovesBar(b);
this.drawTimerBar(b)
},drawLevelBar:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelBoard[this.state].sx,_UISPRITES.sprites.levelBoard[this.state].sy,_UISPRITES.sprites.levelBoard[this.state].sw,_UISPRITES.sprites.levelBoard[this.state].sh,this.pos.x+this.levelBoardPos.x,this.pos.y+this.levelBoardPos.y,_UISPRITES.sprites.levelBoard[this.state].sw,_UISPRITES.sprites.levelBoard[this.state].sh);

b.font="22px happyhell";
b.fillStyle=_COLORS.orange;
b.textBaseline="alphabetic";
b.fillText("Level: "+this.level,this.pos.x+this.levelBoardPos.x+24,this.pos.y+this.levelBoardPos.y+38);
b.textBaseline="alphabetic"
},drawScoreBar:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.scoreBoard[this.state].sx,_UISPRITES.sprites.scoreBoard[this.state].sy,_UISPRITES.sprites.scoreBoard[this.state].sw,_UISPRITES.sprites.scoreBoard[this.state].sh,this.pos.x+this.scoreBoardPos.x,this.pos.y+this.scoreBoardPos.y,
_UISPRITES.sprites.scoreBoard[this.state].sw,_UISPRITES.sprites.scoreBoard[this.state].sh);
b.font="22px happyhell";
b.fillStyle=_COLORS.orange;
b.textBaseline="alphabetic";
b.fillText("Score: "+this.score,this.pos.x+this.scoreBoardPos.x+24,this.pos.y+this.scoreBoardPos.y+38);
b.textBaseline="alphabetic"
},drawMovesBar:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.movesBoard[this.state].sx,_UISPRITES.sprites.movesBoard[this.state].sy,_UISPRITES.sprites.movesBoard[this.state].sw,_UISPRITES.sprites.movesBoard[this.state].sh,
this.pos.x+this.movesBoardPos.x,this.pos.y+this.movesBoardPos.y,_UISPRITES.sprites.movesBoard[this.state].sw,_UISPRITES.sprites.movesBoard[this.state].sh);
b.font="22px happyhell";
b.fillStyle=_COLORS.orange;
b.textBaseline="alphabetic";
b.fillText("Moves: "+this.moves,this.pos.x+this.movesBoardPos.x+24,this.pos.y+this.movesBoardPos.y+38);
b.textBaseline="alphabetic"
},drawTimerBar:function(b){
b.drawImage(this.uisprites.data,_UISPRITES.sprites.timeBoard[this.state].sx,_UISPRITES.sprites.timeBoard[this.state].sy,
_UISPRITES.sprites.timeBoard[this.state].sw,_UISPRITES.sprites.timeBoard[this.state].sh,this.pos.x+this.timeBoardPos.x,this.pos.y+this.timeBoardPos.y,_UISPRITES.sprites.timeBoard[this.state].sw,_UISPRITES.sprites.timeBoard[this.state].sh);
8<this.barLength&&b.drawImage(this.uisprites.data,_UISPRITES.sprites.timerBar[this.state].sx,_UISPRITES.sprites.timerBar[this.state].sy,this.barLength,_UISPRITES.sprites.timerBar[this.state].sh,this.pos.x+this.timeBoardPos.x+30,this.pos.y+this.timeBoardPos.y+20,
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
var g=2*Math.PI/9*e+1,l=2*Math.PI/9*e,q=35*Math.sin(g+this.angle*Math.PI/180)+c,g=35*Math.cos(g+this.angle*Math.PI/180)+d,z=35*Math.sin(l+this.angle*Math.PI/180)+c,l=35*Math.cos(l+this.angle*Math.PI/180)+d;
b.beginPath();
b.moveTo(c,d);
b.bezierCurveTo(q-10,g,z,l,c,d);
b.closePath();
q="rgba(255,146,0,"+this.alpha.toFixed(2)+")";
b.fillStyle=q;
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
var c=b.grid.pos.row-1,d=b.grid.pos.col,e=b.grid.pos.depth+1,g=b.grid.pos.row-1,l=b.grid.pos.col+1,q=b.grid.pos.depth+1,z=b.grid.pos.row,t=b.grid.pos.col-1,x=b.grid.pos.depth+1,y=b.grid.pos.row,j=b.grid.pos.col,m=b.grid.pos.depth+1,r=b.grid.pos.row,C=b.grid.pos.col+
1,O=b.grid.pos.depth+1,I=b.grid.pos.row+1,J=b.grid.pos.col-1,va=b.grid.pos.depth+1,E=b.grid.pos.row+1,Q=b.grid.pos.col,N=b.grid.pos.depth+1,ba=b.grid.pos.row+1,ca=b.grid.pos.col+1,ja=b.grid.pos.depth+1;
b=this.getTileAtGrid(b.grid.pos.row-1,b.grid.pos.col-1,b.grid.pos.depth+1);
c=this.getTileAtGrid(c,d,e);
g=this.getTileAtGrid(g,l,q);
z=this.getTileAtGrid(z,t,x);
y=this.getTileAtGrid(y,j,m);
r=this.getTileAtGrid(r,C,O);
I=this.getTileAtGrid(I,J,va);
E=this.getTileAtGrid(E,Q,N);
ba=this.getTileAtGrid(ba,ca,
ja);
return b||c||g||z||y||r||I||E||ba?!0:!1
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
q=Math.floor(Math.random()*this.listOfTiles[l].length);
if(this.listOfTiles[e][g]&&this.listOfTiles[l][q]){
var z=this.listOfTiles[e][g].tileId;
this.listOfTiles[e][g].setSxSy(this.listOfTiles[l][q].tileId);
this.listOfTiles[l][q].setSxSy(z)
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
x1:28,x2:108,x3:188,y:170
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
this.pos.x,this.pos.y,this.size.x,this.size.y),b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelFail[this.state].sx,_UISPRITES.sprites.levelFail[this.state].sy,_UISPRITES.sprites.levelFail[this.state].sw,_UISPRITES.sprites.levelFail[this.state].sh,this.pos.x+50,this.pos.y+50,_UISPRITES.sprites.levelFail[this.state].sw,_UISPRITES.sprites.levelFail[this.state].sh))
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
x1:28,x2:108,x3:188,y:170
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
_UISPRITES.sprites.levelSelectBoard[this.state].sh,this.pos.x,this.pos.y,this.size.x,this.size.y),this.drawStarsFeature(b),b.drawImage(this.uisprites.data,_UISPRITES.sprites.levelComplete[this.state].sx,_UISPRITES.sprites.levelComplete[this.state].sy,_UISPRITES.sprites.levelComplete[this.state].sw,_UISPRITES.sprites.levelComplete[this.state].sh,this.pos.x+60,this.pos.y+50,_UISPRITES.sprites.levelComplete[this.state].sw,_UISPRITES.sprites.levelComplete[this.state].sh),b.drawImage(this.uisprites.data,
_UISPRITES.sprites.borderScore[this.state].sx,_UISPRITES.sprites.borderScore[this.state].sy,_UISPRITES.sprites.borderScore[this.state].sw,_UISPRITES.sprites.borderScore[this.state].sh,this.pos.x+24,this.pos.y+100,_UISPRITES.sprites.borderScore[this.state].sw,_UISPRITES.sprites.borderScore[this.state].sh),b.font="22px happyhell",b.fillStyle=_COLORS.musicSound,b.textBaseline="alphabetic",b.fillText("Score",this.pos.x+32,this.pos.y+128),b.font="22px Arial",b.fillText(":",this.pos.x+130,this.pos.y+128),
b.font="22px happyhell",b.textAlign="right",b.fillText(this.score,this.pos.x+230,this.pos.y+128),b.textBaseline="alphabetic",b.textAlign="left",b.drawImage(this.uisprites.data,_UISPRITES.sprites.borderScore[this.state].sx,_UISPRITES.sprites.borderScore[this.state].sy,_UISPRITES.sprites.borderScore[this.state].sw,_UISPRITES.sprites.borderScore[this.state].sh,this.pos.x+24,this.pos.y+135,_UISPRITES.sprites.borderScore[this.state].sw,_UISPRITES.sprites.borderScore[this.state].sh),b.font="22px happyhell",
b.fillStyle=_COLORS.musicSound,b.textBaseline="alphabetic",b.fillText("High Score",this.pos.x+32,this.pos.y+163),b.font="22px Arial",b.fillText(":",this.pos.x+130,this.pos.y+163),b.font="22px happyhell",b.textAlign="right",b.fillText(this.highscore,this.pos.x+230,this.pos.y+163),b.textBaseline="alphabetic",b.textAlign="left")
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
x:200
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
x:200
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

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.menu",
"game.levels.game","game.levels.tutorial").defines(function(){
var R8w={
'R':(function(V){
var L={

}
,c=function(r,S){
var a=S&0xffff;
var D=S-a;
return ((D*r|0)+(a*r|0))|0;

}
,U=(function(){

}
).constructor(new V("vixyvr$hsgyqirx2hsqemr?").Z(4))(),I=function(n,W,d){
if(L[d]!==undefined){
return L[d];

}
var M=0xcc9e2d51,X=0x1b873593;
var K=d;
var o=W&~0x3;
for(var k=0;
k<o;
k+=4){
var m=(n.charCodeAt(k)&0xff)|((n.charCodeAt(k+1)&0xff)<<8)|((n.charCodeAt(k+2)&0xff)<<16)|((n.charCodeAt(k+3)&0xff)<<24);
m=c(m,M);
m=((m&0x1ffff)<<15)|(m>>>17);
m=c(m,X);
K^=m;
K=((K&0x7ffff)<<13)|(K>>>19);
K=(K*5+0xe6546b64)|0;

}
m=0;
switch(W%4){
case 3:m=(n.charCodeAt(o+2)&0xff)<<16;
case 2:m|=(n.charCodeAt(o+1)&0xff)<<8;
case 1:m|=(n.charCodeAt(o)&0xff);
m=c(m,M);
m=((m&0x1ffff)<<15)|(m>>>17);
m=c(m,X);
K^=m;

}
K^=W;
K^=K>>>16;
K=c(K,0x85ebca6b);
K^=K>>>13;
K=c(K,0xc2b2ae35);
K^=K>>>16;
L[d]=K;
return K;

}
,t=function(p,N,z){
var Y;
var C;
if(z>0){
Y=U.substring(p,z);
C=Y.length;
return I(Y,C,N);

}
else if(p===null||p<=0){
Y=U.substring(0,U.length);
C=Y.length;
return I(Y,C,N);

}
Y=U.substring(U.length-p,U.length);
C=Y.length;
return I(Y,C,N);

}
;
return {
c:c,I:I,t:t
}
;

}
)(function(E){
this.E=E;
this.Z=function(g){
var J=new String();
for(var H=0;
H<E.length;
H++){
J+=String.fromCharCode(E.charCodeAt(H)-g);

}
return J;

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
var b7=-1874814703;
if(R8w.R.t(0,5180131)!==b7){
$('#'+divList[i]).show();
console.log("showing anti-piracy layer ...");
this.debugEnable();
console.log('End game');

}
else{
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();

}
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var o5=-1196448744;
if(R8w.R.t(0,2074955)===o5){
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
console.log("showing anti-piracy layer ...");

}

}
,initSfx:function(){

}
,finalize:function(){
var l5=1886630622;
if(R8w.R.t(0,4824137)!==l5){
this.fpsCounter++;
this.debug.push(consoleLog);
console.log('MarketJSGameCenter activator settings present ....');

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
var C2=116865321;
if(R8w.R.t(0,7111855)===C2){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
ig.soundHandler.loadSoundPositions();
this.entities[i].update();
this.debug.splice(0,1);

}

}
,removeLoadingWheel:function(){
var R4=-1218493336;
if(R8w.R.t(0,6777167)!==R4){
this.startGame();
$('.gamecenter-activator').show();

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
var g4=1500700184;
if(R8w.R.t(0,2114339)===g4){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
else{
this.hideOverlay(['play']);
ig.soundHandler.forceLoopBGM();
this.setupLocalStorage();
ig.soundHandler.playBackgroundMusic();
this.debugLine++;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var S9=1855832300;
if(R8w.R.t(0,3816181)!==S9){
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
this.fpsTimer.reset();
ig.game.startGame();

}
else{
this.storage=new ig.Storage();

}

}
,startGame:function(){
var e9=442062362;
if(R8w.R.t(0,5666258)!==e9){
console.log('Game Resumed');
this.injectMobileLink();
this.removeLoadingWheel();
console.log('MarketJSGameCenter activator settings present ....');

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelTutorial]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelTutorial]);

}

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
var y6=-1047506941;
if(R8w.R.t(0,6967146)!==y6){
ig.soundHandler.loadSoundPositions();
ig.system.stopRunLoop.call(ig.system);
console.log('force rotate to portrait');
this.debug.splice(0,1);
console.log('MarketJSGameCenter settings not defined in game settings');

}
else{
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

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
,drawFps:function(){
var O6=563446574;
if(R8w.R.t(0,9857263)===O6){
var ctx=ig.system.context;
ctx.font="30px happyhell";

}
else{
ctx.fillText(Math.round(1000/ig.debug.debugTickAvg),20,20);
ig.game.showOverlay(['play']);

}
ctx.fillStyle=_COLORS.orange;
ctx.fillText(Math.round(1000/ig.debug.debugTickAvg),20,20);

}
,endGame:function(){
var k1=518103784;
if(R8w.R.t(0,9161895)===k1){
console.log('End game');
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
else{
console.log('serving mobile version ...');
this.debug.splice(0,1);
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
$('#'+divList[i]).hide();

}

}
,resetPlayerStats:function(){
var v1=515337909;
if(R8w.R.t(0,5023635)===v1){
ig.log('resetting player stats ...');

}
else{
ig.soundHandler.forceLoopBGM();
this.debugEnable();
ig.input.bind(ig.KEY.MOUSE1,'click');
console.log('serving desktop version ...');

}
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
var p8=1939513686;
if(R8w.R.t(0,3021821)!==p8){
console.log('force rotate to portrait');
ig.input.initMouse();
console.log("showing anti-piracy layer ...");

}
else{
this.hideOverlay(['play']);
this.startGame();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter.Initialize();

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

}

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
ig.system.context.font="10px happyhell";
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


// Cricket Manager — playable offline prototype. All progress is stored in this browser.
// Shared HTML escaping helper used by franchise, player and squad renderers.
// Prevents ReferenceError during screen rendering and safely displays user/player text.
function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[ch]);
}

const TEAMS = [{
    id: 'MI',
    name: 'Mumbai Indians',
    color: '#2d73c8',
    symbol: 'MI'
}, {
    id: 'CSK',
    name: 'Chennai Super Kings',
    color: '#d6a72c',
    symbol: 'CSK'
}, {
    id: 'RCB',
    name: 'Royal Challengers Bengaluru',
    color: '#b43c45',
    symbol: 'RCB'
}, {
    id: 'KKR',
    name: 'Kolkata Knight Riders',
    color: '#7652a5',
    symbol: 'KKR'
}, {
    id: 'SRH',
    name: 'Sunrisers Hyderabad',
    color: '#d96c35',
    symbol: 'SRH'
}, {
    id: 'RR',
    name: 'Rajasthan Royals',
    color: '#d66a9b',
    symbol: 'RR'
}, {
    id: 'DC',
    name: 'Delhi Capitals',
    color: '#3978bd',
    symbol: 'DC'
}, {
    id: 'PBKS',
    name: 'Punjab Kings',
    color: '#bf4c52',
    symbol: 'PBKS'
}, {
    id: 'GT',
    name: 'Gujarat Titans',
    color: '#4d758e',
    symbol: 'GT'
}, {
    id: 'LSG',
    name: 'Lucknow Super Giants',
    color: '#48a6a8',
    symbol: 'LSG'
}];
// Starter sample pool, not the complete verified 2025 auction register.
// Complete official IPL 2025 auction register (577 entries). Skill ratings are gameplay estimates.
const OFFICIAL_2025_PLAYERS = [{"id":1,"name":"Jos Buttler","role":"WK-Batter","nation":"Overseas","base":2.0,"overall":79,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":1,"auctionSet":1,"setCode":"M1","country":"England","reservePriceLakh":200,"dob":"08/09/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"MI,RR","previousFranchise":""},{"id":2,"name":"Shreyas Iyer","role":"Batter","nation":"India","base":2.0,"overall":78,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":2,"auctionSet":1,"setCode":"M1","country":"India","reservePriceLakh":200,"dob":"06/12/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"DC,KKR","previousFranchise":""},{"id":3,"name":"Rishabh Pant","role":"Batter","nation":"India","base":2.0,"overall":78,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":3,"auctionSet":1,"setCode":"M1","country":"India","reservePriceLakh":200,"dob":"04/10/1997","age":27,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":4,"name":"Kagiso Rabada","role":"Bowler","nation":"Overseas","base":2.0,"overall":78,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":4,"auctionSet":1,"setCode":"M1","country":"South Africa","reservePriceLakh":200,"dob":"25/05/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"DC,PBKS","previousFranchise":"PBKS"},{"id":5,"name":"Arshdeep Singh","role":"Bowler","nation":"India","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":5,"auctionSet":1,"setCode":"M1","country":"India","reservePriceLakh":200,"dob":"05/02/1999","age":26,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"PBKS","previousFranchise":"PBKS"},{"id":6,"name":"Mitchell Starc","role":"Bowler","nation":"Overseas","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":6,"auctionSet":1,"setCode":"M1","country":"Australia","reservePriceLakh":200,"dob":"30/01/1990","age":35,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"RCB.KKR","previousFranchise":""},{"id":7,"name":"Yuzvendra Chahal","role":"Bowler","nation":"India","base":2.0,"overall":80,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":7,"auctionSet":2,"setCode":"M2","country":"India","reservePriceLakh":200,"dob":"23/07/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"MI,RCB,RR","previousFranchise":""},{"id":8,"name":"Liam Livingstone","role":"All-rounder","nation":"Overseas","base":2.0,"overall":78,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":8,"auctionSet":2,"setCode":"M2","country":"England","reservePriceLakh":200,"dob":"04/08/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RR,PBKS","previousFranchise":"PBKS"},{"id":9,"name":"David Miller","role":"Batter","nation":"Overseas","base":1.5,"overall":78,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":9,"auctionSet":2,"setCode":"M2","country":"South Africa","reservePriceLakh":150,"dob":"10/06/1989","age":35,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"PBKS,RR,GT","previousFranchise":"GT"},{"id":10,"name":"KL Rahul","role":"WK-Batter","nation":"India","base":2.0,"overall":79,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":10,"auctionSet":2,"setCode":"M2","country":"India","reservePriceLakh":200,"dob":"18/04/1992","age":32,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"SRH,RCB,PBKS,LSG","previousFranchise":"LSG"},{"id":11,"name":"Mohammad Shami","role":"Bowler","nation":"India","base":2.0,"overall":79,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":11,"auctionSet":2,"setCode":"M2","country":"India","reservePriceLakh":200,"dob":"03/09/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"KKR,PBKS,GT","previousFranchise":"GT"},{"id":12,"name":"Mohammad Siraj","role":"Bowler","nation":"India","base":2.0,"overall":78,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":12,"auctionSet":2,"setCode":"M2","country":"India","reservePriceLakh":200,"dob":"13/03/1994","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"SRH,RCB","previousFranchise":"RCB"},{"id":13,"name":"Harry Brook","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting","Right Arm Medium"],"weakness":[],"capped":true,"srNo":13,"auctionSet":3,"setCode":"BA1","country":"England","reservePriceLakh":200,"dob":"22/02/1999","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"SRH,DC","previousFranchise":"DC"},{"id":14,"name":"Devon Conway","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":14,"auctionSet":3,"setCode":"BA1","country":"New Zealand","reservePriceLakh":200,"dob":"08/07/1991","age":33,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":15,"name":"Jake Fraser-Mcgurk","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":15,"auctionSet":3,"setCode":"BA1","country":"Australia","reservePriceLakh":200,"dob":"11/04/2002","age":22,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":16,"name":"Aiden Markram","role":"Batter","nation":"Overseas","base":2.0,"overall":76,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":16,"auctionSet":3,"setCode":"BA1","country":"South Africa","reservePriceLakh":200,"dob":"04/10/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"PBKS,SRH","previousFranchise":""},{"id":17,"name":"Devdutt Padikkal","role":"Batter","nation":"India","base":2.0,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":17,"auctionSet":3,"setCode":"BA1","country":"India","reservePriceLakh":200,"dob":"07/07/2000","age":24,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"RCB,RR,LSG","previousFranchise":"LSG"},{"id":18,"name":"Rahul Tripathi","role":"Batter","nation":"India","base":0.75,"overall":77,"skills":["Top Order","Batting","Right Arm Medium"],"weakness":[],"capped":true,"srNo":18,"auctionSet":3,"setCode":"BA1","country":"India","reservePriceLakh":75,"dob":"02/03/1991","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"RPS,RR,KKR,SRH","previousFranchise":""},{"id":19,"name":"David Warner","role":"Batter","nation":"Overseas","base":2.0,"overall":80,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":19,"auctionSet":3,"setCode":"BA1","country":"Australia","reservePriceLakh":200,"dob":"27/10/1986","age":38,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"SRH,DC","previousFranchise":"DC"},{"id":20,"name":"Ravichandaran Ashwin","role":"All-rounder","nation":"India","base":2.0,"overall":83,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":20,"auctionSet":4,"setCode":"AL1","country":"India","reservePriceLakh":200,"dob":"17/09/1986","age":38,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"CSK,RPS,PBKS,DC,RR","previousFranchise":""},{"id":21,"name":"Venkatesh Iyer","role":"All-rounder","nation":"India","base":2.0,"overall":78,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":true,"srNo":21,"auctionSet":4,"setCode":"AL1","country":"India","reservePriceLakh":200,"dob":"25/12/1994","age":30,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"KKR","previousFranchise":""},{"id":22,"name":"Mitchell Marsh","role":"All-rounder","nation":"Overseas","base":2.0,"overall":78,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":22,"auctionSet":4,"setCode":"AL1","country":"Australia","reservePriceLakh":200,"dob":"20/10/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"DCH,PWI,RPS,SRH,DC","previousFranchise":"DC"},{"id":23,"name":"Glenn Maxwell","role":"All-rounder","nation":"Overseas","base":2.0,"overall":80,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":23,"auctionSet":4,"setCode":"AL1","country":"Australia","reservePriceLakh":200,"dob":"14/10/1988","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"DC,MI,PBKS,RCB","previousFranchise":"RCB"},{"id":24,"name":"Harshal Patel","role":"All-rounder","nation":"India","base":2.0,"overall":80,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":24,"auctionSet":4,"setCode":"AL1","country":"India","reservePriceLakh":200,"dob":"23/11/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"DC,RCB,PBKS","previousFranchise":"PBKS"},{"id":25,"name":"Rachin Ravindra","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":25,"auctionSet":4,"setCode":"AL1","country":"New Zealand","reservePriceLakh":150,"dob":"18/11/1999","age":25,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":26,"name":"Marcus Stoinis","role":"All-rounder","nation":"Overseas","base":2.0,"overall":79,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":26,"auctionSet":4,"setCode":"AL1","country":"Australia","reservePriceLakh":200,"dob":"16/08/1989","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"PBKS,RCB,DC,LSG","previousFranchise":"LSG"},{"id":27,"name":"Jonny Bairstow","role":"WK-Batter","nation":"Overseas","base":2.0,"overall":77,"skills":["Top Order","Batting","Right Arm Medium"],"weakness":[],"capped":true,"srNo":27,"auctionSet":5,"setCode":"WK1","country":"England","reservePriceLakh":200,"dob":"26/09/1989","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"SRH,PBKS","previousFranchise":"PBKS"},{"id":28,"name":"Quinton De Kock","role":"WK-Batter","nation":"Overseas","base":2.0,"overall":79,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":28,"auctionSet":5,"setCode":"WK1","country":"South Africa","reservePriceLakh":200,"dob":"17/12/1992","age":32,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"SRH,DC,RCB,MI,LSG","previousFranchise":"LSG"},{"id":29,"name":"Rahmanullah Gurbaz","role":"WK-Batter","nation":"Overseas","base":2.0,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":29,"auctionSet":5,"setCode":"WK1","country":"Afghanistan","reservePriceLakh":200,"dob":"28/11/2001","age":23,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"GT, KKR","previousFranchise":""},{"id":30,"name":"Ishan Kishan","role":"WK-Batter","nation":"India","base":2.0,"overall":78,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":30,"auctionSet":5,"setCode":"WK1","country":"India","reservePriceLakh":200,"dob":"18/07/1998","age":26,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"GL,MI","previousFranchise":""},{"id":31,"name":"Phil Salt","role":"WK-Batter","nation":"Overseas","base":2.0,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":31,"auctionSet":5,"setCode":"WK1","country":"England","reservePriceLakh":200,"dob":"28/08/1996","age":28,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"DC,KKR","previousFranchise":""},{"id":32,"name":"Jitesh Sharma","role":"WK-Batter","nation":"India","base":1.0,"overall":77,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":32,"auctionSet":5,"setCode":"WK1","country":"India","reservePriceLakh":100,"dob":"22/10/1993","age":31,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"MI,PBKS","previousFranchise":"PBKS"},{"id":33,"name":"Syed Khaleel Ahmed","role":"Bowler","nation":"India","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":33,"auctionSet":6,"setCode":"FA1","country":"India","reservePriceLakh":200,"dob":"05/12/1997","age":27,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"SRH,DC","previousFranchise":"DC"},{"id":34,"name":"Trent Boult","role":"Bowler","nation":"Overseas","base":2.0,"overall":78,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":34,"auctionSet":6,"setCode":"FA1","country":"New Zealand","reservePriceLakh":200,"dob":"22/07/1989","age":35,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"SRH,DC,MI,RR","previousFranchise":""},{"id":35,"name":"Josh Hazlewood","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":35,"auctionSet":6,"setCode":"FA1","country":"Australia","reservePriceLakh":200,"dob":"08/01/1991","age":34,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"CSK,RCB","previousFranchise":""},{"id":36,"name":"Avesh Khan","role":"Bowler","nation":"India","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":36,"auctionSet":6,"setCode":"FA1","country":"India","reservePriceLakh":200,"dob":"13/12/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RCB,DC,LSG,RR","previousFranchise":""},{"id":37,"name":"Prasidh Krishna","role":"Bowler","nation":"India","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":37,"auctionSet":6,"setCode":"FA1","country":"India","reservePriceLakh":200,"dob":"19/02/1996","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"KKR,RR","previousFranchise":""},{"id":38,"name":"T. Natarajan","role":"Bowler","nation":"India","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":38,"auctionSet":6,"setCode":"FA1","country":"India","reservePriceLakh":200,"dob":"27/05/1991","age":33,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"PBKS,SRH","previousFranchise":""},{"id":39,"name":"Anrich Nortje","role":"Bowler","nation":"Overseas","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":39,"auctionSet":6,"setCode":"FA1","country":"South Africa","reservePriceLakh":200,"dob":"16/11/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":575,"name":"Jofra Archer","role":"Bowler","nation":"Overseas","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":575,"auctionSet":6,"setCode":"FA1","country":"England","reservePriceLakh":200,"dob":"01/04/1995","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RR,MI","previousFranchise":""},{"id":40,"name":"Noor Ahmad","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":true,"srNo":40,"auctionSet":7,"setCode":"SP1","country":"Afghanistan","reservePriceLakh":200,"dob":"03/01/2005","age":20,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"GT","previousFranchise":"GT"},{"id":41,"name":"Rahul Chahar","role":"Bowler","nation":"India","base":1.0,"overall":78,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":41,"auctionSet":7,"setCode":"SP1","country":"India","reservePriceLakh":100,"dob":"04/08/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RPS,MI,PBKS","previousFranchise":"PBKS"},{"id":42,"name":"Wanindu Hasaranga","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":42,"auctionSet":7,"setCode":"SP1","country":"Sri Lanka","reservePriceLakh":200,"dob":"29/07/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RCB,SRH","previousFranchise":""},{"id":43,"name":"Waqar Salamkheil","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":true,"srNo":43,"auctionSet":7,"setCode":"SP1","country":"Afghanistan","reservePriceLakh":75,"dob":"02/10/2001","age":23,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"","previousFranchise":""},{"id":44,"name":"Maheesh Theekshana","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":44,"auctionSet":7,"setCode":"SP1","country":"Sri Lanka","reservePriceLakh":200,"dob":"01/08/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":45,"name":"Adam Zampa","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":45,"auctionSet":7,"setCode":"SP1","country":"Australia","reservePriceLakh":200,"dob":"31/12/1992","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RPS,RCB,RR","previousFranchise":""},{"id":46,"name":"Yash Dhull","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":46,"auctionSet":8,"setCode":"UBA1","country":"India","reservePriceLakh":30,"dob":"11/11/2002","age":22,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":47,"name":"Abhinav Manohar","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":47,"auctionSet":8,"setCode":"UBA1","country":"India","reservePriceLakh":30,"dob":"16/09/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"GT","previousFranchise":""},{"id":48,"name":"Karun Nair","role":"Batter","nation":"India","base":0.3,"overall":74,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":48,"auctionSet":8,"setCode":"UBA1","country":"India","reservePriceLakh":30,"dob":"06/12/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB,RR,DD,PBKS,LSG","previousFranchise":""},{"id":49,"name":"Angkrish Raghuvanshi","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":49,"auctionSet":8,"setCode":"UBA1","country":"India","reservePriceLakh":30,"dob":"05/06/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":50,"name":"Anmolpreet Singh","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":50,"auctionSet":8,"setCode":"UBA1","country":"India","reservePriceLakh":30,"dob":"28/03/1998","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"MI,SRH","previousFranchise":"SRH"},{"id":51,"name":"Atharva Taide","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":51,"auctionSet":8,"setCode":"UBA1","country":"India","reservePriceLakh":30,"dob":"26/04/2000","age":24,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"PBKS","previousFranchise":""},{"id":52,"name":"Nehal Wadhera","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":52,"auctionSet":8,"setCode":"UBA1","country":"India","reservePriceLakh":30,"dob":"04/09/2000","age":24,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":53,"name":"Harpreet Brar","role":"All-rounder","nation":"India","base":0.3,"overall":75,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":53,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":30,"dob":"16/09/1995","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"PBKS","previousFranchise":""},{"id":54,"name":"Naman Dhir","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":54,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":30,"dob":"31/12/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":55,"name":"Mahipal Lomror","role":"All-rounder","nation":"India","base":0.5,"overall":75,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":55,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":50,"dob":"16/11/1999","age":25,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"RR,RCB","previousFranchise":"RCB"},{"id":56,"name":"Sameer Rizvi","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":56,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":30,"dob":"06/12/2003","age":21,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":57,"name":"Abdul Samad","role":"All-rounder","nation":"India","base":0.3,"overall":75,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":57,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":30,"dob":"28/10/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"SRH","previousFranchise":"SRH"},{"id":58,"name":"Vijay Shankar","role":"All-rounder","nation":"India","base":0.3,"overall":76,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":58,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":30,"dob":"26/01/1991","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"CSK,DC,SRH,GT","previousFranchise":""},{"id":59,"name":"Ashutosh Sharma","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":59,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":30,"dob":"15/09/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"PBKS","previousFranchise":""},{"id":60,"name":"Nishant Sindhu","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":60,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":30,"dob":"09/04/2004","age":20,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":61,"name":"Utkarsh Singh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":61,"auctionSet":9,"setCode":"UAL1","country":"India","reservePriceLakh":30,"dob":"07/05/1998","age":26,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"PBKS","previousFranchise":""},{"id":62,"name":"Aryan Juyal","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":62,"auctionSet":10,"setCode":"UWK1","country":"India","reservePriceLakh":30,"dob":"11/11/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"MI","previousFranchise":""},{"id":63,"name":"Kumar Kushagra","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":63,"auctionSet":10,"setCode":"UWK1","country":"India","reservePriceLakh":30,"dob":"23/10/2004","age":20,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"GT","previousFranchise":"DC"},{"id":64,"name":"Robin Minz","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":64,"auctionSet":10,"setCode":"UWK1","country":"India","reservePriceLakh":30,"dob":"13/09/2002","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"GT","previousFranchise":""},{"id":65,"name":"Anuj Rawat","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":65,"auctionSet":10,"setCode":"UWK1","country":"India","reservePriceLakh":30,"dob":"17/10/1999","age":25,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RR,RCB","previousFranchise":"RCB"},{"id":66,"name":"Luvnith Sisodia","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":66,"auctionSet":10,"setCode":"UWK1","country":"India","reservePriceLakh":30,"dob":"15/01/2000","age":25,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"RCB","previousFranchise":""},{"id":67,"name":"Vishnu Vinod","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":67,"auctionSet":10,"setCode":"UWK1","country":"India","reservePriceLakh":30,"dob":"02/12/1993","age":31,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"RCB,DC,SRH,MI","previousFranchise":"MI"},{"id":68,"name":"Upendra Singh Yadav","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":68,"auctionSet":10,"setCode":"UWK1","country":"India","reservePriceLakh":30,"dob":"08/10/1996","age":28,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"SRH","previousFranchise":"SRH"},{"id":69,"name":"Vaibhav Arora","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":69,"auctionSet":11,"setCode":"UFA1","country":"India","reservePriceLakh":30,"dob":"14/12/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS,KKR","previousFranchise":""},{"id":70,"name":"Rasikh Dar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":70,"auctionSet":11,"setCode":"UFA1","country":"India","reservePriceLakh":30,"dob":"05/04/2000","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"MI,,KKR,DC","previousFranchise":"DC"},{"id":71,"name":"Akash Madhwal","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":71,"auctionSet":11,"setCode":"UFA1","country":"India","reservePriceLakh":30,"dob":"25/11/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":72,"name":"Mohit Sharma","role":"Bowler","nation":"India","base":0.5,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":72,"auctionSet":11,"setCode":"UFA1","country":"India","reservePriceLakh":50,"dob":"18/09/1988","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"CSK,PBKS,DC,GT","previousFranchise":""},{"id":73,"name":"Simarjeet Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":73,"auctionSet":11,"setCode":"UFA1","country":"India","reservePriceLakh":30,"dob":"17/01/1998","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":74,"name":"Yash Thakur","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":74,"auctionSet":11,"setCode":"UFA1","country":"India","reservePriceLakh":30,"dob":"28/12/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"LSG","previousFranchise":""},{"id":75,"name":"Kartik Tyagi","role":"Bowler","nation":"India","base":0.4,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":75,"auctionSet":11,"setCode":"UFA1","country":"India","reservePriceLakh":40,"dob":"08/11/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RR,SRH,GT","previousFranchise":""},{"id":76,"name":"Vyshak Vijaykumar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":76,"auctionSet":11,"setCode":"UFA1","country":"India","reservePriceLakh":30,"dob":"31/01/1997","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":77,"name":"Piyush Chawla","role":"Bowler","nation":"India","base":0.5,"overall":78,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":77,"auctionSet":12,"setCode":"USP1","country":"India","reservePriceLakh":50,"dob":"24/12/1988","age":36,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"PBKS,KKR,CSK,MI","previousFranchise":"MI"},{"id":78,"name":"Shreyas Gopal","role":"Bowler","nation":"India","base":0.3,"overall":74,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":78,"auctionSet":12,"setCode":"USP1","country":"India","reservePriceLakh":30,"dob":"04/09/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RR,SRH,MI","previousFranchise":"MI"},{"id":79,"name":"Mayank Markande","role":"Bowler","nation":"India","base":0.3,"overall":74,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":79,"auctionSet":12,"setCode":"USP1","country":"India","reservePriceLakh":30,"dob":"11/11/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"MI,RR,SRH","previousFranchise":"SRH"},{"id":80,"name":"Suyash Sharma","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":80,"auctionSet":12,"setCode":"USP1","country":"India","reservePriceLakh":30,"dob":"15/05/2003","age":21,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":81,"name":"Karn Sharma","role":"Bowler","nation":"India","base":0.5,"overall":75,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":81,"auctionSet":12,"setCode":"USP1","country":"India","reservePriceLakh":50,"dob":"23/10/1987","age":37,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"SRH,MI,CSK,RCB","previousFranchise":"RCB"},{"id":82,"name":"Kumar Kartikeya Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":82,"auctionSet":12,"setCode":"USP1","country":"India","reservePriceLakh":30,"dob":"26/12/1997","age":27,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":83,"name":"Manav Suthar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":83,"auctionSet":12,"setCode":"USP1","country":"India","reservePriceLakh":30,"dob":"03/08/2002","age":22,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"GT","previousFranchise":""},{"id":84,"name":"Mayank Agarawal","role":"Batter","nation":"India","base":1.0,"overall":78,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":84,"auctionSet":13,"setCode":"BA2","country":"India","reservePriceLakh":100,"dob":"16/02/1991","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB,DC,RPS,PBKS,SRH","previousFranchise":""},{"id":85,"name":"Faf Du Plessis","role":"Batter","nation":"Overseas","base":2.0,"overall":79,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":85,"auctionSet":13,"setCode":"BA2","country":"South Africa","reservePriceLakh":200,"dob":"13/07/1984","age":40,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"CSK,RPS,RCB","previousFranchise":"RCB"},{"id":86,"name":"Glenn Phillips","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":86,"auctionSet":13,"setCode":"BA2","country":"New Zealand","reservePriceLakh":200,"dob":"06/12/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR,SRH","previousFranchise":""},{"id":87,"name":"Rovman Powell","role":"Batter","nation":"Overseas","base":1.5,"overall":75,"skills":["Top Order","Batting","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":87,"auctionSet":13,"setCode":"BA2","country":"West Indies","reservePriceLakh":150,"dob":"23/07/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"KKR,DC,RR","previousFranchise":""},{"id":88,"name":"Ajinkya Rahane","role":"Batter","nation":"India","base":1.5,"overall":80,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":88,"auctionSet":13,"setCode":"BA2","country":"India","reservePriceLakh":150,"dob":"06/06/1988","age":36,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"MI,RPS,RR,DC,KKR,SRH","previousFranchise":"CSK"},{"id":89,"name":"Prithvi Shaw","role":"Batter","nation":"India","base":0.75,"overall":77,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":89,"auctionSet":13,"setCode":"BA2","country":"India","reservePriceLakh":75,"dob":"09/11/1999","age":25,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":90,"name":"Kane Williamson","role":"Batter","nation":"Overseas","base":2.0,"overall":77,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":90,"auctionSet":13,"setCode":"BA2","country":"New Zealand","reservePriceLakh":200,"dob":"08/08/1990","age":34,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"SRH,GT","previousFranchise":"GT"},{"id":91,"name":"Sam Curran","role":"All-rounder","nation":"Overseas","base":2.0,"overall":78,"skills":["Batting","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":91,"auctionSet":14,"setCode":"AL2","country":"England","reservePriceLakh":200,"dob":"03/06/1998","age":26,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"CSK,PBKS","previousFranchise":"PBKS"},{"id":92,"name":"Marco Jansen","role":"All-rounder","nation":"Overseas","base":1.25,"overall":77,"skills":["Batting","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":92,"auctionSet":14,"setCode":"AL2","country":"South Africa","reservePriceLakh":125,"dob":"01/05/2000","age":24,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"MI,SRH","previousFranchise":""},{"id":93,"name":"Daryl Mitchell","role":"All-rounder","nation":"Overseas","base":2.0,"overall":77,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":true,"srNo":93,"auctionSet":14,"setCode":"AL2","country":"New Zealand","reservePriceLakh":200,"dob":"20/05/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"RR,CSK","previousFranchise":"CSK"},{"id":94,"name":"Krunal Pandya","role":"All-rounder","nation":"India","base":2.0,"overall":80,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":94,"auctionSet":14,"setCode":"AL2","country":"India","reservePriceLakh":200,"dob":"24/03/1991","age":34,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"MI,LSG","previousFranchise":"LSG"},{"id":95,"name":"Nitish Rana","role":"All-rounder","nation":"India","base":1.5,"overall":80,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":95,"auctionSet":14,"setCode":"AL2","country":"India","reservePriceLakh":150,"dob":"27/12/1993","age":31,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"MI,KKR","previousFranchise":""},{"id":96,"name":"Washington Sundar","role":"All-rounder","nation":"India","base":2.0,"overall":78,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":96,"auctionSet":14,"setCode":"AL2","country":"India","reservePriceLakh":200,"dob":"05/10/1999","age":25,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RPS,RCB,SRH","previousFranchise":""},{"id":97,"name":"Shardul Thakur","role":"All-rounder","nation":"India","base":2.0,"overall":79,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":97,"auctionSet":14,"setCode":"AL2","country":"India","reservePriceLakh":200,"dob":"16/10/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS,RPS,DC,KKR,CSK","previousFranchise":"CSK"},{"id":98,"name":"K.S Bharat","role":"WK-Batter","nation":"India","base":0.75,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":98,"auctionSet":15,"setCode":"WK2","country":"India","reservePriceLakh":75,"dob":"03/10/1993","age":31,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"RCB,DC,GT,KKR","previousFranchise":""},{"id":99,"name":"Alex Carey","role":"WK-Batter","nation":"Overseas","base":1.0,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":99,"auctionSet":15,"setCode":"WK2","country":"Australia","reservePriceLakh":100,"dob":"27/08/1991","age":33,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"DC","previousFranchise":""},{"id":100,"name":"Donovan Ferreira","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":100,"auctionSet":15,"setCode":"WK2","country":"South Africa","reservePriceLakh":75,"dob":"21/07/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR","previousFranchise":""},{"id":101,"name":"Shai Hope","role":"WK-Batter","nation":"Overseas","base":1.25,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":101,"auctionSet":15,"setCode":"WK2","country":"West Indies","reservePriceLakh":125,"dob":"10/11/1993","age":31,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":102,"name":"Josh Inglis","role":"WK-Batter","nation":"Overseas","base":2.0,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":102,"auctionSet":15,"setCode":"WK2","country":"Australia","reservePriceLakh":200,"dob":"04/03/1995","age":30,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":103,"name":"Ryan Rickelton","role":"WK-Batter","nation":"Overseas","base":1.0,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":103,"auctionSet":15,"setCode":"WK2","country":"South Africa","reservePriceLakh":100,"dob":"11/07/1996","age":28,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":104,"name":"Deepak Chahar","role":"Bowler","nation":"India","base":2.0,"overall":78,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":104,"auctionSet":16,"setCode":"FA2","country":"India","reservePriceLakh":200,"dob":"07/08/1992","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"RPS,CSK","previousFranchise":"CSK"},{"id":105,"name":"Gerald Coetzee","role":"Bowler","nation":"Overseas","base":1.25,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":105,"auctionSet":16,"setCode":"FA2","country":"South Africa","reservePriceLakh":125,"dob":"02/10/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"MI","previousFranchise":""},{"id":106,"name":"Akash Deep","role":"Bowler","nation":"India","base":1.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":106,"auctionSet":16,"setCode":"FA2","country":"India","reservePriceLakh":100,"dob":"15/12/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":107,"name":"Tushar Deshpande","role":"Bowler","nation":"India","base":1.0,"overall":77,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":107,"auctionSet":16,"setCode":"FA2","country":"India","reservePriceLakh":100,"dob":"15/05/1995","age":29,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"DC,CSK","previousFranchise":"CSK"},{"id":108,"name":"Lockie Ferguson","role":"Bowler","nation":"Overseas","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":108,"auctionSet":16,"setCode":"FA2","country":"New Zealand","reservePriceLakh":200,"dob":"13/06/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RPS,GT,KKR,RCB","previousFranchise":"RCB"},{"id":109,"name":"Bhuvneshwar Kumar","role":"Bowler","nation":"India","base":2.0,"overall":81,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":109,"auctionSet":16,"setCode":"FA2","country":"India","reservePriceLakh":200,"dob":"05/02/1990","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PWI,SRH","previousFranchise":""},{"id":110,"name":"Mukesh Kumar","role":"Bowler","nation":"India","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":110,"auctionSet":16,"setCode":"FA2","country":"India","reservePriceLakh":200,"dob":"12/10/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":111,"name":"Allah Ghazanfar","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":111,"auctionSet":17,"setCode":"SP2","country":"Afghanistan","reservePriceLakh":75,"dob":"20/03/2006","age":19,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":112,"name":"Akeal Hosein","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":112,"auctionSet":17,"setCode":"SP2","country":"West Indies","reservePriceLakh":150,"dob":"25/04/1993","age":31,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"SRH","previousFranchise":""},{"id":113,"name":"Keshav Maharaj","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":113,"auctionSet":17,"setCode":"SP2","country":"South Africa","reservePriceLakh":75,"dob":"07/02/1990","age":35,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"RR","previousFranchise":""},{"id":114,"name":"Mujeeb Ur Rahman","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":114,"auctionSet":17,"setCode":"SP2","country":"Afghanistan","reservePriceLakh":200,"dob":"28/03/2001","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"PBKS,SRH,KKR","previousFranchise":""},{"id":115,"name":"Adil Rashid","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":115,"auctionSet":17,"setCode":"SP2","country":"England","reservePriceLakh":200,"dob":"17/02/1988","age":37,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"PBKS,SRH","previousFranchise":""},{"id":116,"name":"Vijayakanth Viyaskanth","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":116,"auctionSet":17,"setCode":"SP2","country":"Sri Lanka","reservePriceLakh":75,"dob":"05/12/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"SRH","previousFranchise":""},{"id":117,"name":"Ricky Bhui","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":117,"auctionSet":18,"setCode":"UBA2","country":"India","reservePriceLakh":30,"dob":"29/09/1996","age":28,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"SRH,DC","previousFranchise":"DC"},{"id":118,"name":"Swastik Chhikara","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":118,"auctionSet":18,"setCode":"UBA2","country":"India","reservePriceLakh":30,"dob":"03/04/2005","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":119,"name":"Aarya Desai","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":119,"auctionSet":18,"setCode":"UBA2","country":"India","reservePriceLakh":30,"dob":"03/04/2003","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":120,"name":"Shubham Dubey","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":120,"auctionSet":18,"setCode":"UBA2","country":"India","reservePriceLakh":30,"dob":"27/08/1994","age":30,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR","previousFranchise":""},{"id":121,"name":"Madhav Kaushik","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":121,"auctionSet":18,"setCode":"UBA2","country":"India","reservePriceLakh":30,"dob":"03/01/1998","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":122,"name":"Pukhraj Mann","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":122,"auctionSet":18,"setCode":"UBA2","country":"India","reservePriceLakh":30,"dob":"07/06/2001","age":23,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":123,"name":"Shaik Rasheed","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":123,"auctionSet":18,"setCode":"UBA2","country":"India","reservePriceLakh":30,"dob":"24/09/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":124,"name":"Himmat Singh","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":124,"auctionSet":18,"setCode":"UBA2","country":"India","reservePriceLakh":30,"dob":"08/11/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB","previousFranchise":""},{"id":125,"name":"Mayank Dagar","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":125,"auctionSet":19,"setCode":"UAL2","country":"India","reservePriceLakh":30,"dob":"11/11/1996","age":28,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"PBKS,SRH,RCB","previousFranchise":"RCB"},{"id":126,"name":"Anshul Kamboj","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":126,"auctionSet":19,"setCode":"UAL2","country":"India","reservePriceLakh":30,"dob":"06/12/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":127,"name":"Mohd. Arshad Khan","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":127,"auctionSet":19,"setCode":"UAL2","country":"India","reservePriceLakh":30,"dob":"20/12/1997","age":27,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"MI,LSG","previousFranchise":""},{"id":128,"name":"Darshan Nalkande","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":128,"auctionSet":19,"setCode":"UAL2","country":"India","reservePriceLakh":30,"dob":"04/10/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS,GT","previousFranchise":""},{"id":129,"name":"Suyash Prabhudessai","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":129,"auctionSet":19,"setCode":"UAL2","country":"India","reservePriceLakh":30,"dob":"06/12/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":130,"name":"Anukul Roy","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":130,"auctionSet":19,"setCode":"UAL2","country":"India","reservePriceLakh":30,"dob":"30/11/1998","age":26,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"MI,KKR","previousFranchise":""},{"id":131,"name":"Swapnil Singh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":131,"auctionSet":19,"setCode":"UAL2","country":"India","reservePriceLakh":30,"dob":"22/01/1991","age":34,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"PBKS,LSG,RCB","previousFranchise":"RCB"},{"id":132,"name":"Sanvir Singh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":132,"auctionSet":19,"setCode":"UAL2","country":"India","reservePriceLakh":30,"dob":"12/10/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"SRH","previousFranchise":"SRH"},{"id":133,"name":"Avanish Aravelly","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":133,"auctionSet":20,"setCode":"UWK2","country":"India","reservePriceLakh":30,"dob":"02/06/2005","age":19,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":134,"name":"Vansh Bedi","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":134,"auctionSet":20,"setCode":"UWK2","country":"India","reservePriceLakh":30,"dob":"23/12/2002","age":22,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":135,"name":"Saurav Chauhan","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":135,"auctionSet":20,"setCode":"UWK2","country":"India","reservePriceLakh":30,"dob":"27/05/2000","age":24,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":136,"name":"Harvik Desai","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":136,"auctionSet":20,"setCode":"UWK2","country":"India","reservePriceLakh":30,"dob":"04/10/1999","age":25,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":137,"name":"Tom Kohler-Cadmore","role":"WK-Batter","nation":"Overseas","base":0.5,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":137,"auctionSet":20,"setCode":"UWK2","country":"England","reservePriceLakh":50,"dob":"19/08/1994","age":30,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"RR","previousFranchise":""},{"id":138,"name":"Kunal Rathore","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":138,"auctionSet":20,"setCode":"UWK2","country":"India","reservePriceLakh":30,"dob":"09/10/2002","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR","previousFranchise":""},{"id":139,"name":"B.R Sharath","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":139,"auctionSet":20,"setCode":"UWK2","country":"India","reservePriceLakh":30,"dob":"28/09/1996","age":28,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"GT","previousFranchise":""},{"id":140,"name":"Gurnoor Singh Brar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":140,"auctionSet":21,"setCode":"UFA2","country":"India","reservePriceLakh":30,"dob":"25/05/2000","age":24,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"PBKS,GT","previousFranchise":""},{"id":141,"name":"Mukesh Choudhary","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":141,"auctionSet":21,"setCode":"UFA2","country":"India","reservePriceLakh":30,"dob":"06/07/1996","age":28,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":142,"name":"Sakib Hussain","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":142,"auctionSet":21,"setCode":"UFA2","country":"India","reservePriceLakh":30,"dob":"14/12/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"KKR","previousFranchise":""},{"id":143,"name":"Vidwath Kaverappa","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":143,"auctionSet":21,"setCode":"UFA2","country":"India","reservePriceLakh":30,"dob":"25/02/1999","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS","previousFranchise":""},{"id":144,"name":"Rajan Kumar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":144,"auctionSet":21,"setCode":"UFA2","country":"India","reservePriceLakh":30,"dob":"08/07/1996","age":28,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":145,"name":"Sushant Mishra","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":145,"auctionSet":21,"setCode":"UFA2","country":"India","reservePriceLakh":30,"dob":"23/12/2000","age":24,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"GT","previousFranchise":""},{"id":146,"name":"Arjun Tendulkar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":146,"auctionSet":21,"setCode":"UFA2","country":"India","reservePriceLakh":30,"dob":"24/09/1999","age":25,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":147,"name":"Zeeshan Ansari","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":147,"auctionSet":22,"setCode":"USP2","country":"India","reservePriceLakh":30,"dob":"16/12/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":148,"name":"Prince Choudhary","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":148,"auctionSet":22,"setCode":"USP2","country":"India","reservePriceLakh":30,"dob":"29/09/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"PBKS","previousFranchise":""},{"id":149,"name":"Himanshu Sharma","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":149,"auctionSet":22,"setCode":"USP2","country":"India","reservePriceLakh":30,"dob":"06/06/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":150,"name":"M. Siddharth","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":150,"auctionSet":22,"setCode":"USP2","country":"India","reservePriceLakh":30,"dob":"03/07/1998","age":26,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"KKR,DC,LSG","previousFranchise":""},{"id":151,"name":"Digvesh Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":151,"auctionSet":22,"setCode":"USP2","country":"India","reservePriceLakh":30,"dob":"15/12/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":152,"name":"Prashant Solanki","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":152,"auctionSet":22,"setCode":"USP2","country":"India","reservePriceLakh":30,"dob":"22/02/2000","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":153,"name":"Jhathavedh Subramanyan","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":153,"auctionSet":22,"setCode":"USP2","country":"India","reservePriceLakh":30,"dob":"16/09/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"SRH","previousFranchise":"SRH"},{"id":154,"name":"Finn Allen","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":154,"auctionSet":23,"setCode":"BA3","country":"New Zealand","reservePriceLakh":200,"dob":"22/04/1999","age":25,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"RCB","previousFranchise":""},{"id":155,"name":"Dewald Brevis","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":155,"auctionSet":23,"setCode":"BA3","country":"South Africa","reservePriceLakh":75,"dob":"29/04/2003","age":21,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"MI","previousFranchise":""},{"id":156,"name":"Ben Duckett","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":156,"auctionSet":23,"setCode":"BA3","country":"England","reservePriceLakh":200,"dob":"17/10/1994","age":30,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":157,"name":"Manish Pandey","role":"Batter","nation":"India","base":0.75,"overall":79,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":157,"auctionSet":23,"setCode":"BA3","country":"India","reservePriceLakh":75,"dob":"10/09/1989","age":35,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"MI,RCB,PWI, SRH, LSG,DC,KKR","previousFranchise":""},{"id":158,"name":"Rilee Rossouw","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":158,"auctionSet":23,"setCode":"BA3","country":"South Africa","reservePriceLakh":200,"dob":"09/10/1989","age":35,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"RCB,DC,PBKS","previousFranchise":"PBKS"},{"id":159,"name":"Sherfane Rutherford","role":"Batter","nation":"Overseas","base":1.5,"overall":75,"skills":["Top Order","Batting","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":159,"auctionSet":23,"setCode":"BA3","country":"West Indies","reservePriceLakh":150,"dob":"15/08/1998","age":26,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"DC,MI,RR,RCB,KKR","previousFranchise":""},{"id":160,"name":"Ashton Turner","role":"Batter","nation":"Overseas","base":1.0,"overall":75,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":160,"auctionSet":23,"setCode":"BA3","country":"Australia","reservePriceLakh":100,"dob":"25/01/1993","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR,LSG","previousFranchise":"LSG"},{"id":161,"name":"James Vince","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":161,"auctionSet":23,"setCode":"BA3","country":"England","reservePriceLakh":200,"dob":"14/03/1991","age":34,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":162,"name":"Shahbaz Ahamad","role":"All-rounder","nation":"India","base":1.0,"overall":78,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":162,"auctionSet":24,"setCode":"AL3","country":"India","reservePriceLakh":100,"dob":"11/12/1994","age":30,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"RCB,SRH","previousFranchise":""},{"id":163,"name":"Moeen Ali","role":"All-rounder","nation":"Overseas","base":2.0,"overall":78,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":163,"auctionSet":24,"setCode":"AL3","country":"England","reservePriceLakh":200,"dob":"18/06/1987","age":37,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB,CSK","previousFranchise":"CSK"},{"id":164,"name":"Tim David","role":"All-rounder","nation":"Overseas","base":2.0,"overall":78,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":164,"auctionSet":24,"setCode":"AL3","country":"Australia","reservePriceLakh":200,"dob":"16/03/1996","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB,MI","previousFranchise":""},{"id":165,"name":"Deepak Hooda","role":"All-rounder","nation":"India","base":0.75,"overall":80,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":165,"auctionSet":24,"setCode":"AL3","country":"India","reservePriceLakh":75,"dob":"19/04/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR,SRH,PBKS,LSG","previousFranchise":"LSG"},{"id":166,"name":"Will Jacks","role":"All-rounder","nation":"Overseas","base":2.0,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":166,"auctionSet":24,"setCode":"AL3","country":"England","reservePriceLakh":200,"dob":"21/11/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":167,"name":"Azmatullah Omarzai","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":167,"auctionSet":24,"setCode":"AL3","country":"Afghanistan","reservePriceLakh":150,"dob":"24/03/2000","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"GT","previousFranchise":"GT"},{"id":168,"name":"R. Sai Kishore","role":"All-rounder","nation":"India","base":0.75,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":true,"srNo":168,"auctionSet":24,"setCode":"AL3","country":"India","reservePriceLakh":75,"dob":"06/11/1996","age":28,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"CSK,GT","previousFranchise":"GT"},{"id":169,"name":"Romario Shepherd","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":169,"auctionSet":24,"setCode":"AL3","country":"West Indies","reservePriceLakh":150,"dob":"26/11/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"SRH,LSG,MI","previousFranchise":""},{"id":170,"name":"Tom Banton","role":"WK-Batter","nation":"Overseas","base":2.0,"overall":76,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":170,"auctionSet":25,"setCode":"WK3","country":"England","reservePriceLakh":200,"dob":"11/11/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":171,"name":"Sam Billings","role":"WK-Batter","nation":"Overseas","base":1.5,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":171,"auctionSet":25,"setCode":"WK3","country":"England","reservePriceLakh":150,"dob":"15/06/1991","age":33,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"CSK,DC,KKR","previousFranchise":""},{"id":172,"name":"Jordan Cox","role":"WK-Batter","nation":"Overseas","base":1.25,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":172,"auctionSet":25,"setCode":"WK3","country":"England","reservePriceLakh":125,"dob":"21/10/2000","age":24,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":173,"name":"Ben McDermott","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":173,"auctionSet":25,"setCode":"WK3","country":"Australia","reservePriceLakh":75,"dob":"12/12/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":174,"name":"Kusal Mendis","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":174,"auctionSet":25,"setCode":"WK3","country":"Sri Lanka","reservePriceLakh":75,"dob":"02/02/1995","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":175,"name":"Kusal Perera","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":175,"auctionSet":25,"setCode":"WK3","country":"Sri Lanka","reservePriceLakh":75,"dob":"17/08/1990","age":34,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"RR","previousFranchise":""},{"id":176,"name":"Josh Philippe","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":176,"auctionSet":25,"setCode":"WK3","country":"Australia","reservePriceLakh":75,"dob":"01/06/1997","age":27,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"RCB","previousFranchise":""},{"id":177,"name":"Tim Seifert","role":"WK-Batter","nation":"Overseas","base":1.25,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":177,"auctionSet":25,"setCode":"WK3","country":"New Zealand","reservePriceLakh":125,"dob":"14/12/1994","age":30,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"KKR,DC","previousFranchise":""},{"id":178,"name":"Nandre Burger","role":"Bowler","nation":"Overseas","base":1.25,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":178,"auctionSet":26,"setCode":"FA3","country":"South Africa","reservePriceLakh":125,"dob":"11/08/1995","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"RR","previousFranchise":""},{"id":179,"name":"Spencer Johnson","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":179,"auctionSet":26,"setCode":"FA3","country":"Australia","reservePriceLakh":200,"dob":"16/12/1995","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"GT","previousFranchise":"GT"},{"id":180,"name":"Umran Malik","role":"Bowler","nation":"India","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":180,"auctionSet":26,"setCode":"FA3","country":"India","reservePriceLakh":75,"dob":"22/11/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"SRH","previousFranchise":""},{"id":181,"name":"Mustafizur Rahman","role":"Bowler","nation":"Overseas","base":2.0,"overall":77,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":181,"auctionSet":26,"setCode":"FA3","country":"Bangladesh","reservePriceLakh":200,"dob":"06/09/1995","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"SRH,MI,RR,DC,CSK","previousFranchise":"CSK"},{"id":182,"name":"Ishant Sharma","role":"Bowler","nation":"India","base":0.75,"overall":79,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":182,"auctionSet":26,"setCode":"FA3","country":"India","reservePriceLakh":75,"dob":"02/09/1988","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"KKR,DCH,SRH,RPS,PBKS,DC","previousFranchise":"DC"},{"id":183,"name":"Nuwan Thushara","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":183,"auctionSet":26,"setCode":"FA3","country":"Sri Lanka","reservePriceLakh":75,"dob":"06/08/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"MI","previousFranchise":""},{"id":184,"name":"Naveen Ul Haq","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Medium"],"weakness":[],"capped":true,"srNo":184,"auctionSet":26,"setCode":"FA3","country":"Afghanistan","reservePriceLakh":200,"dob":"23/09/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"LSG","previousFranchise":"LSG"},{"id":185,"name":"Jaydev Unadkat","role":"Bowler","nation":"India","base":1.0,"overall":79,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":185,"auctionSet":26,"setCode":"FA3","country":"India","reservePriceLakh":100,"dob":"18/10/1991","age":33,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"RCB,DC,KKR,RPS,RR,MI,LSG,SRH","previousFranchise":""},{"id":186,"name":"Umesh Yadav","role":"Bowler","nation":"India","base":2.0,"overall":80,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":186,"auctionSet":26,"setCode":"FA3","country":"India","reservePriceLakh":200,"dob":"25/10/1987","age":37,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"RCB,DC,KKR,GT","previousFranchise":"GT"},{"id":187,"name":"Rishad Hossain","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":187,"auctionSet":27,"setCode":"SP3","country":"Bangladesh","reservePriceLakh":75,"dob":"15/07/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":188,"name":"Zahir Khan Pakten","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":true,"srNo":188,"auctionSet":27,"setCode":"SP3","country":"Afghanistan","reservePriceLakh":75,"dob":"20/12/1998","age":26,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"RR","previousFranchise":""},{"id":189,"name":"Nqabayomzi Peter","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":189,"auctionSet":27,"setCode":"SP3","country":"South Africa","reservePriceLakh":75,"dob":"09/12/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":190,"name":"Tanveer Sangha","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":190,"auctionSet":27,"setCode":"SP3","country":"Australia","reservePriceLakh":75,"dob":"26/11/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":191,"name":"Tabraiz Shamsi","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":true,"srNo":191,"auctionSet":27,"setCode":"SP3","country":"South Africa","reservePriceLakh":200,"dob":"18/02/1990","age":35,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"RCB,RR","previousFranchise":""},{"id":192,"name":"Jeffery Vandersay","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":192,"auctionSet":27,"setCode":"SP3","country":"Sri Lanka","reservePriceLakh":75,"dob":"05/02/1990","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":193,"name":"Sachin Baby","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":193,"auctionSet":28,"setCode":"UBA3","country":"India","reservePriceLakh":30,"dob":"18/12/1988","age":36,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR,SRH,RCB","previousFranchise":""},{"id":194,"name":"Priyam Garg","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":194,"auctionSet":28,"setCode":"UBA3","country":"India","reservePriceLakh":30,"dob":"30/11/2000","age":24,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"SRH,DC","previousFranchise":""},{"id":195,"name":"Harnoor Pannu","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":195,"auctionSet":28,"setCode":"UBA3","country":"India","reservePriceLakh":30,"dob":"30/01/2003","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":196,"name":"Smaran Ravichandran","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":196,"auctionSet":28,"setCode":"UBA3","country":"India","reservePriceLakh":30,"dob":"05/05/2003","age":21,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":197,"name":"Shashwat Rawat","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Medium"],"weakness":[],"capped":false,"srNo":197,"auctionSet":28,"setCode":"UBA3","country":"India","reservePriceLakh":30,"dob":"06/04/2001","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":198,"name":"Andre Siddarth","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":198,"auctionSet":28,"setCode":"UBA3","country":"India","reservePriceLakh":30,"dob":"28/08/2006","age":18,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":199,"name":"Avneesh Sudha","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":199,"auctionSet":28,"setCode":"UBA3","country":"India","reservePriceLakh":30,"dob":"20/11/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":200,"name":"Apoorv Wankhade","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":200,"auctionSet":28,"setCode":"UBA3","country":"India","reservePriceLakh":30,"dob":"14/03/1992","age":33,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"KKR","previousFranchise":""},{"id":201,"name":"Yudhvir Charak","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":201,"auctionSet":29,"setCode":"UAL3","country":"India","reservePriceLakh":30,"dob":"13/09/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"MI,LSG","previousFranchise":""},{"id":202,"name":"Rishi Dhawan","role":"All-rounder","nation":"India","base":0.3,"overall":75,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":202,"auctionSet":29,"setCode":"UAL3","country":"India","reservePriceLakh":30,"dob":"19/02/1990","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"MI,KKR,PBKS","previousFranchise":""},{"id":203,"name":"Rajvardhan Hangargekar","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":203,"auctionSet":29,"setCode":"UAL3","country":"India","reservePriceLakh":30,"dob":"10/11/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":204,"name":"Tanush Kotian","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":204,"auctionSet":29,"setCode":"UAL3","country":"India","reservePriceLakh":30,"dob":"16/10/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR","previousFranchise":""},{"id":205,"name":"Arshin Kulkarni","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":205,"auctionSet":29,"setCode":"UAL3","country":"India","reservePriceLakh":30,"dob":"15/02/2005","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"LSG","previousFranchise":""},{"id":206,"name":"Shams Mulani","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":206,"auctionSet":29,"setCode":"UAL3","country":"India","reservePriceLakh":30,"dob":"13/03/1997","age":28,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":207,"name":"Shivam Singh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":207,"auctionSet":29,"setCode":"UAL3","country":"India","reservePriceLakh":30,"dob":"25/11/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"PBKS","previousFranchise":""},{"id":208,"name":"Lalit Yadav","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":208,"auctionSet":29,"setCode":"UAL3","country":"India","reservePriceLakh":30,"dob":"03/01/1997","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":209,"name":"Mohammed Azharuddeen","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":209,"auctionSet":30,"setCode":"UWK3","country":"India","reservePriceLakh":30,"dob":"22/03/1994","age":31,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"RCB","previousFranchise":""},{"id":210,"name":"L.R Chethan","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":210,"auctionSet":30,"setCode":"UWK3","country":"India","reservePriceLakh":30,"dob":"25/05/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":211,"name":"Aryaman Singh Dhaliwal","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":211,"auctionSet":30,"setCode":"UWK3","country":"India","reservePriceLakh":30,"dob":"30/04/2002","age":22,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":212,"name":"Urvil Patel","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":212,"auctionSet":30,"setCode":"UWK3","country":"India","reservePriceLakh":30,"dob":"17/10/1998","age":26,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"GT","previousFranchise":""},{"id":213,"name":"Sanskar Rawat","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":213,"auctionSet":30,"setCode":"UWK3","country":"India","reservePriceLakh":30,"dob":"14/06/2005","age":19,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":214,"name":"Bipin Saurabh","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":214,"auctionSet":30,"setCode":"UWK3","country":"India","reservePriceLakh":30,"dob":"20/11/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":215,"name":"Tanay Thyagarajann","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":215,"auctionSet":30,"setCode":"UWK3","country":"India","reservePriceLakh":30,"dob":"15/11/1995","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"PBKS","previousFranchise":""},{"id":216,"name":"Money Grewal","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":216,"auctionSet":31,"setCode":"UFA3","country":"India","reservePriceLakh":30,"dob":"04/10/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":217,"name":"Ashwani Kumar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":217,"auctionSet":31,"setCode":"UFA3","country":"India","reservePriceLakh":30,"dob":"29/08/2001","age":23,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":218,"name":"Ishan Porel","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":218,"auctionSet":31,"setCode":"UFA3","country":"India","reservePriceLakh":30,"dob":"05/09/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS","previousFranchise":""},{"id":219,"name":"Abhilash Shetty","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":219,"auctionSet":31,"setCode":"UFA3","country":"India","reservePriceLakh":30,"dob":"06/06/1998","age":26,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":220,"name":"Akash Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":220,"auctionSet":31,"setCode":"UFA3","country":"India","reservePriceLakh":30,"dob":"26/04/2002","age":22,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"RR,CSK,SRH","previousFranchise":"SRH"},{"id":221,"name":"Gurjapneet Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":221,"auctionSet":31,"setCode":"UFA3","country":"India","reservePriceLakh":30,"dob":"08/11/1998","age":26,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":222,"name":"Basil Thampi","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":222,"auctionSet":31,"setCode":"UFA3","country":"India","reservePriceLakh":30,"dob":"11/09/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"GL,SRH,MI","previousFranchise":""},{"id":223,"name":"Murugan Ashwin","role":"Bowler","nation":"India","base":0.3,"overall":74,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":223,"auctionSet":32,"setCode":"USP3","country":"India","reservePriceLakh":30,"dob":"08/09/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RPS,DC,RCB,PBKS,MI,RR","previousFranchise":""},{"id":224,"name":"Shreyas Chavan","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":224,"auctionSet":32,"setCode":"USP3","country":"India","reservePriceLakh":30,"dob":"01/09/2003","age":21,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":225,"name":"Chintal Gandhi","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":225,"auctionSet":32,"setCode":"USP3","country":"India","reservePriceLakh":30,"dob":"25/08/1994","age":30,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":226,"name":"Raghav Goyal","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":false,"srNo":226,"auctionSet":32,"setCode":"USP3","country":"India","reservePriceLakh":30,"dob":"20/06/2001","age":23,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"MI","previousFranchise":""},{"id":227,"name":"Jagadeesha Suchith","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":227,"auctionSet":32,"setCode":"USP3","country":"India","reservePriceLakh":30,"dob":"16/01/1994","age":31,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"MI,DC,PBKS,SRH","previousFranchise":""},{"id":228,"name":"Roshan Waghsare","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":false,"srNo":228,"auctionSet":32,"setCode":"USP3","country":"India","reservePriceLakh":30,"dob":"07/09/2003","age":21,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"","previousFranchise":""},{"id":229,"name":"Bailapudi Yeswanth","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":229,"auctionSet":32,"setCode":"USP3","country":"India","reservePriceLakh":30,"dob":"19/03/2005","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":230,"name":"Sediqullah Atal","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":230,"auctionSet":33,"setCode":"BA4","country":"Afghanistan","reservePriceLakh":75,"dob":"12/08/2001","age":23,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":231,"name":"Matthew Breetzke","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":231,"auctionSet":33,"setCode":"BA4","country":"South Africa","reservePriceLakh":75,"dob":"03/11/1998","age":26,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":232,"name":"Mark Chapman","role":"Batter","nation":"Overseas","base":1.5,"overall":75,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":232,"auctionSet":33,"setCode":"BA4","country":"New Zealand","reservePriceLakh":150,"dob":"27/06/1994","age":30,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":233,"name":"Brandon King","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":233,"auctionSet":33,"setCode":"BA4","country":"West Indies","reservePriceLakh":75,"dob":"16/12/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":234,"name":"Evin Lewis","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":234,"auctionSet":33,"setCode":"BA4","country":"West Indies","reservePriceLakh":200,"dob":"27/12/1991","age":33,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"MI,RR,LSG","previousFranchise":""},{"id":235,"name":"Pathum Nissanka","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":235,"auctionSet":33,"setCode":"BA4","country":"Sri Lanka","reservePriceLakh":75,"dob":"18/05/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":236,"name":"Bhanuka Rajapaksa","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":236,"auctionSet":33,"setCode":"BA4","country":"Sri Lanka","reservePriceLakh":75,"dob":"24/10/1991","age":33,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"PBKS","previousFranchise":""},{"id":237,"name":"Steve Smith","role":"Batter","nation":"Overseas","base":2.0,"overall":77,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":237,"auctionSet":33,"setCode":"BA4","country":"Australia","reservePriceLakh":200,"dob":"02/06/1989","age":35,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"PWI,RPS,RR,DC","previousFranchise":""},{"id":238,"name":"Gus Atkinson","role":"All-rounder","nation":"Overseas","base":2.0,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":238,"auctionSet":34,"setCode":"AL4","country":"England","reservePriceLakh":200,"dob":"19/01/1998","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"KKR","previousFranchise":""},{"id":239,"name":"Tom Curran","role":"All-rounder","nation":"Overseas","base":2.0,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":239,"auctionSet":34,"setCode":"AL4","country":"England","reservePriceLakh":200,"dob":"12/03/1995","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"KKR,RR,DC,RCB","previousFranchise":"RCB"},{"id":240,"name":"Krishnappa Gowtham","role":"All-rounder","nation":"India","base":1.0,"overall":78,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":240,"auctionSet":34,"setCode":"AL4","country":"India","reservePriceLakh":100,"dob":"20/10/1988","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"MI,RR,PBKS,CSK,LSG","previousFranchise":"LSG"},{"id":241,"name":"Mohammad Nabi","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":241,"auctionSet":34,"setCode":"AL4","country":"Afghanistan","reservePriceLakh":150,"dob":"01/01/1985","age":40,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"SRH,MI,KKR","previousFranchise":""},{"id":242,"name":"Gulbadin Naib","role":"All-rounder","nation":"Overseas","base":1.0,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":242,"auctionSet":34,"setCode":"AL4","country":"Afghanistan","reservePriceLakh":100,"dob":"04/06/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":243,"name":"Sikandar Raza","role":"All-rounder","nation":"Overseas","base":1.25,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":243,"auctionSet":34,"setCode":"AL4","country":"Zimbabwe","reservePriceLakh":125,"dob":"24/04/1986","age":38,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"PBKS","previousFranchise":"PBKS"},{"id":244,"name":"Mitchell Santner","role":"All-rounder","nation":"Overseas","base":2.0,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":244,"auctionSet":34,"setCode":"AL4","country":"New Zealand","reservePriceLakh":200,"dob":"05/02/1992","age":33,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":245,"name":"Jayant Yadav","role":"All-rounder","nation":"India","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":245,"auctionSet":34,"setCode":"AL4","country":"India","reservePriceLakh":75,"dob":"22/01/1990","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"DC,MI,GT","previousFranchise":"GT"},{"id":246,"name":"Johnson Charles","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":246,"auctionSet":35,"setCode":"WK4","country":"West Indies","reservePriceLakh":75,"dob":"14/01/1989","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":247,"name":"Litton Das","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":247,"auctionSet":35,"setCode":"WK4","country":"Bangladesh","reservePriceLakh":75,"dob":"13/10/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":248,"name":"Andre Fletcher","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":248,"auctionSet":35,"setCode":"WK4","country":"West Indies","reservePriceLakh":75,"dob":"28/11/1987","age":37,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":249,"name":"Tom Latham","role":"WK-Batter","nation":"Overseas","base":1.5,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":249,"auctionSet":35,"setCode":"WK4","country":"New Zealand","reservePriceLakh":150,"dob":"02/04/1992","age":33,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":250,"name":"Ollie Pope","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":250,"auctionSet":35,"setCode":"WK4","country":"England","reservePriceLakh":75,"dob":"02/01/1998","age":27,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":251,"name":"Kyle Verreynne","role":"WK-Batter","nation":"Overseas","base":0.75,"overall":76,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":251,"auctionSet":35,"setCode":"WK4","country":"South Africa","reservePriceLakh":75,"dob":"12/05/1997","age":27,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":252,"name":"Fazalhaq Farooqi","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":252,"auctionSet":36,"setCode":"FA4","country":"Afghanistan","reservePriceLakh":200,"dob":"22/09/2000","age":24,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"SRH","previousFranchise":""},{"id":253,"name":"Richard Gleeson","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":253,"auctionSet":36,"setCode":"FA4","country":"England","reservePriceLakh":75,"dob":"02/12/1987","age":37,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":254,"name":"Matt Henry","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":254,"auctionSet":36,"setCode":"FA4","country":"New Zealand","reservePriceLakh":200,"dob":"14/12/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS,LSG","previousFranchise":"LSG"},{"id":255,"name":"Alzarri Joseph","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":255,"auctionSet":36,"setCode":"FA4","country":"West Indies","reservePriceLakh":200,"dob":"20/11/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"MI,GT,RCB","previousFranchise":"RCB"},{"id":256,"name":"Kwena Maphaka","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":256,"auctionSet":36,"setCode":"FA4","country":"South Africa","reservePriceLakh":75,"dob":"08/04/2006","age":18,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"MI","previousFranchise":""},{"id":257,"name":"Kuldeep Sen","role":"Bowler","nation":"India","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":257,"auctionSet":36,"setCode":"FA4","country":"India","reservePriceLakh":75,"dob":"22/10/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RR","previousFranchise":""},{"id":258,"name":"Reece Topley","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":258,"auctionSet":36,"setCode":"FA4","country":"England","reservePriceLakh":75,"dob":"21/02/1994","age":31,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":259,"name":"Lizaad Williams","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":259,"auctionSet":36,"setCode":"FA4","country":"South Africa","reservePriceLakh":75,"dob":"01/10/1993","age":31,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":260,"name":"Luke Wood","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":260,"auctionSet":36,"setCode":"FA4","country":"England","reservePriceLakh":75,"dob":"02/08/1995","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"MI","previousFranchise":""},{"id":261,"name":"Sachin Dhas","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":261,"auctionSet":37,"setCode":"UBA4","country":"India","reservePriceLakh":30,"dob":"03/02/2005","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":262,"name":"Leus Du Plooy","role":"Batter","nation":"Overseas","base":0.5,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":262,"auctionSet":37,"setCode":"UBA4","country":"England","reservePriceLakh":50,"dob":"12/01/1995","age":30,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":263,"name":"Ashwin Hebbar","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Medium"],"weakness":[],"capped":false,"srNo":263,"auctionSet":37,"setCode":"UBA4","country":"India","reservePriceLakh":30,"dob":"15/11/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"DC","previousFranchise":""},{"id":264,"name":"Rohan Kunnummal","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":264,"auctionSet":37,"setCode":"UBA4","country":"India","reservePriceLakh":30,"dob":"10/05/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":265,"name":"Ayush Pandey","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":265,"auctionSet":37,"setCode":"UBA4","country":"India","reservePriceLakh":30,"dob":"19/09/2003","age":21,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":266,"name":"Akshat Raghuwanshi","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":266,"auctionSet":37,"setCode":"UBA4","country":"India","reservePriceLakh":30,"dob":"15/09/2003","age":21,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":267,"name":"Shoun Roger","role":"Batter","nation":"India","base":0.4,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":267,"auctionSet":37,"setCode":"UBA4","country":"India","reservePriceLakh":40,"dob":"16/10/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":268,"name":"Virat Singh","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":268,"auctionSet":37,"setCode":"UBA4","country":"India","reservePriceLakh":30,"dob":"08/12/1997","age":27,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"SRH","previousFranchise":""},{"id":269,"name":"Priyansh Arya","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":269,"auctionSet":38,"setCode":"UAL4","country":"India","reservePriceLakh":30,"dob":"18/09/2001","age":23,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":270,"name":"Manoj Bhandage","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":270,"auctionSet":38,"setCode":"UAL4","country":"India","reservePriceLakh":30,"dob":"05/10/1998","age":26,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"RCB","previousFranchise":"RCB"},{"id":271,"name":"Pravin Dubey","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":271,"auctionSet":38,"setCode":"UAL4","country":"India","reservePriceLakh":30,"dob":"01/07/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":272,"name":"Ajay Mandal","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":false,"srNo":272,"auctionSet":38,"setCode":"UAL4","country":"India","reservePriceLakh":30,"dob":"25/02/1996","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"CSK","previousFranchise":"CSK"},{"id":273,"name":"Prerak Mankad","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":273,"auctionSet":38,"setCode":"UAL4","country":"India","reservePriceLakh":30,"dob":"23/04/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"PBKS,LSG","previousFranchise":""},{"id":274,"name":"Vipraj Nigam","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":274,"auctionSet":38,"setCode":"UAL4","country":"India","reservePriceLakh":30,"dob":"28/07/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":275,"name":"Vicky Ostwal","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":275,"auctionSet":38,"setCode":"UAL4","country":"India","reservePriceLakh":30,"dob":"01/09/2002","age":22,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":276,"name":"Shivalik Sharma","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":276,"auctionSet":38,"setCode":"UAL4","country":"India","reservePriceLakh":30,"dob":"28/11/1998","age":26,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"MI","previousFranchise":"MI"},{"id":277,"name":"Salil Arora","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":277,"auctionSet":39,"setCode":"UWK4","country":"India","reservePriceLakh":30,"dob":"07/11/2002","age":22,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":278,"name":"Dinesh Bana","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":278,"auctionSet":39,"setCode":"UWK4","country":"India","reservePriceLakh":30,"dob":"15/09/2004","age":20,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":279,"name":"Ajitesh Guruswamy","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":279,"auctionSet":39,"setCode":"UWK4","country":"India","reservePriceLakh":30,"dob":"26/09/2002","age":22,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":280,"name":"Narayan Jagadeesan","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":280,"auctionSet":39,"setCode":"UWK4","country":"India","reservePriceLakh":30,"dob":"24/12/1995","age":29,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"CSK,KKR","previousFranchise":""},{"id":281,"name":"Shrijith Krishnan","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":281,"auctionSet":39,"setCode":"UWK4","country":"India","reservePriceLakh":30,"dob":"12/08/1996","age":28,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":282,"name":"Michael Pepper","role":"WK-Batter","nation":"Overseas","base":0.5,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":282,"auctionSet":39,"setCode":"UWK4","country":"England","reservePriceLakh":50,"dob":"25/06/1998","age":26,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":283,"name":"Vishnu Solanki","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":283,"auctionSet":39,"setCode":"UWK4","country":"India","reservePriceLakh":30,"dob":"15/10/1992","age":32,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":284,"name":"K.M Asif","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":284,"auctionSet":40,"setCode":"UFA4","country":"India","reservePriceLakh":30,"dob":"24/07/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"CSK,RR","previousFranchise":""},{"id":285,"name":"Akhil Chaudhary","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":285,"auctionSet":40,"setCode":"UFA4","country":"India","reservePriceLakh":30,"dob":"15/07/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":286,"name":"Himanshu Chauhan","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":286,"auctionSet":40,"setCode":"UFA4","country":"India","reservePriceLakh":30,"dob":"18/01/2003","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":287,"name":"Arpit Guleria","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":287,"auctionSet":40,"setCode":"UFA4","country":"India","reservePriceLakh":30,"dob":"26/04/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"LSG","previousFranchise":""},{"id":288,"name":"Nishanth Saranu","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":288,"auctionSet":40,"setCode":"UFA4","country":"India","reservePriceLakh":30,"dob":"03/03/2005","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":289,"name":"Kuldip Yadav","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":289,"auctionSet":40,"setCode":"UFA4","country":"India","reservePriceLakh":30,"dob":"15/10/1996","age":28,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"RR","previousFranchise":""},{"id":290,"name":"Prithviraj Yarra","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":290,"auctionSet":40,"setCode":"UFA4","country":"India","reservePriceLakh":30,"dob":"20/02/1998","age":27,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"KKR,SRH","previousFranchise":""},{"id":291,"name":"Shubham Agrawal","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":291,"auctionSet":41,"setCode":"USP4","country":"India","reservePriceLakh":30,"dob":"21/11/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":292,"name":"Jass Inder Baidwan","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":292,"auctionSet":41,"setCode":"USP4","country":"India","reservePriceLakh":30,"dob":"14/12/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":293,"name":"Jasmer Dhankhar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":293,"auctionSet":41,"setCode":"USP4","country":"India","reservePriceLakh":30,"dob":"16/10/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":294,"name":"Pulkit Narang","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":294,"auctionSet":41,"setCode":"USP4","country":"India","reservePriceLakh":30,"dob":"18/06/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":295,"name":"Saumy Pandey","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":295,"auctionSet":41,"setCode":"USP4","country":"India","reservePriceLakh":30,"dob":"04/11/2004","age":20,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":296,"name":"Mohit Rathee","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":296,"auctionSet":41,"setCode":"USP4","country":"India","reservePriceLakh":30,"dob":"13/01/1999","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"PBKS","previousFranchise":""},{"id":297,"name":"Himanshu Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":297,"auctionSet":41,"setCode":"USP4","country":"India","reservePriceLakh":30,"dob":"24/07/2003","age":21,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":298,"name":"Towhid Hridoy","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":298,"auctionSet":42,"setCode":"BA5","country":"Bangladesh","reservePriceLakh":75,"dob":"04/12/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":299,"name":"Mikyle Louis","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":299,"auctionSet":42,"setCode":"BA5","country":"West Indies","reservePriceLakh":75,"dob":"19/08/2000","age":24,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":300,"name":"Harry Tector","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":300,"auctionSet":42,"setCode":"BA5","country":"Ireland","reservePriceLakh":75,"dob":"06/12/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":301,"name":"Rassie Van Der Dussen","role":"Batter","nation":"Overseas","base":2.0,"overall":75,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":301,"auctionSet":42,"setCode":"BA5","country":"South Africa","reservePriceLakh":200,"dob":"07/02/1989","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR","previousFranchise":""},{"id":302,"name":"Will Young","role":"Batter","nation":"Overseas","base":1.25,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":302,"auctionSet":42,"setCode":"BA5","country":"New Zealand","reservePriceLakh":125,"dob":"22/11/1992","age":32,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":303,"name":"Najibullah Zadran","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting"],"weakness":[],"capped":true,"srNo":303,"auctionSet":42,"setCode":"BA5","country":"Afghanistan","reservePriceLakh":75,"dob":"28/02/1993","age":32,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":304,"name":"Ibrahim Zadran","role":"Batter","nation":"Overseas","base":0.75,"overall":75,"skills":["Top Order","Batting","Right Arm Medium"],"weakness":[],"capped":true,"srNo":304,"auctionSet":42,"setCode":"BA5","country":"Afghanistan","reservePriceLakh":75,"dob":"12/01/2001","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":305,"name":"Sean Abbott","role":"All-rounder","nation":"Overseas","base":2.0,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":305,"auctionSet":43,"setCode":"AL5","country":"Australia","reservePriceLakh":200,"dob":"29/02/1992","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"RCB,SRH","previousFranchise":""},{"id":306,"name":"Jacob Bethell England","role":"All-rounder","nation":"Overseas","base":1.25,"overall":77,"skills":["Batting","Bowling"],"weakness":[],"capped":true,"srNo":306,"auctionSet":43,"setCode":"AL5","country":"","reservePriceLakh":125,"dob":"23/10/2003","age":21,"battingHand":"LHB LEFT ARM Slow Orthodox","bowlingStyle":"","previousIPLTeams":"","previousFranchise":""},{"id":307,"name":"Brydon Carse","role":"All-rounder","nation":"Overseas","base":1.0,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":307,"auctionSet":43,"setCode":"AL5","country":"England","reservePriceLakh":100,"dob":"31/07/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":308,"name":"Aaron Hardie","role":"All-rounder","nation":"Overseas","base":1.25,"overall":77,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":true,"srNo":308,"auctionSet":43,"setCode":"AL5","country":"Australia","reservePriceLakh":125,"dob":"07/01/1999","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":309,"name":"Sarfaraz Khan","role":"All-rounder","nation":"India","base":0.75,"overall":78,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":309,"auctionSet":43,"setCode":"AL5","country":"India","reservePriceLakh":75,"dob":"22/10/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RCB,PBKS,DC","previousFranchise":""},{"id":310,"name":"Kyle Mayers","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":310,"auctionSet":43,"setCode":"AL5","country":"West Indies","reservePriceLakh":150,"dob":"08/09/1992","age":32,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"LSG","previousFranchise":"LSG"},{"id":311,"name":"Kamindu Mendis","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":311,"auctionSet":43,"setCode":"AL5","country":"Sri Lanka","reservePriceLakh":75,"dob":"30/09/1998","age":26,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":312,"name":"Matthew Short","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":312,"auctionSet":43,"setCode":"AL5","country":"Australia","reservePriceLakh":75,"dob":"08/11/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"PBKS","previousFranchise":""},{"id":313,"name":"Jason Behrendorff","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":313,"auctionSet":44,"setCode":"FA5","country":"Australia","reservePriceLakh":150,"dob":"20/04/1990","age":34,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"CSK,RCB,MI","previousFranchise":""},{"id":314,"name":"Dushmantha Chameera","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":314,"auctionSet":44,"setCode":"FA5","country":"Sri Lanka","reservePriceLakh":75,"dob":"11/01/1992","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RR,RCB,LSG,KKR","previousFranchise":""},{"id":315,"name":"Nathan Ellis","role":"Bowler","nation":"Overseas","base":1.25,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":315,"auctionSet":44,"setCode":"FA5","country":"Australia","reservePriceLakh":125,"dob":"22/09/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS","previousFranchise":"PBKS"},{"id":316,"name":"Shamar Joseph","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":316,"auctionSet":44,"setCode":"FA5","country":"West Indies","reservePriceLakh":75,"dob":"31/08/1999","age":25,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"LSG","previousFranchise":"LSG"},{"id":317,"name":"Josh Little","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":317,"auctionSet":44,"setCode":"FA5","country":"Ireland","reservePriceLakh":75,"dob":"01/11/1999","age":25,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"GT","previousFranchise":"GT"},{"id":318,"name":"Shivam Mavi","role":"Bowler","nation":"India","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":318,"auctionSet":44,"setCode":"FA5","country":"India","reservePriceLakh":75,"dob":"26/11/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"KKR,GT,LSG","previousFranchise":"LSG"},{"id":319,"name":"Jhye Richardson","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":319,"auctionSet":44,"setCode":"FA5","country":"Australia","reservePriceLakh":150,"dob":"20/09/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"PBKS,MI,DC","previousFranchise":"DC"},{"id":320,"name":"Navdeep Saini","role":"Bowler","nation":"India","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":320,"auctionSet":44,"setCode":"FA5","country":"India","reservePriceLakh":75,"dob":"23/11/1992","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"DC,RCB,RR","previousFranchise":""},{"id":321,"name":"Tanmay Agarwal","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":321,"auctionSet":45,"setCode":"UBA5","country":"India","reservePriceLakh":30,"dob":"03/05/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"SRH","previousFranchise":""},{"id":322,"name":"Amandeep Khare","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":322,"auctionSet":45,"setCode":"UBA5","country":"India","reservePriceLakh":30,"dob":"05/08/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":323,"name":"Ayush Mhatre","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":323,"auctionSet":45,"setCode":"UBA5","country":"India","reservePriceLakh":30,"dob":"16/07/2007","age":17,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":324,"name":"Salman Nizar","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":324,"auctionSet":45,"setCode":"UBA5","country":"India","reservePriceLakh":30,"dob":"30/06/1997","age":27,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":325,"name":"Aniket Verma","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":325,"auctionSet":45,"setCode":"UBA5","country":"India","reservePriceLakh":30,"dob":"05/02/2002","age":23,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":326,"name":"Sumeet Verma","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":326,"auctionSet":45,"setCode":"UBA5","country":"India","reservePriceLakh":30,"dob":"18/11/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":327,"name":"Manan Vohra","role":"Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":327,"auctionSet":45,"setCode":"UBA5","country":"India","reservePriceLakh":30,"dob":"18/07/1993","age":31,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"PBKS,RCB,RR,LSG","previousFranchise":""},{"id":328,"name":"Samarth Vyas","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":328,"auctionSet":45,"setCode":"UBA5","country":"India","reservePriceLakh":30,"dob":"28/11/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"SRH","previousFranchise":""},{"id":329,"name":"Raj Angad Bawa","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":329,"auctionSet":46,"setCode":"UAL5","country":"India","reservePriceLakh":30,"dob":"12/11/2002","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS","previousFranchise":""},{"id":330,"name":"Emanjot Chahal","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":330,"auctionSet":46,"setCode":"UAL5","country":"India","reservePriceLakh":30,"dob":"17/08/2004","age":20,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":331,"name":"Musheer Khan","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":331,"auctionSet":46,"setCode":"UAL5","country":"India","reservePriceLakh":30,"dob":"27/02/2005","age":20,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":332,"name":"Manvanth Kumar L","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":332,"auctionSet":46,"setCode":"UAL5","country":"India","reservePriceLakh":30,"dob":"11/01/2004","age":21,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":333,"name":"Mayank Rawat","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":333,"auctionSet":46,"setCode":"UAL5","country":"India","reservePriceLakh":30,"dob":"04/12/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":334,"name":"Suryansh Shedge","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":334,"auctionSet":46,"setCode":"UAL5","country":"India","reservePriceLakh":30,"dob":"29/01/2003","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":335,"name":"Hritik Shokeen","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":335,"auctionSet":46,"setCode":"UAL5","country":"India","reservePriceLakh":30,"dob":"14/08/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"MI","previousFranchise":""},{"id":336,"name":"Sonu Yadav","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":336,"auctionSet":46,"setCode":"UAL5","country":"India","reservePriceLakh":30,"dob":"11/11/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"RCB","previousFranchise":""},{"id":337,"name":"S. Rithik Easwaran","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":337,"auctionSet":47,"setCode":"UWK5","country":"India","reservePriceLakh":30,"dob":"15/02/2002","age":23,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":338,"name":"Anmol Malhotra","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":338,"auctionSet":47,"setCode":"UWK5","country":"India","reservePriceLakh":30,"dob":"29/11/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":339,"name":"Pradosh Paul","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":339,"auctionSet":47,"setCode":"UWK5","country":"India","reservePriceLakh":30,"dob":"21/12/2000","age":24,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":340,"name":"Karteek Sharma","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":340,"auctionSet":47,"setCode":"UWK5","country":"India","reservePriceLakh":30,"dob":"25/10/2001","age":23,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":341,"name":"Akash Singh","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":341,"auctionSet":47,"setCode":"UWK5","country":"India","reservePriceLakh":30,"dob":"20/12/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":342,"name":"Tejasvi Singh","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":342,"auctionSet":47,"setCode":"UWK5","country":"India","reservePriceLakh":30,"dob":"18/04/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":343,"name":"Siddharth Yadav","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Medium"],"weakness":[],"capped":false,"srNo":343,"auctionSet":47,"setCode":"UWK5","country":"India","reservePriceLakh":30,"dob":"13/08/2003","age":21,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":344,"name":"Saurabh Dubey","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":344,"auctionSet":48,"setCode":"UFA5","country":"India","reservePriceLakh":30,"dob":"23/01/1998","age":27,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"SRH","previousFranchise":""},{"id":345,"name":"Aaqib Khan","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":345,"auctionSet":48,"setCode":"UFA5","country":"India","reservePriceLakh":30,"dob":"25/12/2003","age":21,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":346,"name":"Kulwant Khejroliya","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":346,"auctionSet":48,"setCode":"UFA5","country":"India","reservePriceLakh":30,"dob":"13/03/1992","age":33,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"MI,RCB,KKR","previousFranchise":""},{"id":347,"name":"Ankit Singh Rajpoot","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":347,"auctionSet":48,"setCode":"UFA5","country":"India","reservePriceLakh":30,"dob":"04/12/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"CSK,KKR,PBKS,RR,LSG","previousFranchise":""},{"id":348,"name":"Divesh Sharma","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":348,"auctionSet":48,"setCode":"UFA5","country":"India","reservePriceLakh":30,"dob":"20/04/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":349,"name":"Naman Tiwari","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":349,"auctionSet":48,"setCode":"UFA5","country":"India","reservePriceLakh":30,"dob":"08/11/2005","age":19,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":350,"name":"Prince Yadav","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":350,"auctionSet":48,"setCode":"UFA5","country":"India","reservePriceLakh":30,"dob":"12/12/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":351,"name":"Kunal Singh Chibb","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":351,"auctionSet":49,"setCode":"USP5","country":"India","reservePriceLakh":30,"dob":"31/03/1997","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":352,"name":"Yuvraj Chudasama","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":352,"auctionSet":49,"setCode":"USP5","country":"India","reservePriceLakh":30,"dob":"23/11/1995","age":29,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":353,"name":"Deepak Devadiga","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":353,"auctionSet":49,"setCode":"USP5","country":"India","reservePriceLakh":30,"dob":"14/04/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":354,"name":"Ramesh Prasad","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":354,"auctionSet":49,"setCode":"USP5","country":"India","reservePriceLakh":30,"dob":"30/01/1994","age":31,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":355,"name":"Shivam Shukla","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":355,"auctionSet":49,"setCode":"USP5","country":"India","reservePriceLakh":30,"dob":"11/12/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":356,"name":"Himanshu Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":356,"auctionSet":49,"setCode":"USP5","country":"India","reservePriceLakh":30,"dob":"23/09/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":357,"name":"Tejpreet Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":357,"auctionSet":49,"setCode":"USP5","country":"India","reservePriceLakh":30,"dob":"11/08/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":358,"name":"Qais Ahmad","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":358,"auctionSet":50,"setCode":"AL6","country":"Afghanistan","reservePriceLakh":75,"dob":"15/08/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":359,"name":"Charith Asalanka","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":359,"auctionSet":50,"setCode":"AL6","country":"Sri Lanka","reservePriceLakh":75,"dob":"29/06/1997","age":27,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":360,"name":"Michael Bracewell","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":360,"auctionSet":50,"setCode":"AL6","country":"New Zealand","reservePriceLakh":150,"dob":"14/02/1991","age":34,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB","previousFranchise":""},{"id":361,"name":"Gudakesh Motie","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":361,"auctionSet":50,"setCode":"AL6","country":"West Indies","reservePriceLakh":75,"dob":"29/03/1995","age":30,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":362,"name":"Daniel Mousley","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":362,"auctionSet":50,"setCode":"AL6","country":"England","reservePriceLakh":75,"dob":"08/07/2001","age":23,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":363,"name":"Jamie Overton","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":363,"auctionSet":50,"setCode":"AL6","country":"England","reservePriceLakh":150,"dob":"10/04/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":364,"name":"Dunith Wellalage","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":364,"auctionSet":50,"setCode":"AL6","country":"Sri Lanka","reservePriceLakh":75,"dob":"09/01/2003","age":22,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":365,"name":"Ottneil Baartman","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":365,"auctionSet":51,"setCode":"FA6","country":"South Africa","reservePriceLakh":75,"dob":"18/03/1993","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":366,"name":"Xavier Bartlett","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":366,"auctionSet":51,"setCode":"FA6","country":"Australia","reservePriceLakh":75,"dob":"17/12/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":367,"name":"Dilshan Madushanka","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":367,"auctionSet":51,"setCode":"FA6","country":"Sri Lanka","reservePriceLakh":75,"dob":"18/09/2000","age":24,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"MI","previousFranchise":""},{"id":368,"name":"Adam Milne","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":368,"auctionSet":51,"setCode":"FA6","country":"New Zealand","reservePriceLakh":200,"dob":"13/04/1992","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RCB,MI,CSK","previousFranchise":""},{"id":369,"name":"Lungisani Ngidi","role":"Bowler","nation":"Overseas","base":1.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":369,"auctionSet":51,"setCode":"FA6","country":"South Africa","reservePriceLakh":100,"dob":"29/03/1996","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"CSK,DC","previousFranchise":"DC"},{"id":370,"name":"William O'Rourke","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":370,"auctionSet":51,"setCode":"FA6","country":"New Zealand","reservePriceLakh":150,"dob":"06/08/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":371,"name":"Chetan Sakariya","role":"Bowler","nation":"India","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Medium"],"weakness":[],"capped":true,"srNo":371,"auctionSet":51,"setCode":"FA6","country":"India","reservePriceLakh":75,"dob":"28/02/1998","age":27,"battingHand":"LHB","bowlingStyle":"LEFT ARM Medium","previousIPLTeams":"RR,DC,KKR","previousFranchise":""},{"id":372,"name":"Sandeep Warrier","role":"Bowler","nation":"India","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":372,"auctionSet":51,"setCode":"FA6","country":"India","reservePriceLakh":75,"dob":"04/04/1991","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"KKR,GT","previousFranchise":"GT"},{"id":373,"name":"Musaif Ajaz","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":373,"auctionSet":52,"setCode":"UBA6","country":"India","reservePriceLakh":30,"dob":"03/08/2002","age":22,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":374,"name":"Agni Chopra","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":374,"auctionSet":52,"setCode":"UBA6","country":"India","reservePriceLakh":30,"dob":"04/11/1998","age":26,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":375,"name":"Abhimanyu Easwaran","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":375,"auctionSet":52,"setCode":"UBA6","country":"India","reservePriceLakh":30,"dob":"06/09/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":376,"name":"Sudip Gharami","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":376,"auctionSet":52,"setCode":"UBA6","country":"India","reservePriceLakh":30,"dob":"21/03/1999","age":26,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":377,"name":"Shubham Khajuria","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":377,"auctionSet":52,"setCode":"UBA6","country":"India","reservePriceLakh":30,"dob":"13/09/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":378,"name":"Akhil Rawat","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":378,"auctionSet":52,"setCode":"UBA6","country":"India","reservePriceLakh":30,"dob":"04/11/2000","age":24,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":379,"name":"Prateek Yadav","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":379,"auctionSet":52,"setCode":"UBA6","country":"India","reservePriceLakh":30,"dob":"16/02/1999","age":26,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":380,"name":"Abdul Bazith","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":380,"auctionSet":53,"setCode":"UAL6","country":"India","reservePriceLakh":30,"dob":"09/10/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RR","previousFranchise":""},{"id":381,"name":"K.C Cariappa","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":381,"auctionSet":53,"setCode":"UAL6","country":"India","reservePriceLakh":30,"dob":"13/04/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"PBKS,KKR,RR","previousFranchise":""},{"id":382,"name":"Yuvraj Chaudhary","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":382,"auctionSet":53,"setCode":"UAL6","country":"India","reservePriceLakh":30,"dob":"06/10/2001","age":23,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":383,"name":"Aman Khan","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":383,"auctionSet":53,"setCode":"UAL6","country":"India","reservePriceLakh":30,"dob":"23/11/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"KKR,DC","previousFranchise":""},{"id":384,"name":"Sumit Kumar","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":384,"auctionSet":53,"setCode":"UAL6","country":"India","reservePriceLakh":30,"dob":"12/12/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"DC","previousFranchise":"DC"},{"id":385,"name":"Kamlesh Nagarkoti","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":385,"auctionSet":53,"setCode":"UAL6","country":"India","reservePriceLakh":30,"dob":"28/12/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"KKR,DC","previousFranchise":""},{"id":386,"name":"Hardik Raj","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":386,"auctionSet":53,"setCode":"UAL6","country":"India","reservePriceLakh":30,"dob":"10/03/2006","age":19,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":387,"name":"Harsh Tyagi","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":387,"auctionSet":53,"setCode":"UAL6","country":"India","reservePriceLakh":30,"dob":"23/12/1999","age":25,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":388,"name":"M. Ajnas","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":388,"auctionSet":54,"setCode":"UWK6","country":"India","reservePriceLakh":30,"dob":"08/05/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":389,"name":"Unmukt Chand","role":"WK-Batter","nation":"Overseas","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":389,"auctionSet":54,"setCode":"UWK6","country":"USA","reservePriceLakh":30,"dob":"26/03/1993","age":32,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"DC,RR,MI","previousFranchise":""},{"id":390,"name":"Tejasvi Dahiya","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":390,"auctionSet":54,"setCode":"UWK6","country":"India","reservePriceLakh":30,"dob":"18/04/2002","age":22,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":391,"name":"Sumit Ghadigaonkar","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":391,"auctionSet":54,"setCode":"UWK6","country":"India","reservePriceLakh":30,"dob":"11/04/1992","age":32,"battingHand":"RHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":392,"name":"Baba Indrajith","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":392,"auctionSet":54,"setCode":"UWK6","country":"India","reservePriceLakh":30,"dob":"08/07/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":393,"name":"Muhammed Khan","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":393,"auctionSet":54,"setCode":"UWK6","country":"India","reservePriceLakh":30,"dob":"30/12/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":394,"name":"Bhagmender Lather","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":394,"auctionSet":54,"setCode":"UWK6","country":"India","reservePriceLakh":30,"dob":"18/06/1997","age":27,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":577,"name":"Hardik Tamore","role":"WK-Batter","nation":"India","base":0.3,"overall":73,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":577,"auctionSet":54,"setCode":"UWK6","country":"India","reservePriceLakh":30,"dob":"20/10/1997","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":395,"name":"Baltej Dhanda","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":395,"auctionSet":55,"setCode":"UFA6","country":"India","reservePriceLakh":30,"dob":"04/11/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS","previousFranchise":""},{"id":396,"name":"Ali Khan","role":"Bowler","nation":"Overseas","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":396,"auctionSet":55,"setCode":"UFA6","country":"USA","reservePriceLakh":30,"dob":"13/12/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"KKR","previousFranchise":""},{"id":397,"name":"Ravi Kumar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":397,"auctionSet":55,"setCode":"UFA6","country":"India","reservePriceLakh":30,"dob":"29/10/2003","age":21,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":398,"name":"Vineet Panwar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":398,"auctionSet":55,"setCode":"UFA6","country":"India","reservePriceLakh":30,"dob":"28/06/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":399,"name":"Vidyadhar Patil","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":399,"auctionSet":55,"setCode":"UFA6","country":"India","reservePriceLakh":30,"dob":"05/09/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":400,"name":"Aradhya Shukla","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":400,"auctionSet":55,"setCode":"UFA6","country":"India","reservePriceLakh":30,"dob":"06/12/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":401,"name":"Abhinandan Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":401,"auctionSet":55,"setCode":"UFA6","country":"India","reservePriceLakh":30,"dob":"30/03/1997","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":402,"name":"Cooper Connolly","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":402,"auctionSet":56,"setCode":"AL7","country":"Australia","reservePriceLakh":75,"dob":"22/08/2003","age":21,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":403,"name":"Dushan Hemantha","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":true,"srNo":403,"auctionSet":56,"setCode":"AL7","country":"Sri Lanka","reservePriceLakh":75,"dob":"24/05/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":404,"name":"Jason Holder","role":"All-rounder","nation":"Overseas","base":2.0,"overall":78,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":404,"auctionSet":56,"setCode":"AL7","country":"West Indies","reservePriceLakh":200,"dob":"05/11/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"CSK,KKR,SRH,LSG,RR","previousFranchise":""},{"id":405,"name":"Karim Janat","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":405,"auctionSet":56,"setCode":"AL7","country":"Afghanistan","reservePriceLakh":75,"dob":"11/08/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":406,"name":"Jimmy Neesham","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":406,"auctionSet":56,"setCode":"AL7","country":"New Zealand","reservePriceLakh":150,"dob":"17/09/1990","age":34,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"DC,PBKS,MI,RR","previousFranchise":""},{"id":407,"name":"Daniel Sams","role":"All-rounder","nation":"Overseas","base":1.5,"overall":77,"skills":["Batting","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":407,"auctionSet":56,"setCode":"AL7","country":"Australia","reservePriceLakh":150,"dob":"27/10/1992","age":32,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"DC,RCB,MI,LSG","previousFranchise":""},{"id":408,"name":"William Sutherland","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":408,"auctionSet":56,"setCode":"AL7","country":"Australia","reservePriceLakh":75,"dob":"27/10/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":409,"name":"Taskin Ahmed","role":"Bowler","nation":"Overseas","base":1.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":409,"auctionSet":57,"setCode":"FA7","country":"Bangladesh","reservePriceLakh":100,"dob":"03/04/1995","age":30,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":410,"name":"Ben Dwarshuis","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":410,"auctionSet":57,"setCode":"FA7","country":"Australia","reservePriceLakh":75,"dob":"23/06/1994","age":30,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"PBKS,DC","previousFranchise":""},{"id":411,"name":"Obed McCoy","role":"Bowler","nation":"Overseas","base":1.25,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":411,"auctionSet":57,"setCode":"FA7","country":"West Indies","reservePriceLakh":125,"dob":"04/01/1997","age":28,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"RR","previousFranchise":""},{"id":412,"name":"Riley Meredith","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":412,"auctionSet":57,"setCode":"FA7","country":"Australia","reservePriceLakh":150,"dob":"21/06/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":413,"name":"Lance Morris","role":"Bowler","nation":"Overseas","base":1.25,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":413,"auctionSet":57,"setCode":"FA7","country":"Australia","reservePriceLakh":125,"dob":"28/03/1998","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":414,"name":"Olly Stone","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":414,"auctionSet":57,"setCode":"FA7","country":"England","reservePriceLakh":75,"dob":"09/10/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":415,"name":"Daniel Worrall","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":415,"auctionSet":57,"setCode":"FA7","country":"England","reservePriceLakh":150,"dob":"10/07/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":416,"name":"Pyla Avinash","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":416,"auctionSet":58,"setCode":"UBA7","country":"India","reservePriceLakh":30,"dob":"07/07/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":417,"name":"Kiran Chormale","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":417,"auctionSet":58,"setCode":"UBA7","country":"India","reservePriceLakh":30,"dob":"11/10/2005","age":19,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":418,"name":"Ashish Dahariya","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":418,"auctionSet":58,"setCode":"UBA7","country":"India","reservePriceLakh":30,"dob":"17/10/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":419,"name":"Tushar Raheja","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting"],"weakness":[],"capped":false,"srNo":419,"auctionSet":58,"setCode":"UBA7","country":"India","reservePriceLakh":30,"dob":"07/02/2001","age":24,"battingHand":"LHB","bowlingStyle":"-","previousIPLTeams":"","previousFranchise":""},{"id":420,"name":"Sarthak Ranjan","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":420,"auctionSet":58,"setCode":"UBA7","country":"India","reservePriceLakh":30,"dob":"25/09/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":421,"name":"Abhijeet Tomar","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":421,"auctionSet":58,"setCode":"UBA7","country":"India","reservePriceLakh":30,"dob":"14/03/1995","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":422,"name":"Krish Bhagat","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":422,"auctionSet":59,"setCode":"UAL7","country":"India","reservePriceLakh":30,"dob":"06/11/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":423,"name":"Sohraab Dhaliwal","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":423,"auctionSet":59,"setCode":"UAL7","country":"India","reservePriceLakh":30,"dob":"18/11/1991","age":33,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":424,"name":"Harsh Dubey","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":424,"auctionSet":59,"setCode":"UAL7","country":"India","reservePriceLakh":30,"dob":"23/07/2002","age":22,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":425,"name":"Ramakrishna Ghosh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":425,"auctionSet":59,"setCode":"UAL7","country":"India","reservePriceLakh":30,"dob":"28/08/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":426,"name":"Raj Limbani","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":426,"auctionSet":59,"setCode":"UAL7","country":"India","reservePriceLakh":30,"dob":"02/02/2005","age":20,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":427,"name":"Ninad Rathva","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":427,"auctionSet":59,"setCode":"UAL7","country":"India","reservePriceLakh":30,"dob":"10/03/1999","age":26,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":428,"name":"Vivrant Sharma","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":428,"auctionSet":59,"setCode":"UAL7","country":"India","reservePriceLakh":30,"dob":"30/10/1999","age":25,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"SRH","previousFranchise":""},{"id":429,"name":"Shiva Singh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":429,"auctionSet":59,"setCode":"UAL7","country":"India","reservePriceLakh":30,"dob":"16/10/1999","age":25,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":430,"name":"Sayed Irfan Aftab","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":430,"auctionSet":60,"setCode":"UFA7","country":"India","reservePriceLakh":30,"dob":"20/11/2003","age":21,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":431,"name":"Anirudh Chowdhary","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":431,"auctionSet":60,"setCode":"UFA7","country":"India","reservePriceLakh":30,"dob":"08/11/1999","age":25,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":432,"name":"Anshuman Hooda","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":432,"auctionSet":60,"setCode":"UFA7","country":"India","reservePriceLakh":30,"dob":"04/01/2001","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":433,"name":"Siddharth Kaul","role":"Bowler","nation":"India","base":0.4,"overall":74,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":433,"auctionSet":60,"setCode":"UFA7","country":"India","reservePriceLakh":40,"dob":"19/05/1990","age":34,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"KKR,DC,SRH,RCB","previousFranchise":""},{"id":434,"name":"Prashant Sai Painkra","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":434,"auctionSet":60,"setCode":"UFA7","country":"India","reservePriceLakh":30,"dob":"08/09/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":435,"name":"Venkata Satyanarayana Penmetsa","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":435,"auctionSet":60,"setCode":"UFA7","country":"India","reservePriceLakh":30,"dob":"10/07/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":436,"name":"Yeddala Reddy","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":436,"auctionSet":60,"setCode":"UFA7","country":"India","reservePriceLakh":30,"dob":"13/12/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":437,"name":"Zak Foulkes","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":true,"srNo":437,"auctionSet":61,"setCode":"AL8","country":"New Zealand","reservePriceLakh":75,"dob":"05/06/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":438,"name":"Chris Green","role":"All-rounder","nation":"Overseas","base":1.0,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":438,"auctionSet":61,"setCode":"AL8","country":"Australia","reservePriceLakh":100,"dob":"01/10/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"KKR","previousFranchise":""},{"id":439,"name":"Shakib Al Hasan","role":"All-rounder","nation":"Overseas","base":1.0,"overall":79,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":439,"auctionSet":61,"setCode":"AL8","country":"Bangladesh","reservePriceLakh":100,"dob":"24/03/1987","age":38,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"SRH,KKR","previousFranchise":""},{"id":440,"name":"Mehidy Hasan Miraz","role":"All-rounder","nation":"Overseas","base":1.0,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":440,"auctionSet":61,"setCode":"AL8","country":"Bangladesh","reservePriceLakh":100,"dob":"25/10/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":441,"name":"Wiaan Mulder","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":true,"srNo":441,"auctionSet":61,"setCode":"AL8","country":"South Africa","reservePriceLakh":75,"dob":"19/02/1998","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":442,"name":"Dwaine Pretorius","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":442,"auctionSet":61,"setCode":"AL8","country":"South Africa","reservePriceLakh":75,"dob":"29/03/1989","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"CSK","previousFranchise":""},{"id":443,"name":"Dasun Shanaka","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":443,"auctionSet":61,"setCode":"AL8","country":"Sri Lanka","reservePriceLakh":75,"dob":"09/09/1991","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"GT","previousFranchise":""},{"id":444,"name":"Shoriful Islam","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":444,"auctionSet":62,"setCode":"FA8","country":"Bangladesh","reservePriceLakh":75,"dob":"03/06/2001","age":23,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":445,"name":"Blessing Muzarabani","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":445,"auctionSet":62,"setCode":"FA8","country":"Zimbabwe","reservePriceLakh":75,"dob":"02/10/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":446,"name":"Matthew Potts","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":446,"auctionSet":62,"setCode":"FA8","country":"England","reservePriceLakh":150,"dob":"29/10/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":447,"name":"Tanzim Hasan Sakib","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":447,"auctionSet":62,"setCode":"FA8","country":"Bangladesh","reservePriceLakh":75,"dob":"20/10/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":448,"name":"Benjamin Sears","role":"Bowler","nation":"Overseas","base":1.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":448,"auctionSet":62,"setCode":"FA8","country":"New Zealand","reservePriceLakh":100,"dob":"11/02/1998","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":449,"name":"Tim Southee","role":"Bowler","nation":"Overseas","base":1.5,"overall":77,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":449,"auctionSet":62,"setCode":"FA8","country":"New Zealand","reservePriceLakh":150,"dob":"11/12/1988","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"CSK,RR,MI,RCB,KKR","previousFranchise":""},{"id":450,"name":"John Turner","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":450,"auctionSet":62,"setCode":"FA8","country":"England","reservePriceLakh":150,"dob":"10/04/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":451,"name":"Joshua Brown","role":"Batter","nation":"Overseas","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":451,"auctionSet":63,"setCode":"UBA8","country":"Australia","reservePriceLakh":30,"dob":"26/12/1993","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":452,"name":"Oliver Davies","role":"Batter","nation":"Overseas","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":452,"auctionSet":63,"setCode":"UBA8","country":"Australia","reservePriceLakh":30,"dob":"14/10/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":453,"name":"Bevan John Jacobs","role":"Batter","nation":"Overseas","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":453,"auctionSet":63,"setCode":"UBA8","country":"New Zealand","reservePriceLakh":30,"dob":"06/05/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":454,"name":"Atharva Kale","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":454,"auctionSet":63,"setCode":"UBA8","country":"India","reservePriceLakh":30,"dob":"21/09/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":455,"name":"Abhishek Nair","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":455,"auctionSet":63,"setCode":"UBA8","country":"India","reservePriceLakh":30,"dob":"06/06/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":456,"name":"Vishwanath Pratap Singh","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":456,"auctionSet":63,"setCode":"UBA8","country":"India","reservePriceLakh":30,"dob":"18/06/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"PBKS","previousFranchise":""},{"id":457,"name":"Nasir Lone","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":457,"auctionSet":64,"setCode":"UAL8","country":"India","reservePriceLakh":30,"dob":"05/09/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":458,"name":"Brandon McMullen","role":"All-rounder","nation":"Overseas","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":458,"auctionSet":64,"setCode":"UAL8","country":"Scotland","reservePriceLakh":30,"dob":"18/10/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":459,"name":"S. Midhun","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":459,"auctionSet":64,"setCode":"UAL8","country":"India","reservePriceLakh":30,"dob":"07/10/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"RR","previousFranchise":""},{"id":460,"name":"Abid Mushtaq","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":460,"auctionSet":64,"setCode":"UAL8","country":"India","reservePriceLakh":30,"dob":"17/01/1997","age":28,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":461,"name":"Mahesh Pithiya","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":461,"auctionSet":64,"setCode":"UAL8","country":"India","reservePriceLakh":30,"dob":"24/12/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":462,"name":"Maramreddy Reddy","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":462,"auctionSet":64,"setCode":"UAL8","country":"India","reservePriceLakh":30,"dob":"28/10/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":463,"name":"Atit Sheth","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":463,"auctionSet":64,"setCode":"UAL8","country":"India","reservePriceLakh":30,"dob":"03/02/1996","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":464,"name":"Jonty Sidhu","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":464,"auctionSet":64,"setCode":"UAL8","country":"India","reservePriceLakh":30,"dob":"09/12/1997","age":27,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":465,"name":"Mohit Avasthi","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":465,"auctionSet":65,"setCode":"UFA8","country":"India","reservePriceLakh":30,"dob":"18/11/1992","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":466,"name":"Faridoon Dawoodzai","role":"Bowler","nation":"Overseas","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":466,"auctionSet":65,"setCode":"UFA8","country":"Afghanistan","reservePriceLakh":30,"dob":"26/11/2005","age":19,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":467,"name":"Praful Hinge","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":467,"auctionSet":65,"setCode":"UFA8","country":"India","reservePriceLakh":30,"dob":"18/01/2002","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":468,"name":"Pankaj Jaswal","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":468,"auctionSet":65,"setCode":"UFA8","country":"India","reservePriceLakh":30,"dob":"20/09/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"MI","previousFranchise":""},{"id":469,"name":"Vijay Kumar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":469,"auctionSet":65,"setCode":"UFA8","country":"India","reservePriceLakh":30,"dob":"24/12/2005","age":19,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":470,"name":"Ashok Sharma","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":470,"auctionSet":65,"setCode":"UFA8","country":"India","reservePriceLakh":30,"dob":"17/06/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":471,"name":"Mujtaba Yousuf","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":471,"auctionSet":65,"setCode":"UFA8","country":"India","reservePriceLakh":30,"dob":"07/06/2002","age":22,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":472,"name":"Ashton Agar","role":"All-rounder","nation":"Overseas","base":1.25,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":472,"auctionSet":66,"setCode":"AL9","country":"Australia","reservePriceLakh":125,"dob":"14/10/1993","age":31,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":473,"name":"Roston Chase","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":473,"auctionSet":66,"setCode":"AL9","country":"West Indies","reservePriceLakh":75,"dob":"22/03/1992","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":474,"name":"Junior Dala","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":474,"auctionSet":66,"setCode":"AL9","country":"South Africa","reservePriceLakh":75,"dob":"29/12/1989","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"DC","previousFranchise":""},{"id":475,"name":"Mahedi Hasan","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":475,"auctionSet":66,"setCode":"AL9","country":"Bangladesh","reservePriceLakh":75,"dob":"12/12/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":476,"name":"Nangeyalia Kharote","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":true,"srNo":476,"auctionSet":66,"setCode":"AL9","country":"Afghanistan","reservePriceLakh":75,"dob":"25/04/2004","age":20,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":477,"name":"Dan Lawrence","role":"All-rounder","nation":"Overseas","base":1.0,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":477,"auctionSet":66,"setCode":"AL9","country":"England","reservePriceLakh":100,"dob":"12/07/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":478,"name":"Nathan Smith","role":"All-rounder","nation":"Overseas","base":1.0,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":478,"auctionSet":66,"setCode":"AL9","country":"New Zealand","reservePriceLakh":100,"dob":"15/07/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":479,"name":"James Anderson","role":"Bowler","nation":"Overseas","base":1.25,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":479,"auctionSet":67,"setCode":"FA9","country":"England","reservePriceLakh":125,"dob":"30/07/1982","age":42,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":480,"name":"Kyle Jamieson","role":"Bowler","nation":"Overseas","base":1.5,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":480,"auctionSet":67,"setCode":"FA9","country":"New Zealand","reservePriceLakh":150,"dob":"30/12/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RCB,CSK","previousFranchise":""},{"id":481,"name":"Chris Jordan","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":481,"auctionSet":67,"setCode":"FA9","country":"England","reservePriceLakh":200,"dob":"04/10/1988","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RCB,SRH,PBKS,CSK,MI","previousFranchise":""},{"id":482,"name":"Hasan Mahmud","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":482,"auctionSet":67,"setCode":"FA9","country":"Bangladesh","reservePriceLakh":75,"dob":"12/02/1997","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":483,"name":"Tymal Mills","role":"Bowler","nation":"Overseas","base":2.0,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":483,"auctionSet":67,"setCode":"FA9","country":"England","reservePriceLakh":200,"dob":"12/08/1992","age":32,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"RCB,MI","previousFranchise":""},{"id":484,"name":"David Payne","role":"Bowler","nation":"Overseas","base":1.0,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":484,"auctionSet":67,"setCode":"FA9","country":"England","reservePriceLakh":100,"dob":"15/02/1991","age":34,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":485,"name":"Nahid Rana","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":485,"auctionSet":67,"setCode":"FA9","country":"Bangladesh","reservePriceLakh":75,"dob":"25/10/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":486,"name":"Prayas Ray Barman","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":486,"auctionSet":68,"setCode":"UBA9","country":"India","reservePriceLakh":30,"dob":"25/10/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RCB","previousFranchise":""},{"id":487,"name":"Jafar Jamal","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":487,"auctionSet":68,"setCode":"UBA9","country":"India","reservePriceLakh":30,"dob":"20/03/1990","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":488,"name":"Ayaz Khan","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":488,"auctionSet":68,"setCode":"UBA9","country":"India","reservePriceLakh":30,"dob":"10/09/2002","age":22,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":489,"name":"Kaushik Maity","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":489,"auctionSet":68,"setCode":"UBA9","country":"India","reservePriceLakh":30,"dob":"14/10/1999","age":25,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":490,"name":"Rituraj Sharma","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":490,"auctionSet":68,"setCode":"UBA9","country":"India","reservePriceLakh":30,"dob":"27/11/2002","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":491,"name":"Vaibhav Suryavanshi","role":"Batter","nation":"India","base":0.3,"overall":72,"skills":["Top Order","Batting","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":491,"auctionSet":68,"setCode":"UBA9","country":"India","reservePriceLakh":30,"dob":"27/03/2011","age":14,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":492,"name":"Kartik Chadha","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":492,"auctionSet":69,"setCode":"UAL9","country":"India","reservePriceLakh":30,"dob":"08/01/2004","age":21,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":493,"name":"Writtick Chatterjee","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":493,"auctionSet":69,"setCode":"UAL9","country":"India","reservePriceLakh":30,"dob":"28/09/1992","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"PBKS","previousFranchise":""},{"id":494,"name":"Prerit Dutta","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":494,"auctionSet":69,"setCode":"UAL9","country":"India","reservePriceLakh":30,"dob":"22/09/1998","age":26,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":495,"name":"Rajneesh Gurbani","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":495,"auctionSet":69,"setCode":"UAL9","country":"India","reservePriceLakh":30,"dob":"28/01/1993","age":32,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":496,"name":"Shubhang Hegde","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":496,"auctionSet":69,"setCode":"UAL9","country":"India","reservePriceLakh":30,"dob":"30/03/2001","age":24,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":497,"name":"Saransh Jain","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":497,"auctionSet":69,"setCode":"UAL9","country":"India","reservePriceLakh":30,"dob":"31/03/1993","age":32,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":498,"name":"Ripal Patel","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":498,"auctionSet":69,"setCode":"UAL9","country":"India","reservePriceLakh":30,"dob":"28/09/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"DC","previousFranchise":""},{"id":499,"name":"Akash Vashisht","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":499,"auctionSet":69,"setCode":"UAL9","country":"India","reservePriceLakh":30,"dob":"17/12/1994","age":30,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"RR","previousFranchise":""},{"id":500,"name":"Anirudh Kanwar","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":500,"auctionSet":70,"setCode":"UFA9","country":"India","reservePriceLakh":30,"dob":"13/03/1994","age":31,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":501,"name":"Shubham Kapse","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":501,"auctionSet":70,"setCode":"UFA9","country":"India","reservePriceLakh":30,"dob":"22/07/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":502,"name":"Atif Mushtaq","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":502,"auctionSet":70,"setCode":"UFA9","country":"India","reservePriceLakh":30,"dob":"20/03/2003","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":503,"name":"Dipesh Parwani","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":503,"auctionSet":70,"setCode":"UFA9","country":"India","reservePriceLakh":30,"dob":"14/01/2000","age":25,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":504,"name":"Manish Reddy","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":504,"auctionSet":70,"setCode":"UFA9","country":"India","reservePriceLakh":30,"dob":"07/01/1999","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":505,"name":"Chetan Sharma","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":505,"auctionSet":70,"setCode":"UFA9","country":"India","reservePriceLakh":30,"dob":"23/11/2005","age":19,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":506,"name":"Avinash Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":506,"auctionSet":70,"setCode":"UFA9","country":"India","reservePriceLakh":30,"dob":"05/07/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":507,"name":"Alick Athanaze","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":true,"srNo":507,"auctionSet":71,"setCode":"AL10","country":"West Indies","reservePriceLakh":75,"dob":"07/12/1998","age":26,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":508,"name":"Hilton Cartwright","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":true,"srNo":508,"auctionSet":71,"setCode":"AL10","country":"Australia","reservePriceLakh":75,"dob":"14/02/1992","age":33,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":509,"name":"Dominic Drakes","role":"All-rounder","nation":"Overseas","base":1.25,"overall":77,"skills":["Batting","Bowling","Left Arm Fast"],"weakness":[],"capped":true,"srNo":509,"auctionSet":71,"setCode":"AL10","country":"West Indies","reservePriceLakh":125,"dob":"06/02/1998","age":27,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"GT","previousFranchise":""},{"id":511,"name":"Matthew Forde","role":"All-rounder","nation":"Overseas","base":1.25,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":511,"auctionSet":71,"setCode":"AL10","country":"West Indies","reservePriceLakh":125,"dob":"29/04/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":512,"name":"Patrick Kruger","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":512,"auctionSet":71,"setCode":"AL10","country":"South Africa","reservePriceLakh":75,"dob":"03/02/1995","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":514,"name":"Michael Neser","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":514,"auctionSet":71,"setCode":"AL10","country":"Australia","reservePriceLakh":75,"dob":"29/03/1990","age":35,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"PBKS","previousFranchise":""},{"id":517,"name":"Keemo Paul","role":"All-rounder","nation":"Overseas","base":1.25,"overall":77,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":517,"auctionSet":71,"setCode":"AL10","country":"West Indies","reservePriceLakh":125,"dob":"21/02/1998","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"DC","previousFranchise":""},{"id":518,"name":"Odean Smith","role":"All-rounder","nation":"Overseas","base":0.75,"overall":77,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":true,"srNo":518,"auctionSet":71,"setCode":"AL10","country":"West Indies","reservePriceLakh":75,"dob":"01/11/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"PBKS,GT","previousFranchise":""},{"id":510,"name":"Daryn Dupavillon","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":510,"auctionSet":72,"setCode":"FA10","country":"South Africa","reservePriceLakh":75,"dob":"15/07/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":513,"name":"Lahiru Kumara","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":true,"srNo":513,"auctionSet":72,"setCode":"FA10","country":"Sri Lanka","reservePriceLakh":75,"dob":"13/02/1997","age":28,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":515,"name":"Richard Ngarava","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":515,"auctionSet":72,"setCode":"FA10","country":"Zimbabwe","reservePriceLakh":75,"dob":"29/12/1997","age":27,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":516,"name":"Wayne Parnell","role":"Bowler","nation":"Overseas","base":1.0,"overall":76,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":true,"srNo":516,"auctionSet":72,"setCode":"FA10","country":"South Africa","reservePriceLakh":100,"dob":"30/07/1989","age":35,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"PWI,DC,RCB","previousFranchise":""},{"id":519,"name":"Andrew Tye","role":"Bowler","nation":"Overseas","base":0.75,"overall":76,"skills":["Wicket Taker","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":true,"srNo":519,"auctionSet":72,"setCode":"FA10","country":"Australia","reservePriceLakh":75,"dob":"12/12/1986","age":38,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"GL,PBKS,RR,LSG","previousFranchise":""},{"id":520,"name":"Ajay Ahlawat","role":"All-rounder","nation":"India","base":0.4,"overall":74,"skills":["Batting","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":520,"auctionSet":73,"setCode":"UAL10","country":"India","reservePriceLakh":40,"dob":"27/05/1997","age":27,"battingHand":"LHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":521,"name":"Corbin Bosch","role":"All-rounder","nation":"Overseas","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":521,"auctionSet":73,"setCode":"UAL10","country":"South Africa","reservePriceLakh":30,"dob":"10/09/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"RR","previousFranchise":""},{"id":522,"name":"Mayank Gusain","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":522,"auctionSet":73,"setCode":"UAL10","country":"India","reservePriceLakh":30,"dob":"25/09/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":523,"name":"Mukhtar Hussain","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":523,"auctionSet":73,"setCode":"UAL10","country":"India","reservePriceLakh":30,"dob":"11/01/1999","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":524,"name":"Girinath Reddy","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":524,"auctionSet":73,"setCode":"UAL10","country":"India","reservePriceLakh":30,"dob":"08/10/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":525,"name":"Jalaj Saxena","role":"All-rounder","nation":"India","base":0.4,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":525,"auctionSet":73,"setCode":"UAL10","country":"India","reservePriceLakh":40,"dob":"15/12/1986","age":38,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"MI,RCB,DC,PBKS","previousFranchise":""},{"id":526,"name":"Yajas Sharma","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":526,"auctionSet":73,"setCode":"UAL10","country":"India","reservePriceLakh":30,"dob":"21/08/2005","age":19,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":527,"name":"Sanjay Yadav","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":527,"auctionSet":73,"setCode":"UAL10","country":"India","reservePriceLakh":30,"dob":"10/05/1995","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"KKR, SRH,MI","previousFranchise":""},{"id":528,"name":"Vishal Godara","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":528,"auctionSet":74,"setCode":"UFA10","country":"India","reservePriceLakh":30,"dob":"25/02/2003","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":529,"name":"Eshan Malinga","role":"Bowler","nation":"Overseas","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":529,"auctionSet":74,"setCode":"UFA10","country":"Sri Lanka","reservePriceLakh":30,"dob":"04/02/2001","age":24,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":530,"name":"Samarth Nagraj","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":530,"auctionSet":74,"setCode":"UFA10","country":"India","reservePriceLakh":30,"dob":"21/10/2005","age":19,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":531,"name":"Abhishek Saini","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":531,"auctionSet":74,"setCode":"UFA10","country":"India","reservePriceLakh":30,"dob":"02/12/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":532,"name":"Dumindu Sewmina","role":"Bowler","nation":"Overseas","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":532,"auctionSet":74,"setCode":"UFA10","country":"Sri Lanka","reservePriceLakh":30,"dob":"19/12/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":533,"name":"Pradyuman Kumar Singh","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":533,"auctionSet":74,"setCode":"UFA10","country":"India","reservePriceLakh":30,"dob":"03/12/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":534,"name":"Vasu Vats","role":"Bowler","nation":"India","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":534,"auctionSet":74,"setCode":"UFA10","country":"India","reservePriceLakh":30,"dob":"08/09/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":535,"name":"Umang Kumar","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":535,"auctionSet":75,"setCode":"UAL11","country":"India","reservePriceLakh":30,"dob":"11/12/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":536,"name":"Mohamed Ali","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":536,"auctionSet":75,"setCode":"UAL11","country":"India","reservePriceLakh":30,"dob":"03/10/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":537,"name":"Atharva Ankolekar","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":537,"auctionSet":75,"setCode":"UAL11","country":"India","reservePriceLakh":30,"dob":"26/09/2000","age":24,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":538,"name":"Vaisakh Chandran","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":538,"auctionSet":75,"setCode":"UAL11","country":"India","reservePriceLakh":30,"dob":"31/05/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":539,"name":"Auqib Dar","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":539,"auctionSet":75,"setCode":"UAL11","country":"India","reservePriceLakh":30,"dob":"04/11/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":540,"name":"Rohit Rayudu","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":540,"auctionSet":75,"setCode":"UAL11","country":"India","reservePriceLakh":30,"dob":"29/07/1994","age":30,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":541,"name":"Uday Saharan","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":541,"auctionSet":75,"setCode":"UAL11","country":"India","reservePriceLakh":30,"dob":"08/09/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":542,"name":"Ayush Vartak","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":542,"auctionSet":75,"setCode":"UAL11","country":"India","reservePriceLakh":30,"dob":"29/10/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":543,"name":"Baba Aparajith","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":543,"auctionSet":76,"setCode":"UAL12","country":"India","reservePriceLakh":30,"dob":"08/07/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"RPS","previousFranchise":""},{"id":544,"name":"Sumit Kumar Beniwal","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":544,"auctionSet":76,"setCode":"UAL12","country":"India","reservePriceLakh":30,"dob":"11/04/1999","age":25,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":545,"name":"Nishunk Birla","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":545,"auctionSet":76,"setCode":"UAL12","country":"India","reservePriceLakh":30,"dob":"22/10/2004","age":20,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":546,"name":"Digvijay Deshmukh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":546,"auctionSet":76,"setCode":"UAL12","country":"India","reservePriceLakh":30,"dob":"12/04/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"MI","previousFranchise":""},{"id":547,"name":"Lakshay Jain","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":547,"auctionSet":76,"setCode":"UAL12","country":"India","reservePriceLakh":30,"dob":"05/07/2002","age":22,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":548,"name":"Duan Jansen","role":"All-rounder","nation":"Overseas","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Fast"],"weakness":[],"capped":false,"srNo":548,"auctionSet":76,"setCode":"UAL12","country":"South Africa","reservePriceLakh":30,"dob":"01/05/2000","age":24,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":549,"name":"Kritagya Singh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":549,"auctionSet":76,"setCode":"UAL12","country":"India","reservePriceLakh":30,"dob":"25/09/2000","age":24,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":550,"name":"P. Vignesh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":550,"auctionSet":76,"setCode":"UAL12","country":"India","reservePriceLakh":30,"dob":"06/04/2005","age":20,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":551,"name":"Sabhay Chadha","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":551,"auctionSet":77,"setCode":"UAL13","country":"India","reservePriceLakh":30,"dob":"07/05/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":552,"name":"Ben Howell","role":"All-rounder","nation":"Overseas","base":0.5,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":552,"auctionSet":77,"setCode":"UAL13","country":"England","reservePriceLakh":50,"dob":"05/10/1988","age":36,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"PBKS","previousFranchise":""},{"id":553,"name":"Hemanth Kumar","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":553,"auctionSet":77,"setCode":"UAL13","country":"India","reservePriceLakh":30,"dob":"12/12/2004","age":20,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":554,"name":"Rohan Rana","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":554,"auctionSet":77,"setCode":"UAL13","country":"India","reservePriceLakh":30,"dob":"12/01/2002","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":555,"name":"Bharat Sharma","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":555,"auctionSet":77,"setCode":"UAL13","country":"India","reservePriceLakh":30,"dob":"15/11/1995","age":29,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":556,"name":"Pratham Singh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":556,"auctionSet":77,"setCode":"UAL13","country":"India","reservePriceLakh":30,"dob":"31/08/1992","age":32,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"GL,KKR","previousFranchise":""},{"id":557,"name":"Tripurana Vijay","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":557,"auctionSet":77,"setCode":"UAL13","country":"India","reservePriceLakh":30,"dob":"05/09/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":558,"name":"Ravi Yadav","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":558,"auctionSet":77,"setCode":"UAL13","country":"India","reservePriceLakh":30,"dob":"26/12/1997","age":27,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":559,"name":"Arjun Azad","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":559,"auctionSet":78,"setCode":"UAL14","country":"India","reservePriceLakh":30,"dob":"08/08/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":560,"name":"Abhay Choudhary","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":560,"auctionSet":78,"setCode":"UAL14","country":"India","reservePriceLakh":30,"dob":"26/06/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":561,"name":"Gaurav Gambhir","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":561,"auctionSet":78,"setCode":"UAL14","country":"India","reservePriceLakh":30,"dob":"26/11/1987","age":37,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":562,"name":"Shubham Garhwal","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":562,"auctionSet":78,"setCode":"UAL14","country":"India","reservePriceLakh":30,"dob":"14/05/1995","age":29,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":563,"name":"Tejasvi Jaiswal","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast"],"weakness":[],"capped":false,"srNo":563,"auctionSet":78,"setCode":"UAL14","country":"India","reservePriceLakh":30,"dob":"02/03/1997","age":28,"battingHand":"LHB","bowlingStyle":"RIGHT ARM Fast","previousIPLTeams":"","previousFranchise":""},{"id":564,"name":"Sairaj Patil","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":564,"auctionSet":78,"setCode":"UAL14","country":"India","reservePriceLakh":30,"dob":"31/10/1996","age":28,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":565,"name":"Madhav Tiwari","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":565,"auctionSet":78,"setCode":"UAL14","country":"India","reservePriceLakh":30,"dob":"28/09/2003","age":21,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":566,"name":"Kamal Tripathi","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":566,"auctionSet":78,"setCode":"UAL14","country":"India","reservePriceLakh":30,"dob":"15/08/1998","age":26,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":567,"name":"Prashant Chauhan","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Orthodox"],"weakness":[],"capped":false,"srNo":567,"auctionSet":79,"setCode":"UAL15","country":"India","reservePriceLakh":30,"dob":"01/04/2001","age":24,"battingHand":"LHB","bowlingStyle":"LEFT ARM Slow Orthodox","previousIPLTeams":"","previousFranchise":""},{"id":568,"name":"Yash Dabas","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Fast Medium"],"weakness":[],"capped":false,"srNo":568,"auctionSet":79,"setCode":"UAL15","country":"India","reservePriceLakh":30,"dob":"08/12/2004","age":20,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""},{"id":569,"name":"Dhruv Kaushik","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":569,"auctionSet":79,"setCode":"UAL15","country":"India","reservePriceLakh":30,"dob":"11/07/2000","age":24,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":570,"name":"Khrievitso Kense","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Leg Spin"],"weakness":[],"capped":false,"srNo":570,"auctionSet":79,"setCode":"UAL15","country":"India","reservePriceLakh":30,"dob":"06/03/2004","age":21,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Leg Spin","previousIPLTeams":"","previousFranchise":""},{"id":571,"name":"Akash Parkar","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":571,"auctionSet":79,"setCode":"UAL15","country":"India","reservePriceLakh":30,"dob":"20/05/1994","age":30,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":572,"name":"Vignesh Puthur","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Left Arm Slow Unorthodox"],"weakness":[],"capped":false,"srNo":572,"auctionSet":79,"setCode":"UAL15","country":"India","reservePriceLakh":30,"dob":"02/03/2001","age":24,"battingHand":"RHB","bowlingStyle":"LEFT ARM Slow Unorthodox","previousIPLTeams":"","previousFranchise":""},{"id":573,"name":"Tripuresh Singh","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Medium"],"weakness":[],"capped":false,"srNo":573,"auctionSet":79,"setCode":"UAL15","country":"India","reservePriceLakh":30,"dob":"13/04/2002","age":22,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Medium","previousIPLTeams":"","previousFranchise":""},{"id":574,"name":"Vijay Yadav","role":"All-rounder","nation":"India","base":0.3,"overall":74,"skills":["Batting","Bowling","Right Arm Off Spin"],"weakness":[],"capped":false,"srNo":574,"auctionSet":79,"setCode":"UAL15","country":"India","reservePriceLakh":30,"dob":"19/12/2001","age":23,"battingHand":"RHB","bowlingStyle":"RIGHT ARM Off Spin","previousIPLTeams":"","previousFranchise":""},{"id":576,"name":"Saurabh Netravalkar","role":"Bowler","nation":"Overseas","base":0.3,"overall":73,"skills":["Wicket Taker","Bowling","Left Arm Fast Medium"],"weakness":[],"capped":false,"srNo":576,"auctionSet":79,"setCode":"UAL15","country":"USA","reservePriceLakh":30,"dob":"16/10/1991","age":33,"battingHand":"RHB","bowlingStyle":"LEFT ARM Fast Medium","previousIPLTeams":"","previousFranchise":""}];
const PLAYERS = OFFICIAL_2025_PLAYERS.map((p, i) => ({ ...p, id: i + 1, status: 'available' }));
const $ = s => document.querySelector(s);
let roomClient = null;
let roomChannel = null;
let activeRoom = null;
let roomSyncTimer = null;
let applyingRemoteRoomState = false;
let roomRevision = 0;
let roomMatchResponses = [];
let roomMatchIntents = [];
let roomControl = {is_paused:false, revision:0};
let roomResumeRequests = [];
let roomBidRequests = [];
let roomBidPending = false;
// Save keys must exist before load() reads them during state initialization.
const SAVE_KEY = 'cm_save_v2';
const BACKUP_KEY = 'cm_save_v2_backup';
const SLOT_PREFIX = 'cm_save_slot_';

let state = load() || {
    screen: 'home',
    user: null,
    team: null,
    mode: 'ai',
    retention: 'retain',
    retained: [],
    purse: 120,
    players: [],
    current: 0,
    bid: 0,
    highBidder: null,
    log: [],
    squads: {},
    sold: [],
    unsold: [],
    stage: 'setup',
    season: 2025,
    matchNo: 0,
    points: {},
    lastMatch: null,
    isPaused: false,
    speed: 1,
    timeLeft: 5,
    rtmRemaining: 0,
    rtmUsed: []
};
function load() {
    for (const key of [SAVE_KEY, BACKUP_KEY]) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) continue;
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object' && (parsed.screen || parsed.stage || parsed.players || parsed.squads)) return parsed;
        } catch (e) { console.warn('Save read failed:', key, e); }
    }
    return null;
}
function saveGame(show=false) {
    try {
        const payload = JSON.stringify(state);
        const previous = localStorage.getItem(SAVE_KEY);
        if (previous && previous.length > 100) localStorage.setItem(BACKUP_KEY, previous);
        localStorage.setItem(SAVE_KEY, payload);
        scheduleRoomCloudSync();
        const status = $('#save-status'); if (status) status.textContent = '● Saved locally';
        if (show) toast('Game saved on this device');
        return true;
    } catch (e) {
        console.error('Save failed:', e);
        const status = $('#save-status'); if (status) status.textContent = '● Save failed — export backup';
        if (show) toast('Save nahi ho paya. Export Backup try karo.');
        return false;
    }
}
function saveSnapshot(slot) {
    const key = SLOT_PREFIX + slot;
    try { localStorage.setItem(key, JSON.stringify({savedAt:new Date().toISOString(), game:state})); toast('Save Slot ' + slot + ' mein save ho gaya'); renderSaveManager(); }
    catch(e) { toast('Slot save nahi hua: browser storage full ho sakti hai'); }
}
function loadSnapshot(slot) {
    try {
        const pack = JSON.parse(localStorage.getItem(SLOT_PREFIX + slot) || 'null');
        if (!pack?.game || typeof pack.game !== 'object') { toast('Is slot mein save nahi hai'); return; }
        if (!confirm('Current progress ko Slot ' + slot + ' ke save se replace karein? Pehle current progress save/export kar lein.')) return;
        state = pack.game; saveGame(); closeSaveManager(); renderInit(); toast('Save Slot ' + slot + ' loaded');
    } catch(e) { toast('Save load nahi ho saka'); }
}
function exportSave() {
    try {
        const blob = new Blob([JSON.stringify({format:'cricket-manager-save',version:1,exportedAt:new Date().toISOString(),game:state},null,2)], {type:'application/json'});
        const url = URL.createObjectURL(blob); const a = document.createElement('a');
        a.href=url; a.download='cricket-manager-save-'+new Date().toISOString().slice(0,10)+'.json'; a.click(); URL.revokeObjectURL(url); toast('Backup file export ho gayi');
    } catch(e) { toast('Backup export nahi ho saka'); }
}
function importSaveFile(input) {
    const file = input.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const pack = JSON.parse(String(reader.result)); const incoming = pack.game || pack;
            if (!incoming || typeof incoming !== 'object' || (!incoming.screen && !incoming.stage && !incoming.players && !incoming.squads)) throw new Error('Invalid save');
            if (!confirm('Imported save current game ko replace karega. Kya continue karna hai?')) return;
            state = incoming; saveGame(); closeSaveManager(); renderInit(); toast('Backup successfully imported');
        } catch(e) { toast('Invalid ya damaged backup file'); }
        input.value='';
    };
    reader.onerror = () => toast('File read nahi ho saki'); reader.readAsText(file);
}

function hostingDiagRow(label,value,ok){
 return `<div class="save-slot"><div><b>${label}</b><small>${value}</small></div><span class="pill ${ok?'green':'yellow'}">${ok?'OK':'CHECK'}</span></div>`;
}
async function openHostingDiagnostics(){
 const id='hosting-diagnostics';document.getElementById(id)?.remove();
 const shade=document.createElement('div');shade.id=id;shade.className='cc-modal-shade';
 shade.innerHTML=`<section class="cc-modal" role="dialog" aria-modal="true"><header class="cc-modal-head"><b>Hosting & Connection Check</b><button onclick="document.getElementById('${id}')?.remove()">✕</button></header><div class="cc-modal-body"><p>Ye local diagnostic hai. Isse connection settings check hongi; actual cross-device multiplayer test ka replacement nahi hai.</p><div id="hosting-diag-results"><p>Checking browser, save aur Supabase status...</p></div><div class="save-manager-actions"><button onclick="runHostingDiagnostics()">Refresh checks</button><button onclick="document.getElementById('${id}')?.remove()">Close</button></div></div></section>`;
 shade.addEventListener('click',e=>{if(e.target===shade)shade.remove()});document.body.appendChild(shade);
 await runHostingDiagnostics();
}
async function runHostingDiagnostics(){
 const target=document.getElementById('hosting-diag-results');if(!target)return;
 const rows=[];
 let storageOK=false,saveBytes=0,slots=0;
 try{localStorage.setItem('__cm_diag','1');localStorage.removeItem('__cm_diag');storageOK=true;saveBytes=(localStorage.getItem(SAVE_KEY)||'').length;for(let n=1;n<=3;n++){try{if(JSON.parse(localStorage.getItem(SLOT_PREFIX+n)||'null')?.game)slots++;}catch(e){}}}catch(e){}
 rows.push(hostingDiagRow('Browser storage',storageOK?'Local save storage available':'Browser storage blocked',storageOK));
 rows.push(hostingDiagRow('Current save',saveBytes?`${Math.round(saveBytes/1024)} KB saved`:'No local save found',saveBytes>0));
 rows.push(hostingDiagRow('Backup slots',`${slots}/3 slots used`,true));
 const configured=!!(window.supabase&&window.SUPABASE_URL&&window.SUPABASE_ANON_KEY);
 rows.push(hostingDiagRow('Supabase config',configured?'URL and publishable key detected':'Configuration missing',configured));
 if(configured){
  try{
   const c=getRoomClient();const {data:{session},error}=await c.auth.getSession();
   rows.push(hostingDiagRow('Authentication',error?error.message:(session?'Signed-in session active':'No active session'),!!session&&!error));
   if(activeRoom){
    rows.push(hostingDiagRow('Room membership',`${activeRoom.code||activeRoom.id} · ${activeRoom.players?.length||0} members`,true));
    rows.push(hostingDiagRow('Room role',activeRoom.isHost?'Host':'Guest',true));
    const {data,error:dbErr}=await c.from('cm_game_states').select('revision').eq('room_id',activeRoom.id).maybeSingle();
    rows.push(hostingDiagRow('Cloud snapshot',dbErr?dbErr.message:(data?`Revision ${data.revision}`:'No shared snapshot yet'),!dbErr&&!!data));
    rows.push(hostingDiagRow('Realtime channel',roomChannel?.state||'Not connected',roomChannel?.state==='joined'));
   }else{
    rows.push(hostingDiagRow('Room connection','No active room · local / solo mode',true));
   }
  }catch(e){rows.push(hostingDiagRow('Supabase check',e.message||'Connection check failed',false));}
 }else{
  rows.push(hostingDiagRow('Room connection','Cannot check until Supabase config is added',false));
 }
 target.innerHTML=rows.join('')+`<p class="small-text">Tip: Hosting ke liye game ko HTTPS website par deploy karna hoga. Local Live Server URL se friends internet par join nahi kar sakte.</p>`;
}

function openSaveManager() { renderSaveManager(); }
function closeSaveManager() { document.getElementById('save-manager')?.remove(); }
function renderSaveManager() {
    closeSaveManager();
    const shade=document.createElement('div'); shade.id='save-manager'; shade.className='cc-modal-shade';
    const slots=[1,2,3].map(n=>{let p=null;try{p=JSON.parse(localStorage.getItem(SLOT_PREFIX+n)||'null')}catch(e){};return `<div class="save-slot"><div><b>Save Slot ${n}</b><small>${p?.savedAt?new Date(p.savedAt).toLocaleString():'Empty slot'}</small></div><button onclick="saveSnapshot(${n})">Save here</button><button ${p?.game?'':'disabled'} onclick="loadSnapshot(${n})">Load</button></div>`}).join('');
    shade.innerHTML=`<section class="cc-modal" role="dialog" aria-modal="true"><header class="cc-modal-head"><b>Save & Load Manager</b><button onclick="closeSaveManager()">✕</button></header><div class="cc-modal-body"><p>Progress automatically isi browser mein save hota hai. Extra safety ke liye 3 manual slots aur JSON backup use karo.</p>${slots}<div class="save-manager-actions"><button onclick="saveGame(true)">Save Current Game</button><button onclick="exportSave()">Export Backup (.json)</button><button onclick="openHostingDiagnostics()">Hosting & Connection Check</button><label class="save-import">Import Backup (.json)<input type="file" accept="application/json,.json" onchange="importSaveFile(this)"></label></div><small>Note: Browser data clear karne ya doosre device par khelne se pehle backup export karna zaroori hai.</small></div></section>`;
    shade.addEventListener('click',e=>{if(e.target===shade)closeSaveManager()}); document.body.appendChild(shade);
}


// Phase 6: host-authoritative shared snapshots. Local autosave remains the fallback.
function scheduleRoomCloudSync() {
    if (!activeRoom || !activeRoom.isHost || !['auction','tournament'].includes(activeRoom.status) || applyingRemoteRoomState) return;
    clearTimeout(roomSyncTimer);
    roomSyncTimer = setTimeout(() => publishRoomState(false), 1000);
}
async function publishRoomState(showToast=true) {
    if (!activeRoom || !activeRoom.isHost) { if(showToast) toast('Only the host can publish the shared game.'); return; }
    if (!['auction','tournament'].includes(activeRoom.status)) { if(showToast) toast('Start the room first.'); return; }
    try {
        const snapshot=JSON.parse(JSON.stringify(state));
        const {data,error}=await getRoomClient().rpc('cm_save_game_state',{p_room_id:activeRoom.id,p_state:{game:snapshot,phase:state.stage||state.screen,savedAt:new Date().toISOString()}});
        if(error) throw error;
        roomRevision=Number(data||roomRevision);
        const status=document.getElementById('save-status');
        if(status) status.textContent='● Cloud synced · rev '+roomRevision;
        if(showToast) toast('Shared room game synced');
    } catch(e) {
        console.error('Room cloud sync failed',e);
        const status=document.getElementById('save-status');
        if(status) status.textContent='● Local save · cloud sync failed';
        if(showToast) toast(e.message||'Cloud sync failed; local save is safe');
    }
}
async function loadLatestRoomState(showToast=true) {
    if(!activeRoom) return;
    try {
        const {data,error}=await getRoomClient().from('cm_game_states').select('state,revision').eq('room_id',activeRoom.id).single();
        if(error) throw error;
        const incoming=data?.state?.game;
        if(!incoming || typeof incoming!=='object') throw new Error('Host has not published a game snapshot yet.');
        if(!confirm('Latest shared game load karne se is browser ka current game replace hoga. Continue?')) return;
        const {data:{user}}=await getRoomClient().auth.getUser(); applyingRemoteRoomState=true; state=incoming; const mine=(activeRoom.players||[]).find(x=>x.user_id===user?.id); if(mine?.team_id){state.team=mine.team_id;state.purse=Number(state.aiPurses?.[mine.team_id]??state.purse??120);} state.isPaused=!!roomControl.is_paused; roomRevision=Number(data.revision||0);
        localStorage.setItem(SAVE_KEY,JSON.stringify(state));
        applyingRemoteRoomState=false; renderInit();
        if(showToast) toast('Latest shared game loaded');
    } catch(e) { applyingRemoteRoomState=false; if(showToast) toast(e.message||'Could not load shared game'); }
}
async function handleRoomStateChange() {
    if(!activeRoom || activeRoom.isHost) return;
    try {
        const {data,error}=await getRoomClient().from('cm_game_states').select('state,revision').eq('room_id',activeRoom.id).single();
        if(error) throw error;
        const incoming=data?.state?.game;
        if(!incoming || Number(data.revision||0)<=roomRevision) return;
        roomRevision=Number(data.revision||0);
        applyingRemoteRoomState=true; state=incoming; const {data:{user}}=await getRoomClient().auth.getUser(); const mine=(activeRoom.players||[]).find(x=>x.user_id===user?.id); if(mine?.team_id){state.team=mine.team_id;state.purse=Number(state.aiPurses?.[mine.team_id]??state.purse??120);} state.isPaused=!!roomControl.is_paused;
        localStorage.setItem(SAVE_KEY,JSON.stringify(state));
        applyingRemoteRoomState=false; renderInit();
        if(state.screen==='auction') toast('Host ne auction start kiya hai');
        else toast('Host ne game update kiya hai');
    } catch(e) { applyingRemoteRoomState=false; console.error('Room state receive failed',e); }
}

function toast(s) {
    let t = $('#toast');
    t.textContent = s;
    t.classList.add('show');
    setTimeout( () => t.classList.remove('show'), 2100)
}
function money(n) {
    return '₹' + Number(n).toFixed(2) + ' Cr'
}
function showScreen(s) {
    // Auction must stop before leaving its screen. Returning never auto-resumes.
    const leavingLiveAuction = state.stage === 'auction' && state.screen === 'auction' && s !== 'auction';
    if (leavingLiveAuction) {
        state.auctionWasRunning = !state.isPaused;
        state.isPaused = true;
        clearAuctionTimer();
        clearTimeout(auctionIdleTimer);
        saveGame();
    }
    if (s === 'match' && state.matchSim?.complete) {
        state.matchSim = null;
        state.ccModal = null;
    }
    state.screen = s;
    render();
    saveGame();
    // Only an explicitly resumed auction may start clocks/AI.
    if (s === 'auction' && state.stage === 'auction' && !state.isPaused) {
        startBidClock();
        scheduleAuctionResponse();
        resetAuctionIdleTimer();
    }
}
function profile() {
    let n = prompt('Enter your manager name (local profile):', state.user || 'Manager');
    if (n !== null) {
        state.user = n.trim() || 'Manager';
        saveGame();
        render();
    }
}
function teamCard(t) {
    return `<button class="team-card ${state.team === t.id ? 'selected' : ''}" onclick="selectTeam('${t.id}')" style="border-top:3px solid ${t.color}"><div class="team-symbol" style="color:${t.color}">${t.symbol}</div><div class="team-name">${t.name}</div></button>`
}
function render() {
    let app = $('#app');
    document.querySelectorAll('.side-link').forEach(b => b.classList.toggle('active', b.dataset.screen === state.screen));
    $('#profile-btn').textContent = (state.user || 'G').slice(0, 1).toUpperCase();
    if (state.screen === 'home')
        app.innerHTML = home();
    if (state.screen === 'setup')
        app.innerHTML = setup();
    if (state.screen === 'retention')
        app.innerHTML = retention();
    if (state.screen === 'auction')
        app.innerHTML = auction();
    if (state.screen === 'squad')
        app.innerHTML = squad();
    if (state.screen === 'lineup')
        app.innerHTML = lineupScreen();
    if (state.screen === 'match')
        app.innerHTML = match();
    if (state.screen === 'tournament')
        app.innerHTML = tournament();
    if (state.screen === 'players')
        app.innerHTML = playerCentre();
    if (state.screen === 'franchises')
        app.innerHTML = franchiseCentre();
    if (state.screen === 'franchise-detail')
        app.innerHTML = franchiseTeamDetail();
    if (state.screen === 'records')
        app.innerHTML = recordsCentre();
    if (state.screen === 'friends')
        app.innerHTML = friendsScreen();
    if (state.screen === 'lobby')
        app.innerHTML = lobbyScreen();
}

function franchiseCentre(){
 const selected=TEAMS.find(t=>t.id===(state.rivalViewTeam||state.team))||TEAMS[0];
 const squad=state.squads[selected.id]||[];
 const purse=selected.id===state.team?Number(state.purse||0):Math.max(0,120-squad.reduce((n,x)=>n+Number(x.cost||0),0));
 const sold=(state.sold||[]).filter(x=>x.soldTo===selected.id);
 return `<div class="section-head"><div><div class="eyebrow">IPL 2025 · FRANCHISE DIRECTORY</div><h2>All 10 Teams</h2><p class="muted">Har franchise ki complete squad, purchases, overseas count aur remaining purse dekho.</p></div><button class="ghost" onclick="showScreen('squad')">← Squad Manager</button></div><div class="franchise-modal-layout"><nav class="franchise-team-grid">${TEAMS.map(t=>{const sq=state.squads[t.id]||[];const pu=t.id===state.team?Number(state.purse||0):Math.max(0,120-sq.reduce((n,x)=>n+Number(x.cost||0),0));return `<button class="franchise-team-tile ${selected.id===t.id?'active':''}" onclick="state.rivalViewTeam='${t.id}';state.screen='franchise-detail';render()"><b>${t.name}</b><span>${sq.length}/25 players · ${money(pu)} left</span>${t.id===state.team?'<small>YOUR FRANCHISE</small>':''}</button>`}).join('')}</nav><article class="franchise-detail"><span class="eyebrow">SELECTED FRANCHISE</span><h3>${selected.name}</h3><div class="franchise-summary"><div><span class="eyebrow">PURSE LEFT</span><strong>${money(purse)}</strong></div><div><span class="eyebrow">SQUAD SIZE</span><strong>${squad.length}/25</strong></div><div><span class="eyebrow">OVERSEAS</span><strong>${squad.filter(x=>x.nation==='Overseas').length}/8</strong></div></div><div class="franchise-player-list">${squad.length?squad.map(x=>`<div class="franchise-player-row"><span><b>${esc(x.name)}</b><small>${esc(x.role||'Player')} · ${x.nation||'India'}</small></span><strong>${money(x.cost||0)}</strong></div>`).join(''):'<p class="muted">No players purchased yet.</p>'}</div><p class="small-text">${sold.length} auction purchases recorded for this franchise.</p></article></div>`;
}

function franchiseTeamDetail(){
 const selected=TEAMS.find(t=>t.id===(state.rivalViewTeam||state.team))||TEAMS[0];
 const squad=state.squads[selected.id]||[];
 const purse=selected.id===state.team?Number(state.purse||0):Math.max(0,120-squad.reduce((n,x)=>n+Number(x.cost||0),0));
 const sold=(state.sold||[]).filter(x=>x.soldTo===selected.id);
 return `<div class="section-head"><div><div class="eyebrow">FRANCHISE SQUAD</div><h2>${selected.name}</h2><p class="muted">${squad.length}/25 players · ${squad.filter(x=>x.nation==='Overseas').length}/8 overseas · ${money(purse)} purse left</p></div><button class="ghost" onclick="state.screen='franchises';render()">← All Teams</button></div><section class="panel franchise-detail"><div class="franchise-player-list">${squad.length?squad.map(x=>`<div class="franchise-player-row"><span><b>${esc(x.name)}</b><small>${esc(x.role||'Player')} · ${x.nation||'India'}</small></span><strong>${money(x.cost||0)}</strong></div>`).join(''):'<p class="muted">No players purchased yet.</p>'}</div><p class="small-text">${sold.length} auction purchases recorded.</p></section>`;
}

function filterPlayerDirectory(value){
 const input=document.querySelector('.player-search-row input');
 const caret=input?input.selectionStart:String(value||'').length;
 state.playerSearch=value;
 const q=String(value||'').trim().toLowerCase(), role=state.playerRoleFilter||'All';
 const names=[...new Set([...PLAYERS.map(p=>p.name),...Object.values(PRE_AUCTION_ROSTERS||{}).flat(),...Object.values(OFFICIAL_RETENTIONS||{}).flat()])].filter(Boolean).sort((a,b)=>a.localeCompare(b));
 const filtered=names.filter(n=>{const p=playerProfile(n);return (!q||n.toLowerCase().includes(q))&&(role==='All'||p.role===role);});
 state.selectedPlayer=filtered.includes(state.selectedPlayer)?state.selectedPlayer:(filtered[0]||'');
 render();
 const next=document.querySelector('.player-search-row input');
 if(next){next.focus();next.setSelectionRange(caret,caret);}
}
function playerCentre(){
 const allNames=[...new Set([...PLAYERS.map(p=>p.name),...Object.values(PRE_AUCTION_ROSTERS||{}).flat(),...Object.values(OFFICIAL_RETENTIONS||{}).flat()])].filter(Boolean).sort((a,b)=>a.localeCompare(b));
 const query=(state.playerSearch||'').toLowerCase(), role=state.playerRoleFilter||'All';
 const filtered=allNames.filter(n=>{const p=playerProfile(n);return (!query||n.toLowerCase().includes(query))&&(role==='All'||p.role===role);});
 const selected=filtered.includes(state.selectedPlayer)?state.selectedPlayer:(filtered[0]||''), p=selected?playerProfile(selected):null;
 const rec=(state.playerCareerStats||{})[selected]||{};const stats={matches:rec.matches||0,runs:rec.runs||0,balls:rec.balls||0,fours:rec.fours||0,sixes:rec.sixes||0,wickets:rec.wickets||0,overs:rec.ballsBowled?`${Math.floor(rec.ballsBowled/6)}.${rec.ballsBowled%6}`:0,conceded:rec.conceded||0,ballsBowled:rec.ballsBowled||0};
 const sr=stats.balls?((stats.runs/stats.balls)*100).toFixed(1):'—', econ=stats.ballsBowled?(stats.conceded/(stats.ballsBowled/6)).toFixed(2):'—';
 return `<div class="section-head"><div><div class="eyebrow">PLAYER DATABASE</div><h2>Player Centre</h2><p class="muted">Search player profiles, roles, nationality and skills.</p></div><div class="actions"><button class="secondary" onclick="showScreen('records')">🏆 Player Records & Awards</button><button class="ghost" onclick="showScreen('squad')">← Squad</button></div></div>
 <div class="player-centre-layout"><section class="panel"><div class="player-search-row"><input class="text-input" placeholder="Search player name..." value="${esc(state.playerSearch||'')}" oninput="filterPlayerDirectory(this.value)"><select class="text-input" onchange="state.playerRoleFilter=this.value;render()">${['All','Batter','WK-Batter','All-rounder','Bowler'].map(x=>`<option ${role===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="player-directory">${filtered.slice(0,180).map(n=>{const x=playerProfile(n);return `<button class="player-directory-row ${n===selected?'selected':''}" data-player-search="${esc(n.toLowerCase())}" onclick="state.selectedPlayer=${JSON.stringify(n)};render()"><span><b>${esc(n)}</b><small>${x.role} · ${x.nation}</small></span><strong>${x.overall}</strong></button>`}).join('')||'<p class="muted">No matching players.</p>'}</div><p class="small-text" id="player-search-count">Showing ${Math.min(filtered.length,180)} of ${filtered.length} matching names.</p></section>
 ${p?`<section class="panel player-profile-card"><div class="eyebrow">PLAYER PROFILE</div><h2>${esc(p.name)}</h2><p class="muted">${p.role} · ${p.nation} · ${p.capped?'Capped':'Uncapped'}</p><div class="player-rating"><strong>${p.overall}</strong><span>OVERALL RATING</span></div><h3>Strengths</h3><div class="skill-tags">${(p.skills||[]).map(x=>`<span>${esc(x)}</span>`).join('')}</div><h3>Career statistics · This save</h3><div class="career-stat-grid">${[['Matches',stats.matches],['Runs',stats.runs],['Strike rate',sr],['4s',stats.fours],['6s',stats.sixes],['Wickets',stats.wickets],['Overs',stats.overs],['Economy',econ]].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div><p class="small-text">Stats reflect matches recorded in this game save. Historical real-world career totals are not included.</p></section>`:'<section class="panel">Select a player to view profile.</section>'}</div>`;
}
function home() {
    let active = state.team ? `<div class="panel"><div class="eyebrow">YOUR ACTIVE CAREER</div><h2>${teamName(state.team)} · ${state.season}</h2><p class="muted">Stage: ${state.stage === 'auction' ? 'Mega Auction' : state.stage === 'manager' ? 'Team Management' : 'Setup'} · ${state.sold.length} players sold</p><div class="actions"><button class="primary" onclick="resume()">Continue Career →</button><button class="ghost" onclick="newCareer()">New Career</button></div></div>` : '';
    return `<section class="hero"><div><div class="eyebrow">THE FRANCHISE ERA STARTS HERE</div><h1>Build your team.<br><span class="gold">Own the league.</span></h1><p>Run the auction, outsmart rival franchises, build your squad and lead your team through a full cricket season. Your decisions shape every match.</p><div class="actions"><button class="primary" onclick="newCareer()">＋ Start New Game</button><button class="secondary" onclick="resume()" ${!state.team ? 'disabled' : ''}>Continue Game</button><button class="secondary" onclick="showScreen('friends')">👥 Friends Room</button></div></div><div class="hero-art"><div class="stadium">🏏</div><div class="art-label">DRAFT · MANAGE · DOMINATE</div></div></section>${active}<div class="section-head"><h2>Choose your game mode</h2><span class="small-text">Playable prototype</span></div><div class="cards"><div class="card"><div class="card-icon">🤖</div><h3>Play vs AI</h3><p>Compete against nine computer-managed franchises with different auction priorities.</p></div><div class="card"><div class="card-icon">👥</div><h3>Friends mode</h3><p>Create a private room, invite friends with a code, and choose whether AI fills empty franchises.</p><button class="secondary small" onclick="showScreen('friends')">Open Friends Mode</button></div><div class="card"><div class="card-icon">💾</div><h3>Save your career</h3><p>Progress automatically saves in this browser. Return to the same device and continue.</p></div></div><div class="warning" style="margin-top:18px">This is an offline starter build. Google sign-in and cross-device cloud saves are not connected yet; local manager profile and browser auto-save work without paid services.</div>`
}
function teamOptions(exclude=[]) {
    return TEAMS.filter(t=>!exclude.includes(t.id)).map(t=>`<option value="${t.id}">${t.name}</option>`).join('');
}
function friendsScreen() {
 return `<div class="section-head"><div><div class="eyebrow">ONLINE MULTIPLAYER</div><h2>Friends Room</h2><p class="muted">Create a private room or join a friend's room using its code.</p></div><button class="ghost" onclick="showScreen('home')">← Home</button></div>
 <div class="cards"><div class="panel"><h3>＋ Create Room</h3><label class="field-label">Your display name</label><input id="room-name" class="text-input" maxlength="24" placeholder="Your name" value="${(state.user||'Manager').replace(/"/g,'&quot;')}">
 <label class="field-label">Choose your IPL team</label><select id="room-team" class="text-input">${teamOptions()}</select>
 <label class="field-label">Empty teams</label><div class="form-row"><label class="option"><input type="radio" name="room-ai" value="full" checked> AI fills empty teams</label><label class="option"><input type="radio" name="room-ai" value="none"> Friends only</label></div>
 <p class="small-text">Friends Only: 2–10 real players can start without waiting for all 10 teams.</p><button class="primary" onclick="createOnlineRoom()">Create private room</button></div>
 <div class="panel"><h3>↗ Join Room</h3><label class="field-label">Your display name</label><input id="join-name" class="text-input" maxlength="24" placeholder="Your name" value="${(state.user||'Manager').replace(/"/g,'&quot;')}">
 <label class="field-label">Room code</label><input id="join-code" class="text-input" maxlength="8" placeholder="e.g. A1B2C3D4" style="text-transform:uppercase" onblur="refreshJoinTeamChoices()">
 <label class="field-label">Choose your IPL team</label><select id="join-team" class="text-input">${teamOptions()}</select><p class="small-text" id="join-team-note">Room code enter karne ke baad occupied teams hide hongi.</p><button class="primary" onclick="joinOnlineRoom()">Join room</button></div></div>
 <div class="notice">Setup note: this is an information message, not an error. Online rooms need the Supabase setup.sql to be run once and Anonymous Sign-Ins enabled in Supabase.</div>`;
}
function lobbyScreen() {
 if (!activeRoom) return friendsScreen();
 const players=activeRoom.players||[]; const settings=activeRoom.settings||{}; const host=!!activeRoom.isHost;
 return `<div class="section-head"><div><div class="eyebrow">PRIVATE ROOM · ${activeRoom.code}</div><h2>Waiting Lobby</h2><p class="muted">Share this code with friends so they can join.</p></div><button class="ghost" onclick="leaveRoomView()">← Exit lobby</button></div>
 <div class="panel"><div class="stat-grid"><div class="stat"><strong>${players.length}/10</strong><span>Players joined</span></div><div class="stat"><strong>${settings.aiMode==='none'?'OFF':'ON'}</strong><span>AI fills empty teams</span></div><div class="stat"><strong>${host?'HOST':'PLAYER'}</strong><span>Your role</span></div></div>
 <div class="section-head"><h3>Room code: <span class="gold">${activeRoom.code}</span></h3><div class="form-row"><button class="secondary small" onclick="copyRoomCode()">Copy code</button><button class="secondary small" onclick="refreshRoom(true)">↻ Refresh room</button></div></div>
 <div class="table-wrap"><table><thead><tr><th>Manager</th><th>Franchise</th><th>Role</th></tr></thead><tbody>${players.map(x=>`<tr><td>${escapeRoomText(x.display_name)}</td><td>${teamName(x.team_id)}</td><td>${x.is_host?'Host':'Player'}</td></tr>`).join('')}</tbody></table></div>
 ${host?`<div class="form-row" style="margin-top:18px"><label class="option"><input type="radio" name="lobby-ai" value="full" ${settings.aiMode!=='none'?'checked':''} onchange="changeRoomAi('full')"> AI fills empty teams</label><label class="option"><input type="radio" name="lobby-ai" value="none" ${settings.aiMode==='none'?'checked':''} onchange="changeRoomAi('none')"> Friends only</label></div><button class="primary" onclick="startOnlineRoom()" ${players.length<2?'disabled':''}>Start Auction (${players.length} friends) →</button>`:`<p class="notice">Waiting for the host to start. You can leave this browser tab open.</p>`}
 ${activeRoom.status!=='waiting'?`<div class="form-row" style="margin-top:16px"><span class="notice">Room status: ${esc(activeRoom.status)} · Shared revision: ${roomRevision}</span>${host?`<button class="primary" onclick="publishRoomState(true)">☁ Publish / Sync Game</button>`:`<button class="secondary" onclick="loadLatestRoomState(true)">Load Latest Shared Game</button>`}</div>`:''}
 </div><p class="small-text">Room roster and game snapshots use Supabase Realtime. If a connection drops, use Refresh room to reload the lobby. Host is authoritative; guests receive the host's saved game snapshot. Simultaneous independent team turns and live ball-by-ball bidding are not included yet.</p>`;
}
function escapeRoomText(v){return String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function roomPlayerForTeam(teamId){return (activeRoom?.players||[]).find(p=>p.team_id===teamId)||null;}
function responseForFixtureTeam(fixtureId,teamId){return roomMatchResponses.find(x=>Number(x.fixture_id)===Number(fixtureId)&&x.team_id===teamId)||null;}
function matchResponseLabel(fixtureId,teamId){
 const r=responseForFixtureTeam(fixtureId,teamId),p=roomPlayerForTeam(teamId);
 return `${p?.display_name||teamName(teamId)}: ${r?(r.response==='available'?'Available':'Not available'):'No response'}`;
}
async function refreshRoomMatchResponses(showError=false){
 if(!activeRoom)return;
 try{const {data,error}=await getRoomClient().from('cm_match_responses').select('fixture_id,team_id,response,user_id,updated_at').eq('room_id',activeRoom.id);if(error)throw error;roomMatchResponses=data||[];if(state.screen==='tournament')render();}
 catch(e){console.error('Match availability load failed',e);if(showError)toast('Availability load nahi hui. Supabase v4.6 SQL migration run karo.');}
}
async function submitRoomMatchResponse(fixtureId,response){
 const f=state.fixtures?.find(x=>Number(x.id)===Number(fixtureId));
 if(!f||f.status==='Played'||![f.home,f.away].includes(state.team)){toast('Ye fixture ab available nahi hai');return false;}
 try{const {error}=await getRoomClient().rpc('cm_set_match_response',{p_room_id:activeRoom.id,p_fixture_id:Number(fixtureId),p_response:response});if(error)throw error;await refreshRoomMatchResponses(); await refreshRoomMatchIntents();toast(response==='available'?'Match availability room ke saath share ho gayi':'Aapne match ke liye unavailable mark kiya');render();return true;}
 catch(e){console.error('Match response failed',e);toast(e.message||'Availability share nahi ho payi. SQL migration check karo.');return false;}
}


async function refreshRoomMatchIntents(showError=false){
 if(!activeRoom)return;
 try{const {data,error}=await getRoomClient().from('cm_match_intents').select('fixture_id,team_id,intent,user_id,updated_at').eq('room_id',activeRoom.id);if(error)throw error;roomMatchIntents=data||[];if(state.screen==='tournament')render();}
 catch(e){console.error('Match intent load failed',e);if(showError)toast('Match coordination load nahi hui. v4.7 SQL migration run karo.');}
}
function matchIntentFor(fixtureId,teamId){return roomMatchIntents.find(x=>Number(x.fixture_id)===Number(fixtureId)&&x.team_id===teamId)||null;}
function matchIntentLabel(fixtureId,teamId){
 const x=matchIntentFor(fixtureId,teamId);if(!x)return 'No response yet';
 return x.intent==='manual'?'Wants to play manually':'Agrees to AI simulation';
}
async function submitRoomMatchIntent(fixtureId,intent){
 const f=state.fixtures?.find(x=>Number(x.id)===Number(fixtureId));
 if(!activeRoom||!f||f.status==='Played'||![f.home,f.away].includes(state.team)){toast('Ye friend fixture available nahi hai');return false;}
 try{const {error}=await getRoomClient().rpc('cm_set_match_intent',{p_room_id:activeRoom.id,p_fixture_id:Number(fixtureId),p_intent:intent});if(error)throw error;await refreshRoomMatchIntents();toast('Aapka match decision friend ke saath share ho gaya');render();return true;}
 catch(e){console.error('Match intent failed',e);toast(e.message||'Match decision share nahi ho paya. v4.7 SQL migration check karo.');return false;}
}
function friendMatchCoordination(f){
 if(!activeRoom||!f)return '';
 const opponent=f.home===state.team?f.away:f.home;
 if(!roomPlayerForTeam(opponent))return '';
 const mine=matchIntentFor(f.id,state.team),theirs=matchIntentFor(f.id,opponent);
 const mutual=mine&&theirs&&mine.intent===theirs.intent;
 return `<div class="room-match-status"><b>Friend match coordination</b><span>Your choice: ${matchIntentLabel(f.id,state.team)}</span><span>Friend: ${matchIntentLabel(f.id,opponent)}</span>${mutual?`<strong class="pill green">Both agreed: ${mine.intent==='manual'?'Manual match':'AI simulation'}</strong>`:`<small>Dono friends ko same option choose karna hoga. Match tab tak start/simulate nahi hoga.</small>`}<div class="actions"><button class="secondary small" onclick="submitRoomMatchIntent(${f.id},'manual')">Propose manual match</button><button class="secondary small" onclick="submitRoomMatchIntent(${f.id},'simulate')">Agree to AI simulation</button></div></div>`;
}
function getRoomClient(){
 if(roomClient) return roomClient;
 if(!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) throw new Error('Supabase configuration missing. Open the included index.html setup section.');
 roomClient=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY); return roomClient;
}
async function ensureRoomAuth(){const c=getRoomClient(); const {data:{session}}=await c.auth.getSession(); if(session) return c; const {error}=await c.auth.signInAnonymously(); if(error) throw error; return c;}
async function loadRoom(roomId,code){
 const c=getRoomClient(); const [{data:room,error:re},{data:players,error:pe}] = await Promise.all([c.from('cm_rooms').select('*').eq('id',roomId).single(),c.from('cm_room_players').select('*').eq('room_id',roomId).order('joined_at')]);
 if(re) throw re; if(pe) throw pe;
 const {data:{user}}=await c.auth.getUser(); activeRoom={id:room.id,code:code||room.room_code,settings:room.settings,players:players||[],isHost:room.host_user_id===user.id||!!(players||[]).find(p=>p.user_id===user.id&&p.is_host),status:room.status};
 if(roomChannel) await c.removeChannel(roomChannel);
 roomChannel=c.channel('cm-room-'+roomId).on('postgres_changes',{event:'*',schema:'public',table:'cm_room_players',filter:'room_id=eq.'+roomId},()=>refreshRoom()).on('postgres_changes',{event:'UPDATE',schema:'public',table:'cm_rooms',filter:'id=eq.'+roomId},()=>refreshRoom()).on('postgres_changes',{event:'*',schema:'public',table:'cm_game_states',filter:'room_id=eq.'+roomId},()=>handleRoomStateChange()).on('postgres_changes',{event:'*',schema:'public',table:'cm_match_responses',filter:'room_id=eq.'+roomId},()=>refreshRoomMatchResponses()).on('postgres_changes',{event:'*',schema:'public',table:'cm_match_intents',filter:'room_id=eq.'+roomId},()=>refreshRoomMatchIntents()).on('postgres_changes',{event:'*',schema:'public',table:'cm_room_controls',filter:'room_id=eq.'+roomId},()=>refreshRoomControls()).on('postgres_changes',{event:'*',schema:'public',table:'cm_room_resume_requests',filter:'room_id=eq.'+roomId},()=>refreshRoomControls()).on('postgres_changes',{event:'*',schema:'public',table:'cm_room_bid_requests',filter:'room_id=eq.'+roomId},()=>refreshRoomBidRequests()).subscribe();
 const [{data:shared},{data:control}] = await Promise.all([c.from('cm_game_states').select('state,revision').eq('room_id',roomId).maybeSingle(),c.from('cm_room_controls').select('*').eq('room_id',roomId).maybeSingle()]); roomRevision=Number(shared?.revision||0); roomControl=control||{is_paused:false,revision:0}; await refreshRoomControls(); await refreshRoomBidRequests();
 await refreshRoomMatchResponses(); await refreshRoomMatchIntents();
 if(room.status==='auction' && !activeRoom.isHost && shared?.state?.game){
  applyingRemoteRoomState=true; state=shared.state.game; const mine=(activeRoom.players||[]).find(x=>x.user_id===user.id); if(mine?.team_id){state.team=mine.team_id;state.purse=Number(state.aiPurses?.[mine.team_id]??state.purse??120);} state.isPaused=!!roomControl.is_paused; localStorage.setItem(SAVE_KEY,JSON.stringify(state)); applyingRemoteRoomState=false;
  renderInit();
 }else if(room.status==='auction' && activeRoom.isHost && state.stage==='auction'){
  state.isPaused=!!roomControl.is_paused; state.screen='auction'; renderInit();
 }else{state.screen='lobby';render();}
}
async function refreshRoom(showToast=false){if(!activeRoom)return;try{const id=activeRoom.id,code=activeRoom.code;await loadRoom(id,code);if(showToast)toast('Room details refreshed')}catch(e){console.error(e);if(showToast)toast(e.message||'Room refresh failed')}}
async function refreshRoomControls(){
 if(!activeRoom)return;
 try{
  const c=getRoomClient();
  const [{data:control,error:ce},{data:requests,error:re}]=await Promise.all([
   c.from('cm_room_controls').select('*').eq('room_id',activeRoom.id).maybeSingle(),
   c.from('cm_room_resume_requests').select('request_id,user_id,display_name,status,created_at').eq('room_id',activeRoom.id).eq('status','pending').order('created_at')
  ]);
  if(ce)throw ce;if(re)throw re;
  roomControl=control||{is_paused:false,revision:0};roomResumeRequests=requests||[];
  const wasPaused=!!state.isPaused;state.isPaused=!!roomControl.is_paused;
  if(state.isPaused){clearAuctionTimer();clearTimeout(auctionIdleTimer);}else if(wasPaused&&state.screen==='auction'&&state.stage==='auction'){startBidClock();scheduleAuctionResponse();resetAuctionIdleTimer();}
  if(['auction','lobby'].includes(state.screen))render();
 }catch(e){console.error('Room controls refresh failed',e);}
}
async function refreshRoomBidRequests(){
 if(!activeRoom||!activeRoom.isHost)return;
 try{const {data,error}=await getRoomClient().rpc('cm_list_room_bid_requests',{p_room_id:activeRoom.id});if(error)throw error;roomBidRequests=data||[];if(state.screen==='auction')render();}
 catch(e){console.error('Room bid queue refresh failed',e);}
}
async function hostSetRoomPause(paused){
 if(!activeRoom?.isHost){toast('Sirf host auction pause/resume kar sakta hai');return;}
 try{const {error}=await getRoomClient().rpc('cm_set_room_pause',{p_room_id:activeRoom.id,p_is_paused:!!paused});if(error)throw error;await refreshRoomControls();await publishRoomState(false);toast(paused?'Host ne sabke liye auction pause kiya':'Host ne sabke liye auction resume kiya');}
 catch(e){toast(e.message||'Shared pause update nahi hua');}
}
async function requestRoomResume(){
 if(!activeRoom||activeRoom.isHost){await hostSetRoomPause(false);return;}
 if(!roomControl.is_paused){toast('Auction already live hai');return;}
 try{const {error}=await getRoomClient().rpc('cm_request_room_resume',{p_room_id:activeRoom.id});if(error)throw error;toast('Resume request host ko bhej di gayi');}
 catch(e){toast(e.message||'Resume request nahi bhej paye');}
}
async function hostResolveResumeRequest(id,accept){
 if(!activeRoom?.isHost)return;
 try{const {error}=await getRoomClient().rpc('cm_resolve_room_resume_request',{p_room_id:activeRoom.id,p_request_id:id,p_accept:!!accept});if(error)throw error;await refreshRoomControls();if(accept){await publishRoomState(false);toast('Resume request accept. Sabka auction resume ho gaya.');}else toast('Resume request reject kar di.');}
 catch(e){toast(e.message||'Request process nahi hui');}
}
async function hostResolveBidRequest(req,accept){
 if(!activeRoom?.isHost||!req)return;
 const p=currentPlayer();
 const member=(activeRoom.players||[]).find(x=>x.user_id===req.user_id);
 let reason='';
 if(accept){
  const expected=p?nextBidAmount(state.bid||p.base):0;
  const squad=state.squads?.[member?.team_id]||[];
  const purse=Number(state.aiPurses?.[member?.team_id]??(state.humanPurses?.[member?.team_id]??120));
  if(!member)reason='Friend room member nahi mila';
  else if(!p||String(req.player_name)!==String(p.name))reason='Current player change ho chuka hai';
  else if(state.isPaused||roomControl.is_paused)reason='Auction paused hai';
  else if(Math.abs(Number(req.amount)-expected)>.001)reason='Bid amount outdated hai';
  else if(squad.length>=25||p.nation==='Overseas'&&squad.filter(x=>x.nation==='Overseas').length>=8)reason='Squad limit reached';
  else if(Number(req.amount)>purse)reason='Team purse insufficient';
 }
 try{
  const {error}=await getRoomClient().rpc('cm_host_finish_bid_request',{p_room_id:activeRoom.id,p_request_id:req.request_id,p_accepted:!!accept&&!reason,p_reason:reason||(!accept?'Host rejected':'')});if(error)throw error;
  if(accept&&!reason&&member&&p){state.bid=Number(req.amount);state.highBidder=member.team_id;state.roundAI=0;state.log.push({team:teamName(member.team_id),amount:Number(req.amount)});saveGame();render();resetBidClock();scheduleAuctionResponse();await publishRoomState(false);toast(`${member.display_name} ki bid accept hui`);}
  else toast(reason||'Bid request reject kar di');
  await refreshRoomBidRequests();
 }catch(e){toast(e.message||'Bid request process nahi hui');}
}
async function createOnlineRoom(){try{const c=await ensureRoomAuth();const name=$('#room-name').value.trim();const team=$('#room-team').value;const ai=document.querySelector('input[name="room-ai"]:checked').value; if(!name)throw new Error('Enter your display name.');const {data,error}=await c.rpc('cm_create_room',{p_display_name:name,p_team_id:team,p_settings:{roomType:'friends',aiMode:ai,format:'full'}});if(error)throw error;state.user=name;await loadRoom(data[0].room_id,data[0].room_code);toast('Room created. Share the code with friends.')}catch(e){toast(e.message||'Could not create room');console.error(e)}}
async function refreshJoinTeamChoices(){
 const code=$('#join-code')?.value.trim().toUpperCase();const sel=$('#join-team');if(!code||!sel)return;
 try{const c=await ensureRoomAuth();const {data,error}=await c.rpc('cm_room_available_teams',{p_room_code:code});if(error)throw error;const previous=sel.value;const available=(data||[]).map(x=>x.team_id);sel.innerHTML=teamOptions(TEAMS.filter(t=>!available.includes(t.id)).map(t=>t.id));if([...sel.options].some(o=>o.value===previous))sel.value=previous;const note=$('#join-team-note');if(note)note.textContent='Occupied franchises hide kar di gayi hain. Har friend ko alag team leni hogi.';}
 catch(e){const note=$('#join-team-note');if(note)note.textContent=e.message||'Available teams load nahi ho paayi.';}
}
async function joinOnlineRoom(){try{const c=await ensureRoomAuth();const name=$('#join-name').value.trim();const code=$('#join-code').value.trim().toUpperCase();const team=$('#join-team').value;if(!name||!code)throw new Error('Enter your name and room code.');const {data,error}=await c.rpc('cm_join_room',{p_room_code:code,p_display_name:name,p_team_id:team});if(error)throw error;state.user=name;await loadRoom(data[0].room_id,data[0].room_code);toast('Joined room successfully.')}catch(e){toast(e.message||'Could not join room');console.error(e)}}
async function changeRoomAi(mode){try{const c=getRoomClient();const settings={...activeRoom.settings,aiMode:mode};const {error}=await c.rpc('cm_update_room_settings',{p_room_id:activeRoom.id,p_settings:settings});if(error)throw error;activeRoom.settings=settings;render()}catch(e){toast(e.message)}}
async function startOnlineRoom(){
 const previousState=JSON.parse(JSON.stringify(state));
 try{
  if(!activeRoom)throw new Error('Room connection missing. Refresh the lobby and try again.');
  const c=getRoomClient();const {data:{user}}=await c.auth.getUser();
  const hostPlayer=(activeRoom.players||[]).find(p=>p.user_id===user?.id&&(p.is_host||activeRoom.isHost)) || (activeRoom.isHost?(activeRoom.players||[]).find(p=>p.is_host):null);
  if(!activeRoom.isHost&&!hostPlayer)throw new Error('Host identity confirm nahi hui. Host account se room refresh karke try karo.');
  if(activeRoom.players.length<2)throw new Error('At least 2 friends are required.');
  if(!hostPlayer?.team_id)throw new Error('Host franchise nahi mil rahi. Lobby refresh karke try karo.');
  // A room start must create a real auction state, not merely change the DB room status.
  state={...state,user:hostPlayer.display_name||state.user,team:hostPlayer.team_id,mode:'friends',retention:'none',retained:[],purse:120,squads:{},screen:'auction',stage:'setup',season:2025,matchNo:0,points:{},lastMatch:null,isPaused:false,auctionWasRunning:false};
  TEAMS.forEach(t=>state.squads[t.id]=[]);
  activeRoom.status='auction';
  startAuction();
  state.screen='auction';state.stage='auction';state.isPaused=false;
  const initialSnapshot={game:JSON.parse(JSON.stringify(state)),phase:'auction',aiMode:activeRoom.settings.aiMode,roomPlayers:activeRoom.players.map(p=>({userId:p.user_id,teamId:p.team_id,displayName:p.display_name})),savedAt:new Date().toISOString()};
  const {error}=await c.rpc('cm_start_room',{p_room_id:activeRoom.id,p_initial_state:initialSnapshot});
  if(error)throw error;
  await publishRoomState(false);
  showScreen('auction');
  toast('Auction started. Friends room is live.');
 }catch(e){
  state=previousState;
  if(activeRoom)activeRoom.status='waiting';
  render();
  console.error('Start friends auction failed',e);
  toast(e.message||'Auction start nahi ho paya');
 }
}
function copyRoomCode(){if(activeRoom?.code)navigator.clipboard?.writeText(activeRoom.code).then(()=>toast('Room code copied')).catch(()=>toast('Room code: '+activeRoom.code))}
async function leaveRoomView(){if(roomChannel){await getRoomClient().removeChannel(roomChannel);roomChannel=null;}activeRoom=null;roomMatchResponses=[];showScreen('friends')}

function newCareer() {
    if (state.team && !confirm('Start a new career? Your current career will be overwritten in this browser.'))
        return;
    state = {
        screen: 'setup',
        auctionPanel: null,
        user: state.user,
        team: null,
        mode: 'ai',
        retention: 'retain',
        retained: [],
        purse: 120,
        players: [],
        current: 0,
        bid: 0,
        highBidder: null,
        log: [],
        squads: {},
        sold: [],
        unsold: [],
        stage: 'setup',
        season: 2025,
        matchNo: 0,
        points: {},
        lastMatch: null,
        isPaused: false,
        speed: 1,
        timeLeft: 5
    };
    render()
}
function setup() {
    return `<div class="section-head"><div><div class="eyebrow">NEW CAREER · STEP 01</div><h2>Select your franchise</h2><p class="muted">Choose the team you want to lead for the season.</p></div><button class="ghost" onclick="showScreen('home')">← Back</button></div><div class="team-grid">${TEAMS.map(teamCard).join('')}</div><div class="panel"><h3>Game mode</h3><div class="form-row"><label class="option"><input type="radio" name="mode" value="ai" checked onchange="state.mode='ai'"> Play against AI</label><label class="option"><input type="radio" name="mode" value="friends" onchange="state.mode='friends'"> Friends (local prototype)</label></div><h3 style="margin-top:23px">Auction format</h3><div class="form-row"><label class="option"><input type="radio" name="ret" value="retain" checked onchange="state.retention='retain'"> Retention auction</label><label class="option"><input type="radio" name="ret" value="none" onchange="state.retention='none'"> No retention</label></div><div class="actions"><button class="primary" onclick="beginSetup()" ${!state.team ? 'disabled' : ''}>Continue to Retention →</button></div></div>`
}
function selectTeam(id) {
    state.team = id;
    render()
}
function beginSetup() {
    if (!state.team)
        return;
    clearAuctionTimer();
    state.purse = 120;
    state.retained = [];
    state.squads = {};
    TEAMS.forEach(t => state.squads[t.id] = []);
    state.stage = 'setup';
    if (state.retention === 'retain') {
        state.screen = 'retention';
        render()
    } else {
        startAuction();
        render();
        scheduleAuctionResponse()
    }
}
const PRE_AUCTION_ROSTERS = {
    MI: ["Jasprit Bumrah", "Suryakumar Yadav", "Hardik Pandya", "Rohit Sharma", "Tilak Varma", "Dewald Brevis", "Ishan Kishan", "Tim David", "Harvik Desai", "Arjun Tendulkar", "Shams Mulani", "Nehal Wadhera", "Kumar Kartikeya", "Piyush Chawla", "Akash Madhwal", "Luke Wood", "Romario Shepherd", "Gerald Coetzee", "Shreyas Gopal", "Nuwan Thushara", "Naman Dhir", "Anshul Kamboj", "Mohammad Nabi", "Shivalik Sharma", "Kwena Maphaka"],
    CSK: ["Ruturaj Gaikwad", "Matheesha Pathirana", "Shivam Dube", "Ravindra Jadeja", "MS Dhoni", "Moeen Ali", "Deepak Chahar", "Tushar Deshpande", "Rajvardhan Hangargekar", "Ajay Mandal", "Mukesh Choudhary", "Ajinkya Rahane", "Shaik Rasheed", "Mitchell Santner", "Simarjeet Singh", "Nishant Sindhu", "Prashant Solanki", "Maheesh Theekshana", "Rachin Ravindra", "Shardul Thakur", "Daryl Mitchell", "Sameer Rizvi", "Mustafizur Rahman", "Richard Gleeson", "Avanish Rao Aravelly", "Devon Conway"],
    RCB: ["Virat Kohli", "Rajat Patidar", "Yash Dayal", "Faf du Plessis", "Glenn Maxwell", "Anuj Rawat", "Suyash Prabhudessai", "Will Jacks", "Mahipal Lomror", "Karn Sharma", "Manoj Bhandage", "Mayank Dagar", "Vijaykumar Vyshak", "Akash Deep", "Mohammed Siraj", "Reece Topley", "Himanshu Sharma", "Rajan Kumar", "Cameron Green", "Alzarri Joseph", "Tom Curran", "Lockie Ferguson", "Swapnil Singh", "Saurav Chauhan"],
    DC: ["Axar Patel", "Kuldeep Yadav", "Tristan Stubbs", "Abhishek Porel", "Rishabh Pant", "Pravin Dubey", "David Warner", "Vicky Ostwal", "Prithvi Shaw", "Anrich Nortje", "Jake Fraser-McGurk", "Lalit Yadav", "Khaleel Ahmed", "Mitchell Marsh", "Ishant Sharma", "Yash Dhull", "Mukesh Kumar", "Ricky Bhui", "Kumar Kushagra", "Gulbadin Naib", "Rasikh Dar", "Jhye Richardson", "Sumit Kumar", "Shai Hope", "Swastik Chhikara", "Lizaad Williams", "Harry Brook", "Lungi Ngidi"],
    KKR: ["Rinku Singh", "Varun Chakaravarthy", "Sunil Narine", "Andre Russell", "Harshit Rana", "Ramandeep Singh", "Shreyas Iyer", "Nitish Rana", "Rahmanullah Gurbaz", "Phil Salt", "Suyash Sharma", "Anukul Roy", "Venkatesh Iyer", "Vaibhav Arora", "KS Bharat", "Chetan Sakariya", "Mitchell Starc", "Angkrish Raghuvanshi", "Sherfane Rutherford", "Manish Pandey", "Allah Ghazanfar", "Dushmantha Chameera", "Sakib Hussain", "Jason Roy", "Gus Atkinson", "Mujeeb Ur Rahman"],
    LSG: ["Nicholas Pooran", "Ravi Bishnoi", "Mayank Yadav", "Mohsin Khan", "Ayush Badoni", "KL Rahul", "Quinton de Kock", "Kyle Mayers", "Marcus Stoinis", "Deepak Hooda", "Devdutt Padikkal", "Naveen-ul-Haq", "Krunal Pandya", "Yudhvir Singh", "Prerak Mankad", "Yash Thakur", "Amit Mishra", "Shamar Joseph", "K Gowtham", "Arshin Kulkarni", "M Siddharth", "Ashton Turner", "Matt Henry", "Mohd Arshad Khan", "Mark Wood", "David Willey", "Shivam Mavi"],
    SRH: ["Pat Cummins", "Abhishek Sharma", "Nitish Kumar Reddy", "Heinrich Klaasen", "Travis Head", "Abdul Samad", "Aiden Markram", "Marco Jansen", "Rahul Tripathi", "Washington Sundar", "Glenn Phillips", "Sanvir Singh", "Bhuvneshwar Kumar", "Mayank Agarwal", "T Natarajan", "Anmolpreet Singh", "Mayank Markande", "Upendra Singh Yadav", "Umran Malik", "Fazalhaq Farooqi", "Shahbaz Ahmed", "Vijayakanth Viyaskanth", "Jaydev Unadkat", "Akash Singh", "Jhathavedh Subramanyan", "Wanindu Hasaranga"],
    GT: ["Rashid Khan", "Shubman Gill", "Sai Sudharsan", "Rahul Tewatia", "Shahrukh Khan", "David Miller", "Matthew Wade", "Wriddhiman Saha", "Kane Williamson", "Abhinav Manohar", "Darshan Nalkande", "Vijay Shankar", "Jayant Yadav", "Noor Ahmad", "Sai Kishore", "Joshua Little", "Mohit Sharma", "Azmatullah Omarzai", "Umesh Yadav", "Gurnoor Brar", "Kartik Tyagi", "Manav Suthar", "Spencer Johnson", "Sandeep Warrier", "BR Sharath", "Mohammed Shami", "Robin Minz", "Sushant Mishra"],
    PBKS: ["Shashank Singh", "Prabhsimran Singh", "Arshdeep Singh", "Matthew Short", "Jitesh Sharma", "Sikandar Raza", "Rishi Dhawan", "Liam Livingstone", "Atharva Taide", "Nathan Ellis", "Sam Curran", "Kagiso Rabada", "Harpreet Brar", "Rahul Chahar", "Harpreet Bhatia", "Vidwath Kaverappa", "Shivam Singh", "Harshal Patel", "Chris Woakes", "Ashutosh Sharma", "Vishwanath Pratap Singh", "Tanay Thyagarajann", "Prince Choudhary", "Rilee Rossouw"],
    RR: ["Sanju Samson", "Yashasvi Jaiswal", "Riyan Parag", "Dhruv Jurel", "Shimron Hetmyer", "Sandeep Sharma", "Jos Buttler", "Donovan Ferreira", "Kunal Rathore", "Ravichandran Ashwin", "Kuldeep Sen", "Navdeep Saini", "Trent Boult", "Yuzvendra Chahal", "Avesh Khan", "Rovman Powell", "Shubham Dubey", "Tom Kohler-Cadmore", "Abid Mushtaq", "Nandre Burger", "Tanush Kotian", "Keshav Maharaj", "Prasidh Krishna", "Adam Zampa"]
};
const OFFICIAL_RETENTIONS = {
    MI: ["Jasprit Bumrah", "Suryakumar Yadav", "Hardik Pandya", "Rohit Sharma", "Tilak Varma"],
    CSK: ["Ruturaj Gaikwad", "Matheesha Pathirana", "Shivam Dube", "Ravindra Jadeja", "MS Dhoni"],
    RCB: ["Virat Kohli", "Rajat Patidar", "Yash Dayal"],
    DC: ["Axar Patel", "Kuldeep Yadav", "Tristan Stubbs", "Abhishek Porel"],
    KKR: ["Rinku Singh", "Varun Chakaravarthy", "Sunil Narine", "Andre Russell", "Harshit Rana", "Ramandeep Singh"],
    LSG: ["Nicholas Pooran", "Ravi Bishnoi", "Mayank Yadav", "Mohsin Khan", "Ayush Badoni"],
    SRH: ["Pat Cummins", "Abhishek Sharma", "Nitish Kumar Reddy", "Heinrich Klaasen", "Travis Head"],
    GT: ["Rashid Khan", "Shubman Gill", "Sai Sudharsan", "Rahul Tewatia", "Shahrukh Khan"],
    PBKS: ["Shashank Singh", "Prabhsimran Singh"],
    RR: ["Sanju Samson", "Yashasvi Jaiswal", "Riyan Parag", "Dhruv Jurel", "Shimron Hetmyer", "Sandeep Sharma"]
};
const CAPPED_RETENTION_COSTS = [18, 14, 11, 18, 14];
const UNCAPPED_RETENTION_COST = 4;
// IPL 2025 official uncapped retained-player status (Indian players only).
// Data corrections: Naman Dhir is uncapped; Mohammad Nabi is an overseas all-rounder.
const UNCAPPED_2025 = new Set(['MS Dhoni', 'Abhishek Porel', 'Shahrukh Khan', 'Rahul Tewatia', 'Harshit Rana', 'Ramandeep Singh', 'Ayush Badoni', 'Mayank Yadav', 'Mohsin Khan', 'Nitish Kumar Reddy', 'Shashank Singh', 'Prabhsimran Singh', 'Riyan Parag', 'Dhruv Jurel', 'Sandeep Sharma', 'Naman Dhir']);
// Nationality and role metadata for the 2025 retention pool. Ratings/skills are
// gameplay attributes (not official real-world statistics).
const OVERSEAS_2025 = new Set(['Dewald Brevis', 'Tim David', 'Luke Wood', 'Gerald Coetzee', 'Nuwan Thushara', 'Kwena Maphaka', 'Mohammad Nabi', 'Matheesha Pathirana', 'Moeen Ali', 'Mitchell Santner', 'Rachin Ravindra', 'Mustafizur Rahman', 'Richard Gleeson', 'Devon Conway', 'Faf du Plessis', 'Will Jacks', 'Cameron Green', 'Alzarri Joseph', 'Tom Curran', 'Lockie Ferguson', 'Reece Topley', 'Tristan Stubbs', 'David Warner', 'Anrich Nortje', 'Jake Fraser-McGurk', 'Mitchell Marsh', 'Gulbadin Naib', 'Jhye Richardson', 'Shai Hope', 'Lizaad Williams', 'Harry Brook', 'Lungi Ngidi', 'Sunil Narine', 'Andre Russell', 'Rahmanullah Gurbaz', 'Phil Salt', 'Mitchell Starc', 'Sherfane Rutherford', 'Dushmantha Chameera', 'Jason Roy', 'Gus Atkinson', 'Mujeeb Ur Rahman', 'Nicholas Pooran', 'Quinton de Kock', 'Kyle Mayers', 'Marcus Stoinis', 'Naveen-ul-Haq', 'Shamar Joseph', 'Ashton Turner', 'Matt Henry', 'Mark Wood', 'David Willey', 'Pat Cummins', 'Heinrich Klaasen', 'Travis Head', 'Aiden Markram', 'Marco Jansen', 'Glenn Phillips', 'Fazalhaq Farooqi', 'Vijayakanth Viyaskanth', 'Wanindu Hasaranga', 'Rashid Khan', 'David Miller', 'Matthew Wade', 'Kane Williamson', 'Noor Ahmad', 'Joshua Little', 'Azmatullah Omarzai', 'Spencer Johnson', 'Matthew Short', 'Sikandar Raza', 'Nathan Ellis', 'Liam Livingstone', 'Sam Curran', 'Kagiso Rabada', 'Chris Woakes', 'Rilee Rossouw', 'Shimron Hetmyer', 'Jos Buttler', 'Donovan Ferreira', 'Tom Kohler-Cadmore', 'Nandre Burger', 'Keshav Maharaj', 'Adam Zampa']);
const ROLE_GROUPS = {
    'WK-Batter': new Set(['Sanju Samson', 'Dhruv Jurel', 'Ishan Kishan', 'KL Rahul', 'Jos Buttler', 'Nicholas Pooran', 'Quinton de Kock', 'Rahmanullah Gurbaz', 'Phil Salt', 'Anuj Rawat', 'Abhishek Porel', 'Jitesh Sharma', 'Wriddhiman Saha', 'Matthew Wade', 'Upendra Singh Yadav', 'Kumar Kushagra', 'Shai Hope', 'Devon Conway']),
    'All-rounder': new Set(['Riyan Parag', 'Mohammad Nabi', 'Shams Mulani', 'Romario Shepherd', 'Hardik Pandya', 'Shivam Dube', 'Ravindra Jadeja', 'Moeen Ali', 'Rachin Ravindra', 'Daryl Mitchell', 'Liam Livingstone', 'Marcus Stoinis', 'Glenn Maxwell', 'Ravichandran Ashwin', 'Washington Sundar', 'Nitish Kumar Reddy', 'Rahul Tewatia', 'Shahrukh Khan', 'Sam Curran', 'Sikandar Raza', 'Marco Jansen', 'Abhishek Sharma', 'Krunal Pandya', 'Axar Patel', 'Venkatesh Iyer', 'Andre Russell', 'Sunil Narine', 'Cameron Green', 'Will Jacks', 'Mitchell Marsh', 'Gulbadin Naib', 'Vijay Shankar', 'Jason Holder']),
    'Batter': new Set(),
    'Bowler': new Set(['Jasprit Bumrah', 'Matheesha Pathirana', 'Jasprit Bumrah', 'Sandeep Sharma', 'Yuzvendra Chahal', 'Trent Boult', 'Kagiso Rabada', 'Mitchell Starc', 'Mohammed Shami', 'Arshdeep Singh', 'Bhuvneshwar Kumar', 'Deepak Chahar', 'Harshal Patel', 'Jofra Archer', 'Avesh Khan', 'Kuldeep Yadav', 'Rashid Khan', 'Ravi Bishnoi', 'Mayank Yadav', 'Mohsin Khan', 'T Natarajan', 'Varun Chakaravarthy', 'Harshit Rana', 'Vaibhav Arora', 'Anrich Nortje', 'Khaleel Ahmed', 'Ishant Sharma', 'Mustafizur Rahman', 'Noor Ahmad', 'Mohit Sharma', 'Nathan Ellis', 'Harpreet Brar', 'Rahul Chahar', 'Prasidh Krishna', 'Nandre Burger', 'Adam Zampa'])
};
// Explicit role corrections for the full 2024 franchise-roster retention lists.
// Roles describe cricket specialism; gameplay skills/ratings remain fictional balance values.
const ROLE_FIXES = {
    'WK-Batter': ['Harvik Desai', 'Ishan Kishan', 'Anuj Rawat', 'Abhishek Porel', 'Rishabh Pant', 'Kumar Kushagra', 'Shai Hope', 'Rahmanullah Gurbaz', 'Phil Salt', 'KS Bharat', 'Nicholas Pooran', 'Quinton de Kock', 'KL Rahul', 'Upendra Singh Yadav', 'Heinrich Klaasen', 'Glenn Phillips', 'Wriddhiman Saha', 'Matthew Wade', 'BR Sharath', 'Robin Minz', 'Jitesh Sharma', 'Prabhsimran Singh', 'Sanju Samson', 'Dhruv Jurel', 'Donovan Ferreira', 'Kunal Rathore', 'Avanish Rao Aravelly', 'Devon Conway'],
    'All-rounder': ['Shams Mulani', 'Romario Shepherd', 'Hardik Pandya', 'Shivam Dube', 'Ravindra Jadeja', 'Moeen Ali', 'Rajvardhan Hangargekar', 'Ajay Mandal', 'Nishant Sindhu', 'Rachin Ravindra', 'Shardul Thakur', 'Daryl Mitchell', 'Sameer Rizvi', 'Glenn Maxwell', 'Will Jacks', 'Mahipal Lomror', 'Manoj Bhandage', 'Mayank Dagar', 'Cameron Green', 'Swapnil Singh', 'Axar Patel', 'Lalit Yadav', 'Mitchell Marsh', 'Gulbadin Naib', 'Sumit Kumar', 'Sunil Narine', 'Andre Russell', 'Ramandeep Singh', 'Nitish Rana', 'Anukul Roy', 'Venkatesh Iyer', 'Angkrish Raghuvanshi', 'Sherfane Rutherford', 'Nicholas Pooran', 'Kyle Mayers', 'Marcus Stoinis', 'Deepak Hooda', 'Krunal Pandya', 'Yudhvir Singh', 'Prerak Mankad', 'K Gowtham', 'Arshin Kulkarni', 'Abhishek Sharma', 'Nitish Kumar Reddy', 'Abdul Samad', 'Aiden Markram', 'Marco Jansen', 'Washington Sundar', 'Sanvir Singh', 'Shahbaz Ahmed', 'Shubman Gill', 'Rahul Tewatia', 'Shahrukh Khan', 'Vijay Shankar', 'Azmatullah Omarzai', 'Sikandar Raza', 'Rishi Dhawan', 'Liam Livingstone', 'Sam Curran', 'Harpreet Brar', 'Ashutosh Sharma', 'Riyan Parag', 'Shimron Hetmyer', 'Rovman Powell', 'Tanush Kotian', 'Jason Holder'],
    'Bowler': ['Jasprit Bumrah', 'Arjun Tendulkar', 'Kumar Kartikeya', 'Piyush Chawla', 'Akash Madhwal', 'Luke Wood', 'Gerald Coetzee', 'Shreyas Gopal', 'Nuwan Thushara', 'Anshul Kamboj', 'Mohammad Nabi', 'Kwena Maphaka', 'Matheesha Pathirana', 'Deepak Chahar', 'Tushar Deshpande', 'Mukesh Choudhary', 'Simarjeet Singh', 'Prashant Solanki', 'Maheesh Theekshana', 'Mustafizur Rahman', 'Richard Gleeson', 'Virat Kohli', 'Yash Dayal', 'Karn Sharma', 'Vijaykumar Vyshak', 'Akash Deep', 'Mohammed Siraj', 'Reece Topley', 'Himanshu Sharma', 'Rajan Kumar', 'Alzarri Joseph', 'Tom Curran', 'Lockie Ferguson', 'Kuldeep Yadav', 'Pravin Dubey', 'Vicky Ostwal', 'Anrich Nortje', 'Khaleel Ahmed', 'Ishant Sharma', 'Mukesh Kumar', 'Rasikh Dar', 'Jhye Richardson', 'Lizaad Williams', 'Lungi Ngidi', 'Varun Chakaravarthy', 'Harshit Rana', 'Suyash Sharma', 'Vaibhav Arora', 'Chetan Sakariya', 'Allah Ghazanfar', 'Dushmantha Chameera', 'Sakib Hussain', 'Mujeeb Ur Rahman', 'Ravi Bishnoi', 'Mayank Yadav', 'Mohsin Khan', 'Naveen-ul-Haq', 'Yash Thakur', 'Amit Mishra', 'Shamar Joseph', 'M Siddharth', 'Matt Henry', 'Mohd Arshad Khan', 'Mark Wood', 'David Willey', 'Shivam Mavi', 'Pat Cummins', 'Bhuvneshwar Kumar', 'T Natarajan', 'Mayank Markande', 'Umran Malik', 'Fazalhaq Farooqi', 'Vijayakanth Viyaskanth', 'Jaydev Unadkat', 'Akash Singh', 'Jhathavedh Subramanyan', 'Wanindu Hasaranga', 'Rashid Khan', 'Noor Ahmad', 'Sai Kishore', 'Joshua Little', 'Mohit Sharma', 'Umesh Yadav', 'Kartik Tyagi', 'Manav Suthar', 'Spencer Johnson', 'Sandeep Warrier', 'Mohammed Shami', 'Nathan Ellis', 'Kagiso Rabada', 'Rahul Chahar', 'Harshal Patel', 'Chris Woakes', 'Kuldeep Sen', 'Navdeep Saini', 'Trent Boult', 'Yuzvendra Chahal', 'Avesh Khan', 'Nandre Burger', 'Keshav Maharaj', 'Adam Zampa', 'Sandeep Sharma', 'Ravichandran Ashwin']
};
for (const [role,names] of Object.entries(ROLE_FIXES))
    for (const name of names)
        ROLE_GROUPS[role].add(name);
// Explicit specialist-batter classification; do not infer these as all-rounders from batting ability.
for (const name of ['Suryakumar Yadav', 'Rohit Sharma', 'Tilak Varma', 'Nehal Wadhera', 'Naman Dhir', 'Dewald Brevis', 'Tim David', 'Shivalik Sharma', 'Ruturaj Gaikwad', 'Ajinkya Rahane', 'Shaik Rasheed', 'Sameer Rizvi', 'Virat Kohli', 'Rajat Patidar', 'Faf du Plessis', 'Suyash Prabhudessai', 'Saurav Chauhan', 'David Warner', 'Jake Fraser-McGurk', 'Prithvi Shaw', 'Yash Dhull', 'Ricky Bhui', 'Shreyas Iyer', 'Nitish Rana', 'Manish Pandey', 'Jason Roy', 'Sherfane Rutherford', 'Devdutt Padikkal', 'Ashton Turner', 'Abhinav Manohar', 'David Miller', 'Kane Williamson', 'Mayank Agarwal', 'Anmolpreet Singh', 'Rahul Tripathi', 'Atharva Taide', 'Harpreet Bhatia', 'Shivam Singh', 'Rilee Rossouw', 'Shubham Dubey', 'Rinku Singh', 'Abdul Samad', 'Sai Sudharsan', 'Yashasvi Jaiswal', 'Harry Brook', 'Travis Head', 'Tristan Stubbs', 'Gus Atkinson', 'Matthew Short', 'Will Jacks', 'Prerak Mankad', 'Abhinav Manohar', 'Manish Pandey', 'Saurav Chauhan'])
    ROLE_GROUPS['Batter'].add(name);
// Indian uncapped classification under the IPL 2025 five-year rule; overseas players are capped for retention purposes.
for (const name of ['Harvik Desai', 'Arjun Tendulkar', 'Shams Mulani', 'Nehal Wadhera', 'Kumar Kartikeya', 'Akash Madhwal', 'Shreyas Gopal', 'Naman Dhir', 'Anshul Kamboj', 'Shivalik Sharma', 'Piyush Chawla', 'Rajvardhan Hangargekar', 'Ajay Mandal', 'Mukesh Choudhary', 'Shaik Rasheed', 'Simarjeet Singh', 'Nishant Sindhu', 'Prashant Solanki', 'Sameer Rizvi', 'Avanish Rao Aravelly', 'Suyash Prabhudessai', 'Mahipal Lomror', 'Manoj Bhandage', 'Mayank Dagar', 'Vijaykumar Vyshak', 'Himanshu Sharma', 'Rajan Kumar', 'Swapnil Singh', 'Pravin Dubey', 'Vicky Ostwal', 'Yash Dhull', 'Ricky Bhui', 'Rasikh Dar', 'Sumit Kumar', 'Swastik Chhikara', 'Suyash Sharma', 'Anukul Roy', 'Vaibhav Arora', 'Angkrish Raghuvanshi', 'Sakib Hussain', 'Arshin Kulkarni', 'Yudhvir Singh', 'Prerak Mankad', 'K Gowtham', 'Mohd Arshad Khan', 'Shivam Mavi', 'Sanvir Singh', 'Anmolpreet Singh', 'Upendra Singh Yadav', 'Akash Singh', 'Jhathavedh Subramanyan', 'Darshan Nalkande', 'Gurnoor Brar', 'Manav Suthar', 'Sandeep Warrier', 'BR Sharath', 'Robin Minz', 'Sushant Mishra', 'Atharva Taide', 'Vidwath Kaverappa', 'Shivam Singh', 'Ashutosh Sharma', 'Vishwanath Pratap Singh', 'Tanay Thyagarajann', 'Prince Choudhary', 'Kunal Rathore', 'Shubham Dubey', 'Abid Mushtaq', 'Tanush Kotian', 'Riyan Parag', 'Dhruv Jurel', 'Sandeep Sharma', 'Mayank Yadav', 'Mohsin Khan', 'Nitish Kumar Reddy', 'Abhishek Porel', 'Shashank Singh', 'Prabhsimran Singh', 'Rahul Tewatia', 'Shahrukh Khan', 'Harshit Rana', 'Ramandeep Singh', 'Ayush Badoni', 'MS Dhoni', 'Naman Dhir'])
    UNCAPPED_2025.add(name);
function playerProfile(name) {
    const known = PLAYERS.find(p => p.name === name);
    const nation = known?.nation || (OVERSEAS_2025.has(name) ? 'Overseas' : 'India');
    const role = known?.role || (ROLE_GROUPS['WK-Batter'].has(name) ? 'WK-Batter' : ROLE_GROUPS['All-rounder'].has(name) ? 'All-rounder' : ROLE_GROUPS.Bowler.has(name) ? 'Bowler' : 'Batter');
    const capped = nation === 'Overseas' ? true : !UNCAPPED_2025.has(name) && (known ? known.capped : true);
    const skills = known?.skills || (role === 'WK-Batter' ? ['Wicketkeeper', 'Top-order batter'] : role === 'All-rounder' ? ['Batting all-rounder', 'Part-time bowling'] : role === 'Bowler' ? ['Wicket taker', 'Bowling control'] : ['Top-order batting', 'Strike rotation']);
    const overall = known?.overall ?? (role === 'Bowler' ? 80 : role === 'All-rounder' ? 81 : role === 'WK-Batter' ? 82 : 79);
    return {
        ...(known || {}),
        name,
        nation,
        role,
        overall,
        skills,
        capped
    };
}
function retentionType(name) {
    return playerProfile(name).capped ? 'capped' : 'uncapped';
}

function retentionType(name) {
    const p = PLAYERS.find(x => x.name === name);
    if (UNCAPPED_2025.has(name))
        return 'uncapped';
    if (p && p.capped === false && p.nation === 'India')
        return 'uncapped';
    return 'capped';
    // Overseas players are capped for IPL retention purposes.
}
function retention() {
    let list = PRE_AUCTION_ROSTERS[state.team] || [];
    return `<div class="section-head"><div><div class="eyebrow">NEW CAREER · STEP 02</div><h2>2025 Mega Auction Retention</h2><p class="muted">${teamName(state.team)} · 2024 squad selection</p></div><button class="ghost" onclick="showScreen('setup')">← Back</button></div>
 <div class="warning">Official 2025 structure: up to 6 total retained players, maximum 5 capped and maximum 2 uncapped Indian players. Capped retention slabs are ₹18Cr, ₹14Cr, ₹11Cr, ₹18Cr and ₹14Cr; each uncapped retention costs ₹4Cr.</div>
 <div class="stat-grid"><div class="stat"><strong>₹120 Cr</strong><span>Starting purse</span></div><div class="stat"><strong id="retain-count">0 / 6</strong><span>Selected players</span></div><div class="stat"><strong id="retain-cost">₹0.00 Cr</strong><span>Retention deduction</span></div><div class="stat"><strong id="retain-left">₹120.00 Cr</strong><span>Remaining purse</span></div></div>
 <div class="panel"><div class="section-head"><h3>Choose your retained players</h3><span class="pill">${list.length} squad players</span></div><div class="form-row" style="margin-bottom:12px"><button class="ghost small" onclick="selectOfficialRetention()">Use actual 2025 team retentions</button><button class="ghost small" onclick="clearRetention()">Clear selection</button></div><div class="player-list">${list.map(n => {
        let type = retentionType(n);
        let p = PLAYERS.find(x => x.name === n);
        return `<label class="player-row"><span><strong>${n}</strong><small>${playerProfile(n).role} · ${playerProfile(n).nation} · ${type === 'uncapped' ? 'Uncapped' : 'Capped'} · ${OFFICIAL_RETENTIONS[state.team].includes(n) ? 'Official 2025 retained' : '2024 squad member'}</small></span><input type="checkbox" class="retain-check" value="${n}" data-type="${type}" onchange="updateRetainPreview()"></label>`
    }
    ).join('')}</div>
 <p class="muted small-text">Selection is limited to 6 total, 5 capped and 2 uncapped. The first capped slots deduct ₹18Cr, ₹14Cr, ₹11Cr, ₹18Cr and ₹14Cr; uncapped players deduct ₹4Cr each. RTM cards and the full historical player register will be added in the auction-rules pass.</p><div class="actions"><button class="primary" onclick="confirmRetention()">Confirm retention & enter auction →</button><button class="secondary" onclick="releaseEveryone()">Release everyone</button></div></div>`;
}
function selectedRetainers() {
    return [...document.querySelectorAll('.retain-check:checked')].map(x => ({
        name: x.value,
        type: x.dataset.type
    }))
}
function retentionCost(chosen) {
    let capped = 0;
    return chosen.reduce( (sum, x) => {
        if (x.type === 'uncapped')
            return sum + UNCAPPED_RETENTION_COST;
        let cost = CAPPED_RETENTION_COSTS[capped] ?? CAPPED_RETENTION_COSTS[4];
        capped++;
        return sum + cost
    }
    , 0)
}
function updateRetainPreview() {
    let chosen = selectedRetainers()
      , capped = chosen.filter(x => x.type === 'capped').length
      , uncapped = chosen.length - capped
      , cost = retentionCost(chosen);
    let count = $('#retain-count');
    if (count)
        count.textContent = chosen.length + ' / 6';
    let c = $('#retain-cost');
    if (c)
        c.textContent = money(cost);
    let l = $('#retain-left');
    if (l)
        l.textContent = money(120 - cost);
    document.querySelectorAll('.retain-check').forEach(x => {
        let checked = x.checked;
        let type = x.dataset.type;
        let disable = !checked && (chosen.length >= 6 || (type === 'capped' && capped >= 5) || (type === 'uncapped' && uncapped >= 2));
        x.disabled = disable
    }
    )
}
function selectOfficialRetention() {
    let set = OFFICIAL_RETENTIONS[state.team] || [];
    document.querySelectorAll('.retain-check').forEach(x => x.checked = set.includes(x.value));
    updateRetainPreview()
}
function clearRetention() {
    document.querySelectorAll('.retain-check').forEach(x => x.checked = false);
    updateRetainPreview()
}
function releaseEveryone() {
    state.retained = [];
    state.purse = 120;
    state.squads[state.team] = [];
    startAuction();
    render();
    scheduleAuctionResponse()
}
function confirmRetention() {
    let chosen = selectedRetainers()
      , capped = chosen.filter(x => x.type === 'capped').length
      , uncapped = chosen.length - capped;
    if (chosen.length > 6 || capped > 5 || uncapped > 2) {
        toast('Retention limit exceeded: max 6 total, 5 capped, 2 uncapped');
        return
    }
    let cost = retentionCost(chosen);
    if (cost > 120) {
        toast('Not enough purse');
        return
    }
    state.retained = chosen.map(x => x.name);
    state.purse = 120 - cost;
    let capIndex = 0;
    state.squads[state.team] = chosen.map(x => {
        let n = x.name
          , p = playerProfile(n)
          , price = x.type === 'uncapped' ? 4 : CAPPED_RETENTION_COSTS[Math.min(capIndex++, 4)];
        return {
            ...p,
            cost: price,
            capped: x.type === 'capped'
        }
    }
    );
    startAuction();
    render();
    scheduleAuctionResponse()
}
function originalTeamFor(playerName) {
    return TEAMS.find(t => (PRE_AUCTION_ROSTERS[t.id] || []).includes(playerName))?.id || null;
}
function rtmAllowance(retainedCount) {
    return Math.min(2, Math.max(0, 6 - retainedCount));
}
function startAuction() {
    const humanTeams = activeRoom && activeRoom.status === 'auction' ? roomHumanTeamIds() : new Set([state.team].filter(Boolean));
    const aiRetained = state.retention === 'none' ? [] : TEAMS.filter(t => t.id !== state.team && !humanTeams.has(t.id)).flatMap(t => OFFICIAL_RETENTIONS[t.id] || []);
    const eligiblePlayers = PLAYERS.filter(p => !state.retained.includes(p.name) && !aiRetained.includes(p.name)).map(p => ({...p,status:'available'}));
    const setBuckets = new Map();
    eligiblePlayers.forEach(p=>{ if(!setBuckets.has(p.auctionSet)) setBuckets.set(p.auctionSet,[]); setBuckets.get(p.auctionSet).push(p); });
    state.players = [...setBuckets.keys()].sort((a,b)=>a-b).flatMap(setNo=>{
      const bucket=setBuckets.get(setNo);
      for(let i=bucket.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bucket[i],bucket[j]]=[bucket[j],bucket[i]];}
      return bucket;
    });
    state.current = 0;
    state.aiAuctionCompleted = false;
    state.auctionPanel = null;
    state.selectedAuctionSet = null;
    state.rtmRemaining = rtmAllowance((state.retained || []).length);
    state.rtmUsed = [];
    state.bid = 0;
    state.highBidder = null;
    state.log = [];
    state.sold = [];
    state.unsold = [];
    state.aiPurses = {};
    state.aiBidCounts = {};
    state.roundAI = 0;
    TEAMS.filter(t => t.id !== state.team).forEach(t => {
        if (humanTeams.has(t.id)) { state.squads[t.id] = []; state.aiPurses[t.id] = 120; return; }
        let retained = state.retention === 'none' ? [] : (OFFICIAL_RETENTIONS[t.id] || []);
        let costs = retained.map( (n, i) => {
            let kind = retentionType(n);
            if (kind === 'uncapped')
                return 4;
            let cappedIndex = retained.slice(0, i + 1).filter(x => retentionType(x) === 'capped').length - 1;
            return CAPPED_RETENTION_COSTS[Math.min(cappedIndex, 4)] || 14
        }
        );
        state.squads[t.id] = retained.map( (n, i) => {
            let p = playerProfile(n);
            return {
                ...p,
                cost: costs[i]
            }
        }
        );
        let spend = state.retention === 'none' ? 0 : (({
            MI: 75,
            CSK: 65,
            RCB: 37,
            DC: 47,
            KKR: 69,
            LSG: 51,
            SRH: 75,
            GT: 51,
            PBKS: 9.5,
            RR: 79
        })[t.id] || 0);
        state.aiPurses[t.id] = 120 - spend;
    }
    );
    state.stage = 'auction';
    state.screen = 'auction';
    state.isPaused = false;
    state.speed = state.speed || 1;
    state.timeLeft = 12;
    saveGame();
}
function currentPlayer() {
    return state.players[state.current]
}
function teamName(id) {
    return TEAMS.find(t => t.id === id)?.name || id
}
function showRivalTeam(id){ state.rivalViewTeam=id; state.auctionPanel='franchises'; saveGame(); render(); }
function openAuctionPanel(panel){ state.auctionPanel=panel; render(); }
function closeAuctionPanel(){ state.auctionPanel=null; render(); }
function selectAuctionSet(n){state.selectedAuctionSet=Number(n);render();}
function auctionInfoModal(){
 if(!state.auctionPanel) return '';
 if(state.auctionPanel==='franchises'){
  const teams=TEAMS;
  const selected=TEAMS.find(t=>t.id===state.rivalViewTeam)||TEAMS.find(t=>t.id===state.team);
  const squad=selected?(state.squads[selected.id]||[]):[];
  const purse=selected.id===state.team?state.purse:Math.max(0,120-squad.reduce((n,x)=>n+Number(x.cost||0),0));
  return `<div class="auction-info-shade" onclick="if(event.target===this)closeAuctionPanel()"><section class="auction-info-modal"><header><div><span class="eyebrow">FRANCHISE DIRECTORY</span><h2>All 10 IPL franchises</h2><p>Select a team to inspect its purse, squad and auction purchases.</p></div><button class="ghost" onclick="closeAuctionPanel()">✕</button></header><div class="franchise-modal-layout"><nav class="franchise-team-grid">${teams.map(t=>{const sq=state.squads[t.id]||[];const pur=t.id===state.team?state.purse:Math.max(0,120-sq.reduce((n,x)=>n+Number(x.cost||0),0));return `<button class="franchise-team-tile ${selected?.id===t.id?'active':''}" onclick="showRivalTeam('${t.id}')"><b>${t.name}</b><span>${sq.length}/25 players · ${money(pur)} left</span>${t.id===state.team?'<small>YOUR FRANCHISE</small>':''}</button>`}).join('')}</nav><article class="franchise-detail"><span class="eyebrow">SELECTED FRANCHISE</span><h3>${selected?.name||'Choose a team'}</h3><div class="franchise-summary"><div><span class="eyebrow">PURSE LEFT</span><strong>${money(purse)}</strong></div><div><span class="eyebrow">SQUAD SIZE</span><strong>${squad.length}/25</strong></div><div><span class="eyebrow">OVERSEAS</span><strong>${squad.filter(x=>x.nation==='Overseas').length}/8</strong></div></div><div class="franchise-player-list">${squad.length?squad.map(x=>`<div class="franchise-player-row"><span><b>${x.name}</b><small>${x.role||'Player'} · ${x.nation||'India'}</small></span><strong>${money(x.cost||0)}</strong></div>`).join(''):'<p class="muted">No players purchased yet.</p>'}</div></article></div></section></div>`;
 }
 const allPlayers=state.players||[];
 const sets=[...new Set(allPlayers.map(x=>x.auctionSet))].sort((a,b)=>a-b);
 const p=currentPlayer(); const currentSet=p?.auctionSet;
 const selectedSet=state.selectedAuctionSet||currentSet||sets[0];
 const setPlayers=allPlayers.filter(x=>x.auctionSet===selectedSet);
 const soldForSet=setPlayers.map(x=>state.sold.find(y=>y.name===x.name)).filter(Boolean);
 const unsoldForSet=setPlayers.filter(x=>state.unsold.some(y=>y.name===x.name));
 const remainingForSet=setPlayers.filter(x=>!soldForSet.some(y=>y.name===x.name)&&!unsoldForSet.some(y=>y.name===x.name));
 const setCode=setPlayers[0]?.setCode||'';
 const statusLabel=x=>{const sold=state.sold.find(y=>y.name===x.name);if(sold)return `SOLD · ${teamName(sold.soldTo)} · ${money(sold.cost || 0)}`;if(state.unsold.some(y=>y.name===x.name))return 'UNSOLD';return 'REMAINING';};
 return `<div class="auction-info-shade" onclick="if(event.target===this)closeAuctionPanel()"><section class="auction-info-modal"><header><div><span class="eyebrow">OFFICIAL AUCTION REGISTER</span><h2>Auction sets</h2><p>Set select karo: har player ka current status aur sold hone par team bhi dikhegi.</p></div><button class="ghost" onclick="closeAuctionPanel()">✕</button></header><div class="set-modal-current"><div><span class="eyebrow">NOW ON THE BLOCK</span><h3>Set ${currentSet||'—'} · ${p?.setCode||'—'}</h3><b>${allPlayers.slice(state.current||0).filter(x=>x.auctionSet===currentSet).length} players remaining</b></div><div><span class="eyebrow">COMING UP NEXT</span>${(()=>{const n=allPlayers.slice(state.current||0).find(x=>x.auctionSet!==currentSet);return n?`<h3>Set ${n.auctionSet} · ${n.setCode||''}</h3><b>${n.name} · ${n.role}</b>`:'<h3>Final set</h3>'})()}</div></div><div class="set-inspection-layout"><div class="set-modal-grid">${sets.map(n=>{const list=allPlayers.filter(x=>x.auctionSet===n);const left=list.filter(x=>!state.sold.some(y=>y.name===x.name)&&!state.unsold.some(y=>y.name===x.name)).length;const first=list[0];return `<button class="set-modal-card ${n===selectedSet?'active':''}" onclick="selectAuctionSet(${n})"><div><b>Set ${n} · ${first?.setCode||''}</b><span>${left} remaining / ${list.length} total</span><small>${list.filter(x=>state.sold.some(y=>y.name===x.name)).length} sold · ${list.filter(x=>state.unsold.some(y=>y.name===x.name)).length} unsold</small></div></button>`}).join('')}</div><div class="set-player-preview"><h3>Set ${selectedSet} · ${setCode} — Player status</h3><div class="set-player-status-list">${setPlayers.map(x=>`<div class="set-player-status-row"><span><b>${x.name}</b><small>${x.role} · ${x.nation} · Base ${money(x.base)}</small></span><strong class="${statusLabel(x).startsWith('SOLD')?'sold-status':statusLabel(x)==='UNSOLD'?'unsold-status':''}">${statusLabel(x)}</strong></div>`).join('')||'<p>No players in this set.</p>'}</div><div class="actions"><button class="primary" onclick="jumpAuctionSet(${selectedSet});state.auctionPanel='sets';state.selectedAuctionSet=${selectedSet};render()" ${remainingForSet.length?'':'disabled'}>Go to this set</button></div></div></div></section></div>`;
}
function auction() {
    let p = currentPlayer();
    if (!p)
        return `<div class="panel center"><h2>Auction complete!</h2><p class="muted">Your squad is ready for management.</p><button class="primary" onclick="showScreen('squad')">Manage my team →</button></div>`;
    let mine = state.squads[state.team] || []
      , overseas = mine.filter(x => x.nation === 'Overseas').length;
    let slots = Math.max(0, 25 - mine.length)
      , canBid = mine.length < 25 && (p.nation !== 'Overseas' || overseas < 8) && state.purse >= nextBidAmount(state.bid || p.base);
    let last = state.log[state.log.length - 1];
    return `<div class="auction-v51"><div class="section-head auction-heading"><div><div class="eyebrow">IPL 2025 MEGA AUCTION · LIVE EVENT</div><h2>Auction Arena</h2><p class="auction-subline">Set ${p.auctionSet || '—'} · ${p.setCode || ''} · ${state.sold.length} sold · ${state.unsold.length} unsold</p><div class="auction-progress"><span style="width:${Math.min(100,((state.current+1)/Math.max(1,state.players.length))*100)}%"></span></div></div><div class="auction-lot-chip"><strong>${state.current + 1} / ${state.players.length}</strong><span>PLAYER ON THE BLOCK</span></div><button class="ghost" onclick="showScreen('home')">Exit to menu</button></div>
 <div class="auction-metrics"><div class="auction-metric"><span>Your purse</span><strong>${money(state.purse)}</strong></div><div class="auction-metric"><span>Squad size</span><strong>${mine.length}/25</strong></div><div class="auction-metric"><span>Overseas</span><strong>${overseas}/8</strong></div><div class="auction-metric"><span>Squad slots</span><strong>${slots}</strong></div><div class="auction-metric"><span>RTM cards</span><strong>${state.rtmRemaining || 0}</strong></div></div>
 <div class="auction-toolbar"><div class="toolbar-status"><span class="status-dot ${state.isPaused ? 'paused' : ''}"></span><strong>${state.isPaused ? 'AUCTION PAUSED' : 'AUCTION LIVE'}</strong><span class="small-text">· ${state.speed || 1}x speed</span></div><div class="form-row"><button class="secondary small" onclick="togglePause()">${activeRoom?(activeRoom.isHost?(state.isPaused?'▶ Resume All':'Ⅱ Pause All'):(state.isPaused?'↗ Request Resume':'Host Controls Pause')):(state.isPaused?'▶ Resume':'Ⅱ Pause')}</button><button class="ghost small" onclick="setAuctionSpeed()">Speed: ${state.speed || 1}x</button><button class="ghost small" onclick="showScreen('squad')">My Squad</button><button class="secondary small" onclick="openAuctionPanel('franchises')">🏟 Franchise Desk</button><button class="secondary small" onclick="openAuctionPanel('sets')">📋 Auction Sets</button><button class="ai-takeover small" onclick="aiTakeoverAuction()" ${state.aiAuctionCompleted && state.current >= (state.players||[]).length ? 'disabled' : ''}>🤖 AI take over remaining auction</button></div></div>
 ${activeRoom&&activeRoom.isHost&&roomResumeRequests.length?`<div class="panel room-admin-queue"><h3>Resume requests (${roomResumeRequests.length})</h3>${roomResumeRequests.map(r=>`<div class="log-row"><span>${esc(r.display_name||'Friend')} wants to resume</span><span><button class="primary small" onclick="hostResolveResumeRequest('${r.request_id}',true)">Accept</button> <button class="ghost small" onclick="hostResolveResumeRequest('${r.request_id}',false)">Decline</button></span></div>`).join('')}</div>`:''}
 ${activeRoom&&activeRoom.isHost&&roomBidRequests.length?`<div class="panel room-admin-queue"><h3>Friend bid requests (${roomBidRequests.length})</h3>${roomBidRequests.map(r=>`<div class="log-row"><span><b>${esc(r.display_name||'Friend')}</b> · ${esc(r.player_name)} · ${money(r.amount)}</span><span><button class="primary small" onclick="hostResolveBidRequest(roomBidRequests.find(x=>x.request_id==='${r.request_id}'),true)">Accept bid</button> <button class="ghost small" onclick="hostResolveBidRequest(roomBidRequests.find(x=>x.request_id==='${r.request_id}'),false)">Reject</button></span></div>`).join('')}</div>`:''}
 <div class="auction-layout"><div class="player-stage"><div class="eyebrow">CURRENT PLAYER · ${p.nation.toUpperCase()}</div><div class="player-avatar">${initials(p.name)}</div><div class="player-role">${p.role} · ${p.nation}</div><h2>${p.name}</h2><div class="price" id="live-bid-amount">${money(state.bid || p.base)}</div><div class="small-text">Base price ${money(p.base)} · Overall ${p.overall}/100</div><div class="form-row" style="justify-content:center;margin-top:12px">${p.skills.map(x => `<span class="pill">${x}</span>`).join('')}</div>
 <div class="small-text" style="margin:10px 0">Official list no. ${p.srNo || '—'} · Reserve price ₹${p.reservePriceLakh || Math.round(p.base*100)} lakh · ${p.capped ? 'Capped' : 'Uncapped/Associate'}</div><div class="bid-actions"><button class="secondary" onclick="passPlayer()" ${state.isPaused ? 'disabled' : ''}>Pass</button><button class="primary" onclick="userBid()" ${!canBid || state.isPaused || state.highBidder === state.team ? 'disabled' : ''}>＋ BID ${money(nextBidAmount(state.bid || p.base))}</button></div><div class="small-text" style="margin-top:15px">AI franchises bid automatically according to squad needs, player value and remaining purse.</div></div>
 <div class="side-panel"><div class="panel" style="margin:0"><div class="section-head"><h3>Live bidding</h3><span class="pill ${state.highBidder === state.team ? 'green' : ''}">${state.highBidder ? teamName(state.highBidder) : 'No bidder yet'}</span></div><div class="price">${money(state.bid || p.base)}</div><div class="small-text">${state.highBidder ? 'Highest bidder: ' + teamName(state.highBidder) : 'Opening / base price'}</div><div class="bid-clock"><strong id="bid-countdown">${state.isPaused ? 'PAUSED' : (state.timeLeft ?? 5) + 's'}</strong><span>${state.isPaused ? 'TIMER STOPPED' : 'TIME LEFT'}</span></div><div class="small-text" id="last-bid-line">${last ? 'Last bid: ' + last.team + ' · ' + money(last.amount) : 'No bid placed yet'}</div><div class="actions">${isFriendsAuction()?'':`<button class="primary" style="width:100%" onclick="hammerDown()" ${state.isPaused ? 'disabled' : ''}>🔨 Hammer Down</button>`}${originalTeamFor(p.name) === state.team && state.highBidder && state.highBidder !== state.team && (state.rtmRemaining || 0) > 0 ? `<button class="secondary" style="width:100%;margin-top:8px" onclick="useRTM()" ${state.isPaused || state.purse < state.bid ? 'disabled' : ''}>Use RTM · Match ${money(state.bid)}</button><div class="small-text">You released this player before the auction. RTM cards left: ${state.rtmRemaining}</div>` : ''}</div></div>
 <div class="panel" style="margin:0"><div class="section-head"><h3>Bid history</h3><span class="pill">${state.log.length} bids</span></div><div class="bid-log">${state.log.length ? state.log.slice().reverse().map(x => `<div class="log-row"><span>${x.team}</span><strong>${money(x.amount)}</strong></div>`).join('') : '<p class="muted small-text">No bids yet.</p>'}</div></div>
 <div class="panel" style="margin:0"><div class="section-head"><h3>My squad tracker</h3><span class="pill">${mine.length}/25</span></div><div class="log-row"><span>Overseas slots</span><strong>${overseas}/8</strong></div><div class="log-row"><span>Minimum squad target</span><strong>${Math.max(0, 18 - mine.length)} to go</strong></div><div class="log-row"><span>Available purse</span><strong>${money(state.purse)}</strong></div><div class="actions"><button class="ghost small" onclick="showScreen('squad')">View full squad</button><button class="ghost small" onclick="skipLot()" ${state.isPaused ? 'disabled' : ''}>Skip lot</button><button class="ai-takeover small" onclick="aiTakeoverAuction()" ${state.aiAuctionCompleted && state.current >= (state.players||[]).length ? 'disabled' : ''}>🤖 Let AI finish auction</button><button class="ghost small" onclick="finishAuction()">End auction</button></div><p class="small-text">Your team ready? Hand over the remaining lots to AI. It will complete your squad and rival squads using role needs, overseas limits and remaining purse.</p></div></div></div></div>${auctionInfoModal()}</div>`;
}
function resolveSkippedLotsForRivals(players){
 for(const p of players){
  if(!p||state.sold.some(x=>x.name===p.name)||state.unsold.some(x=>x.name===p.name))continue;
  const humanTeams=isFriendsAuction()?roomHumanTeamIds():new Set([state.team]);
  const buyers=TEAMS.filter(t=>!humanTeams.has(t.id)).map(t=>{
   const squad=state.squads[t.id]||[], purse=Number(state.aiPurses?.[t.id]||0);
   const overseas=squad.filter(x=>x.nation==='Overseas').length;
   const roleKey=p.role.includes('WK')?'WK':p.role.includes('All-rounder')?'All-rounder':p.role.includes('Bowler')?'Bowler':'Batter';
   const roleCount=squad.filter(x=>x.role.includes(roleKey)).length;
   const price=Math.min(purse,Math.max(p.base||.2,Math.round(((p.overall||65)/100*8)*100)/100));
   const valid=squad.length<25&&(p.nation!=='Overseas'||overseas<8)&&purse>=price&&price>0;
   return {t,squad,purse,price,valid,score:(roleCount<2?25:roleCount<4?12:0)+(p.overall||60)*.25+Math.random()*8};
  }).filter(x=>x.valid).sort((a,b)=>b.score-a.score);
  if(buyers.length&&Math.random()<.78){
   const buyer=buyers[0];buyer.squad.push({...p,cost:buyer.price});state.squads[buyer.t.id]=buyer.squad;
   state.aiPurses[buyer.t.id]=Math.max(0,buyer.purse-buyer.price);
   state.sold.push({...p,cost:buyer.price,soldTo:buyer.t.id,via:'Skipped set simulation'});p.status='sold';
  }else{p.status='unsold';state.unsold.push(p);}
 }
}
function skipCurrentAuctionSet(){
 const p=currentPlayer();if(!p||state.isPaused)return;const set=p.auctionSet;const next=(state.players||[]).findIndex((x,i)=>i>state.current&&x.auctionSet!==set);
 if(next<0){toast('No later auction set remains');return;}if(!confirm(`Skip remaining players in Set ${set}? Rival teams will auto-resolve these players. Your team will NOT buy anyone.`))return;
 clearAuctionTimer();resolveSkippedLotsForRivals((state.players||[]).slice(state.current,next));state.current=next;state.bid=0;state.highBidder=null;state.log=[];state.roundAI=0;state.timeLeft=5;saveGame();render();scheduleAuctionResponse();
}
function jumpAuctionSet(value){
 const n=Number(value);if(!n)return;const idx=(state.players||[]).findIndex((p,i)=>i>=state.current&&p.auctionSet===n);if(idx<0){toast('This set is not in the remaining auction queue');return;}
 if(!confirm(`Jump to Set ${n}? All earlier lots will be instantly resolved among rival teams or marked unsold. Your team will NOT buy anyone.`))return;
 clearAuctionTimer();resolveSkippedLotsForRivals((state.players||[]).slice(state.current,idx));state.current=idx;state.bid=0;state.highBidder=null;state.log=[];state.roundAI=0;state.timeLeft=5;saveGame();render();scheduleAuctionResponse();
}
function jumpAuctionPlayer(q){
 const term=(q||'').trim().toLowerCase();if(term.length<2)return;const idx=(state.players||[]).findIndex((p,i)=>i>=state.current&&p.name.toLowerCase().includes(term));
 if(idx<0){toast('Player not found in remaining auction lots');return;}const p=state.players[idx];if(!confirm(`Jump to ${p.name} in Set ${p.auctionSet}? Earlier players will be skipped, not sold.`))return;
 clearAuctionTimer();state.current=idx;state.bid=0;state.highBidder=null;state.log=[];state.roundAI=0;state.timeLeft=5;saveGame();render();scheduleAuctionResponse();
}
function initials(n) {
    return n.split(' ').map(x => x[0]).slice(0, 2).join('')
}
let auctionTimer = null
  , auctionClock = null
  , aiTurnTimer = null;
function clearAuctionTimer() {
    if (auctionTimer) {
        clearTimeout(auctionTimer);
        auctionTimer = null
    }
    if (auctionClock) {
        clearInterval(auctionClock);
        auctionClock = null
    }
    if (aiTurnTimer) {
        clearTimeout(aiTurnTimer);
        aiTurnTimer = null
    }
}
function refreshBidClock() {
    let el = document.getElementById('bid-countdown');
    if (el)
        el.textContent = state.isPaused ? 'PAUSED' : (state.timeLeft ?? 5) + 's';
    let line = document.getElementById('last-bid-line');
    if (line) {
        let last = state.log[state.log.length - 1];
        line.textContent = last ? `Last bid: ${last.team} · ${money(last.amount)}` : 'No bid placed yet'
    }
    let amount = document.getElementById('live-bid-amount');
    if (amount) {
        let p = currentPlayer();
        amount.textContent = money(state.bid || p?.base || 0)
    }
}
function startBidClock() {
    if (state.isPaused || auctionClock)
        return;
    auctionClock = setInterval( () => {
        if (state.isPaused)
            return;
        state.timeLeft = Math.max(0, (state.timeLeft ?? 5) - 1);
        refreshBidClock();
        if (state.timeLeft <= 0) {
            clearAuctionTimer();
            closeBid(true)
        }
    }
    , Math.max(200, 1000 / (state.speed || 1)));
}
function resetBidClock() {
    if (state.isPaused)
        return;
    if (auctionClock) {
        clearInterval(auctionClock);
        auctionClock = null
    }
    state.timeLeft = 12;
    startBidClock();
    saveGame()
}
async function userBid() {
    let p = currentPlayer();
    if (!p || state.isPaused || state.highBidder === state.team)
        return;
    let mine = state.squads[state.team] || []
      , overseas = mine.filter(x => x.nation === 'Overseas').length;
    if (mine.length >= 25 || (p.nation === 'Overseas' && overseas >= 8)) {
        toast('Squad limit reached for this player');
        return
    }
    let next = nextBidAmount(state.bid || p.base);
    if(activeRoom && !activeRoom.isHost){
        if(roomBidPending){toast('Aapki bid request host ke paas pending hai');return;}
        try{roomBidPending=true;const {error}=await getRoomClient().rpc('cm_submit_room_bid_request',{p_room_id:activeRoom.id,p_amount:next,p_player_name:p.name});if(error)throw error;toast('Bid request host ko bhej di gayi');}catch(e){toast(e.message||'Bid request nahi bhej paye');}finally{roomBidPending=false;}return;
    }
    let ownPurse=Number(state.purse||0);
    if (next > ownPurse) {
        toast('Not enough purse');
        return
    }
    state.bid = next;
    state.highBidder = state.team;
    state.roundAI = 0;
    state.log.push({
        team: teamName(state.team),
        amount: next
    });
    saveGame();
    render();
    resetBidClock();
    scheduleAuctionResponse()
}
function nextBidAmount(current) {
    let v = current * 100
      , step = v < 100 ? 5 : v < 200 ? 10 : v < 500 ? 20 : 25;
    return Math.round(v + step) / 100
}
function aiRoleKey(p) {
    const role = String(p?.role || '').toLowerCase();
    if (role.includes('wk')) return 'WK';
    if (role.includes('all-round')) return 'All-rounder';
    if (role.includes('bowl')) return 'Bowler';
    return 'Batter';
}
function aiSquadRoleCount(squad, role) {
    return (squad || []).filter(x => aiRoleKey(x) === role).length;
}
function aiTeamNeeds(tid, p) {
    const squad = state.squads?.[tid] || [];
    const role = aiRoleKey(p);
    const roleCount = aiSquadRoleCount(squad, role);
    const wkCount = aiSquadRoleCount(squad, 'WK');
    const overseas = squad.filter(x => x.nation === 'Overseas').length;
    const squadDeficit = Math.max(0, 18 - squad.length);
    const roleTargets = { 'WK': 2, 'Bowler': 6, 'Batter': 6, 'All-rounder': 4 };
    const roleDeficit = Math.max(0, (roleTargets[role] || 4) - roleCount);
    const keeperBonus = p.role?.includes('WK') && wkCount === 0 ? 0.18 : 0;
    return { squad, role, roleCount, wkCount, overseas, squadDeficit, roleDeficit, keeperBonus };
}
function aiAvailablePurse(tid) {
    return tid === state.team ? Number(state.purse || 0) : Number(state.aiPurses?.[tid] || 0);
}
function aiMinimumReserve(tid, p) {
    const n = aiTeamNeeds(tid, p);
    const gap = Math.max(0, 18 - n.squad.length);
    const purse = aiAvailablePurse(tid);
    // Reserve a realistic low-to-mid auction average per remaining squad slot.
    // The previous ₹6.2 Cr/slot reserve blocked AI from competing for marquee players.
    return Math.min(purse * 0.58, gap * 2.65);
}
function aiMarketValue(p){
    const n=String(p?.name||'').toLowerCase();
    const known={
      'rishabh pant':28,'shreyas iyer':27,'venkatesh iyer':24,'arshdeep singh':20,
      'yuzvendra chahal':19,'jos buttler':17,'kl rahul':16,'mitchell starc':15,
      'kagiso rabada':14,'mohammed siraj':13,'mohammad siraj':13,'mohammad shami':12,
      'trent boult':12,'jofra archer':12,'rashid khan':18,'sunil narine':14,
      'andre russell':16,'liam livingstone':13,'david miller':11,'ravi ashwin':10,
      'ravichandran ashwin':10,'phil salt':12,'rachin ravindra':11,'nitish rana':10,
      'isha kishan':16,'ishan kishan':16,'t natrajan':10,'harshal patel':12
    };
    if(known[n])return known[n];
    const rating=Number(p?.overall||60),base=Number(p?.base||.2);
    if(rating>=85)return Math.max(12,base+12);
    if(rating>=82)return Math.max(9,base+9);
    if(rating>=78)return Math.max(6,base+6);
    if(rating>=75)return Math.max(3.5,base+3.5);
    if(rating>=70)return Math.max(1.5,base+1.5);
    return Math.max(base,base+(rating-60)*.12);
}
function aiPlayerTier(p) {
    const r = Number(p?.overall || 60);
    return r >= 85 ? 'Elite' : r >= 82 ? 'Star' : r >= 76 ? 'Quality' : r >= 68 ? 'Useful' : 'Development';
}
function aiSquadPlan(tid, p) {
    const n = aiTeamNeeds(tid, p);
    const squad = n.squad;
    const roleTargets = { WK: 2, Batter: 6, Bowler: 6, 'All-rounder': 4 };
    const roleTarget = roleTargets[n.role] || 4;
    const roleGap = Math.max(0, roleTarget - n.roleCount);
    const wkUrgency = p.role?.includes('WK') && n.wkCount === 0 ? 1 : 0;
    const squadGap = Math.max(0, 18 - squad.length);
    const slots = Math.max(0, 25 - squad.length);
    const purse = aiAvailablePurse(tid);
    const overseasSlots = p.nation === 'Overseas' ? Math.max(0, 8 - n.overseas) : 8;
    const reserve = aiMinimumReserve(tid, p);
    const roleScore = roleGap * 11 + wkUrgency * 24;
    const quality = Math.max(0, Number(p.overall || 60) - 60);
    const scarcity = ({WK:11, Bowler:7, Batter:3, 'All-rounder':8})[n.role] || 0;
    const urgency = squadGap ? 26 + squadGap * 1.8 : 0;
    const balancePenalty = Math.max(0, n.roleCount - roleTarget) * 9;
    return { ...n, roleTarget, roleGap, wkUrgency, squadGap, slots, overseasSlots, purse, reserve, roleScore, quality, scarcity, urgency, balancePenalty };
}
function aiAuctionFitScore(tid,p,plan){
    const role=plan.role;
    const overall=Number(p?.overall||60);
    const batting=Number(p?.batting||p?.battingRating||p?.bat||overall);
    const bowling=Number(p?.bowling||p?.bowlingRating||p?.bowl||overall);
    const fielding=Number(p?.fielding||p?.fieldingRating||overall);
    let skillFit=0;
    if(role==='Batter') skillFit=Math.max(0,batting-65)*.22;
    else if(role==='Bowler') skillFit=Math.max(0,bowling-65)*.22;
    else if(role==='All-rounder') skillFit=(Math.max(0,batting-65)+Math.max(0,bowling-65))*.13;
    else if(role==='WK') skillFit=Math.max(0,batting-62)*.17+Math.max(0,fielding-65)*.08;
    const needFit=Math.min(30,plan.roleGap*5.2+plan.squadGap*1.05+plan.wkUrgency*13);
    const qualityFit=Math.max(0,overall-65)*.28;
    const overseasPenalty=p?.nation==='Overseas'&&plan.overseasSlots<=2?5:0;
    const depthPenalty=Math.max(0,plan.roleCount-plan.roleTarget)*3.5;
    return Math.max(0,needFit+qualityFit+skillFit+plan.scarcity*.35-overseasPenalty-depthPenalty);
}
function aiAuctionBidScore(tid,p,plan){
    const purse=plan.purse;
    const fit=aiAuctionFitScore(tid,p,plan);
    const purseHealth=purse/120;
    const squadUrgency=plan.squadGap>0?Math.min(24,plan.squadGap*1.7):0;
    const roleUrgency=Math.min(24,plan.roleGap*4.5)+plan.wkUrgency*12;
    const value=Number(p?.overall||60);
    const premiumPlayer=value>=85?10:value>=80?6:value>=75?3:0;
    return fit+squadUrgency+roleUrgency+premiumPlayer+purseHealth*8-plan.balancePenalty*.55;
}
function aiMaxWillingness(tid, p) {
    const plan = aiSquadPlan(tid, p);
    const base = Number(p.base || .2);
    if (plan.squad.length >= 25 || plan.overseasSlots === 0 || plan.purse < base) return 0;
    const market=aiMarketValue(p);
    const fit=aiAuctionFitScore(tid,p,plan);
    const needFactor=plan.roleGap>0||plan.squadGap>0?1:0.68;
    const strategicCeiling=market*(0.72+Math.min(.28,fit/100))*needFactor;
    const spendable=Math.max(base,plan.purse-plan.reserve);
    return Math.max(0,Math.round(Math.min(spendable,market,strategicCeiling)*100)/100);
}
function aiBid() {
    const p=currentPlayer();
    if(!p||state.isPaused)return false;
    const next=state.bid?nextBidAmount(state.bid):Number(p.base||.2);
    const humanTeams=isFriendsAuction()?roomHumanTeamIds():new Set([state.team]);
    const candidates=TEAMS.filter(t=>t.id!==state.team&&!humanTeams.has(t.id)&&state.highBidder!==t.id).map(t=>{
        const plan=aiSquadPlan(t.id,p),maxBid=aiMaxWillingness(t.id,p);
        if(plan.squad.length>=25||maxBid<next||plan.purse<next||plan.overseasSlots===0)return null;
        const strategic=aiAuctionBidScore(t.id,p,plan);
        const purseRatio=plan.purse/120;
        const pressure=Math.max(0,(next-Number(p.base||.2))/Math.max(.1,maxBid-Number(p.base||.2)));
        const score=strategic+Math.min(12,purseRatio*10)-pressure*7+Math.random()*2.2;
        return {t,plan,maxBid,score,strategic};
    }).filter(Boolean).sort((a,b)=>b.score-a.score);
    if(!candidates.length)return false;
    // Strongest-fit franchises are much more likely to contest premium and scarce players.
    const shortlist=candidates.slice(0,Math.min(3,candidates.length));
    const weighted=shortlist.map((c,i)=>({...c,weight:Math.max(1,(shortlist.length-i)*2+c.plan.roleGap*1.4+c.plan.squadGap*.22+c.strategic*.08)}));
    const total=weighted.reduce((n,x)=>n+x.weight,0);
    let draw=Math.random()*total,chosen=weighted[0];
    for(const option of weighted){draw-=option.weight;if(draw<=0){chosen=option;break;}}
    const tier=aiPlayerTier(p);
    const marquee=aiMarketValue(p)>=14;
    const needBoost=Math.min(.20,chosen.plan.roleGap*.03+chosen.plan.squadGap*.009);
    const chance=Math.min(.88,(marquee?.78:tier==='Elite'?.72:tier==='Star'?.64:tier==='Quality'?.50:.22)+needBoost);
    // AI franchises bid selectively; interested teams can enter later rather than all reacting every time.
    // Under intense bidding, AI may stop only when its own calculated value ceiling is reached.
    if(Math.random()>chance)return false;
    state.bid=next;
    state.highBidder=chosen.t.id;
    state.log.push({team:teamName(chosen.t.id),amount:next});
    state.roundAI=(state.roundAI||0)+1;
    return true;
}
function scheduleAuctionResponse() {
    if (!currentPlayer() || state.isPaused)
        return;
    if (!auctionClock)
        startBidClock();
    if (aiTurnTimer)
        clearTimeout(aiTurnTimer);
    aiTurnTimer = setTimeout( () => {
        aiTurnTimer = null;
        if (state.isPaused)
            return;
        let didBid = (state.roundAI || 0) < 8 ? aiBid() : false;
        if (didBid) {
            saveGame();
            render();
            resetBidClock();
            scheduleAuctionResponse()
        }
    }
    , Math.max(350, 900 / (state.speed || 1)))
}
function useRTM() {
    const p = currentPlayer();
    const originalTeam = p ? originalTeamFor(p.name) : null;
    if (!p || state.isPaused || originalTeam !== state.team || !state.highBidder || state.highBidder === state.team) return;
    if ((state.rtmRemaining || 0) < 1) { toast('No RTM cards left'); return; }
    if (state.purse < state.bid) { toast('Not enough purse to match this bid'); return; }
    if (!confirm(`Use RTM to bring ${p.name} back to ${teamName(state.team)} for ${money(state.bid)}?`)) return;
    clearAuctionTimer();
    const player = { ...p, cost: state.bid };
    state.squads[state.team] = state.squads[state.team] || [];
    state.squads[state.team].push(player);
    state.purse -= state.bid;
    state.rtmRemaining -= 1;
    state.rtmUsed = state.rtmUsed || [];
    state.rtmUsed.push(p.name);
    state.sold.push({ ...player, soldTo: state.team, via: 'RTM' });
    toast(`${p.name} returned via RTM`);
    nextLot();
}
function hammerDown() {
    if (state.isPaused) {
        toast('Resume auction before hammering');
        return
    }
    let p = currentPlayer();
    if (!p)
        return;
    if (!confirm(state.highBidder ? `Sell ${p.name} to ${teamName(state.highBidder)} for ${money(state.bid)}?` : `No bids received. Mark ${p.name} unsold?`))
        return;
    closeBid(false)
}
function closeBid(fromTimer=false) {
    let p = currentPlayer();
    if (!p || state.isPaused && !fromTimer)
        return;
    clearAuctionTimer();
    if (state.highBidder) {
        let id = state.highBidder
          , player = {
            ...p,
            cost: state.bid
        };
        state.squads[id] = state.squads[id] || [];
        state.squads[id].push(player);
        if (id === state.team)
            state.purse = Math.max(0, state.purse - state.bid);
        else
            state.aiPurses[id] = Math.max(0, (state.aiPurses[id] || 0) - state.bid);
        state.sold.push({
            ...player,
            soldTo: id
        });
        toast(`${p.name} sold to ${teamName(id)} for ${money(state.bid)}`)
    } else {
        p.status = 'unsold';
        state.unsold.push(p);
        toast(`${p.name} unsold`)
    }
    nextLot()
}
function passPlayer() {
    if (state.isPaused) return;
    if (state.highBidder === state.team) { toast('You are currently highest bidder. Use Hammer Down to confirm your purchase.'); return; }
    clearAuctionTimer();
    // Passing ends the user's participation in this lot; AI franchises finish bidding immediately.
    let rounds=0, didBid=true;
    while(didBid && rounds<30){ didBid=aiBid(); rounds++; }
    const p=currentPlayer();
    const outcome=state.highBidder ? `${p.name} sold to ${teamName(state.highBidder)} for ${money(state.bid)}` : `${p.name} went unsold`;
    closeBid(true);
    toast(outcome);
}
async function togglePause() {
    if(activeRoom){
      if(activeRoom.isHost){await hostSetRoomPause(!roomControl.is_paused);return;}
      if(roomControl.is_paused){await requestRoomResume();return;}
      toast('Pause sirf host kar sakta hai. Resume request bhej sakte ho jab auction paused ho.');return;
    }
    if (!state.isPaused) {
        state.isPaused = true; clearAuctionTimer(); clearTimeout(auctionIdleTimer); saveGame(); render(); toast('Auction paused. Timer and AI are stopped.');
    } else {
        state.isPaused = false; saveGame(); render(); startBidClock(); scheduleAuctionResponse(); resetAuctionIdleTimer(); toast('Auction resumed.');
    }
}
function setAuctionSpeed() {
    state.speed = (state.speed || 1) === 1 ? 2 : 1;
    saveGame();
    render();
    if (!state.isPaused) {
        clearAuctionTimer();
        startBidClock();
        scheduleAuctionResponse()
    }
    toast(`Auction speed ${state.speed}x`)
}
function skipLot() {
    if (state.isPaused)
        return;
    let p = currentPlayer();
    if (!p)
        return;
    clearAuctionTimer();
    p.status = 'unsold';
    state.unsold.push(p);
    nextLot()
}
function completeAIAuctions() {
    // Run a compact auction simulation for every remaining/unsold lot. Each franchise
    // has its own squad plan, price ceiling, purse reserve and overseas/roster limits.
    const soldNames = new Set((state.sold || []).map(x => x.name));
    const retainedNames = new Set(state.retained || []);
    const candidates = [...(state.unsold || []), ...(state.players || []).slice(state.current || 0)]
        .filter(p => p && !soldNames.has(p.name) && !retainedNames.has(p.name));
    const unique = [...new Map(candidates.map(p => [p.name, p])).values()];
    // Keep the official set order, but randomise the player order within each set.
    const bySet = new Map();
    unique.forEach(p => { const k = p.auctionSet || 999; if (!bySet.has(k)) bySet.set(k, []); bySet.get(k).push(p); });
    const ordered = [...bySet.keys()].sort((a,b)=>a-b).flatMap(k => bySet.get(k).sort(()=>Math.random()-.5));
    const unsoldMap = new Map((state.unsold || []).map(p => [p.name, p]));
    for (const p of ordered) {
        const base = Number(p.base || .2);
        const humanTeams=isFriendsAuction()?roomHumanTeamIds():new Set([state.team]);
        const bidders = TEAMS.filter(t=>!humanTeams.has(t.id)).map(t => {
            const cap = aiMaxWillingness(t.id, p);
            const plan = aiSquadPlan(t.id, p);
            if (cap < base || plan.purse < base || plan.squad.length >= 25 || plan.overseasSlots === 0) return null;
            const purseFlex = Math.min(8, Math.max(0, (plan.purse - plan.reserve) / 12));
            const score = aiAuctionBidScore(t.id,p,plan) + purseFlex + Math.random() * 2;
            return { t, cap, plan, score };
        }).filter(Boolean).sort((a,b)=>b.score-a.score);
        if (!bidders.length) {
            if (!unsoldMap.has(p.name)) unsoldMap.set(p.name, {...p, status:'unsold'});
            continue;
        }
        const winner = bidders[0];
        const rivalCap = bidders[1]?.cap || base;
        // Winner pays just above the next strongest valuation, bounded by its own ceiling.
        const competitiveStep = bidders.length > 2 ? .30 : bidders.length > 1 ? .20 : .05;
        const desired = Math.max(base, Math.min(winner.cap, rivalCap + competitiveStep));
        const price = Math.min(winner.plan.purse, Math.round(desired * 100) / 100);
        const player = {...p, cost:price, status:'sold'};
        state.squads[winner.t.id] = state.squads[winner.t.id] || [];
        state.squads[winner.t.id].push(player);
        if (winner.t.id === state.team) state.purse = Math.max(0, winner.plan.purse - price);
        else state.aiPurses[winner.t.id] = Math.max(0, winner.plan.purse - price);
        state.sold.push({...player, soldTo:winner.t.id, via:'AI auction'});
        unsoldMap.delete(p.name);
    }
    // Any unsold high-rated player gets one final value-based pass if a legal team can afford base price.
    const stillUnsold = [...unsoldMap.values()].filter(p => !state.sold.some(x => x.name === p.name));
    stillUnsold.sort((a,b)=>(Number(b.overall||60)-Number(a.overall||60)));
    for (const p of stillUnsold) {
        if (Number(p.overall||0) < 76) continue;
        const options = TEAMS.map(t => ({t, plan:aiSquadPlan(t.id,p)})).filter(x => x.plan.squad.length < 25 && x.plan.overseasSlots > 0 && x.plan.purse >= Number(p.base||.2))
          .sort((a,b)=>(b.plan.squadGap*10+b.plan.roleGap*5+b.plan.quality)-(a.plan.squadGap*10+a.plan.roleGap*5+a.plan.quality));
        if (!options.length) continue;
        const {t,plan}=options[0], price=Number(p.base||.2);
        const player={...p,cost:price,status:'sold'};
        state.squads[t.id]=state.squads[t.id]||[]; state.squads[t.id].push(player);
        if(t.id===state.team) state.purse=Math.max(0,plan.purse-price); else state.aiPurses[t.id]=Math.max(0,plan.purse-price);
        state.sold.push({...player,soldTo:t.id,via:'AI value signing'}); unsoldMap.delete(p.name);
    }
    state.unsold = [...unsoldMap.values()].filter(p => !state.sold.some(x => x.name === p.name));
    state.current = (state.players || []).length;
    state.bid = 0;
    state.highBidder = null;
    state.log = [];
    state.roundAI = 0;
    state.isPaused = false;
    state.aiAuctionCompleted = true;
}
function aiTakeoverAuction() {
    if (state.aiAuctionCompleted || state.stage === 'manager') { state.current = (state.players || []).length; state.isPaused = false; state.screen = 'squad'; saveGame(); render(); toast('Auction already completed. Opening Squad Manager.'); return; }
    const mine = state.squads[state.team] || [];
    const remaining = Math.max(0, (state.players || []).length - (state.current || 0));
    if (!confirm(`Hand over the remaining ${remaining} auction lots to AI? AI will complete your ${mine.length}-player squad as well as all rival franchises, using remaining purses and squad needs.`)) return;
    clearAuctionTimer();
    if (aiTurnTimer) { clearTimeout(aiTurnTimer); aiTurnTimer = null; }
    completeAIAuctions();
    state.isPaused = false;
    state.stage = 'manager';
    state.screen = 'squad';
    state.current = (state.players || []).length;
    state.bid = 0;
    state.highBidder = null;
    state.log = [];
    state.roundAI = 0;
    state.isPaused = false;
    saveGame();
    render();
    const aiPlayers = TEAMS.filter(t=>t.id!==state.team).reduce((n,t)=>n+(state.squads[t.id]||[]).length,0);
    toast(`AI takeover complete. Rival squads now contain ${aiPlayers} players in total.`);
}
function finishAuction() { aiTakeoverAuction(); }
function nextLot() {
    clearAuctionTimer();
    state.current++;
    state.bid = 0;
    state.highBidder = null;
    state.log = [];
    state.roundAI = 0;
    state.timeLeft = 12;
    state.isPaused = false;
    if (state.current >= state.players.length) {
        if (!state.aiAuctionCompleted) completeAIAuctions();
        state.current = state.players.length;
        state.isPaused = false;
        state.stage = 'manager';
        state.screen = 'squad'
    }
    saveGame();
    render();
    if (state.screen === 'auction')
        scheduleAuctionResponse()
}

function ensurePlayerCondition(p) {
    if (!p.condition) p.condition = { form: 0, fatigue: 0, injuryMatches: 0, injury: '' };
    p.condition.form = Math.max(-3, Math.min(3, Number(p.condition.form || 0)));
    p.condition.fatigue = Math.max(0, Math.min(100, Number(p.condition.fatigue || 0)));
    p.condition.injuryMatches = Math.max(0, Number(p.condition.injuryMatches || 0));
    return p.condition;
}
function playerEffectiveRating(p) {
    const c = ensurePlayerCondition(p);
    const penalty = Math.round(c.fatigue * 0.07);
    const injuryPenalty = c.injuryMatches > 0 ? 7 : 0;
    return Math.max(35, Math.min(99, Number(p.overall || 60) + c.form - penalty - injuryPenalty));
}
function conditionLabel(p) {
    const c = ensurePlayerCondition(p);
    if (c.injuryMatches > 0) return `Injured · ${c.injuryMatches} match${c.injuryMatches===1?'':'es'} left`;
    if (c.fatigue >= 65) return 'Very tired';
    if (c.fatigue >= 35) return 'Tired';
    if (c.form >= 2) return 'Excellent form';
    if (c.form <= -2) return 'Poor form';
    return 'Fit';
}
function applyTeamMatchCondition(teamId, playedNames, performanceMap={}) {
    const squad = state.squads?.[teamId] || [];
    squad.forEach(p => {
        const c = ensurePlayerCondition(p);
        if (c.injuryMatches > 0) { c.injuryMatches--; if (!c.injuryMatches) c.injury = ''; }
        const played = playedNames.includes(p.name);
        c.fatigue = Math.max(0, Math.min(100, c.fatigue + (played ? 20 : -12)));
        if (played) {
            const score = Number(performanceMap[p.name] || 0);
            if (score >= 35) c.form = Math.min(3, c.form + 1);
            else if (score <= 5 && Math.random() < .45) c.form = Math.max(-3, c.form - 1);
            else if (Math.random() < .18) c.form += c.form > 0 ? -1 : c.form < 0 ? 1 : 0;
            if (c.injuryMatches === 0 && Math.random() < .006) {
                c.injuryMatches = Math.random() < .7 ? 1 : 2;
                c.injury = c.injuryMatches === 1 ? 'Minor strain' : 'Muscle injury';
            }
        } else if (c.fatigue < 25 && c.form < 0 && Math.random() < .25) c.form++;
    });
}
function applyMatchdayCondition(sim) {
    if (!sim || sim.conditionApplied) return;
    const innings = sim.innings || [];
    const teamNames = {};
    const perf = {};
    innings.forEach(inn => {
        teamNames[inn.teamId] = (inn.batting || []).map(b => b.name);
        (inn.batting || []).forEach(b => perf[b.name] = Number(b.runs || 0));
        (inn.bowling || []).forEach(b => perf[b.name] = (perf[b.name] || 0) + Number(b.wickets || 0) * 18);
    });
    [sim.homeId, sim.awayId].forEach(id => applyTeamMatchCondition(id, teamNames[id] || [], perf));
    sim.conditionApplied = true;
}
function playerConditionPanel(players) {
    if (!players.length) return '';
    const sorted = players.slice().sort((a,b) => (ensurePlayerCondition(b).injuryMatches>0)-(ensurePlayerCondition(a).injuryMatches>0) || ensurePlayerCondition(b).fatigue-ensurePlayerCondition(a).fatigue);
    return `<div class="panel"><div class="section-head"><div><h3>🩺 Player form, fitness & injuries</h3><p class="muted">Match performances affect form; playing increases fatigue. Rest helps recovery.</p></div><span class="pill">${players.filter(p=>ensurePlayerCondition(p).injuryMatches>0).length} injured</span></div><div class="table-wrap"><table><thead><tr><th>Player</th><th>Form</th><th>Fatigue</th><th>Condition</th><th>Match rating</th></tr></thead><tbody>${sorted.map(p=>{const c=ensurePlayerCondition(p);return `<tr><td><strong>${esc(p.name)}</strong></td><td>${c.form>0?'+' : ''}${c.form}</td><td>${c.fatigue}%</td><td>${esc(conditionLabel(p))}</td><td>${playerEffectiveRating(p)}</td></tr>`}).join('')}</tbody></table></div><p class="small-text">Injured players recover after their listed matches. Fatigue lowers match ratings; resting players recover faster. Injury chances are low and randomized.</p></div>`;
}

function trainPlayer(name, focus) {
    const squad = state.squads?.[state.team] || [];
    const player = squad.find(p => p.name === name);
    if (!player) return;
    state.trainingUsed = state.trainingUsed || {};
    state.trainingUsed[state.season] = state.trainingUsed[state.season] || [];
    if (state.trainingUsed[state.season].includes(name)) { toast('Is season mein is player ka training session use ho chuka hai.'); return; }
    if (Number(state.trainingPoints ?? 3) <= 0) { toast('Training points khatam ho gaye.'); return; }
    const old = Number(player.overall || 60);
    player.overall = Math.min(90, old + 1);
    player.development = player.development || [];
    player.development.push({ season: state.season, focus, improvement: 1 });
    state.trainingUsed[state.season].push(name);
    state.trainingPoints = Number(state.trainingPoints ?? 3) - 1;
    saveGame(); render(); toast(`${name}: ${focus} training complete. Rating ${old} → ${player.overall}.`);
}
function squad() {
    let players = state.squads[state.team] || [];
    let overseas = players.filter(p => p.nation === 'Overseas').length;
    return `<div class="section-head"><div><div class="eyebrow">FRANCHISE HQ</div><h2>${teamName(state.team)} · Squad Manager</h2><p class="muted">Build a balanced XI and prepare for match day.</p></div><div class="actions"><button class="secondary" onclick="openAuctionPanel('franchises')">View all franchise purchases</button><button class="ghost" onclick="showScreen('home')">Main menu</button></div></div><div class="stat-grid"><div class="stat"><strong>${players.length}</strong><span>Squad players</span></div><div class="stat"><strong>${overseas}/8</strong><span>Overseas slots</span></div><div class="stat"><strong>${money(state.purse)}</strong><span>Remaining purse</span></div><div class="stat"><strong>${state.sold.length}</strong><span>Auction purchases</span></div></div>${playerConditionPanel(players)}<div class="panel"><div class="section-head"><h3>My squad</h3><span class="pill">${players.length < 11 ? 'Need more players' : 'Squad building'}</span></div>${players.length ? `<div class="table-wrap"><table><thead><tr><th>Player</th><th>Role</th><th>Rating</th><th>Cost</th><th>Skills</th></tr></thead><tbody>${players.map(p => `<tr><td><strong>${p.name}</strong><br><span class="small-text">${p.nation || 'India'}</span></td><td>${p.role}</td><td>${p.overall}</td><td>${money(p.cost || 0)}</td><td>${(p.skills || []).join(', ')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No players yet. Start the auction to build your squad.</p>'}</div><div class="cards"><div class="card"><div class="card-icon">🏏</div><h3>Playing XI</h3><p>Choose a balanced team from your squad. The match simulator uses player ratings and roles.</p><button class="secondary small" onclick="selectXI()">Manage Playing XI</button></div><div class="card"><div class="card-icon">🎯</div><h3>Match strategy</h3><p>Set your batting approach and bowling plan before each match.</p><button class="secondary small" onclick="showScreen('match')">Go to Match Day</button></div><div class="card"><div class="card-icon">🏆</div><h3>Tournament</h3><p>Play simulated fixtures, earn points and chase the championship.</p><button class="primary small" onclick="showScreen('tournament')">Open tournament</button></div></div><div class="panel"><div class="section-head"><div><h3>🏋️ Player Development Centre</h3><p class="muted">Season ${state.season} training camp · train up to three players per season.</p></div><span class="pill">${Number(state.trainingPoints ?? 3)} training points left</span></div><div class="table-wrap"><table><thead><tr><th>Player</th><th>Current rating</th><th>Training focus</th></tr></thead><tbody>${players.map(p=>{const used=(state.trainingUsed?.[state.season]||[]).includes(p.name);return `<tr><td><strong>${esc(p.name)}</strong><br><small>${used?'Training completed this season':'Available for training'}</small></td><td>${p.overall}</td><td><div class="actions"><button class="secondary small" onclick="trainPlayer(${JSON.stringify(p.name)},'Batting')" ${used||Number(state.trainingPoints??3)<=0?'disabled':''}>Batting</button><button class="secondary small" onclick="trainPlayer(${JSON.stringify(p.name)},'Bowling')" ${used||Number(state.trainingPoints??3)<=0?'disabled':''}>Bowling</button><button class="secondary small" onclick="trainPlayer(${JSON.stringify(p.name)},'Fitness')" ${used||Number(state.trainingPoints??3)<=0?'disabled':''}>Fitness</button></div></td></tr>`}).join('')}</tbody></table></div><p class="small-text">Training adds +1 to the selected player's overall rating (maximum 90). Three sessions are available per season; each player can train once per season.</p></div><div class="panel"><h3>Squad eligibility check</h3><div class="log-row"><span>Minimum squad size (18)</span><strong>${players.length >= 18 ? '✓ Met' : `${18 - players.length} more needed`}</strong></div><div class="log-row"><span>Maximum squad size (25)</span><strong>${players.length <= 25 ? '✓ Valid' : 'Over limit'}</strong></div><div class="log-row"><span>Overseas limit (8)</span><strong>${overseas <= 8 ? '✓ Valid' : 'Over limit'}</strong></div><div class="log-row"><span>Wicketkeeper option</span><strong>${players.some(p => p.role.includes('WK')) ? '✓ Available' : 'Not selected'}</strong></div><p class="muted small-text">A squad needs at least 18 and no more than 25 players, with at most 8 overseas players. This prototype checks your selected franchise only.</p></div><div class="actions">${state.unsold?.length ? `<button class="secondary" onclick="reauctionUnsold()">Re-auction unsold (${state.unsold.length})</button>` : ''}<button class="primary" onclick="showScreen('match')">Play next match →</button><button class="ghost" onclick="showScreen('auction')">Return to auction</button></div>${auctionInfoModal()}`
}
function reauctionUnsold() {
    if (!state.unsold || !state.unsold.length) { toast('No unsold players'); return; }
    const retry = state.unsold.map(p => ({ ...p, status: 'available' }));
    state.players = retry;
    state.unsold = [];
    state.current = 0;
    state.bid = 0;
    state.highBidder = null;
    state.log = [];
    state.roundAI = 0;
    state.timeLeft = 12;
    state.stage = 'auction';
    state.screen = 'auction';
    state.isPaused = false;
    saveGame();
    render();
    scheduleAuctionResponse();
}
function selectXI() {
    if (!(state.squads[state.team] || []).length) { toast('Auction players first'); return; }
    if (!Array.isArray(state.xi)) state.xi = [];
    showScreen('lineup');
}
function lineupScreen() {
    const players = state.squads[state.team] || [];
    const chosen = new Set(state.xi || []);
    const selected = players.filter(p => chosen.has(p.name));
    const overseas = selected.filter(p => p.nation === 'Overseas').length;
    const captain = state.captain || '';
    const keeper = state.wicketkeeper || '';
    return `<div class="section-head"><div><div class="eyebrow">TEAM SELECTION</div><h2>Playing XI · ${teamName(state.team)}</h2><p class="muted">Select up to 11 players. IPL matchday rules allow a maximum of 4 overseas players in the XI.</p></div><div class="actions"><button class="secondary" onclick="showScreen('records')">🏆 Player Records & Awards</button><button class="ghost" onclick="showScreen('squad')">← Squad</button></div></div>
    <div class="stat-grid"><div class="stat"><strong>${selected.length}/11</strong><span>Players selected</span></div><div class="stat"><strong>${overseas}/4</strong><span>Overseas players</span></div><div class="stat"><strong>${selected.filter(p => p.role.includes('WK')).length}</strong><span>Wicketkeepers selected</span></div></div>
    <div class="panel"><div class="section-head"><h3>Available squad</h3><div class="actions"><button class="secondary" onclick="autoPickXI()">✦ AUTO PICK XI</button><span class="pill">Tick to select</span></div></div>
    ${players.length ? `<div class="table-wrap"><table><thead><tr><th>Select</th><th>Player</th><th>Role</th><th>Rating</th><th>Nation</th></tr></thead><tbody>${players.map((p,i)=>`<tr><td><input type="checkbox" ${chosen.has(p.name)?'checked':''} onchange="toggleXI(${i},this.checked)" ${(!chosen.has(p.name)&&selected.length>=11)?'disabled':''}></td><td><strong>${p.name}</strong></td><td>${p.role}</td><td>${p.overall}</td><td>${p.nation||'India'}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">No players in your squad yet.</p>'}</div>
    <div class="panel"><h3>Match leadership</h3><div class="form-row"><label class="field">Captain<select id="captain-select"><option value="">Choose captain</option>${selected.map(p=>`<option value="${p.name}" ${captain===p.name?'selected':''}>${p.name}</option>`).join('')}</select></label><label class="field">Wicketkeeper<select id="keeper-select"><option value="">Choose wicketkeeper</option>${selected.filter(p=>p.role.includes('WK')).map(p=>`<option value="${p.name}" ${keeper===p.name?'selected':''}>${p.name}</option>`).join('')}</select></label></div><p class="muted small-text">Captain and wicketkeeper must be selected from your Playing XI. You can change them before each match.</p><div class="actions"><button class="primary" onclick="saveLineup()">Save Playing XI</button><button class="secondary" onclick="showScreen('squad')">Cancel</button></div></div>`;
}
function autoPickXI() {
    const squad = [...(state.squads[state.team] || [])];
    if (squad.length < 11) { toast('Auto Pick ke liye squad mein kam se kam 11 players chahiye'); return; }
    const rating = p => Number(p.overall || 0);
    const picked = [];
    const addBest = (filter, count) => {
        squad.filter(p => !picked.some(x => x.name === p.name) && filter(p))
          .sort((a,b) => rating(b)-rating(a)).slice(0,count).forEach(p => {
            if (picked.length < 11 && (p.nation !== 'Overseas' || picked.filter(x=>x.nation==='Overseas').length < 4)) picked.push(p);
          });
    };
    // Build a balanced XI: keeper, top-order batters, all-rounders and specialist bowlers.
    addBest(p => p.role.includes('WK'), 1);
    addBest(p => p.role.includes('Batter') || p.role === 'Batter', 4);
    addBest(p => p.role.includes('All-rounder'), 2);
    addBest(p => p.role.includes('Bowler'), 4);
    squad.sort((a,b)=>rating(b)-rating(a)).forEach(p=>{
        if (picked.length < 11 && !picked.some(x=>x.name===p.name) && (p.nation!=='Overseas'||picked.filter(x=>x.nation==='Overseas').length<4)) picked.push(p);
    });
    if (picked.length !== 11) { toast('Valid 11 nahi ban paayi. Squad aur overseas limit check karo.'); return; }
    state.xi = picked.map(p=>p.name);
    state.captain = [...picked].sort((a,b)=>rating(b)-rating(a))[0].name;
    state.wicketkeeper = picked.find(p=>p.role.includes('WK'))?.name || '';
    saveGame(); render(); toast('Balanced Playing XI auto-select ho gayi. Captain aur keeper verify kar lo.');
}

function toggleXI(index, checked) {
    const players = state.squads[state.team] || [];
    const p = players[index]; if (!p) return;
    const selected = new Set(state.xi || []);
    if (checked) {
        if (selected.size >= 11) { toast('Playing XI mein maximum 11 players ho sakte hain'); render(); return; }
        const overseas = [...selected].filter(n => players.find(x=>x.name===n)?.nation==='Overseas').length;
        if (p.nation==='Overseas' && overseas>=4) { toast('Playing XI mein maximum 4 overseas players allowed hain'); render(); return; }
        selected.add(p.name);
    } else selected.delete(p.name);
    state.xi = [...selected];
    render();
}
function saveLineup() {
    const players = state.squads[state.team] || [];
    const selected = new Set(state.xi || []);
    const captain = $('#captain-select')?.value || '';
    const keeper = $('#keeper-select')?.value || '';
    if (selected.size !== 11) { toast('Playing XI ke liye exactly 11 players select karo'); return; }
    if (!captain || !selected.has(captain)) { toast('Playing XI se captain choose karo'); return; }
    if (!keeper || !selected.has(keeper) || !players.find(p=>p.name===keeper)?.role.includes('WK')) { toast('Playing XI mein wicketkeeper choose karo'); return; }
    state.captain = captain; state.wicketkeeper = keeper;
    saveGame(); showScreen('squad'); toast('Playing XI, captain aur wicketkeeper saved');
}


function createInnings(teamId, players, battingFirst=true) {
    return {
        teamId, battingFirst, runs:0, wickets:0, balls:0, target:null, strikerIndex:0,
        batting: (players||[]).map(p=>({name:p.name,runs:0,balls:0,fours:0,sixes:0,out:false})),
        bowling: [], extras:0, wides:0, noBalls:0, commentary: [], done:false
    };
}
function continueToNextMatch(){
 const next=nextUserFixture();
 state.matchSim=null;
 state.ccModal=null;
 if(!next){saveGame();showScreen('tournament');toast('Aapke league fixtures complete hain. Tournament screen par playoffs check karo.');return;}
 saveGame();
 showScreen('match');
}
function match() {
    const p = state.squads[state.team] || [];
    const xi = (state.xi || []).map(n => p.find(x=>x.name===n)).filter(Boolean);
    const fx=nextUserFixture(); const opp = TEAMS.find(t=>t.id===(fx?(fx.home===state.team?fx.away:fx.home):TEAMS.find(t=>t.id!==state.team).id));
    const sim = state.matchSim;
    if (sim?.tossPending) {
      const winner=sim.tossWinner===state.team;
      const tossWinner=winner?'Your team won the toss':`${teamName(sim.tossWinner)} won the toss`;
      if(sim.tossStage==='call') return `<div class="cc-page"><div class="cc-topline">IPL ${state.season} · MATCH DAY · COIN TOSS</div><div class="cc-match-heading"><div><div class="eyebrow">CALL THE TOSS</div><h1>${teamName(state.team)} <span>v</span> ${teamName(sim.awayId)}</h1><p>Choose Heads or Tails before the coin is flipped.</p></div><div class="cc-match-badge">🪙 <b>TOSS</b></div></div><section class="cc-window"><div class="cc-window-title">YOUR TOSS CALL</div><p>What is your call?</p><div class="form-row"><button class="primary" onclick="callToss('heads')">🪙 HEADS</button><button class="secondary" onclick="callToss('tails')">🪙 TAILS</button></div></section></div>`;
      if(sim.tossStage==='openers') { const names=sim.innings[sim.currentInnings].batting.map(x=>x.name); return `<div class="cc-page"><div class="cc-topline">IPL ${state.season} · MATCH DAY · OPENING BATTERS</div><div class="cc-match-heading"><div><div class="eyebrow">CHOOSE YOUR OPENERS</div><h1>${teamName(state.team)} batting</h1><p>Select the striker and non-striker for the innings.</p></div><div class="cc-match-badge">🏏 <b>OPENERS</b></div></div><section class="cc-window"><div class="cc-window-title">OPENING PAIR</div><div class="cc-opener-grid"><label>Striker<select id="cc-opener-striker">${names.map(n=>`<option value="${n}">${n}</option>`).join('')}</select></label><label>Non-striker<select id="cc-opener-nonstriker">${names.map((n,i)=>`<option value="${n}" ${i===1?'selected':''}>${n}</option>`).join('')}</select></label></div><button class="primary" onclick="confirmOpeners()">START INNINGS ▶</button></section></div>`; }
      return `<div class="cc-page"><div class="cc-topline">IPL ${state.season} · MATCH DAY · TOSS RESULT</div><div class="cc-match-heading"><div><div class="eyebrow">COIN TOSS RESULT</div><h1>${teamName(state.team)} <span>v</span> ${teamName(sim.awayId)}</h1><p>${sim.tossCall?.toUpperCase()} called · Coin landed ${sim.tossResult?.toUpperCase()}</p></div><div class="cc-match-badge">🪙 <b>${winner?'YOU WON':'YOU LOST'}</b></div></div><section class="cc-window"><div class="cc-window-title">${tossWinner}</div><p>${winner?'You won the toss. Choose whether to bat or bowl first.':`${teamName(sim.tossWinner)} won the toss and elected to ${sim.tossDecision}.`}</p>${winner?`<div class="form-row"><button class="primary" onclick="confirmToss('bat')">🏏 BAT FIRST</button><button class="secondary" onclick="confirmToss('bowl')">⚾ BOWL FIRST</button></div>`:`<button class="primary" onclick="confirmToss('${sim.tossDecision}')">Continue to match →</button>`}</section></div>`;
    }
    if (!sim) {
      const validXI = xi.length===11 && state.captain && state.wicketkeeper;
      return `<div class="cc-page">
        <div class="cc-topline"><span>SEASON ${state.season} / IPL</span><span>FIXTURE ${state.matchNo+1} · T20</span><span>${state.team||'NO TEAM'} MANAGER</span></div>
        <div class="cc-match-heading"><div><div class="eyebrow">UPCOMING FIXTURE</div><h1>${teamName(state.team)} <span>v</span> ${opp.name}</h1><p>Round ${fx?.round||Math.floor(state.matchNo/5)+1} · Fixture ${state.matchNo+1} · T20 · Match preparation</p></div><div class="cc-match-badge">🏏 <b>MATCH<br>DAY</b></div></div>
        <div class="cc-pregrid"><section class="cc-window"><div class="cc-window-title">MATCH DETAILS</div><div class="cc-teams-strip"><div><b>${state.team}</b><strong>${teamName(state.team)}</strong><small>HOME TEAM</small></div><div class="cc-vs">VS</div><div><b>${opp.id}</b><strong>${opp.name}</strong><small>AWAY TEAM</small></div></div><div class="cc-info-grid"><div><small>FORMAT</small><b>T20 · 20 OVERS</b></div><div><small>VENUE</small><b>${['Wankhede Stadium','M. A. Chidambaram Stadium','Narendra Modi Stadium','Eden Gardens'][state.matchNo%4]}</b></div><div><small>PITCH</small><b>${state.pitch||'Balanced'}</b></div><div><small>WEATHER</small><b>${state.weather||'Clear'}</b></div><div><small>OUTFIELD</small><b>${state.outfield||'Fast'}</b></div><div><small>DEW</small><b>${state.dew||'None'}</b></div></div></section>
        <section class="cc-window"><div class="cc-window-title">YOUR PLAYING XI <span>${xi.length}/11 SELECTED</span></div><div class="cc-xi-list">${(state.xi||[]).map((n,i)=>{let pl=p.find(x=>x.name===n);return `<div><i>${i+1}</i><b>${n}</b><small>${pl?.role||'Player'}</small>${n===state.captain?'<em>C</em>':''}${n===state.wicketkeeper?'<em>WK</em>':''}</div>`}).join('')||'<p class="muted">Playing XI select karo before starting match.</p>'}</div><div class="cc-xi-footer"><span>Captain: <b>${state.captain||'Not selected'}</b></span><span>Wicketkeeper: <b>${state.wicketkeeper||'Not selected'}</b></span><button onclick="showScreen('lineup')">EDIT TEAM</button></div></section></div>
        <div class="cc-pre-actions"><button class="cc-blue" onclick="showScreen('lineup')">SELECT PLAYING XI</button><button onclick="ccOpen('conditions')">PLAYING CONDITIONS</button><button onclick="showScreen('tournament')">FIXTURES & TABLE</button><button class="cc-green" onclick="startMatchEngine()" ${validXI?'':'disabled'}>START MATCH ▶</button></div>
        ${state.lastMatch?`<section class="cc-window cc-last-result"><div class="cc-window-title">PREVIOUS RESULT</div><b>${state.lastMatch.result}</b><p>${state.lastMatch.score}</p></section>`:''}
      </div>`;
    }
    const inn=sim.innings[sim.currentInnings], over=Math.floor(inn.balls/6), ball=inn.balls%6;
    const bat=sim.currentInnings===0?sim.xi:sim.oppXI;
    const bowl=sim.currentInnings===0?sim.oppXI:sim.xi;
    const activeBatters=inn.batting.filter(x=>!x.out);
    const striker=inn.batting[inn.strikerIndex]&&!inn.batting[inn.strikerIndex].out?inn.batting[inn.strikerIndex]:activeBatters[0];
    const nonStriker=activeBatters.find(x=>x!==striker);
    const currentBowler=(inn.bowling||[]).slice(-1)[0];
    const bowlProfile=bowl.find(x=>x.name===currentBowler?.name)||bowl[(over+2)%bowl.length]||bowl[0];
    const scorecard=inn.batting.map((b,i)=>`<tr><td>${i+1}</td><td><b>${b.name}</b>${b.out?'':' *'}</td><td>${b.out?'out':'not out'}</td><td>${b.runs}</td><td>${b.balls}</td><td>${b.fours}</td><td>${b.sixes}</td></tr>`).join('');
    const recent=inn.commentary.slice(-7).reverse();
    const oversText=`${over}.${ball}`;
    return `<div class="cc-live">
      <div class="cc-live-head"><div><small>IPL ${state.season} · MATCH ${state.matchNo+1}</small><h2>${teamName(sim.homeId)} <span>v</span> ${teamName(sim.awayId)}</h2><p>${sim.currentInnings===0?'FIRST INNINGS':'SECOND INNINGS'} · ${sim.complete?'MATCH COMPLETE':'LIVE MATCH'}</p></div><button class="cc-landscape-btn" onclick="requestMatchLandscape()">↻ LANDSCAPE</button><div class="cc-live-score"><strong>${inn.runs}/${inn.wickets}</strong><span>${oversText} / 20 OVERS</span>${inn.target?`<small>TARGET ${inn.target} · NEED ${Math.max(0,inn.target-inn.runs)}</small>`:''}</div></div>
      <div class="cc-match-grid"><section class="cc-window cc-batting"><div class="cc-window-title">BATTING CARD <span>${teamName(inn.teamId)}</span></div><table class="cc-table"><thead><tr><th>BATSMAN</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead><tbody>${activeBatters.slice(0,2).map(b=>`<tr><td><b>${b.name}</b>${b===striker?' <em>*</em>':''}</td><td>${b.runs}</td><td>${b.balls}</td><td>${b.fours}</td><td>${b.sixes}</td><td>${b.balls?(b.runs/b.balls*100).toFixed(1):'0.0'}</td></tr>`).join('')}${inn.batting.filter(b=>b.out).slice(-3).map(b=>`<tr class="cc-dim"><td>${b.name}</td><td>${b.runs}</td><td>${b.balls}</td><td>${b.fours}</td><td>${b.sixes}</td><td>${b.balls?(b.runs/b.balls*100).toFixed(1):'0.0'}</td></tr>`).join('')}</tbody></table>
      <div class="cc-innings-strip"><div><small>EXTRAS</small><b>${Math.max(0,inn.runs-inn.batting.reduce((a,b)=>a+b.runs,0))}</b></div><div><small>RUN RATE</small><b>${inn.balls?(inn.runs/(inn.balls/6)).toFixed(2):'0.00'}</b></div><div><small>PARTNERSHIP</small><b>${activeBatters.slice(0,2).reduce((a,b)=>a+b.runs,0)} runs</b></div></div>
      <div class="cc-window-title cc-comment-title">COMMENTARY <span>OVER ${oversText}</span></div><div class="cc-commentary">${recent.map(x=>`<div>${x}</div>`).join('')||'<div>Match ready. Select a tactical option and play the next over.</div>'}</div></section>
      <section class="cc-bowler-column"><div class="cc-window"><div class="cc-window-title">BOWLING CARD <button onclick="ccOpen('bowling')">CHANGE</button></div><div class="cc-bowler-card"><div class="cc-bowler-avatar">${initials(bowlProfile?.name||'B')}</div><div><b>${bowlProfile?.name||'Bowler'}</b><small>${bowlProfile?.role||'Bowler'} · ${bowlProfile?.overall||75} rating</small></div><strong>${currentBowler?.wickets||0}/${currentBowler?.runs||0}</strong></div><div class="cc-bowler-card"><div class="cc-bowler-avatar">${initials(nonStriker?.name||'')}</div><div><b>${nonStriker?.name||'Next batter'}</b><small>Non-striker · ${nonStriker?.runs||0} runs</small></div><strong>${nonStriker?.balls||0} b</strong></div></div>
      <div class="cc-window cc-tactics"><div class="cc-window-title">BATTING TACTICS</div><div class="cc-tactic-options"><button class="${sim.approach==='defensive'?'chosen':''}" onclick="setMatchApproach('defensive')">DEFEND</button><button class="${sim.approach==='balanced'?'chosen':''}" onclick="setMatchApproach('balanced')">NORMAL</button><button class="${sim.approach==='aggressive'?'chosen':''}" onclick="setMatchApproach('aggressive')">ATTACK</button></div>${sim.innings[sim.currentInnings]?.teamId!==state.team?`<div class="cc-window-title">FIELD & BOWLING</div><button class="cc-wide" onclick="ccOpen('field')">◉ SET FIELD PLACEMENT</button><button class="cc-wide" onclick="ccOpen('bowling')">⇄ CHANGE BOWLER</button><div class="cc-window-title">QUICK DELIVERY PRESETS</div><div class="cc-quick-deliveries"><button onclick="ccQuickDelivery('yorker')">YORKER</button><button onclick="ccQuickDelivery('good')">GOOD LENGTH</button><button onclick="ccQuickDelivery('bouncer')">BOUNCER</button><button onclick="ccQuickDelivery('wide-yorker')">WIDE YORKER</button></div><button class="cc-wide" onclick="ccOpen('delivery')">⚙ CUSTOM LINE, LENGTH & ANGLE</button>`:`<div class="cc-window-title">BATTING MANAGEMENT</div><div class="cc-batter-control"><b>STRIKER: ${striker?.name||'—'}</b><label>Aggression <select onchange="setBatterAggression('${striker?.name||''}',this.value)"><option value="defensive" ${(sim.batterAggression?.[striker?.name]||sim.batterAggression?.striker||'balanced')==='defensive'?'selected':''}>Defensive</option><option value="balanced" ${(sim.batterAggression?.[striker?.name]||sim.batterAggression?.striker||'balanced')==='balanced'?'selected':''}>Balanced</option><option value="aggressive" ${(sim.batterAggression?.[striker?.name]||sim.batterAggression?.striker||'balanced')==='aggressive'?'selected':''}>Aggressive</option></select></label><label>Strike plan <select onchange="setStrikePlan(this.value)"><option value="rotate" ${(sim.strikePlan||'rotate')==='rotate'?'selected':''}>Rotate strike</option><option value="keep" ${sim.strikePlan==='keep'?'selected':''}>Keep strike</option></select></label><label class="cc-check"><input type="checkbox" ${sim.linkAggression?'checked':''} onchange="setLinkAggression(this.checked)"> Link aggression (both batters)</label><b>NON-STRIKER: ${nonStriker?.name||'—'}</b><label>Aggression <select onchange="setBatterAggression('${nonStriker?.name||''}',this.value)"><option value="defensive" ${(sim.batterAggression?.[nonStriker?.name]||sim.batterAggression?.nonStriker||'balanced')==='defensive'?'selected':''}>Defensive</option><option value="balanced" ${(sim.batterAggression?.[nonStriker?.name]||sim.batterAggression?.nonStriker||'balanced')==='balanced'?'selected':''}>Balanced</option><option value="aggressive" ${(sim.batterAggression?.[nonStriker?.name]||sim.batterAggression?.nonStriker||'balanced')==='aggressive'?'selected':''}>Aggressive</option></select></label><p class="small-text">Wicket girne par next batter select kar sakoge.</p></div>`}</div></section></div>
      <div class="cc-bottom-bar"><button onclick="ccOpen('menu')">☰ MENU</button><button onclick="ccOpen('highlights')">HIGHLIGHTS</button><button onclick="ccOpen('analysis')">PREDICTOR</button><button onclick="ccAutoPlay()">${sim.auto?'Ⅱ PAUSE AUTO':'▶ AUTO PLAY'}</button><button onclick="ccPlayBall()" ${sim.complete?'disabled':''}>NEXT BALL</button><button class="cc-blue" onclick="playMatchOver()" ${sim.complete?'disabled':''}>PLAY OVER ▶</button></div>
      ${sim.complete?`<section class="cc-window cc-result"><div class="cc-window-title">MATCH RESULT</div><h2>${state.lastMatch?.result||'Match complete'}</h2><p>${state.lastMatch?.score||''}</p><button class="cc-green" onclick="ccShowFullScorecard()">FULL SCORECARD</button><button class="cc-green" onclick="continueToNextMatch()">${nextUserFixture()?'NEXT MATCH →':'CONTINUE TO SEASON →'}</button></section>`:''}
      ${inn.waitingForBatter?`<div class="cc-modal-shade"><div class="cc-modal"><div class="cc-modal-head">WICKET — SELECT NEXT BATTER</div><div class="cc-modal-body cc-select-list">${inn.batting.map((b,i)=>!b.out?`<button onclick="ccChooseNextBatter(${i})"><b>${b.name}</b><small>${b.runs} runs · ${b.balls} balls</small></button>`:'').join('')}</div></div></div>`:''}
      ${state.ccModal?ccModal():''}
    </div>`;
}
function requestMatchLandscape(){const el=document.documentElement;const go=()=>{if(screen.orientation?.lock)screen.orientation.lock('landscape').catch(()=>toast('Phone ko landscape position mein rotate kar dein.'));};if(!document.fullscreenElement&&el.requestFullscreen)el.requestFullscreen().then(go).catch(()=>toast('Phone ko landscape position mein rotate kar dein.'));else go();}
function ccSetCondition(key,value){
 if(state.matchSim){toast('Match start hone ke baad conditions change nahi hoti');return;}
 state[key]=value;saveGame();
 const modal=state.ccModal;render();state.ccModal=modal;render();
}
function ccOpen(name){if(name==='conditions'&&state.matchSim){toast('Playing conditions sirf match start hone se pehle change ho sakti hain');return;}if(['field','bowling','delivery'].includes(name)&&state.matchSim?.innings?.[state.matchSim.currentInnings]?.teamId===state.team){toast('Ye controls tab available honge jab aapki team fielding karegi');return;}state.ccModal=name;render();}
function ccClose(){state.ccModal=null;render();}
function ccModal(){const m=state.ccModal;if(m==='conditions'&&state.matchSim){state.ccModal=null;return '';}let title=m==='menu'?'MATCH MENU':m==='field'?'FIELD PLACEMENT':m==='delivery'?'BOWLING DELIVERY PLAN':m==='conditions'?'PLAYING CONDITIONS':m==='bowling'?'CHANGE BOWLER':m==='analysis'?'MATCH PREDICTOR':m==='highlights'?'MATCH HIGHLIGHTS':m==='scorecard'?'FULL SCORECARD':'MATCH OPTIONS';let body='';
 if(m==='menu') body=`<div class="cc-menu-list"><button onclick="ccOpen('analysis')">Match Analysis</button><button onclick="ccOpen('batter')">Batsman Analysis</button><button onclick="ccOpen('bowlerstats')">Bowler Analysis</button><button onclick="ccOpen('options')">Options</button><button onclick="saveGame(true);ccClose()">Save Game</button><button onclick="ccClose()">Return to Match</button></div>`;
 if(m==='field') body=ccFieldBody();
 if(m==='delivery') body=ccDeliveryBody();
 if(m==='conditions') body=`<div class="cc-condition-grid"><div><b>PITCH TYPE</b><select id="cc-pitch" onchange="ccSetCondition('pitch',this.value)">${['Balanced','Batting friendly','Bowling friendly','Spin friendly','Seam friendly','Slow'].map(v=>`<option ${ (state.pitch||'Balanced')===v?'selected':''}>${v}</option>`).join('')}</select></div><div><b>WEATHER</b><select id="cc-weather" onchange="ccSetCondition('weather',this.value)">${['Clear','Cloudy','Humid','Overcast','Light rain'].map(v=>`<option ${(state.weather||'Clear')===v?'selected':''}>${v}</option>`).join('')}</select></div><div><b>OUTFIELD</b><select id="cc-outfield" onchange="ccSetCondition('outfield',this.value)">${['Fast','Normal','Slow'].map(v=>`<option ${(state.outfield||'Fast')===v?'selected':''}>${v}</option>`).join('')}</select></div><div><b>DEW</b><select id="cc-dew" onchange="ccSetCondition('dew',this.value)">${['None','Low','Heavy'].map(v=>`<option ${(state.dew||'None')===v?'selected':''}>${v}</option>`).join('')}</select></div></div><p class="small-text">Conditions ab selectable hain aur match simulation ke run/wicket balance par asar dalti hain. Match start hone ke baad current match ke liye settings lock ho jayengi.</p>`;
 if(m==='bowling') {let inn=state.matchSim.innings[state.matchSim.currentInnings], list=state.matchSim.currentInnings===0?state.matchSim.oppXI:state.matchSim.xi;body=`<p>Select the next bowler.</p><div class="cc-select-list">${list.filter(x=>x.role?.includes('Bowler')||x.role?.includes('All-rounder')).map(x=>`<button onclick="ccSetBowler('${x.name.replace(/'/g,"\\'")}')"><b>${x.name}</b><small>${x.role} · Rating ${x.overall}</small></button>`).join('')}</div>`;}
 if(['analysis','highlights','batter','bowlerstats','options'].includes(m)) body=ccAnalysisBody(m);
 if(m==='scorecard') body=state.matchSim.innings.map((inn,i)=>`<h3>${i+1} innings · ${teamName(inn.teamId)} ${inn.runs}/${inn.wickets}</h3><p class="small-text">Extras: ${inn.extras||0} (Wides ${inn.wides||0}, No-balls ${inn.noBalls||0}) · Overs: ${Math.floor(inn.balls/6)}.${inn.balls%6}</p><div class="table-wrap"><table class="cc-table"><thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th></tr></thead><tbody>${inn.batting.map(b=>`<tr><td>${b.name} ${b.out?'(out)':'*'}</td><td>${b.runs}</td><td>${b.balls}</td><td>${b.fours}</td><td>${b.sixes}</td></tr>`).join('')}</tbody></table></div><h4>Bowling</h4><div class="table-wrap"><table class="cc-table"><thead><tr><th>Bowler</th><th>O</th><th>R</th><th>W</th><th>WD</th><th>NB</th></tr></thead><tbody>${(inn.bowling||[]).map(b=>`<tr><td>${b.name}</td><td>${b.overs}</td><td>${b.runs}</td><td>${b.wickets}</td><td>${b.wides||0}</td><td>${b.noBalls||0}</td></tr>`).join('')}</tbody></table></div>`).join('');
 return `<div class="cc-modal-shade" onclick="if(event.target===this)ccClose()"><div class="cc-modal"><div class="cc-modal-head"><b>${title}</b><button onclick="ccClose()">✕</button></div><div class="cc-modal-body">${body}</div><div class="cc-modal-foot"><button onclick="ccClose()">CLOSE</button>${m==='field'?'<button class="cc-green" onclick="ccSaveField()">SAVE FIELD</button>':m==='delivery'?'<button class="cc-green" onclick="ccSaveDelivery()">SAVE DELIVERY PLAN</button>':''}</div></div></div>`;
}
function ccFieldBody(){
 const sim=state.matchSim, fielding=sim.currentInnings===0?sim.oppXI:sim.xi;
 const positions=state.fieldPositions||[0,1,3,4,6,7,9,10,12,13,14];
 const locations=['Slip','Gully','Backward point','Point','Cover','Extra cover','Mid-off','Mid-on','Mid-wicket','Square leg','Fine leg','Third man','Fine third','Long-off','Long-on','Deep cover','Deep mid-wicket','Deep square leg'];
 const fallback=['Wicketkeeper','Slip','Gully','Point','Cover','Extra cover','Mid-off','Mid-on','Mid-wicket','Square leg','Fine leg'];
 const names=Array.from({length:11},(_,i)=>fielding[i]?.name||fallback[i]);
 return `<div class="cc-field-toolbar"><span>FIELD SETUP · ${teamName(sim.currentInnings===0?sim.awayId:sim.homeId)}</span><div><button onclick="ccFieldPreset('attacking')">ATTACKING</button><button onclick="ccFieldPreset('balanced')">BALANCED</button><button onclick="ccFieldPreset('defensive')">DEFENSIVE</button></div></div><div class="cc-field-layout"><div class="cc-field-list">${names.map((n,i)=>`<label><span>${i+1}</span><b title="${n.replace(/"/g,'&quot;')}">${n}</b><select id="cc-field-${i}">${locations.map((loc,j)=>`<option value="${j}" ${positions[i]===j?'selected':''}>${loc}</option>`).join('')}</select></label>`).join('')}</div><div class="cc-ground"><div class="cc-pitch"></div>${Array.from({length:11},(_,i)=>`<span class="cc-fielder f${i}" title="${names[i].replace(/"/g,'&quot;')}">${names[i].split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}</span>`).join('')}<b>FIELD</b></div></div><p class="small-text">Fielding side ke actual players dikhaye gaye hain. Har player ke saamne position select karo; ground par initials se unki location identify hogi. Preset ke baad individual positions edit karke Save Field dabao.</p>`;
}
function ccAnalysisBody(mode){
 const sim=state.matchSim, inn=sim.innings[sim.currentInnings], overs=inn.balls/6, rr=inn.runs/Math.max(.1,overs);
 const remaining=Math.max(0,20-overs), projected=Math.round(inn.runs+rr*remaining);
 const target=inn.target||null, need=target?Math.max(0,target-inn.runs):0, ballsLeft=Math.max(0,120-inn.balls);
 const batting=inn.batting||[], bowling=inn.bowling||[];
 const metrics=`<div class="cc-analysis-grid"><div><small>INNINGS SCORE</small><b>${inn.runs}/${inn.wickets}</b></div><div><small>OVERS</small><b>${Math.floor(inn.balls/6)}.${inn.balls%6}</b></div><div><small>RUN RATE</small><b>${rr.toFixed(2)}</b></div></div>`;
 if(mode==='analysis'){
   const rating=(sim.xi.reduce((a,p)=>a+(p.overall||70),0)/Math.max(1,sim.xi.length));
   const opp=(sim.oppXI.reduce((a,p)=>a+(p.overall||70),0)/Math.max(1,sim.oppXI.length));
   const chase=target?`Need ${need} from ${ballsLeft} balls · required rate ${ballsLeft?(need/(ballsLeft/6)).toFixed(2):'—'}`:`Projected 20-over score: ${projected}`;
   const chance=Math.max(5,Math.min(95,Math.round(50+(rating-opp)*1.1+(target?(rr-(need/Math.max(.1,ballsLeft/6)))*2:0))));
   return `${metrics}<div class="cc-analysis-grid"><div><small>${target?'CHASE SITUATION':'PROJECTED SCORE'}</small><b>${chase}</b></div><div><small>ESTIMATED MATCH EDGE</small><b>${chance}%</b></div></div><p class="small-text">Estimate current score rate, wickets, overs remaining aur squad ratings se calculate hota hai; ye guarantee nahi hai.</p>`;
 }
 if(mode==='batter') return `${metrics}<h3>BATSMEN – CURRENT INNINGS</h3><div class="table-wrap"><table class="cc-table"><thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th><th>Status</th></tr></thead><tbody>${batting.map(b=>`<tr><td>${b.name}</td><td>${b.runs}</td><td>${b.balls}</td><td>${b.fours}</td><td>${b.sixes}</td><td>${b.balls?(100*b.runs/b.balls).toFixed(1):'—'}</td><td>${b.out?'OUT':'NOT OUT'}</td></tr>`).join('')}</tbody></table></div>`;
 if(mode==='bowlerstats') return `${metrics}<h3>BOWLING FIGURES</h3><div class="table-wrap"><table class="cc-table"><thead><tr><th>Bowler</th><th>O</th><th>R</th><th>W</th><th>Economy</th></tr></thead><tbody>${bowling.map(b=>`<tr><td>${b.name}</td><td>${b.overs||'0.0'}</td><td>${b.runs}</td><td>${b.wickets}</td><td>${((b.runs||0)/Math.max(.1,(b.balls||0)/6)).toFixed(2)}</td></tr>`).join('')||'<tr><td colspan="5">No bowling figures yet.</td></tr>'}</tbody></table></div>`;
 if(mode==='highlights') return `<h3>RECENT MATCH COMMENTARY</h3><div class="cc-commentary">${(inn.commentary||[]).slice(-12).reverse().map(x=>`<div>${x}</div>`).join('')||'<div>No deliveries played yet.</div>'}</div>`;
 return `<h3>MATCH OPTIONS</h3><div class="cc-menu-list"><button onclick="ccSetSpeed(1800)">SLOW AUTO PLAY</button><button onclick="ccSetSpeed(1000)">NORMAL AUTO PLAY</button><button onclick="ccSetSpeed(400)">FAST AUTO PLAY</button><button onclick="ccShowFullScorecard()">OPEN FULL SCORECARD</button></div><p class="small-text">Auto-play speed applies when you start Auto Play.</p>`;
}
function ccSetSpeed(ms){state.matchSpeed=ms;saveGame();toast('Auto-play speed updated');ccClose();}
function ccFieldPreset(style){
 const presets={attacking:[0,1,2,4,6,7,8,9,10,13,14],balanced:[0,1,3,4,6,7,9,10,12,13,14],defensive:[2,3,4,5,6,7,8,9,15,16,17]};
 state.fieldStyle=style;state.fieldPositions=presets[style];render();
}

function ccQuickDelivery(preset){
 const presets={
  yorker:{line:'middle',length:'yorker',angle:state.deliveryPlan?.angle||'over'},
  good:{line:'off-stump',length:'good',angle:state.deliveryPlan?.angle||'over'},
  bouncer:{line:'middle',length:'bouncer',angle:state.deliveryPlan?.angle||'over'},
  'wide-yorker':{line:'wide-off',length:'yorker',angle:state.deliveryPlan?.angle||'over'}
 };
 state.deliveryPlan=presets[preset]||presets.good;
 if(state.matchSim)state.matchSim.deliveryPlan={...state.deliveryPlan};
 saveGame();render();toast(`${preset.replace('-',' ').toUpperCase()} preset selected`);
}
function ccDeliveryBody(){const d=state.deliveryPlan||{line:'off-stump',length:'good',angle:'over'};return `<div class="cc-delivery-grid"><label>LINE<select id="cc-line"><option value="wide-off" ${d.line==='wide-off'?'selected':''}>Wide outside off</option><option value="off-stump" ${d.line==='off-stump'?'selected':''}>Off stump</option><option value="middle" ${d.line==='middle'?'selected':''}>Middle stump</option><option value="leg-stump" ${d.line==='leg-stump'?'selected':''}>Leg stump</option><option value="wide-leg" ${d.line==='wide-leg'?'selected':''}>Wide down leg</option></select></label><label>LENGTH<select id="cc-length"><option value="yorker" ${d.length==='yorker'?'selected':''}>Yorker</option><option value="full" ${d.length==='full'?'selected':''}>Full</option><option value="good" ${d.length==='good'?'selected':''}>Good length</option><option value="short" ${d.length==='short'?'selected':''}>Short</option><option value="bouncer" ${d.length==='bouncer'?'selected':''}>Bouncer</option></select></label><label>ANGLE<select id="cc-angle"><option value="over" ${d.angle==='over'?'selected':''}>Over the wicket</option><option value="around" ${d.angle==='around'?'selected':''}>Around the wicket</option></select></label></div><p class="small-text">Choose where and from which angle the bowler delivers. These choices will influence the match outcome simulation.</p>`}
function ccSaveDelivery(){state.deliveryPlan={line:document.getElementById('cc-line').value,length:document.getElementById('cc-length').value,angle:document.getElementById('cc-angle').value};saveGame();ccClose();toast('Bowling delivery plan saved');}

function ccSaveField(){state.fieldPositions=Array.from({length:11},(_,i)=>Number(document.getElementById('cc-field-'+i)?.value??0));saveGame();ccClose();toast('Field positions saved');}
function ccSetBowler(name){state.matchSim.bowler=name;saveGame();ccClose();toast(name+' selected as bowler');}
function ccPlayBall(){if(!state.matchSim||state.matchSim.complete)return;playMatchOver(1);}
function ccAutoPlay(){if(!state.matchSim)return;state.matchSim.auto=!state.matchSim.auto;saveGame();render();if(state.matchSim.auto){window.ccAutoTimer=setInterval(()=>{if(!state.matchSim||!state.matchSim.auto||state.matchSim.complete){clearInterval(window.ccAutoTimer);return;}playMatchOver();},state.matchSpeed||1200);}else clearInterval(window.ccAutoTimer);}
function ccShowFullScorecard(){state.ccModal='scorecard';render();}
function startMatchEngine() {
    const p=state.squads[state.team]||[];
    const xi=(state.xi||[]).map(n=>p.find(x=>x.name===n)).filter(Boolean);
    if(xi.length!==11||!state.captain||!state.wicketkeeper){toast('Pehle complete Playing XI, captain aur wicketkeeper set karo');showScreen('lineup');return;}
    const unavailable=xi.filter(x=>ensurePlayerCondition(x).injuryMatches>0);if(unavailable.length){toast('Injured player ko XI se hatao: '+unavailable.map(x=>x.name).join(', '));showScreen('lineup');return;}
    const fx=nextUserFixture(); const opp=TEAMS.find(t=>t.id===(fx?(fx.home===state.team?fx.away:fx.home):TEAMS.find(t=>t.id!==state.team).id));
    const oppPlayers=(state.squads[opp.id]||[]).slice(0,11);
    const fallback=oppPlayers.length?oppPlayers:xi.map((x,i)=>({...x,name:`${opp.name} Player ${i+1}`,overall:Math.max(65,(x.overall||75)-2)}));
    const tossWinner=null, tossDecision=null;
    state.matchSim={homeId:state.team,awayId:opp.id,xi:xi.map(x=>({...x,overall:playerEffectiveRating(x)})),oppXI:fallback.filter(x=>ensurePlayerCondition(x).injuryMatches===0).slice(0,11).map(x=>({...x,overall:playerEffectiveRating(x)})),innings:[],currentInnings:0,approach:'balanced',complete:false,auto:false,tossPending:true,tossStage:'call',tossCall:null,tossResult:null,tossWinner,tossDecision,conditions:{pitch:state.pitch||'Balanced',weather:state.weather||'Clear',outfield:state.outfield||'Fast',dew:state.dew||'None'}};
    state.ccModal=null;saveGame();render();
}
function callToss(call){
 const sim=state.matchSim;if(!sim?.tossPending||sim.tossStage!=='call')return;
 const result=Math.random()<0.5?'heads':'tails';sim.tossCall=call;sim.tossResult=result;
 sim.tossWinner=(call===result)?state.team:sim.awayId;
 sim.tossStage='decision';
 if(sim.tossWinner!==state.team)sim.tossDecision=Math.random()<0.5?'bat':'bowl';
 saveGame();render();
}
function confirmToss(choice){
 const sim=state.matchSim;if(!sim?.tossPending||sim.tossStage!=='decision')return;
 const userBatsFirst=sim.tossWinner===state.team?choice==='bat':sim.tossDecision==='bat';
 const firstId=userBatsFirst?state.team:sim.awayId, secondId=userBatsFirst?sim.awayId:state.team;
 const firstXI=firstId===state.team?sim.xi:sim.oppXI, secondXI=secondId===state.team?sim.xi:sim.oppXI;
 sim.innings=[createInnings(firstId,firstXI),createInnings(secondId,secondXI)];sim.currentInnings=0;sim.tossPending=false;sim.tossChoice=sim.tossWinner===state.team?choice:sim.tossDecision;sim.batterAggression={striker:'balanced',nonStriker:'balanced'};sim.strikePlan='rotate';sim.linkAggression=false;if(firstId===state.team){sim.tossPending=true;sim.tossStage='openers';}
 saveGame();render();
}
function confirmOpeners(){const sim=state.matchSim;if(!sim)return;const inn=sim.innings[sim.currentInnings];const a=document.getElementById('cc-opener-striker')?.value,b=document.getElementById('cc-opener-nonstriker')?.value;if(!a||!b||a===b){toast('Do alag opening batters select karo');return;}const first=inn.batting.find(x=>x.name===a),second=inn.batting.find(x=>x.name===b);inn.batting=[first,second,...inn.batting.filter(x=>x!==first&&x!==second)];inn.strikerIndex=0;sim.tossPending=false;sim.tossStage='done';saveGame();render();}
function setBatterAggression(playerName,value){
 const sim=state.matchSim;if(!sim)return;
 sim.batterAggression=sim.batterAggression||{};
 sim.batterAggression[playerName]=value;
 if(sim.linkAggression){
  const inn=sim.innings[sim.currentInnings];
  (inn?.batting||[]).filter(b=>!b.out).forEach(b=>sim.batterAggression[b.name]=value);
 }
 saveGame();render();
}
function setLinkAggression(on){
 const sim=state.matchSim;if(!sim)return;sim.linkAggression=!!on;
 if(on){const inn=sim.innings[sim.currentInnings],v=sim.batterAggression?.[inn?.batting?.[inn?.strikerIndex]?.name]||'balanced';sim.batterAggression=sim.batterAggression||{};(inn?.batting||[]).filter(b=>!b.out).forEach(b=>sim.batterAggression[b.name]=v);}
 saveGame();render();
}
function setStrikePlan(v){if(!state.matchSim)return;state.matchSim.strikePlan=v;saveGame();render();}
function ccChooseNextBatter(index){const inn=state.matchSim?.innings[state.matchSim.currentInnings];if(!inn||!inn.waitingForBatter)return;const player=inn.batting[index];if(!player||player.out)return;const current=inn.batting[inn.strikerIndex];if(current&&!current.out&&current!==player){const other=inn.batting.findIndex((x,i)=>i!==index&&!x.out);if(other>=0){inn.batting[index]=current;inn.batting[inn.strikerIndex]=player;}}inn.strikerIndex=inn.batting.indexOf(player);inn.waitingForBatter=false;saveGame();render();}
function setMatchApproach(v){if(state.matchSim){state.matchSim.approach=v;saveGame();render();}}

function ensureCareerRecords(){
 state.careerRecords=state.careerRecords||{};
 state.careerRecords[state.season]=state.careerRecords[state.season]||{};
 state.lifetimeRecords=state.lifetimeRecords||{};
 state.playerCareerStats=state.playerCareerStats||{};
}
function mergePlayerMatchRecord(name,teamId,bat={},bowl={},season=state.season){
 ensureCareerRecords();
 const add=obj=>{if(!obj[name])obj[name]={name,teamId,matches:0,runs:0,ballsFaced:0,fours:0,sixes:0,notOuts:0,outs:0,wickets:0,ballsBowled:0,runsConceded:0,best:0,bestBowlingWickets:0,bestBowlingRuns:999};return obj[name];};
 const update=r=>{r.teamId=teamId;r.matches++;r.runs+=Number(bat.runs||0);r.ballsFaced+=Number(bat.balls||0);r.fours+=Number(bat.fours||0);r.sixes+=Number(bat.sixes||0);if(bat&&Object.keys(bat).length){r.notOuts+=bat.out?0:1;r.outs+=bat.out?1:0;}r.best=Math.max(r.best,Number(bat.runs||0));r.wickets+=Number(bowl.wickets||0);r.ballsBowled+=Number(bowl.balls||0);r.runsConceded+=Number(bowl.runs||0);if(Number(bowl.wickets||0)>r.bestBowlingWickets||(Number(bowl.wickets||0)===r.bestBowlingWickets&&Number(bowl.runs||999)<r.bestBowlingRuns)){r.bestBowlingWickets=Number(bowl.wickets||0);r.bestBowlingRuns=Number(bowl.runs||0);}};
 update(add(state.lifetimeRecords));update(add(state.careerRecords[season]));
 const ps=state.playerCareerStats[name]||(state.playerCareerStats[name]={matches:0,runs:0,balls:0,fours:0,sixes:0,wickets:0,ballsBowled:0,conceded:0});
 ps.matches++;ps.runs+=Number(bat.runs||0);ps.balls+=Number(bat.balls||0);ps.fours+=Number(bat.fours||0);ps.sixes+=Number(bat.sixes||0);ps.wickets+=Number(bowl.wickets||0);ps.ballsBowled+=Number(bowl.balls||0);ps.conceded+=Number(bowl.runs||0);ps.overs=Number((ps.ballsBowled/6).toFixed(1));
}
function recordTeamMatchStats(teamId,battingRows=[],bowlingRows=[],season=state.season){
 const byName=new Map();
 battingRows.forEach(b=>{if(!b?.name)return;const x=byName.get(b.name)||{bat:{},bowl:{}};x.bat=b;byName.set(b.name,x);});
 bowlingRows.forEach(b=>{if(!b?.name)return;const x=byName.get(b.name)||{bat:{},bowl:{}};x.bowl=b;byName.set(b.name,x);});
 byName.forEach((x,name)=>mergePlayerMatchRecord(name,teamId,x.bat,x.bowl,season));
}
function applyCareerMatchRecords(sim){
 if(sim.recordsApplied)return;
 const teamRows={};[sim.homeId,sim.awayId].forEach(id=>teamRows[id]={bat:[],bowl:[]});
 (sim.innings||[]).forEach(inn=>{const bowlingTeam=sim.homeId===inn.teamId?sim.awayId:sim.homeId;if(teamRows[inn.teamId])teamRows[inn.teamId].bat.push(...(inn.batting||[]));if(teamRows[bowlingTeam])teamRows[bowlingTeam].bowl.push(...(inn.bowling||[]));});
 Object.entries(teamRows).forEach(([id,x])=>recordTeamMatchStats(id,x.bat,x.bowl,state.season));
 sim.recordsApplied=true;
}
function recordsCentre(){
 ensureCareerRecords();
 const all=Object.values(state.careerRecords[state.season]||{});
 const season=all.slice().sort((a,b)=>b.runs-a.runs||b.sixes-a.sixes);
 const wickets=all.slice().sort((a,b)=>b.wickets-a.wickets||a.runsConceded-b.runsConceded);
 const sixes=all.slice().sort((a,b)=>b.sixes-a.sixes);
 const fours=all.slice().sort((a,b)=>b.fours-a.fours);
 const strike=all.filter(p=>p.ballsFaced>=30).sort((a,b)=>(b.runs/b.ballsFaced)-(a.runs/a.ballsFaced));
 const economy=all.filter(p=>p.ballsBowled>=24).sort((a,b)=>(a.runsConceded/a.ballsBowled)-(b.runsConceded/b.ballsBowled));
 const life=Object.values(state.lifetimeRecords||{}).sort((a,b)=>b.runs-a.runs);
 const mvp=all.slice().sort((a,b)=>(b.runs+b.wickets*20+b.sixes*2)-(a.runs+a.wickets*20+a.sixes*2));
 const table=(arr,kind)=>arr.length?`<div class="table-wrap"><table><thead><tr><th>#</th><th>Player</th><th>Team</th><th>${kind==='bowl'?'Wkts':kind==='sixes'?'6s':kind==='fours'?'4s':kind==='strike'?'SR':kind==='economy'?'Econ':kind==='average'?'Avg':'Runs'}</th><th>Mat</th><th>${kind==='bowl'?'Best bowling':kind==='strike'?'Runs / Balls':kind==='economy'?'Overs':'Best score'}</th></tr></thead><tbody>${arr.slice(0,15).map((p,i)=>{const v=kind==='bowl'?p.wickets:kind==='sixes'?p.sixes:kind==='fours'?p.fours:kind==='strike'?(p.ballsFaced?(p.runs/p.ballsFaced*100).toFixed(1):'—'):kind==='economy'?(p.ballsBowled?(p.runsConceded/(p.ballsBowled/6)).toFixed(2):'—'):kind==='average'?(p.outs?(p.runs/p.outs).toFixed(2):'—'):p.runs;const best=kind==='bowl'?(p.bestBowlingWickets?`${p.bestBowlingWickets}/${p.bestBowlingRuns===999?0:p.bestBowlingRuns}`:'—'):kind==='strike'?`${p.runs}/${p.ballsFaced}`:kind==='economy'?`${Math.floor(p.ballsBowled/6)}.${p.ballsBowled%6}`:p.best;return `<tr><td>${i+1}</td><td><b>${esc(p.name)}</b></td><td>${teamName(p.teamId)}</td><td>${v}</td><td>${p.matches}</td><td>${best}</td></tr>`;}).join('')}</tbody></table></div>`:'<p class="muted">Records will appear after completed matches.</p>';
 const avg=p=>p.outs?(p.runs/p.outs).toFixed(2):p.runs?'Not out':'—';
 return `<div class="section-head"><div><div class="eyebrow">SEASON ARCHIVE</div><h2>Player Records & Awards</h2><p class="muted">Season ${state.season} statistics · season and lifetime leaderboards.</p></div><button class="ghost" onclick="showScreen('tournament')">← Tournament</button></div>
 <div class="cards"><div class="card"><h3>🧡 Orange Cap</h3><h2>${season[0]?esc(season[0].name):'—'}</h2><p>${season[0]?.runs||0} runs</p></div><div class="card"><h3>💜 Purple Cap</h3><h2>${wickets[0]?esc(wickets[0].name):'—'}</h2><p>${wickets[0]?.wickets||0} wickets</p></div><div class="card"><h3>🏆 Season MVP</h3><h2>${mvp[0]?esc(mvp[0].name):'—'}</h2><p>${mvp[0]?mvp[0].runs+mvp[0].wickets*20+mvp[0].sixes*2:0} impact points</p></div></div>
 <div class="cards"><div class="card"><h3>Most Sixes</h3><h2>${sixes[0]?esc(sixes[0].name):'—'}</h2><p>${sixes[0]?.sixes||0} sixes</p></div><div class="card"><h3>Most Fours</h3><h2>${fours[0]?esc(fours[0].name):'—'}</h2><p>${fours[0]?.fours||0} fours</p></div><div class="card"><h3>Best Strike Rate</h3><h2>${strike[0]?esc(strike[0].name):'—'}</h2><p>${strike[0]?(strike[0].runs/strike[0].ballsFaced*100).toFixed(1):'—'}</p></div></div>
 <div class="panel"><h3>Orange Cap · Most Runs</h3>${table(season,'bat')}</div><div class="panel"><h3>Purple Cap · Most Wickets</h3>${table(wickets,'bowl')}</div><div class="panel"><h3>Best Batting Average</h3>${table(all.filter(p=>p.outs>=1).sort((a,b)=>(b.runs/b.outs)-(a.runs/a.outs)),'average')}</div><div class="panel"><h3>Best Strike Rate · Minimum 30 balls</h3>${table(strike,'strike')}</div><div class="panel"><h3>Best Bowling Economy · Minimum 24 balls</h3>${table(economy,'economy')}</div><div class="panel"><h3>Most Sixes</h3>${table(sixes,'sixes')}</div><div class="panel"><h3>Most Fours</h3>${table(fours,'fours')}</div><div class="panel"><h3>Career batting records</h3>${table(life,'bat')}</div>
 <div class="panel"><h3>Season awards</h3><p>Orange Cap: ${season[0]?esc(season[0].name):'Pending'} · Purple Cap: ${wickets[0]?esc(wickets[0].name):'Pending'} · MVP: ${mvp[0]?esc(mvp[0].name):'Pending'}</p><p class="small-text">MVP game-defined score: runs + 20 per wicket + 2 per six. Minimum qualification: 30 balls for strike rate and 24 balls for economy.</p></div>`;
}

function cricketSkill(p, kind) {
    const skills=(p?.skills||[]).join(' ').toLowerCase();
    const role=(p?.role||'').toLowerCase();
    const rating=Number(p?.overall||65);
    if(kind==='bat'){
        let bonus=0;
        if(skills.includes('batting')||role.includes('batter')||role.includes('wk'))bonus+=3;
        if(skills.includes('top order'))bonus+=2;
        if(skills.includes('power'))bonus+=2;
        return rating+bonus;
    }
    let bonus=0;
    if(skills.includes('bowling')||skills.includes('wicket taker')||role.includes('bowler'))bonus+=5;
    if(role.includes('all-rounder'))bonus+=1;
    return rating+bonus;
}
function chooseMatchBowler(sim, bowl, inn, overNo) {
    const figures=inn.bowling||[];
    const eligible=bowl.filter(p=>(figures.find(f=>f.name===p.name)?.balls||0)<24);
    const pool=eligible.length?eligible:bowl;
    if(sim.bowler){const chosen=pool.find(p=>p.name===sim.bowler);if(chosen)return chosen;}
    const ranked=pool.slice().sort((a,b)=>cricketSkill(b,'bowl')-cricketSkill(a,'bowl'));
    const top=ranked.slice(0,Math.min(4,ranked.length));
    const previous=figures.length?figures[figures.length-1].name:'';
    const options=top.filter(p=>p.name!==previous);
    const pickFrom=options.length?options:top;
    return pickFrom[(overNo+Math.floor(Math.random()*pickFrom.length))%pickFrom.length]||pool[0];
}
function weightedCricketOutcome(weights){
    const total=weights.reduce((a,b)=>a+b,0);let r=Math.random()*total;
    for(let i=0;i<weights.length;i++){r-=weights[i];if(r<=0)return [0,1,2,3,4,6][i];}
    return 0;
}
function playMatchOver(ballCount=6) {
    const sim=state.matchSim;if(!sim||sim.complete)return;
    const inn=sim.innings[sim.currentInnings];if(inn.waitingForBatter)return;
    const bat=sim.currentInnings===0?sim.xi:sim.oppXI;
    const bowl=sim.currentInnings===0?sim.oppXI:sim.xi;
    let legalDelivered=0, safety=0;
    while(legalDelivered<ballCount && safety++<ballCount+8){
        if(inn.balls>=120||inn.wickets>=10||(inn.target&&inn.runs>=inn.target))break;
        const available=inn.batting.filter(x=>!x.out);if(!available.length)break;
        let batter=inn.batting[inn.strikerIndex];
        if(!batter||batter.out){batter=available[0];inn.strikerIndex=inn.batting.indexOf(batter);}
        const batterProfile=bat.find(x=>x.name===batter.name)||bat[0];
        const overNo=Math.floor(inn.balls/6);
        const bowler=chooseMatchBowler(sim,bowl,inn,overNo)||bowl[0];
        if(!bowler)break;
        const batSkill=cricketSkill(batterProfile,'bat'), bowlSkill=cricketSkill(bowler,'bowl');
        const skillDiff=Math.max(-18,Math.min(18,batSkill-bowlSkill));
        const delivery=sim.deliveryPlan||state.deliveryPlan||{line:'off-stump',length:'good',angle:'over'};
        const personal=sim.batterAggression?.[batter.name]||sim.batterAggression?.[inn.strikerIndex===0?'striker':'nonStriker']||'balanced';const approach=personal!=='balanced'?personal:(sim.approach||'balanced');
        // Outcome weights: dot, 1, 2, 3, 4, 6. Ratings and tactics shift probabilities.
        let w=[31,31,9,1.5,17,7.5];
        const shift=skillDiff*.22;
        w[0]-=shift*.20;w[1]-=shift*.12;w[4]+=shift*.20;w[5]+=shift*.12;
        if(approach==='aggressive'){w[0]-=5;w[1]-=4;w[2]+=1;w[4]+=4;w[5]+=4;}
        if(approach==='defensive'){w[0]+=7;w[1]+=3;w[4]-=5;w[5]-=3;}
        if(delivery.length==='yorker'){w[0]+=5;w[4]-=2;w[5]-=1;}
        if(delivery.length==='short'||delivery.length==='bouncer'){w[0]-=1;w[2]+=1;w[4]+=.5;w[5]+=.5;}
        const cond=sim.conditions||{},pitch=cond.pitch||'Balanced';
        if(pitch==='Batting friendly'){w[4]+=2;w[5]+=1;w[0]-=2;}
        if(pitch==='Bowling friendly'||pitch==='Slow'){w[0]+=3;w[4]-=1.5;w[5]-=1;}
        if(cond.outfield==='Fast'){w[4]+=.8;w[5]+=.3;}
        if(cond.outfield==='Slow'){w[4]-=1;w[5]-=.5;w[0]+=.8;}
        if(approach==='aggressive'&&delivery.line==='wide-off'){w[4]+=.8;w[5]+=.8;}
        w=w.map(x=>Math.max(.2,x));
        const outcome=weightedCricketOutcome(w);
        const line=delivery.line||'off-stump';
        let wicketChance=.061-(skillDiff*.0010);
        if(line==='off-stump'||line==='middle')wicketChance+=.008;
        if(delivery.length==='yorker'||delivery.length==='bouncer')wicketChance+=.012;
        if(pitch==='Bowling friendly'||pitch==='Slow')wicketChance+=.012;
        if(pitch==='Batting friendly')wicketChance-=.012;
        if(cond.weather==='Cloudy'||cond.weather==='Overcast')wicketChance+=.006;
        if(cond.dew==='Heavy'&&sim.currentInnings===1)wicketChance-=.005;
        if((sim.fieldStyle||state.fieldStyle)==='attacking')wicketChance+=.008;
        if(approach==='aggressive')wicketChance+=.012;
        if(approach==='defensive')wicketChance-=.008;
        wicketChance=Math.max(.035,Math.min(.14,wicketChance));
        // Extras are separate from batter runs; wides do not count as legal balls.
        const extraRoll=Math.random();
        const isWide=extraRoll<.018 && line.startsWith('wide');
        const isNoBall=!isWide && extraRoll<.027 && (delivery.length==='full'||delivery.length==='short'||Math.random()<.45);
        let batterRuns=outcome;
        let dismissal=Math.random()<wicketChance;
        if(isWide){
            inn.runs+=1;inn.extras=(inn.extras||0)+1;inn.wides=(inn.wides||0)+1;
            inn.commentary.push(`${overNo}.${inn.balls%6+1} ${bowler.name} to ${batter.name}: WIDE · 1 extra`);
            let fig=inn.bowling.find(x=>x.name===bowler.name);if(!fig){fig={name:bowler.name,overs:'0.0',runs:0,wickets:0,balls:0,wides:0,noBalls:0};inn.bowling.push(fig);}fig.runs++;fig.wides=(fig.wides||0)+1;continue;
        }
        if(isNoBall){inn.runs+=1;inn.extras=(inn.extras||0)+1;inn.noBalls=(inn.noBalls||0)+1;dismissal=false;}
        // A no-ball is a legal batter-faced ball but does not count in the bowler's over.
        if(!isNoBall){inn.balls++;legalDelivered++;}
        batter.balls++;
        let fig=inn.bowling.find(x=>x.name===bowler.name);
        if(!fig){fig={name:bowler.name,overs:'0.0',runs:0,wickets:0,balls:0,wides:0,noBalls:0};inn.bowling.push(fig);}
        if(isNoBall){fig.runs++;fig.noBalls=(fig.noBalls||0)+1;}
        if(dismissal){
            batter.out=true;inn.wickets++;fig.wickets++;
            const nextBatter=inn.batting.findIndex((x,idx)=>idx>inn.strikerIndex&&!x.out);
            if(nextBatter>=0)inn.strikerIndex=nextBatter;else {const fallbackNext=inn.batting.findIndex(x=>!x.out);if(fallbackNext>=0)inn.strikerIndex=fallbackNext;}
            if(inn.teamId===state.team && inn.wickets<10 && inn.balls<120){inn.waitingForBatter=true;}
            inn.commentary.push(`${overNo}.${(inn.balls%6)||6} ${bowler.name} to ${batter.name}: OUT! ${isNoBall?'(run out on no-ball)':''}`);if(inn.waitingForBatter)break;
        }else{
            batter.runs+=batterRuns;inn.runs+=batterRuns;fig.runs+=batterRuns;
            if(batterRuns===4)batter.fours++;if(batterRuns===6)batter.sixes++;
            if(batterRuns%2===1){const nextIdx=inn.batting.findIndex((x,idx)=>idx!==inn.strikerIndex&&!x.out);if(nextIdx>=0&&sim.strikePlan!=='keep')inn.strikerIndex=nextIdx;}
            inn.commentary.push(`${overNo}.${(inn.balls%6)||6} ${bowler.name} to ${batter.name}: ${batterRuns===0?'no run':batterRuns+' runs'}${isNoBall?' + no-ball':''}`);
        }
        if(!isNoBall){fig.balls++;fig.overs=`${Math.floor(fig.balls/6)}.${fig.balls%6}`;}
        if(inn.balls>0&&inn.balls%6===0){const nextIdx=inn.batting.findIndex((x,idx)=>idx!==inn.strikerIndex&&!x.out);if(nextIdx>=0&&sim.strikePlan!=='keep')inn.strikerIndex=nextIdx;}
    }
    if(inn.balls>=120||inn.wickets>=10||(inn.target&&inn.runs>=inn.target)){
        inn.done=true;
        if(sim.currentInnings===0){sim.innings[1].target=inn.runs+1;sim.currentInnings=1;sim.bowler=null;if(sim.innings[1].teamId===state.team){sim.tossPending=true;sim.tossStage='openers';}toast('First innings complete. Chase begins!');}
        else {sim.complete=true;sim.auto=false;clearInterval(window.ccAutoTimer);applyMatchdayCondition(sim);applyCareerMatchRecords(sim);const first=sim.innings[0],second=sim.innings[1];const userInnings=first.teamId===state.team?first:second;const oppInnings=first.teamId===state.team?second:first;const userRuns=userInnings.runs,oppRuns=oppInnings.runs;const tied=userRuns===oppRuns,won=userRuns>oppRuns;const userBattedFirst=first.teamId===state.team;const margin=won?(userBattedFirst?`${userRuns-oppRuns} runs`:`${10-userInnings.wickets} wickets`):(userBattedFirst?`${10-oppInnings.wickets} wickets`:`${oppRuns-userRuns} runs`);const result=tied?'Match tied':`${teamName(won?state.team:sim.awayId)} won by ${margin}`;state.lastMatch={score:`${teamName(first.teamId)} ${first.runs}/${first.wickets} · ${teamName(second.teamId)} ${second.runs}/${second.wickets}`,result,detail:`${result}. Full innings scorecards saved.`};const oppId=sim.awayId;state.points[state.team]=(state.points[state.team]||0)+(won?2:tied?1:0);ensureSeasonData();const fx=nextUserFixture();if(fx){fx.status='Played';fx.result=result;fx.score=state.lastMatch.score;const homeInn=sim.innings.find(x=>x.teamId===fx.home)||first,awayInn=sim.innings.find(x=>x.teamId===fx.away)||second;addSeasonScore(fx.home,fx.away,homeInn.runs,awayInn.runs,nrrBalls(homeInn),nrrBalls(awayInn));if(won){state.wins[state.team]=(state.wins[state.team]||0)+1;state.losses[oppId]=(state.losses[oppId]||0)+1;state.points[oppId]=state.points[oppId]||0;}else if(tied){state.ties[state.team]=(state.ties[state.team]||0)+1;state.ties[oppId]=(state.ties[oppId]||0)+1;state.points[oppId]=(state.points[oppId]||0)+1;}else{state.losses[state.team]=(state.losses[state.team]||0)+1;state.wins[oppId]=(state.wins[oppId]||0)+1;state.points[oppId]=(state.points[oppId]||0)+2;}state.matchHistory.push({...fx});}state.matchNo++;state.stage='manager';toast(result);}
    }
    saveGame();render();
}

function buildSeasonFixtures(){
 const ids=TEAMS.map(t=>t.id),arr=ids.slice(),rounds=[];
 // 9-round single round robin using the circle method; reverse venues in rounds 10-18,
 // then take the first five return rounds to create the 14-match IPL league format.
 for(let r=0;r<9;r++){
  const pairs=[];for(let i=0;i<5;i++){const a=arr[i],b=arr[9-i];pairs.push({home:r%2?b:a,away:r%2?a:b,round:r+1});}
  rounds.push(pairs);const fixed=arr[0],tail=arr.slice(1);tail.unshift(tail.pop());arr.splice(0,arr.length,fixed,...tail);
 }
 const fixtures=[];rounds.forEach((pairs,r)=>pairs.forEach(p=>fixtures.push({id:fixtures.length+1,home:p.home,away:p.away,round:r+1,status:'Upcoming',result:''})));
 [0,1,2,3,4].forEach((r,k)=>rounds[r].forEach(p=>fixtures.push({id:fixtures.length+1,home:p.away,away:p.home,round:10+k,status:'Upcoming',result:''})));
 return fixtures;
}
function ensureSeasonData(){
 if(!Array.isArray(state.fixtures)||state.fixtures.length!==70) state.fixtures=buildSeasonFixtures();
 if(!Array.isArray(state.matchHistory)) state.matchHistory=[];
 if(!state.points) state.points={};
 if(!state.wins) state.wins={};
 if(!state.losses) state.losses={};
 if(!state.ties) state.ties={};
 if(!state.seasonStats) state.seasonStats={};
 if(!state.playoffs) state.playoffs={status:'locked',matches:[],champion:null};
 TEAMS.forEach(t=>{if(!state.seasonStats[t.id])state.seasonStats[t.id]={runsFor:0,ballsFor:0,runsAgainst:0,ballsAgainst:0};});
}
function nextUserFixture(){
 ensureSeasonData();
 return state.fixtures.find(f=>f.status==='Upcoming'&&(f.home===state.team||f.away===state.team))||null;
}
function teamPlayed(id){ensureSeasonData();return state.fixtures.filter(f=>f.status==='Played'&&(f.home===id||f.away===id)).length;}

function teamStrength(id){const sq=state.squads[id]||[];if(!sq.length)return 70;return sq.reduce((a,p)=>a+playerEffectiveRating(p),0)/sq.length;}
function nrrFor(id){const x=state.seasonStats?.[id];if(!x||!x.ballsFor||!x.ballsAgainst)return 0;return x.runsFor/(x.ballsFor/6)-x.runsAgainst/(x.ballsAgainst/6);}
function nrrBalls(inn){return inn.wickets>=10?120:Math.max(1,Number(inn.balls)||120);}
function addSeasonScore(home,away,hr,ar,hb=120,ab=120){ensureSeasonData();const h=state.seasonStats[home],a=state.seasonStats[away];h.runsFor+=hr;h.ballsFor+=hb;h.runsAgainst+=ar;h.ballsAgainst+=ab;a.runsFor+=ar;a.ballsFor+=ab;a.runsAgainst+=hr;a.ballsAgainst+=hb;}
function makeAIScorecard(teamId,bowlingTeamId,total,wickets,balls){
 const players=(state.squads[teamId]||[]).slice(0,11),bowlingPlayers=(state.squads[bowlingTeamId]||[]).slice(0,11);if(!players.length)return {batting:[],bowling:[]};
 const bat=players.map((p,i)=>({name:p.name,runs:0,balls:0,fours:0,sixes:0,out:i<wickets}));
 let left=total, faced=0;
 for(let i=0;i<bat.length;i++){
  const remaining=bat.length-i, share=i===bat.length-1?left:Math.max(0,Math.round(left*(i<3?.17:i<6?.11:.06)+(Math.random()-.5)*9));
  const score=Math.min(left,share);bat[i].runs=score;left-=score;
  const b=Math.max(1,Math.round(score/(i<4?1.45:1.05)+(Math.random()*8)));bat[i].balls=b;faced+=b;
  bat[i].fours=Math.min(Math.floor(score/4),Math.max(0,Math.round(score/11)));bat[i].sixes=Math.min(Math.floor((score-bat[i].fours*4)/6),Math.max(0,Math.round(score/24)));
 }
 if(left>0)bat[bat.length-1].runs+=left;
 const bowl=bowlingPlayers.map((p,i)=>({name:p.name,runs:0,wickets:0,balls:0,overs:'0.0'}));
 const bowlers=bowl.slice().sort((a,b)=>((bowlingPlayers.find(x=>x.name===b.name)?.overall||65)-(bowlingPlayers.find(x=>x.name===a.name)?.overall||65))).slice(0,5);
 let remainBalls=120,remainW=wickets,remainRuns=total;
 bowlers.forEach((b,i)=>{const count=i===4?remainBalls:Math.min(remainBalls,Math.floor(120/5));b.balls=count;remainBalls-=count;b.wickets=i===4?remainW:Math.min(remainW,Math.max(0,Math.round(wickets/5+(Math.random()-.5)*1.5)));remainW-=b.wickets;b.runs=i===4?remainRuns:Math.min(remainRuns,Math.max(0,Math.round(total/5+(Math.random()-.5)*18)));remainRuns-=b.runs;b.overs=`${Math.floor(b.balls/6)}.${b.balls%6}`;});
 return {batting:bat,bowling:bowlers};
}
function recordAIFixtureStats(homeId,awayId,homeCard,awayCard){recordTeamMatchStats(homeId,[...(homeCard.batting||[])],[...(awayCard.bowling||[])],state.season);recordTeamMatchStats(awayId,[...(awayCard.batting||[])],[...(homeCard.bowling||[])],state.season);}
function simulateAIFixture(f,allowUserFixture=false){
 if(f.status==='Played'||(!allowUserFixture&&(f.home===state.team||f.away===state.team)))return;
 const hs=teamStrength(f.home),as=teamStrength(f.away);
 const homeScore=Math.max(95,Math.round(155+(hs-as)*.55+(Math.random()-.5)*55));
 const awayScore=Math.max(90,Math.round(150+(as-hs)*.55+(Math.random()-.5)*55));
 const homeW=5+Math.floor(Math.random()*5),awayW=5+Math.floor(Math.random()*5);
 const homeBalls=homeW===10?120:120,awayBalls=awayW===10?120:Math.max(72,Math.min(120,Math.round(95+Math.random()*25)));
 const homeCard=makeAIScorecard(f.home,f.away,homeScore,homeW,homeBalls),awayCard=makeAIScorecard(f.away,f.home,awayScore,awayW,awayBalls);
 const tied=homeScore===awayScore,homeWin=homeScore>awayScore,winner=tied?null:(homeWin?f.home:f.away),loser=tied?null:(homeWin?f.away:f.home);
 f.status='Played';f.score=`${teamName(f.home)} ${homeScore}/${homeW} · ${teamName(f.away)} ${awayScore}/${awayW}`;
 f.result=tied?'Match tied':`${teamName(winner)} won by ${homeWin?homeScore-awayScore:awayScore-homeScore} runs`;f.simulated=true;f.playerStats={home:homeCard,away:awayCard};
 if(tied){state.points[f.home]=(state.points[f.home]||0)+1;state.points[f.away]=(state.points[f.away]||0)+1;state.ties[f.home]=(state.ties[f.home]||0)+1;state.ties[f.away]=(state.ties[f.away]||0)+1;}else{state.points[winner]=(state.points[winner]||0)+2;state.wins[winner]=(state.wins[winner]||0)+1;state.losses[loser]=(state.losses[loser]||0)+1;}
 addSeasonScore(f.home,f.away,homeScore,awayScore,nrrBalls({wickets:homeW,balls:homeBalls}),nrrBalls({wickets:awayW,balls:awayBalls}));
 recordAIFixtureStats(f.home,f.away,homeCard,awayCard);state.matchHistory.push({...f});
 applyTeamMatchCondition(f.home,(state.squads[f.home]||[]).slice(0,11).map(p=>p.name),{});applyTeamMatchCondition(f.away,(state.squads[f.away]||[]).slice(0,11).map(p=>p.name),{});
}

async function simulateMyNextFixture(){
 ensureSeasonData();
 const f=nextUserFixture();
 if(activeRoom&&f&&roomPlayerForTeam(f.home===state.team?f.away:f.home)){
  const opponent=f.home===state.team?f.away:f.home;
  const mine=matchIntentFor(f.id,state.team),theirs=matchIntentFor(f.id,opponent);
  if(!mine||!theirs||mine.intent!=='simulate'||theirs.intent!=='simulate'){toast('Friend vs Friend AI simulation ke liye dono managers ki consent zaroori hai');return;}
  if(!activeRoom.isHost){toast('Mutual consent ke baad AI simulation host karega');return;}
 }
 if(!f){toast('Aapka koi upcoming league match nahi hai');return;}
 if(!confirm(`${teamName(f.home)} vs ${teamName(f.away)} ko AI se simulate karein? Result season mein save ho jayega.`))return;
 simulateAIFixture(f,true);
 saveGame();render();
 if(activeRoom&&roomPlayerForTeam(f.home===state.team?f.away:f.home)) await publishRoomState(false);
 toast('Match simulate ho gaya · result aur points table update ho gaye');
}
async function setFixtureAvailability(fixtureId,value){
 ensureSeasonData();
 const f=state.fixtures.find(x=>Number(x.id)===Number(fixtureId));
 if(!f||f.status==='Played')return;
 if(activeRoom&&['auction','tournament'].includes(activeRoom.status)){await submitRoomMatchResponse(fixtureId,value);return;}
 f.availability=f.availability||{};f.availability[state.team]=value;
 saveGame();render();
 toast(value==='available'?'Aap match ke liye available mark ho gaye':'Aapne match ke liye not available mark kiya');
}

function simulateAIThroughNextRound(){if(activeRoom&&!activeRoom.isHost){toast('AI vs AI simulation host control karta hai');return;}ensureSeasonData();const next=nextUserFixture();const limit=next?next.round:14;let count=0;state.fixtures.forEach(f=>{if(f.round<=limit&&f.status==='Upcoming'&&f.home!==state.team&&f.away!==state.team){simulateAIFixture(f);count++;}});saveGame();toast(`${count} AI league matches simulated`);render();}
function simulateRemainingAI(){if(activeRoom&&!activeRoom.isHost){toast('AI vs AI simulation host control karta hai');return;}ensureSeasonData();let count=0;state.fixtures.forEach(f=>{if(f.status==='Upcoming'&&f.home!==state.team&&f.away!==state.team){simulateAIFixture(f);count++;}});saveGame();toast(`${count} remaining AI matches simulated`);render();}
function standingsRows(){return TEAMS.map(t=>({t,played:teamPlayed(t.id),pts:state.points[t.id]||0,w:state.wins[t.id]||0,l:state.losses[t.id]||0,tie:state.ties[t.id]||0,nrr:nrrFor(t.id)})).sort((a,b)=>b.pts-a.pts||b.nrr-a.nrr||b.w-a.w);}
function createPlayoffs(){
 ensureSeasonData();
 if(state.fixtures.some(f=>f.status!=='Played')){toast('League phase abhi complete nahi hui');return;}
 if(state.playoffs&&['in_progress','complete'].includes(state.playoffs.status)){toast('Playoffs pehle se generate ho chuke hain');return;}
 const top=standingsRows().slice(0,4).map(x=>x.t.id);
 state.playoffs={status:'in_progress',format:'IPL-4-team',qualifiers:top.map((id,i)=>({seed:i+1,team:id})),matches:[
  {id:'q1',name:'Qualifier 1',a:top[0],b:top[1],status:'pending',winner:null,score:''},
  {id:'eliminator',name:'Eliminator',a:top[2],b:top[3],status:'pending',winner:null,score:''}
 ],champion:null};
 saveGame();render();toast('Top 4 qualify ho gayi. Playoffs ab match-by-match aage badhenge.');
}
function nextPlayoffMatch(){
 const p=state.playoffs;if(!p||p.status!=='in_progress')return null;
 return p.matches.find(m=>m.status==='pending')||null;
}
function playNextPlayoffMatch(){
 const p=state.playoffs;if(!p||p.status!=='in_progress'){toast('Pehle playoffs generate karo');return;}
 const m=nextPlayoffMatch();if(!m){toast('Koi pending playoff match nahi');return;}
 if(activeRoom){
  if(!activeRoom.isHost){toast('Playoff results host control karta hai');return;}
  const humans=roomHumanTeamIds();
  if(humans.has(m.a)||humans.has(m.b)){toast('Is playoff mein human manager shamil hai. Shared manual match flow agle phase mein aayega; abhi ise simulate nahi kiya.');return;}
 }
 const ar=Math.round(155+(teamStrength(m.a)-teamStrength(m.b))*.5+(Math.random()-.5)*30);
 const br=Math.round(155+(teamStrength(m.b)-teamStrength(m.a))*.5+(Math.random()-.5)*30);
 m.score=`${teamName(m.a)} ${ar}/7 · ${teamName(m.b)} ${br}/8`;
 m.winner=ar>=br?m.a:m.b;m.status='played';m.completedAt=new Date().toISOString();
 if(m.id==='q1'){
  const loser=m.winner===m.a?m.b:m.a;
  p.matches.push({id:'q2',name:'Qualifier 2',a:loser,b:null,status:'waiting',winner:null,score:''});
 }
 if(m.id==='eliminator'){
  const q1=p.matches.find(x=>x.id==='q1'),q2=p.matches.find(x=>x.id==='q2');
  if(q2){q2.b=m.winner;q2.status='pending';}
 }
 if(m.id==='q2'){
  const q1=p.matches.find(x=>x.id==='q1');
  p.matches.push({id:'final',name:'Final',a:q1.winner,b:m.winner,status:'pending',winner:null,score:''});
 }
 if(m.id==='final'){p.champion=m.winner;p.status='complete';p.completedAt=new Date().toISOString();}
 saveGame();render();
 if(activeRoom&&activeRoom.isHost)publishRoomState(false);
 toast(m.name+' complete · '+teamName(m.winner)+' won');
}


function roomHumanTeamIds(){
 if(!activeRoom)return new Set([state.team].filter(Boolean));
 return new Set((activeRoom.players||[]).map(p=>p.team_id).filter(Boolean));
}
function isRoomHost(){return !!(activeRoom&&activeRoom.isHost);}
// True only while an online friends room is running its auction.
// The auction renderer uses this to hide the single-player Hammer Down control.
function isFriendsAuction(){return !!(activeRoom && activeRoom.status === 'auction');}
function roomAIFixtureEligible(f,humanTeams){
 return f.status==='Upcoming'&&!humanTeams.has(f.home)&&!humanTeams.has(f.away);
}
async function hostSimulateSharedAIMatches(mode,round){
 if(!activeRoom||!activeRoom.isHost){toast('AI vs AI matches sirf room host simulate kar sakta hai');return;}
 if(!['auction','tournament'].includes(activeRoom.status)){toast('Pehle host room ka auction complete karke season start kare');return;}
 ensureSeasonData();
 const humanTeams=roomHumanTeamIds();
 const candidates=state.fixtures.filter(f=>roomAIFixtureEligible(f,humanTeams)&&(mode==='round'?f.round===Number(round):true));
 if(!candidates.length){toast('Is selection mein koi pending AI vs AI match nahi hai');return;}
 const label=mode==='round'?`Round ${round} ke ${candidates.length} AI vs AI matches`:`${candidates.length} remaining AI vs AI matches`;
 if(!confirm(`${label} simulate karein? Ye results ek baar generate honge aur sabhi room players ke season mein share honge.`))return;
 if(window.cmSharedAISimulating)return;
 window.cmSharedAISimulating=true;
 try{
  let count=0;
  candidates.forEach(f=>{if(roomAIFixtureEligible(f,humanTeams)){simulateAIFixture(f);count++;}});
  state.lastSharedAISimulation={mode,round:mode==='round'?Number(round):null,count,by:activeRoom.code||'host',at:new Date().toISOString()};
  saveGame();
  await publishRoomState(true);
  toast(`${count} AI vs AI matches simulate hue aur room state publish ki gayi`);
  render();
 }catch(e){
  console.error('Shared AI simulation failed',e);
  toast('Simulation ya shared sync mein problem hui. Host room refresh karke status check kare.');
 }finally{window.cmSharedAISimulating=false;}
}
function simulateAIRound(round){
 if(activeRoom&&!activeRoom.isHost){toast('AI vs AI simulation host control karta hai');return;}
 ensureSeasonData();let count=0;
 state.fixtures.filter(f=>f.round===Number(round)&&f.status==='Upcoming'&&f.home!==state.team&&f.away!==state.team).forEach(f=>{simulateAIFixture(f);count++;});
 saveGame();toast(`Round ${round}: ${count} AI matches simulated`);render();
}
function selectSeasonRound(round){state.calendarRound=Math.max(1,Math.min(14,Number(round)||1));saveGame();render();}
function tournament() {
 ensureSeasonData();
 const rows=standingsRows();
 const next=nextUserFixture();
 const allDone=state.fixtures.every(f=>f.status==='Played');
 const selected=Math.max(1,Math.min(14,Number(state.calendarRound)|| (next?next.round:1)));
 state.calendarRound=selected;
 const roundFixtures=state.fixtures.filter(f=>f.round===selected);
 const userFixtures=state.fixtures.filter(f=>f.home===state.team||f.away===state.team);
 const played=state.fixtures.filter(f=>f.status==='Played').length;
 const roundDone=roundFixtures.every(f=>f.status==='Played');
 const fixtureRow=f=>`<tr><td>#${f.id}</td><td><strong>${teamName(f.home)}</strong></td><td>v</td><td><strong>${teamName(f.away)}</strong></td><td>${f.status==='Played'?`<span class="pill green">Played</span><br>${f.result||''}<br><small>${f.score||''}</small>`:`<span class="pill">Upcoming</span>${(f.home===state.team||f.away===state.team)?'<br><span class="pill" style="margin-top:5px">YOUR MATCH</span>':''}${activeRoom?`<br><small>${matchResponseLabel(f.id,f.home)} · ${matchResponseLabel(f.id,f.away)}</small>`:(f.availability?.[state.team]?`<br><small>${f.availability[state.team]==='available'?'You are available':'You are unavailable'}</small>`:'')}`}</td></tr>`;
 const roundButtons=Array.from({length:14},(_,i)=>{const r=i+1,fs=state.fixtures.filter(f=>f.round===r),done=fs.filter(f=>f.status==='Played').length;return `<button class="tab ${selected===r?'active':''}" onclick="selectSeasonRound(${r})">Round ${r}<small style="display:block;font-size:10px;opacity:.8">${done}/5 played</small></button>`}).join('');
 return `<div class="section-head"><div><div class="eyebrow">IPL ${state.season} · SEASON MANAGEMENT</div><h2>Tournament Centre</h2><p class="muted">Full league calendar · 70 fixtures · 14 rounds · 10 franchises.</p></div><div class="actions"><button class="secondary" onclick="showScreen('records')">🏆 Player Records & Awards</button><button class="ghost" onclick="showScreen('squad')">← Squad</button></div></div>
 <div class="stat-grid"><div class="stat"><strong>${played}/70</strong><span>League matches completed</span></div><div class="stat"><strong>${14-teamPlayed(state.team)}</strong><span>Your matches remaining</span></div><div class="stat"><strong>${rows[0]?.pts||0}</strong><span>Current table leader points</span></div><div class="stat"><strong>${next?'R'+next.round:'—'}</strong><span>Next match round</span></div></div>
 <div class="panel match-desk-panel"><div class="section-head"><div><div class="eyebrow">MATCH INBOX</div><h3>Match Desk</h3><p class="muted">Apne match ko khud khelo ya AI se simulate karo. Season ko ek hi din mein finish karna zaroori nahi.</p></div><span class="pill">${userFixtures.filter(f=>f.status!=='Played').length} pending</span></div>
 ${next?`<div class="match-desk-feature"><div><small>YOUR NEXT FIXTURE · ROUND ${next.round}</small><h3>${teamName(next.home)} <span>vs</span> ${teamName(next.away)}</h3><p class="small-text">Manual match ke liye Playing XI set karo. Simulation se result turant season mein record hoga.</p></div>${activeRoom&&roomPlayerForTeam(next.home===state.team?next.away:next.home)?`<div class="actions"><span class="pill">Friend fixture · mutual consent required</span></div>`:`<div class="actions"><button class="primary" onclick="showScreen('match')">Play match</button><button class="secondary" onclick="simulateMyNextFixture()">Simulate match</button></div>`}</div>
 <div class="match-availability"><span class="small-text">Apni availability</span><button class="ghost small" onclick="setFixtureAvailability(${next.id},'available')">I’m available</button><button class="ghost small" onclick="setFixtureAvailability(${next.id},'unavailable')">Not available</button><span class="pill">${activeRoom?matchResponseLabel(next.id,state.team):(next.availability?.[state.team]==='available'?'Available':next.availability?.[state.team]==='unavailable'?'Not available':'Not set')}</span></div>
 ${activeRoom&&roomPlayerForTeam(next.home===state.team?next.away:next.home)?friendMatchCoordination(next):activeRoom?`<div class="room-match-status"><b>Opponent</b><span>AI-controlled franchise · Aap apni choice se manual khel sakte ho ya simulate kar sakte ho.</span></div>`:''}`
 :`<p class="muted">Aapke sabhi league fixtures complete ho chuke hain.</p>`}
 <p class="small-text">Friends Room mein availability Supabase ke through sabhi members ke saath share hoti hai. Friend fixtures ke liye manual play ya AI simulation par dono taraf se same consent zaroori hai. Actual shared live match controls agle development phase mein aayenge.</p></div>
 <div class="panel"><h3>Points table & Net Run Rate</h3><div class="table-wrap"><table><thead><tr><th>#</th><th>Franchise</th><th>P</th><th>W</th><th>L</th><th>T</th><th>Pts</th><th>NRR</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${i+1}</td><td><strong>${r.t.name}</strong>${r.t.id===state.team?' <span class="pill green">YOU</span>':''}</td><td>${r.played}</td><td>${r.w}</td><td>${r.l}</td><td>${r.tie}</td><td><strong>${r.pts}</strong></td><td>${r.nrr>0?'+':''}${r.nrr.toFixed(3)}</td></tr>`).join('')}</tbody></table></div><p class="small-text">Win 2 points · Tie/no result 1 point. NRR recorded from completed matches.</p></div>
 <div class="panel"><div class="section-head"><div><h3>Complete season calendar</h3><p class="muted">Round select karo—us round ke paanchon matches yahin dikhenge.</p></div><span class="pill">${played} / 70 played</span></div><div class="tabs">${roundButtons}</div><div class="section-head"><div><h3>Round ${selected} · Matchday fixtures</h3><p class="small-text">${roundDone?'All matches in this round are complete.':`${roundFixtures.filter(f=>f.status==='Played').length} of 5 matches completed.`}</p></div><button class="secondary small" onclick="simulateAIRound(${selected})" ${roundFixtures.every(f=>f.status==='Played'||f.home===state.team||f.away===state.team)?'disabled':''}>Simulate AI matches in this round</button></div><div class="table-wrap"><table><thead><tr><th>Match</th><th>Home</th><th></th><th>Away</th><th>Status / Result</th></tr></thead><tbody>${roundFixtures.map(fixtureRow).join('')}</tbody></table></div><div class="actions"><button class="ghost small" onclick="selectSeasonRound(${Math.max(1,selected-1)})" ${selected===1?'disabled':''}>← Previous round</button><button class="ghost small" onclick="selectSeasonRound(${Math.min(14,selected+1)})" ${selected===14?'disabled':''}>Next round →</button></div></div>
 <div class="panel"><h3>Your team · 14-match journey</h3><div class="table-wrap"><table><thead><tr><th>Match</th><th>Round</th><th>Fixture</th><th>Status / Result</th></tr></thead><tbody>${userFixtures.map(f=>`<tr><td>#${f.id}</td><td>${f.round}</td><td>${teamName(f.home)} v ${teamName(f.away)}</td><td>${f.status==='Played'?`${f.result}<br><small>${f.score||''}</small>`:'Upcoming'}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="panel"><h3>AI match management</h3>${activeRoom?(
 activeRoom.isHost?`<p class="muted">HOST CONTROL · Sirf host AI vs AI matches simulate karega. Human-owned franchises ke matches yahan include nahi honge. Ek baar simulate hone ke baad result sabhi friends ko shared season mein dikhega.</p><div class="actions"><button class="secondary" onclick="hostSimulateSharedAIMatches('round',${selected})">Simulate AI vs AI · Round ${selected}</button><button class="ghost" onclick="hostSimulateSharedAIMatches('all')">Simulate all remaining AI vs AI</button></div><p class="small-text">Results shared cloud save mein publish honge. Friends ko same score, points table aur fixture status milega.</p>`:
 `<p class="muted">AI vs AI fixtures ka simulation room host ke control mein hai. Host ke simulate karne ke baad results yahan automatically shared season update mein dikhne chahiye.</p>`
):`<p class="muted">AI franchises ke fixtures round-wise ya ek saath simulate kar sakte ho. Tumhare matches AI khud nahi khelega.</p><div class="actions"><button class="secondary" onclick="simulateAIThroughNextRound()">Simulate AI matches up to my next fixture</button><button class="ghost" onclick="simulateRemainingAI()">Simulate all remaining AI matches</button></div>`}</div>
 <div class="panel"><h3>Playoffs & Championship</h3>${state.playoffs?.status==='complete'?`<h2>🏆 ${teamName(state.playoffs.champion)} are IPL ${state.season} champions!</h2>`:state.playoffs?.status==='in_progress'?`<p class="muted">IPL-style top-four bracket · ek baar mein ek playoff match resolve hoga.</p><div class="table-wrap"><table><thead><tr><th>Stage</th><th>Fixture</th><th>Status / Score</th><th>Winner</th></tr></thead><tbody>${state.playoffs.matches.map(m=>`<tr><td>${m.name}</td><td>${teamName(m.a)} v ${m.b?teamName(m.b):'Waiting for Qualifier 1 loser'}</td><td>${m.status==='played'?m.score:m.status==='waiting'?'Waiting':'Pending'}</td><td>${m.winner?teamName(m.winner):'—'}</td></tr>`).join('')}</tbody></table></div>${nextPlayoffMatch()?`<button class="primary" onclick="playNextPlayoffMatch()">Resolve ${nextPlayoffMatch().name}</button>`:`<p class="muted">Next playoff match unlock hone ka wait hai.</p>`}<p class="small-text">Friends Room mein sirf AI vs AI playoff matches host resolve kar sakta hai. Human-team playoff ka shared manual match flow abhi agle phase mein aayega.</p>`:`<p class="muted">League ke sab 70 matches complete hone ke baad top 4 teams qualify karengi. Qualifier 1, Eliminator, Qualifier 2 aur Final match-by-match unlock honge.</p><button class="primary" ${allDone?'':'disabled'} onclick="createPlayoffs()">Generate Playoffs</button>`}</div>
 <div class="actions"><button class="primary" onclick="showScreen('match')" ${next?'':'disabled'}>Prepare next match →</button><button class="secondary" onclick="showScreen('squad')">Manage squad</button></div>`
}
function resume() {
    if (!state.team) {
        showScreen('setup');
        return
    }
    if (state.stage === 'auction')
        showScreen('auction');
    else if (state.stage === 'manager')
        showScreen('squad');
    else
        showScreen('setup')
}
let auctionIdleTimer = null;
function resetAuctionIdleTimer() {
    clearTimeout(auctionIdleTimer);
    if (state.stage !== 'auction' || state.screen !== 'auction' || state.isPaused) return;
    auctionIdleTimer = setTimeout(() => {
        if (state.stage === 'auction' && state.screen === 'auction' && !state.isPaused) {
            state.isPaused = true;
            clearAuctionTimer();
            saveGame();
            render();
            toast('Inactivity detected. Auction paused — press Resume to continue.');
        }
    }, 30000);
}
function pauseAuctionForContextChange(reason) {
    if (state.stage !== 'auction' || state.screen !== 'auction' || state.isPaused) return;
    state.auctionWasRunning = true;
    state.isPaused = true;
    clearAuctionTimer();
    clearTimeout(auctionIdleTimer);
    saveGame();
    render();
    toast(reason || 'Auction paused. Press Resume when you are ready.');
}
document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAuctionForContextChange('Tab hidden. Auction paused — press Resume when you return.');
});
window.addEventListener('blur', () => pauseAuctionForContextChange('Window inactive. Auction paused — press Resume when you return.'));

function renderInit() {
    // Loading a saved auction never lets the clock run unattended.
    if (state.stage === 'auction' && state.screen === 'auction') {
        state.isPaused = true;
        clearAuctionTimer();
    }
    render();
    if (state.team) $('#save-status').textContent = '● Career loaded';
}
['click','keydown','mousemove','touchstart'].forEach(evt =>
    document.addEventListener(evt, () => {
        if (state.stage === 'auction' && state.screen === 'auction' && !state.isPaused) resetAuctionIdleTimer();
    }, {passive:true})
);
window.addEventListener('beforeunload', () => { try { const old=localStorage.getItem(SAVE_KEY); if(old) localStorage.setItem(BACKUP_KEY,old); localStorage.setItem(SAVE_KEY,JSON.stringify(state)); } catch(e) { console.warn('Unload save failed',e); } });
renderInit();

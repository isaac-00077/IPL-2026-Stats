import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import InPageNavigation from "./InPageNavigation";

function MatchDetail() {
  let {id,team1Id,team2Id}=useParams()
    
    let fixedMatchData={
        "matchid": 152196,
        "seriesid": 9241,
        "seriesname": "Indian Premier League 2026",
        "matchdesc": "63rd Match",
        "matchformat": "T20",
        "startdate": 1779112800000,
        "enddate": 1779127559784,
        "state": "Complete",
        "status": "Chennai Super Kings opt to bat",
        "team1": {
            "teamid": 58,
            "teamname": "Chennai Super Kings",
            "teamsname": "CSK",
            "isfullmember": false,
            "isassociated": false,
            "isleagueteam": false,
            "iswomenteam": false,
            "isheader": false,
            "isactive": false,
            "teampriority": "",
            "isvideopresent": false,
            "imageid": 0,
            "countryname": "",
            "belongsto": "",
            "teamcolor": ""
        },
        "team2": {
            "teamid": 255,
            "teamname": "Sunrisers Hyderabad",
            "teamsname": "SRH",
            "isfullmember": false,
            "isassociated": false,
            "isleagueteam": false,
            "iswomenteam": false,
            "isheader": false,
            "isactive": false,
            "teampriority": "",
            "isvideopresent": false,
            "imageid": 0,
            "countryname": "",
            "belongsto": "",
            "teamcolor": ""
        },
        "umpire1": {
            "id": 8862,
            "name": "Nitin Menon",
            "country": "IND"
        },
        "umpire2": {
            "id": 590,
            "name": "Tanmay Srivastava",
            "country": "IND"
        },
        "umpire3": {
            "id": 22481,
            "name": "Anish Sahasrabudhe",
            "country": "IND"
        },
        "referee": {
            "id": 11683,
            "name": "Arjan Kripal Singh",
            "country": "IND"
        },
        "venueinfo": {
            "id": 11,
            "ground": "MA Chidambaram Stadium",
            "city": "Chennai",
            "country": "India",
            "timezone": "+05:30",
            "established": 0,
            "capacity": "50000",
            "knownas": "",
            "ends": "Anna Pavilion End, V Pattabhiraman Gate End",
            "hometeam": "Tamil Nadu, Chennai Super Kings",
            "floodlights": false,
            "curator": "",
            "profile": "",
            "imageurl": "",
            "groundlength": 0,
            "groundwidth": 0,
            "othersports": "",
            "imageid": 0,
            "latitude": "",
            "longitude": ""
        },
        "currbatteamid": 0,
        "ismatchnotcovered": false,
        "appindex": {
            "seotitle": "Cricket match facts CSK vs SRH 63rd Match,Indian Premier League 2026 | Cricbuzz.com",
            "weburl": "http://www.cricbuzz.com/cricket-match-facts/152196/csk-vs-srh-63rd-match-indian-premier-league-2026"
        },
        "istournament": true,
        "tossstatus": "Chennai Super Kings opt to bat",
        "seriesstartdt": 1774569600000,
        "seriesenddt": 1780272000000,
        "istimeannounced": false,
        "statetitle": "",
        "replacematchid": 0,
        "livestreamenabled": false,
        "isfantasyenabled": false,
        "broadcastinfo": [
            {
            "country": "IN",
            "broadcaster": [
                {
                "broadcasttype": "Streaming",
                "value": "JioHotstar"
                },
                {
                "broadcasttype": "TV",
                "value": "Star Sports Network"
                }
            ]
            }
        ],
        "daynight": true,
        "matchtype": "league",
        "seriestype": "IPL",
        "shortstatus": "SRH won",
        "boundarytrackervalues": {
            "boundarytrackervalue": [
            {
                "type": "FOUR",
                "imageurl": "https://static.cricbuzz.com/a/img/v1/0x0/i1/c887121/name.jpg",
                "clickurl": "http://pubads.g.doubleclick.net/gampad/clk?id=7267219331&iu=/1024780"
            },
            {
                "type": "SIX",
                "imageurl": "https://static.cricbuzz.com/a/img/v1/0x0/i1/c887121/name.jpg",
                "clickurl": "http://pubads.g.doubleclick.net/gampad/clk?id=7267115654&iu=/1024780"
            }
            ]
        },
        "matchimageid": 977827,
        "islivestreamenabled": false,
        "isfantasyhandbookenabled": false,
        "isforecastenabled": true,
        "ispollenabled": true
    }
    

    let team1={
        "player": [
            {
            "player": [
                {
                "id": "8271",
                "name": "Sanju Samson",
                "captain": false,
                "role": "WK-Batsman",
                "keeper": true,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 846035,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "11813",
                "name": "Ruturaj Gaikwad",
                "captain": true,
                "role": "Batsman",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 781069,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "13476",
                "name": "Urvil Patel",
                "captain": false,
                "role": "WK-Batsman",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "49557",
                "name": "Kartik Sharma",
                "captain": false,
                "role": "WK-Batsman",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "MOUT",
                "isoverseas": false
                },
                {
                "id": "20538",
                "name": "Dewald Brevis",
                "captain": false,
                "role": "Batsman",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 846104,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": true
                },
                {
                "id": "11195",
                "name": "Shivam Dube",
                "captain": false,
                "role": "Batting Allrounder",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 846034,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "51417",
                "name": "Prashant Veer",
                "captain": false,
                "role": "Bowling Allrounder",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "8435",
                "name": "Akeal Hosein",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 845497,
                "countryimageid": 0,
                "playingxichange": "IN",
                "inmatchchange": "",
                "isoverseas": true
                },
                {
                "id": "15452",
                "name": "Noor Ahmad",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 616569,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": true
                },
                {
                "id": "14598",
                "name": "Anshul Kamboj",
                "captain": false,
                "role": "Bowling Allrounder",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 731465,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "13143",
                "name": "Spencer Johnson",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 619884,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": true
                }
            ],
            "category": "playing XI"
            },
            {
            "player": [
                {
                "id": "13184",
                "name": "Mukesh Choudhary",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 781085,
                "countryimageid": 0,
                "playingxichange": "OUT",
                "inmatchchange": "MIN",
                "isoverseas": false
                },
                {
                "id": "9456",
                "name": "Matthew Short",
                "captain": false,
                "role": "Batsman",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 619877,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": true
                },
                {
                "id": "9429",
                "name": "Sarfaraz Khan",
                "captain": false,
                "role": "Batsman",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 591955,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "19473",
                "name": "Aman Khan",
                "captain": false,
                "role": "Bowling Allrounder",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "19807",
                "name": "Gurjapneet Singh",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "OUT",
                "inmatchchange": "",
                "isoverseas": false
                }
            ],
            "category": "substitutes"
            },
            {
            "player": [
                {
                "id": "9067",
                "name": "Matt Henry",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 845495,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "265",
                "name": "MS Dhoni",
                "captain": false,
                "role": "WK-Batsman",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 170677,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "9746",
                "name": "Shreyas Gopal",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 226505,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "50444",
                "name": "Dian Forrester",
                "captain": false,
                "role": "Batting Allrounder",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "24391",
                "name": "Zakary Foulkes",
                "captain": false,
                "role": "Bowling Allrounder",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 829852,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "12087",
                "name": "Rahul Chahar",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 226225,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "13537",
                "name": "Kuldip Yadav",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "15727",
                "name": "Akash Madhwal",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "29181",
                "name": "Macneil Noronha",
                "captain": false,
                "role": "Batting Allrounder",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                }
            ],
            "category": "bench"
            },
            {
            "player": [
                {
                "id": "49",
                "name": "Stephen Fleming",
                "captain": false,
                "role": "Head coach",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 151497,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "4772",
                "name": "Michael Hussey",
                "captain": false,
                "role": "Batting coach",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 180290,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "5487",
                "name": "Eric Simons",
                "captain": false,
                "role": "Bowling Coach",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 157813,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "3942",
                "name": "Sridharan Sriram",
                "captain": false,
                "role": "Assistant Bowling Coach",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "1914",
                "name": "James Foster",
                "captain": false,
                "role": "Fielding Coach",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 156640,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "42611",
                "name": "Rajiv Kumar",
                "captain": false,
                "role": "Assistant Coach",
                "keeper": false,
                "teamname": "CSK",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                }
            ],
            "category": "support staff"
            }
        ]
    }
    let team2={
        "player": [
            {
            "player": [
                {
                "id": "12086",
                "name": "Abhishek Sharma",
                "captain": false,
                "role": "Batting Allrounder",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 846031,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "10276",
                "name": "Ishan Kishan",
                "captain": false,
                "role": "WK-Batsman",
                "keeper": true,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 846036,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "10209",
                "name": "Heinrich Klaasen",
                "captain": false,
                "role": "WK-Batsman",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 619866,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": true
                },
                {
                "id": "15418",
                "name": "Salil Arora",
                "captain": false,
                "role": "WK-Batsman",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "29130",
                "name": "Smaran Ravichandran",
                "captain": false,
                "role": "Batsman",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "14701",
                "name": "Nitish Kumar Reddy",
                "captain": false,
                "role": "Batting Allrounder",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 591947,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "8095",
                "name": "Pat Cummins",
                "captain": true,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 352460,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": true
                },
                {
                "id": "1455907",
                "name": "Shivang Kumar",
                "captain": false,
                "role": "Bowling Allrounder",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "46926",
                "name": "Eshan Malinga",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": true
                },
                {
                "id": "33129",
                "name": "Sakib Hussain",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "MOUT",
                "isoverseas": false
                },
                {
                "id": "1431793",
                "name": "Praful Hinge",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                }
            ],
            "category": "playing XI"
            },
            {
            "player": [
                {
                "id": "8497",
                "name": "Travis Head",
                "captain": false,
                "role": "Batsman",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 845768,
                "countryimageid": 0,
                "playingxichange": "OUT",
                "inmatchchange": "MIN",
                "isoverseas": true
                },
                {
                "id": "1447065",
                "name": "Aniket Verma",
                "captain": false,
                "role": "Batsman",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "10045",
                "name": "Liam Livingstone",
                "captain": false,
                "role": "Batting Allrounder",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 617405,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": true
                },
                {
                "id": "14695",
                "name": "Harsh Dubey",
                "captain": false,
                "role": "Bowling Allrounder",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "8175",
                "name": "Harshal Patel",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 594314,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                }
            ],
            "category": "substitutes"
            },
            {
            "player": [
                {
                "id": "10940",
                "name": "Kamindu Mendis",
                "captain": false,
                "role": "Batting Allrounder",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 847173,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "15067",
                "name": "Dilshan Madushanka",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 351880,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "13320",
                "name": "Gerald Coetzee",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 597795,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "6327",
                "name": "Jaydev Unadkat",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 332903,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "10946",
                "name": "Zeeshan Ansari",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "1449788",
                "name": "Krains Fuletra",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "1453784",
                "name": "Onkar Tarmale",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "1457020",
                "name": "RS Ambrish",
                "captain": false,
                "role": "Bowling Allrounder",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 826104,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "1466014",
                "name": "Amit Kumar",
                "captain": false,
                "role": "Bowler",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                }
            ],
            "category": "bench"
            },
            {
            "player": [
                {
                "id": "205",
                "name": "Daniel Vettori",
                "captain": false,
                "role": "Head Coach",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 154504,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "42646",
                "name": "Ryan Cook",
                "captain": false,
                "role": "Fielding Coach",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "110",
                "name": "Muthiah Muralidaran",
                "captain": false,
                "role": "Spin Bowling Coach",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 154990,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "6293",
                "name": "Varun Aaron",
                "captain": false,
                "role": "Bowling Coach",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 171087,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "1470355",
                "name": "Russell Domingo",
                "captain": false,
                "role": "Batting Coach",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 182026,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                },
                {
                "id": "419",
                "name": "James Franklin",
                "captain": false,
                "role": "Assistant Coach",
                "keeper": false,
                "teamname": "SRH",
                "isheader": false,
                "imageId": 0,
                "battingStyle": "",
                "bowlingStyle": "",
                "faceimageid": 154464,
                "countryimageid": 0,
                "playingxichange": "",
                "inmatchchange": "",
                "isoverseas": false
                }
            ],
            "category": "support staff"
            }
        ]
    }

    const teamShortNames = {
        59: "RCB",
        58: "CSK",
        61: "DC",
        62: "MI",
        63: "KKR",
        64: "RR",
        65: "PBKS",
        255: "SRH",
        966: "LSG",
        971: "GT",
        106: "TBC"
    };

  const [data,setData]=useState([]);
  const [team1Players, setTeam1Players]=useState([]);
  const [team2Players, setTeam2Players]=useState([]);

  const team1Short = teamShortNames[team1Id] || "TBC";
  const team2Short = teamShortNames[team2Id] || "TBC";

    async function FetchMatchDetails(){
        const url = `https://cricbuzz-cricket.p.rapidapi.com/mcenter/v1/${id}`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': import.meta.env.VITE_API_KEY,
                'x-rapidapi-host': 'cricbuzz-cricket.p.rapidapi.com'
            }
        };

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            setData(result)
        } catch (error) {
            console.error(error);
        }
    }

    async function FetchTeamData(matchId, teamId, setTeamData) {
        const url = `https://cricbuzz-cricket.p.rapidapi.com/mcenter/v1/${matchId}/team/${teamId}`;
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': import.meta.env.VITE_API_KEY,
                'x-rapidapi-host': 'cricbuzz-cricket.p.rapidapi.com'
            }
        };

        try {
            const response = await fetch(url, options);
            const result = await response.json();
            setTeamData(result.player || [])
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(()=>{
        FetchMatchDetails()
        FetchTeamData(id, team1Id, setTeam1Players)
        FetchTeamData(id, team2Id, setTeam2Players)
    },[])

    const isMatchReady = !!data?.team1;


  console.log(id);
  return (
    <>
        <div className='w-full max-w-full px-3 py-3 sm:px-4 sm:py-4'>
        {!isMatchReady ? (
            <div className='mx-auto flex w-full max-w-3xl flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 px-4 py-10 text-center shadow-2xl shadow-black/10 sm:px-8 sm:py-14'>
                <div className='relative flex h-16 w-16 items-center justify-center'>
                    <div className='absolute inset-0 rounded-full border-4 border-white/10'></div>
                    <div className='absolute inset-0 rounded-full border-4 border-t-cyan-400 border-r-transparent border-b-transparent border-l-transparent animate-spin'></div>
                    <div className='h-5 w-5 rounded-full bg-cyan-400/90 shadow-[0_0_25px_rgba(34,211,238,0.6)]'></div>
                </div>
                <h1 className='mt-5 text-xl font-semibold text-white sm:text-2xl'>Loading match details</h1>
                <p className='mt-2 max-w-md text-sm leading-6 text-white/65 sm:text-base'>
                    Pulling the lineup, score context, and team info together. Just a moment.
                </p>
                <div className='mt-6 flex w-full max-w-xs items-center justify-center gap-2'>
                    <span className='h-2.5 w-2.5 animate-bounce rounded-full bg-cyan-400/90 [animation-delay:-0.2s]'></span>
                    <span className='h-2.5 w-2.5 animate-bounce rounded-full bg-cyan-300/80 [animation-delay:-0.1s]'></span>
                    <span className='h-2.5 w-2.5 animate-bounce rounded-full bg-cyan-200/70'></span>
                </div>
                <div className='mt-5 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-white/10'>
                    <div className='h-full w-1/2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-400 animate-pulse'></div>
                </div>
            </div>
            ):(
            <div className='mx-auto w-full max-w-6xl'>
                <div className='mb-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5'>
                    <p className='text-xs font-semibold uppercase tracking-[0.2em] text-white/50'>Match Detail</p>
                    <h1 className='mt-2 text-2xl font-bold text-white sm:text-3xl'>
                        {team1Short} vs {team2Short}
                    </h1>
                    <p className='mt-2 text-sm leading-6 text-white/70 sm:text-base'>{data.status}</p>
                </div>
                {team1Short === "TBC" && team2Short === "TBC" ? (
                    <div className='mx-auto flex max-w-3xl flex-col items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent px-5 py-12 text-center shadow-2xl shadow-black/10 sm:px-10'>
                        <div className='flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5'>
                            <span className='text-2xl'>🏏</span>
                        </div>
                        <h1 className='mt-5 text-xl font-semibold text-white sm:text-2xl'>Lineup details are on the way</h1>
                        <p className='mt-2 max-w-lg text-sm leading-6 text-white/65 sm:text-base'>
                            The team sheets for this match are not ready yet. Check back shortly for the full player view.
                        </p>
                        <div className='mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/60'>
                            <span className='h-2 w-2 rounded-full bg-emerald-400'></span>
                            Preparing details
                        </div>
                    </div>
                ) : (
                <InPageNavigation
                    teams={[
                        team1Short,
                        team2Short,
                    ]}>
                        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
                            {
                                team1Players.map(section =>
                                    section.player.map(player => (
                                    <div key={player.id} className='rounded-2xl border border-white/10 bg-white/5 p-4'>
                                        <h1 className='text-base font-semibold text-white'>{player.name}</h1>
                                        <h3 className='mt-1 text-sm text-white/65'>{player.role}</h3>
                                    </div>
                                    ))
                                )
                            }
                        </div>
                        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
                            {
                                team2Players.map(section =>
                                    section.player.map(player => (
                                    <div key={player.id} className='rounded-2xl border border-white/10 bg-white/5 p-4'>
                                        <h1 className='text-base font-semibold text-white'>{player.name}</h1>
                                        <h3 className='mt-1 text-sm text-white/65'>{player.role}</h3>
                                    </div>
                                    ))
                                )
                            }
                        </div>
                </InPageNavigation>)}
            </div>
        )}
        </div>
    </>
  )
}

export default MatchDetail

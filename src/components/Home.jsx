import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';



function Home() {
    // let data=[   
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 28 Mar 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149618,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "1st Match",
    //           "matchFormat": "T20",
    //           "startDate": "1774706400000",
    //           "endDate": "1774719000000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 6 wkts",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "venueInfo": {
    //             "id": 27,
    //             "ground": "M.Chinnaswamy Stadium",
    //             "city": "Bengaluru",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 201,
    //               "wickets": 9,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 203,
    //               "wickets": 4,
    //               "overs": 15.4
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "adDetail": {
    //     "name": "native_news_index_random_1",
    //     "layout": "native_large",
    //     "position": 1
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 29 Mar 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149629,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "2nd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1774792800000",
    //           "endDate": "1774805400000",
    //           "state": "Complete",
    //           "status": "Mumbai Indians won by 6 wkts",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "venueInfo": {
    //             "id": 81,
    //             "ground": "Wankhede Stadium",
    //             "city": "Mumbai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 62,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 220,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 224,
    //               "wickets": 4,
    //               "overs": 19.1
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Mon, 30 Mar 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149640,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "3rd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1774879200000",
    //           "endDate": "1774891800000",
    //           "state": "Complete",
    //           "status": "Rajasthan Royals won by 8 wkts",
    //           "team1": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "team2": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "venueInfo": {
    //             "id": 380,
    //             "ground": "Barsapara Cricket Stadium",
    //             "city": "Guwahati",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 64,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 127,
    //               "wickets": 10,
    //               "overs": 19.4
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 128,
    //               "wickets": 2,
    //               "overs": 12.1
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 31 Mar 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149651,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "4th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1774965600000",
    //           "endDate": "1774978200000",
    //           "state": "Complete",
    //           "status": "Punjab Kings won by 3 wkts",
    //           "team1": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 851,
    //             "ground": "Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur",
    //             "city": "New Chandigarh",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 65,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 162,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 165,
    //               "wickets": 7,
    //               "overs": 19.1
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 01 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149662,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "5th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775052000000",
    //           "endDate": "1775064600000",
    //           "state": "Complete",
    //           "status": "Delhi Capitals won by 6 wkts",
    //           "team1": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 485,
    //             "ground": "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium",
    //             "city": "Lucknow",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 61,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 141,
    //               "wickets": 10,
    //               "overs": 18.4
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 145,
    //               "wickets": 4,
    //               "overs": 17.1
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Thu, 02 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149673,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "6th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775138400000",
    //           "endDate": "1775151000000",
    //           "state": "Complete",
    //           "status": "Sunrisers Hyderabad won by 65 runs",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "venueInfo": {
    //             "id": 31,
    //             "ground": "Eden Gardens",
    //             "city": "Kolkata",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 255,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 226,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 161,
    //               "wickets": 10,
    //               "overs": 16
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 03 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149684,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "7th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775224800000",
    //           "endDate": "1775237400000",
    //           "state": "Complete",
    //           "status": "Punjab Kings won by 5 wkts",
    //           "team1": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 11,
    //             "ground": "MA Chidambaram Stadium",
    //             "city": "Chennai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 65,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 209,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 210,
    //               "wickets": 5,
    //               "overs": 18.4
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 04 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149695,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "8th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775296800000",
    //           "endDate": "1775309400000",
    //           "state": "Complete",
    //           "status": "Delhi Capitals won by 6 wkts",
    //           "team1": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 51,
    //             "ground": "Arun Jaitley Stadium",
    //             "city": "Delhi",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 61,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 162,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 164,
    //               "wickets": 4,
    //               "overs": 18.1
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 149699,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "9th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775311200000",
    //           "endDate": "1775323800000",
    //           "state": "Complete",
    //           "status": "Rajasthan Royals won by 6 runs",
    //           "team1": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "team2": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "venueInfo": {
    //             "id": 50,
    //             "ground": "Narendra Modi Stadium",
    //             "city": "Ahmedabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 64,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 210,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 204,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 05 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149710,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "10th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775383200000",
    //           "endDate": "1775395800000",
    //           "state": "Complete",
    //           "status": "Lucknow Super Giants won by 5 wkts",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "venueInfo": {
    //             "id": 80,
    //             "ground": "Rajiv Gandhi International Stadium",
    //             "city": "Hyderabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 966,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 156,
    //               "wickets": 9,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 160,
    //               "wickets": 5,
    //               "overs": 19.5
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 149721,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "11th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775397600000",
    //           "endDate": "1775410200000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 43 runs",
    //           "team1": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "team2": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "venueInfo": {
    //             "id": 27,
    //             "ground": "M.Chinnaswamy Stadium",
    //             "city": "Bengaluru",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 250,
    //               "wickets": 3,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 207,
    //               "wickets": 10,
    //               "overs": 19.4
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Mon, 06 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149732,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "12th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775484000000",
    //           "endDate": "1775496600000",
    //           "state": "Complete",
    //           "status": "No result (due to rain)",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 31,
    //             "ground": "Eden Gardens",
    //             "city": "Kolkata",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 25,
    //               "wickets": 2,
    //               "overs": 3.4
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 07 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149743,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "13th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775570400000",
    //           "endDate": "1775583000000",
    //           "state": "Complete",
    //           "status": "Rajasthan Royals won by 27 runs  -  11 overs game due to rain",
    //           "team1": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "team2": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "venueInfo": {
    //             "id": 380,
    //             "ground": "Barsapara Cricket Stadium",
    //             "city": "Guwahati",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 64,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 150,
    //               "wickets": 3,
    //               "overs": 11
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 123,
    //               "wickets": 9,
    //               "overs": 11
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 08 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149746,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "14th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775656800000",
    //           "endDate": "1775669400000",
    //           "state": "Complete",
    //           "status": "Gujarat Titans won by 1 run",
    //           "team1": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 51,
    //             "ground": "Arun Jaitley Stadium",
    //             "city": "Delhi",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 971,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 210,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 209,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Thu, 09 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149757,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "15th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775743200000",
    //           "endDate": "1775755800000",
    //           "state": "Complete",
    //           "status": "Lucknow Super Giants won by 3 wkts",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "venueInfo": {
    //             "id": 31,
    //             "ground": "Eden Gardens",
    //             "city": "Kolkata",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 966,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 181,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 182,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 10 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149768,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "16th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775829600000",
    //           "endDate": "1775842200000",
    //           "state": "Complete",
    //           "status": "Rajasthan Royals won by 6 wkts",
    //           "team1": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "team2": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "venueInfo": {
    //             "id": 380,
    //             "ground": "Barsapara Cricket Stadium",
    //             "city": "Guwahati",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 64,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 201,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 202,
    //               "wickets": 4,
    //               "overs": 18
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 11 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149779,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "17th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775901600000",
    //           "endDate": "1775914200000",
    //           "state": "Complete",
    //           "status": "Punjab Kings won by 6 wkts",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 851,
    //             "ground": "Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur",
    //             "city": "New Chandigarh",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 65,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 219,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 223,
    //               "wickets": 4,
    //               "overs": 18.5
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 149790,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "18th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775916000000",
    //           "endDate": "1775928600000",
    //           "state": "Complete",
    //           "status": "Chennai Super Kings won by 23 runs",
    //           "team1": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 11,
    //             "ground": "MA Chidambaram Stadium",
    //             "city": "Chennai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 58,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 212,
    //               "wickets": 2,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 189,
    //               "wickets": 10,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 12 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 149801,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "19th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1775988000000",
    //           "endDate": "1776000600000",
    //           "state": "Complete",
    //           "status": "Gujarat Titans won by 7 wkts",
    //           "team1": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "team2": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "venueInfo": {
    //             "id": 485,
    //             "ground": "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium",
    //             "city": "Lucknow",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 971,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 164,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 165,
    //               "wickets": 3,
    //               "overs": 18.4
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 149812,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "20th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776002400000",
    //           "endDate": "1776015000000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 18 runs",
    //           "team1": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "team2": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "venueInfo": {
    //             "id": 81,
    //             "ground": "Wankhede Stadium",
    //             "city": "Mumbai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 240,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 222,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Mon, 13 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151752,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "21st Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776088800000",
    //           "endDate": "1776101400000",
    //           "state": "Complete",
    //           "status": "Sunrisers Hyderabad won by 57 runs",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "venueInfo": {
    //             "id": 80,
    //             "ground": "Rajiv Gandhi International Stadium",
    //             "city": "Hyderabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 255,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 216,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 159,
    //               "wickets": 10,
    //               "overs": 19
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 14 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151763,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "22nd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776175200000",
    //           "endDate": "1776187800000",
    //           "state": "Complete",
    //           "status": "Chennai Super Kings won by 32 runs",
    //           "team1": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "team2": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "venueInfo": {
    //             "id": 11,
    //             "ground": "MA Chidambaram Stadium",
    //             "city": "Chennai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 58,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 192,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 160,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 15 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151774,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "23rd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776261600000",
    //           "endDate": "1776274200000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 5 wkts",
    //           "team1": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "team2": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "venueInfo": {
    //             "id": 27,
    //             "ground": "M.Chinnaswamy Stadium",
    //             "city": "Bengaluru",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 146,
    //               "wickets": 10,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 149,
    //               "wickets": 5,
    //               "overs": 15.1
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Thu, 16 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151785,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "24th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776348000000",
    //           "endDate": "1776360600000",
    //           "state": "Complete",
    //           "status": "Punjab Kings won by 7 wkts",
    //           "team1": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 81,
    //             "ground": "Wankhede Stadium",
    //             "city": "Mumbai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 65,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 195,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 198,
    //               "wickets": 3,
    //               "overs": 16.3
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 17 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151796,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "25th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776434400000",
    //           "endDate": "1776447000000",
    //           "state": "Complete",
    //           "status": "Gujarat Titans won by 5 wkts",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "venueInfo": {
    //             "id": 50,
    //             "ground": "Narendra Modi Stadium",
    //             "city": "Ahmedabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 971,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 180,
    //               "wickets": 10,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 181,
    //               "wickets": 5,
    //               "overs": 19.4
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 18 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151807,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "26th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776506400000",
    //           "endDate": "1776519000000",
    //           "state": "Complete",
    //           "status": "Delhi Capitals won by 6 wkts",
    //           "team1": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 27,
    //             "ground": "M.Chinnaswamy Stadium",
    //             "city": "Bengaluru",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 61,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 175,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 179,
    //               "wickets": 4,
    //               "overs": 19.5
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 151818,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "27th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776520800000",
    //           "endDate": "1776533400000",
    //           "state": "Complete",
    //           "status": "Sunrisers Hyderabad won by 10 runs",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "venueInfo": {
    //             "id": 80,
    //             "ground": "Rajiv Gandhi International Stadium",
    //             "city": "Hyderabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 255,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 194,
    //               "wickets": 9,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 184,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 19 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151829,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "28th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776592800000",
    //           "endDate": "1776605400000",
    //           "state": "Complete",
    //           "status": "Kolkata Knight Riders won by 4 wkts",
    //           "team1": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "team2": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "venueInfo": {
    //             "id": 31,
    //             "ground": "Eden Gardens",
    //             "city": "Kolkata",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 63,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 155,
    //               "wickets": 9,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 161,
    //               "wickets": 6,
    //               "overs": 19.4
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 151840,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "29th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776607200000",
    //           "endDate": "1776619800000",
    //           "state": "Complete",
    //           "status": "Punjab Kings won by 54 runs",
    //           "team1": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "team2": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "venueInfo": {
    //             "id": 851,
    //             "ground": "Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur",
    //             "city": "New Chandigarh",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 65,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 254,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 200,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Mon, 20 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151845,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "30th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776693600000",
    //           "endDate": "1776706200000",
    //           "state": "Complete",
    //           "status": "Mumbai Indians won by 99 runs",
    //           "team1": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "team2": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "venueInfo": {
    //             "id": 50,
    //             "ground": "Narendra Modi Stadium",
    //             "city": "Ahmedabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 62,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 199,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 100,
    //               "wickets": 10,
    //               "overs": 15.5
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 21 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151856,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "31st Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776780000000",
    //           "endDate": "1776792600000",
    //           "state": "Complete",
    //           "status": "Sunrisers Hyderabad won by 47 runs",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 80,
    //             "ground": "Rajiv Gandhi International Stadium",
    //             "city": "Hyderabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 255,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 242,
    //               "wickets": 2,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 195,
    //               "wickets": 9,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 22 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151867,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "32nd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776866400000",
    //           "endDate": "1776879000000",
    //           "state": "Complete",
    //           "status": "Rajasthan Royals won by 40 runs",
    //           "team1": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "team2": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "venueInfo": {
    //             "id": 485,
    //             "ground": "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium",
    //             "city": "Lucknow",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 64,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 159,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 119,
    //               "wickets": 10,
    //               "overs": 18
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Thu, 23 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151878,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "33rd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1776952800000",
    //           "endDate": "1776965400000",
    //           "state": "Complete",
    //           "status": "Chennai Super Kings won by 103 runs",
    //           "team1": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "team2": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "venueInfo": {
    //             "id": 81,
    //             "ground": "Wankhede Stadium",
    //             "city": "Mumbai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 58,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 207,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 104,
    //               "wickets": 10,
    //               "overs": 19
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 24 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151889,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "34th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777039200000",
    //           "endDate": "1777051800000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 5 wkts",
    //           "team1": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "team2": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "venueInfo": {
    //             "id": 27,
    //             "ground": "M.Chinnaswamy Stadium",
    //             "city": "Bengaluru",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 205,
    //               "wickets": 3,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 206,
    //               "wickets": 5,
    //               "overs": 18.5
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 25 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151891,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "35th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777111200000",
    //           "endDate": "1777123800000",
    //           "state": "Complete",
    //           "status": "Punjab Kings won by 6 wkts",
    //           "team1": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 51,
    //             "ground": "Arun Jaitley Stadium",
    //             "city": "Delhi",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 65,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 264,
    //               "wickets": 2,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 265,
    //               "wickets": 4,
    //               "overs": 18.5
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 151902,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "36th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777125600000",
    //           "endDate": "1777138200000",
    //           "state": "Complete",
    //           "status": "Sunrisers Hyderabad won by 5 wkts",
    //           "team1": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "team2": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "venueInfo": {
    //             "id": 76,
    //             "ground": "Sawai Mansingh Stadium",
    //             "city": "Jaipur",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 255,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 228,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 229,
    //               "wickets": 5,
    //               "overs": 18.3
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 26 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151913,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "37th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777197600000",
    //           "endDate": "1777210200000",
    //           "state": "Complete",
    //           "status": "Gujarat Titans won by 8 wkts",
    //           "team1": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "team2": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "venueInfo": {
    //             "id": 11,
    //             "ground": "MA Chidambaram Stadium",
    //             "city": "Chennai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 971,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 158,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 162,
    //               "wickets": 2,
    //               "overs": 16.4
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 151924,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "38th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777212000000",
    //           "endDate": "1777224600000",
    //           "state": "Complete",
    //           "status": "Match tied (KKR won the Super Over)",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "venueInfo": {
    //             "id": 485,
    //             "ground": "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium",
    //             "city": "Lucknow",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 63,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 155,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 155,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Mon, 27 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151935,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "39th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777298400000",
    //           "endDate": "1777311000000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 9 wkts",
    //           "team1": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "team2": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "venueInfo": {
    //             "id": 51,
    //             "ground": "Arun Jaitley Stadium",
    //             "city": "Delhi",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 75,
    //               "wickets": 10,
    //               "overs": 16.3
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 77,
    //               "wickets": 1,
    //               "overs": 6.3
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 28 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151943,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "40th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777384800000",
    //           "endDate": "1777397400000",
    //           "state": "Complete",
    //           "status": "Rajasthan Royals won by 6 wkts",
    //           "team1": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "team2": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "venueInfo": {
    //             "id": 851,
    //             "ground": "Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur",
    //             "city": "New Chandigarh",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 64,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 222,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 228,
    //               "wickets": 4,
    //               "overs": 19.2
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 29 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151954,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "41st Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777471200000",
    //           "endDate": "1777483800000",
    //           "state": "Complete",
    //           "status": "Sunrisers Hyderabad won by 6 wkts",
    //           "team1": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "team2": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "venueInfo": {
    //             "id": 81,
    //             "ground": "Wankhede Stadium",
    //             "city": "Mumbai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 255,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 243,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 249,
    //               "wickets": 4,
    //               "overs": 18.4
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Thu, 30 Apr 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151965,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "42nd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777557600000",
    //           "endDate": "1777570200000",
    //           "state": "Complete",
    //           "status": "Gujarat Titans won by 4 wkts",
    //           "team1": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "team2": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "venueInfo": {
    //             "id": 50,
    //             "ground": "Narendra Modi Stadium",
    //             "city": "Ahmedabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 971,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 155,
    //               "wickets": 10,
    //               "overs": 19.2
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 158,
    //               "wickets": 6,
    //               "overs": 15.5
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 01 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151976,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "43rd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777644000000",
    //           "endDate": "1777656600000",
    //           "state": "Complete",
    //           "status": "Delhi Capitals won by 7 wkts",
    //           "team1": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 76,
    //             "ground": "Sawai Mansingh Stadium",
    //             "city": "Jaipur",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 61,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 225,
    //               "wickets": 6,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 226,
    //               "wickets": 3,
    //               "overs": 19.1
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 02 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151987,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "44th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777730400000",
    //           "endDate": "1777743000000",
    //           "state": "Complete",
    //           "status": "Chennai Super Kings won by 8 wkts",
    //           "team1": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "team2": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "venueInfo": {
    //             "id": 11,
    //             "ground": "MA Chidambaram Stadium",
    //             "city": "Chennai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 58,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 159,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 160,
    //               "wickets": 2,
    //               "overs": 18.1
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 03 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 151998,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "45th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777802400000",
    //           "endDate": "1777815000000",
    //           "state": "Complete",
    //           "status": "Kolkata Knight Riders won by 7 wkts",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "venueInfo": {
    //             "id": 80,
    //             "ground": "Rajiv Gandhi International Stadium",
    //             "city": "Hyderabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 63,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 165,
    //               "wickets": 10,
    //               "overs": 19
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 169,
    //               "wickets": 3,
    //               "overs": 18.2
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 152009,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "46th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777816800000",
    //           "endDate": "1777829400000",
    //           "state": "Complete",
    //           "status": "Gujarat Titans won by 4 wkts",
    //           "team1": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "team2": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "venueInfo": {
    //             "id": 50,
    //             "ground": "Narendra Modi Stadium",
    //             "city": "Ahmedabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 971,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 163,
    //               "wickets": 9,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 167,
    //               "wickets": 6,
    //               "overs": 19.5
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Mon, 04 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152020,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "47th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777903200000",
    //           "endDate": "1777915800000",
    //           "state": "Complete",
    //           "status": "Mumbai Indians won by 6 wkts",
    //           "team1": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "team2": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "venueInfo": {
    //             "id": 81,
    //             "ground": "Wankhede Stadium",
    //             "city": "Mumbai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 62,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 228,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 229,
    //               "wickets": 4,
    //               "overs": 18.4
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 05 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152031,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "48th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1777989600000",
    //           "endDate": "1778002200000",
    //           "state": "Complete",
    //           "status": "Chennai Super Kings won by 8 wkts",
    //           "team1": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "team2": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "venueInfo": {
    //             "id": 51,
    //             "ground": "Arun Jaitley Stadium",
    //             "city": "Delhi",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 58,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 155,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 159,
    //               "wickets": 2,
    //               "overs": 17.3
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 06 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152042,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "49th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778076000000",
    //           "endDate": "1778088600000",
    //           "state": "Complete",
    //           "status": "Sunrisers Hyderabad won by 33 runs",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 80,
    //             "ground": "Rajiv Gandhi International Stadium",
    //             "city": "Hyderabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 255,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 235,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 202,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Thu, 07 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152053,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "50th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778162400000",
    //           "endDate": "1778175000000",
    //           "state": "Complete",
    //           "status": "LSG won by 9 runs (19 Overs game due to rain, DLS Target 213)",
    //           "team1": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "team2": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "venueInfo": {
    //             "id": 485,
    //             "ground": "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium",
    //             "city": "Lucknow",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 966,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 209,
    //               "wickets": 3,
    //               "overs": 19
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 203,
    //               "wickets": 6,
    //               "overs": 19
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 08 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152064,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "51st Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778248800000",
    //           "endDate": "1778261400000",
    //           "state": "Complete",
    //           "status": "Kolkata Knight Riders won by 8 wkts",
    //           "team1": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "team2": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "venueInfo": {
    //             "id": 51,
    //             "ground": "Arun Jaitley Stadium",
    //             "city": "Delhi",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 63,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 142,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 147,
    //               "wickets": 2,
    //               "overs": 14.2
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 09 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152075,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "52nd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778335200000",
    //           "endDate": "1778347800000",
    //           "state": "Complete",
    //           "status": "Gujarat Titans won by 77 runs",
    //           "team1": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "team2": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "venueInfo": {
    //             "id": 76,
    //             "ground": "Sawai Mansingh Stadium",
    //             "city": "Jaipur",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 971,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 229,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 152,
    //               "wickets": 10,
    //               "overs": 16.3
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 10 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152086,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "53rd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778407200000",
    //           "endDate": "1778419800000",
    //           "state": "Complete",
    //           "status": "Chennai Super Kings won by 5 wkts",
    //           "team1": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "team2": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "venueInfo": {
    //             "id": 11,
    //             "ground": "MA Chidambaram Stadium",
    //             "city": "Chennai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 58,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 203,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 208,
    //               "wickets": 5,
    //               "overs": 19.2
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 152097,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "54th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778421600000",
    //           "endDate": "1778434200000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 2 wkts",
    //           "team1": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "team2": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "venueInfo": {
    //             "id": 335,
    //             "ground": "Shaheed Veer Narayan Singh International Stadium",
    //             "city": "Raipur",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 166,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 167,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Mon, 11 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152108,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "55th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778508000000",
    //           "endDate": "1778520600000",
    //           "state": "Complete",
    //           "status": "Delhi Capitals won by 3 wkts",
    //           "team1": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 155,
    //             "ground": "Himachal Pradesh Cricket Association Stadium",
    //             "city": "Dharamsala",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 61,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 210,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 216,
    //               "wickets": 7,
    //               "overs": 19
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 12 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152119,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "56th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778594400000",
    //           "endDate": "1778607000000",
    //           "state": "Complete",
    //           "status": "Gujarat Titans won by 82 runs",
    //           "team1": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "team2": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "venueInfo": {
    //             "id": 50,
    //             "ground": "Narendra Modi Stadium",
    //             "city": "Ahmedabad",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 971,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 168,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 86,
    //               "wickets": 10,
    //               "overs": 14.5
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 13 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152130,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "57th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778680800000",
    //           "endDate": "1778693400000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 6 wkts",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "venueInfo": {
    //             "id": 335,
    //             "ground": "Shaheed Veer Narayan Singh International Stadium",
    //             "city": "Raipur",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 192,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 194,
    //               "wickets": 4,
    //               "overs": 19.1
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Thu, 14 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152141,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "58th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778767200000",
    //           "endDate": "1778779800000",
    //           "state": "Complete",
    //           "status": "Mumbai Indians won by 6 wkts",
    //           "team1": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "team2": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "venueInfo": {
    //             "id": 155,
    //             "ground": "Himachal Pradesh Cricket Association Stadium",
    //             "city": "Dharamsala",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 62,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 200,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 205,
    //               "wickets": 4,
    //               "overs": 19.5
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 15 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152152,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "59th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778853600000",
    //           "endDate": "1778866200000",
    //           "state": "Complete",
    //           "status": "Lucknow Super Giants won by 7 wkts",
    //           "team1": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "team2": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "venueInfo": {
    //             "id": 485,
    //             "ground": "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium",
    //             "city": "Lucknow",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 966,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 187,
    //               "wickets": 5,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 188,
    //               "wickets": 3,
    //               "overs": 16.4
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 16 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152163,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "60th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1778940000000",
    //           "endDate": "1778952600000",
    //           "state": "Complete",
    //           "status": "Kolkata Knight Riders won by 29 runs",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "venueInfo": {
    //             "id": 31,
    //             "ground": "Eden Gardens",
    //             "city": "Kolkata",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 63,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 247,
    //               "wickets": 2,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 218,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 17 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152174,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "61st Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779012000000",
    //           "endDate": "1779024600000",
    //           "state": "Complete",
    //           "status": "Royal Challengers Bengaluru won by 23 runs",
    //           "team1": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 155,
    //             "ground": "Himachal Pradesh Cricket Association Stadium",
    //             "city": "Dharamsala",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 59,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 222,
    //               "wickets": 4,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 199,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           }
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 152185,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "62nd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779026400000",
    //           "endDate": "1779039000000",
    //           "state": "Complete",
    //           "status": "Delhi Capitals won by 5 wkts",
    //           "team1": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 51,
    //             "ground": "Arun Jaitley Stadium",
    //             "city": "Delhi",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 61,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 193,
    //               "wickets": 8,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 197,
    //               "wickets": 5,
    //               "overs": 19.2
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Mon, 18 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152196,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "63rd Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779112800000",
    //           "endDate": "1779125400000",
    //           "state": "Complete",
    //           "status": "Sunrisers Hyderabad won by 5 wkts",
    //           "team1": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "team2": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "venueInfo": {
    //             "id": 11,
    //             "ground": "MA Chidambaram Stadium",
    //             "city": "Chennai",
    //             "timezone": "+05:30"
    //           },
    //           "currBatTeamId": 255,
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         },
    //         "matchScore": {
    //           "team1Score": {
    //             "inngs1": {
    //               "inningsId": 1,
    //               "runs": 180,
    //               "wickets": 7,
    //               "overs": 20
    //             }
    //           },
    //           "team2Score": {
    //             "inngs1": {
    //               "inningsId": 2,
    //               "runs": 181,
    //               "wickets": 5,
    //               "overs": 19
    //             }
    //           }
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 19 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152207,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "64th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779199200000",
    //           "endDate": "1779211800000",
    //           "state": "Preview",
    //           "status": "Preview",
    //           "team1": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "team2": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "venueInfo": {
    //             "id": 76,
    //             "ground": "Sawai Mansingh Stadium",
    //             "city": "Jaipur",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 20 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152218,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "65th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779285600000",
    //           "endDate": "1779298200000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 20, 14:00 GMT",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "venueInfo": {
    //             "id": 31,
    //             "ground": "Eden Gardens",
    //             "city": "Kolkata",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Thu, 21 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152229,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "66th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779372000000",
    //           "endDate": "1779384600000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 21, 14:00 GMT",
    //           "team1": {
    //             "teamId": 971,
    //             "teamName": "Gujarat Titans",
    //             "teamSName": "GT",
    //             "imageId": 860068
    //           },
    //           "team2": {
    //             "teamId": 58,
    //             "teamName": "Chennai Super Kings",
    //             "teamSName": "CSK",
    //             "imageId": 860038
    //           },
    //           "venueInfo": {
    //             "id": 50,
    //             "ground": "Narendra Modi Stadium",
    //             "city": "Ahmedabad",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 22 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152240,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "67th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779458400000",
    //           "endDate": "1779471000000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 22, 14:00 GMT",
    //           "team1": {
    //             "teamId": 255,
    //             "teamName": "Sunrisers Hyderabad",
    //             "teamSName": "SRH",
    //             "imageId": 860066
    //           },
    //           "team2": {
    //             "teamId": 59,
    //             "teamName": "Royal Challengers Bengaluru",
    //             "teamSName": "RCB",
    //             "imageId": 860056
    //           },
    //           "venueInfo": {
    //             "id": 80,
    //             "ground": "Rajiv Gandhi International Stadium",
    //             "city": "Hyderabad",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sat, 23 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152241,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "68th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779544800000",
    //           "endDate": "1779557400000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 23, 14:00 GMT",
    //           "team1": {
    //             "teamId": 966,
    //             "teamName": "Lucknow Super Giants",
    //             "teamSName": "LSG",
    //             "imageId": 882545
    //           },
    //           "team2": {
    //             "teamId": 65,
    //             "teamName": "Punjab Kings",
    //             "teamSName": "PBKS",
    //             "imageId": 860084
    //           },
    //           "venueInfo": {
    //             "id": 485,
    //             "ground": "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium",
    //             "city": "Lucknow",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 24 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 152252,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "69th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779616800000",
    //           "endDate": "1779629400000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 24, 10:00 GMT",
    //           "team1": {
    //             "teamId": 62,
    //             "teamName": "Mumbai Indians",
    //             "teamSName": "MI",
    //             "imageId": 860053
    //           },
    //           "team2": {
    //             "teamId": 64,
    //             "teamName": "Rajasthan Royals",
    //             "teamSName": "RR",
    //             "imageId": 860055
    //           },
    //           "venueInfo": {
    //             "id": 81,
    //             "ground": "Wankhede Stadium",
    //             "city": "Mumbai",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       },
    //       {
    //         "matchInfo": {
    //           "matchId": 152263,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "70th Match",
    //           "matchFormat": "T20",
    //           "startDate": "1779631200000",
    //           "endDate": "1779643800000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 24, 14:00 GMT",
    //           "team1": {
    //             "teamId": 63,
    //             "teamName": "Kolkata Knight Riders",
    //             "teamSName": "KKR",
    //             "imageId": 860046
    //           },
    //           "team2": {
    //             "teamId": 61,
    //             "teamName": "Delhi Capitals",
    //             "teamSName": "DC",
    //             "imageId": 860040
    //           },
    //           "venueInfo": {
    //             "id": 31,
    //             "ground": "Eden Gardens",
    //             "city": "Kolkata",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Tue, 26 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 155376,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "Qualifier 1",
    //           "matchFormat": "T20",
    //           "startDate": "1779804000000",
    //           "endDate": "1779816600000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 26, 14:00 GMT",
    //           "team1": {
    //             "teamId": 106,
    //             "teamName": "TBC",
    //             "teamSName": "TBC",
    //             "imageId": 172198
    //           },
    //           "team2": {
    //             "teamId": 106,
    //             "teamName": "TBC",
    //             "teamSName": "TBC",
    //             "imageId": 172198
    //           },
    //           "venueInfo": {
    //             "id": 155,
    //             "ground": "Himachal Pradesh Cricket Association Stadium",
    //             "city": "Dharamsala",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Wed, 27 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 155387,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "Eliminator",
    //           "matchFormat": "T20",
    //           "startDate": "1779890400000",
    //           "endDate": "1779903000000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 27, 14:00 GMT",
    //           "team1": {
    //             "teamId": 106,
    //             "teamName": "TBC",
    //             "teamSName": "TBC",
    //             "imageId": 172198
    //           },
    //           "team2": {
    //             "teamId": 106,
    //             "teamName": "TBC",
    //             "teamSName": "TBC",
    //             "imageId": 172198
    //           },
    //           "venueInfo": {
    //             "id": 851,
    //             "ground": "Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur",
    //             "city": "New Chandigarh",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Fri, 29 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 155398,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "Qualifier 2",
    //           "matchFormat": "T20",
    //           "startDate": "1780063200000",
    //           "endDate": "1780075800000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 29, 14:00 GMT",
    //           "team1": {
    //             "teamId": 106,
    //             "teamName": "TBC",
    //             "teamSName": "TBC",
    //             "imageId": 172198
    //           },
    //           "team2": {
    //             "teamId": 106,
    //             "teamName": "TBC",
    //             "teamSName": "TBC",
    //             "imageId": 172198
    //           },
    //           "venueInfo": {
    //             "id": 851,
    //             "ground": "Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur",
    //             "city": "New Chandigarh",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // },
    // {
    //   "matchDetailsMap": {
    //     "key": "Sun, 31 May 2026",
    //     "match": [
    //       {
    //         "matchInfo": {
    //           "matchId": 155409,
    //           "seriesId": 9241,
    //           "seriesName": "Indian Premier League 2026",
    //           "matchDesc": "Final",
    //           "matchFormat": "T20",
    //           "startDate": "1780236000000",
    //           "endDate": "1780248600000",
    //           "state": "Upcoming",
    //           "status": "Match starts at May 31, 14:00 GMT",
    //           "team1": {
    //             "teamId": 106,
    //             "teamName": "TBC",
    //             "teamSName": "TBC",
    //             "imageId": 172198
    //           },
    //           "team2": {
    //             "teamId": 106,
    //             "teamName": "TBC",
    //             "teamSName": "TBC",
    //             "imageId": 172198
    //           },
    //           "venueInfo": {
    //             "id": 50,
    //             "ground": "Narendra Modi Stadium",
    //             "city": "Ahmedabad",
    //             "timezone": "+05:30"
    //           },
    //           "seriesStartDt": "1774656000000",
    //           "seriesEndDt": "1780358400000",
    //           "isTimeAnnounced": true
    //         }
    //       }
    //     ],
    //     "seriesId": 9241
    //   }
    // }
    // ]
    const teamImageIds = {
      RCB: 225643,
      CSK: 225641,
      DC: 225644,
      PBKS: 225648,
      KKR: 225646,
      SRH: 225649,
      RR: 225647,
      LSG: 389444,
      GT: 235085,
      MI: 225645
    };
   const [matchesData, setMatchesData]=useState([])
   const total_matches=74
   let k=1
  // console.log(matchesData);
  
  async function fetchData(){  
    const url = 'https://cricbuzz-cricket.p.rapidapi.com/series/v1/9241';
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
      let filterData=result.matchDetails.filter(singleMatch => singleMatch["matchDetailsMap"])
      setMatchesData(filterData)
    } 
    catch (error) {
      console.error(error);
    }
  }
  useEffect(()=>{
    fetchData()
    // let filterData=data.filter(singleMatch => singleMatch["matchDetailsMap"])
    // setMatchesData(filterData)

  },[])
  return (
    <div className='grid w-full max-w-full grid-cols-1 gap-3 px-3 py-3 sm:px-4 sm:py-4 lg:grid-cols-2'>
      {matchesData.map(({matchDetailsMap:{match, key:date}}, i) => (
        match.map(({matchInfo:{matchId, team1:{teamSName:team1Name, teamId:team1Id}, team2:{teamSName:team2Name, teamId:team2Id}, status,matchDesc,matchFormat},matchScore}) => {
          const currentNo = k++;
          return (
          <Link key={matchId} to={`/matchDetail/${matchId}/${team1Id}/${team2Id}`} className='block w-full max-w-full'>
            {/* <h1>{team1Name} VS {team2Name}, {date} , {status}</h1> */}
            <div className='flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/10 sm:p-5'>
              <div className='flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between'>
                <p className='text-sm font-semibold uppercase tracking-wide text-white/80 sm:text-base'>{matchFormat} {currentNo} of {total_matches}</p>
                <p className='text-xs text-white/60 sm:text-sm'>{date.split(" 2026")[0]}</p>
              </div>
              <div className='flex flex-col gap-2'>
                <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
                  <div className='flex min-w-0 items-center gap-3'>
                    <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 p-1 sm:h-9 sm:w-9'>
                      { team1Name !=="TBC" ? <img className='h-full w-full object-contain' src={`https://res.cloudinary.com/digkgdovw/image/upload/v1715267905/iplTeamLogo/${teamImageIds[team1Name]}`}/> : "" }
                    </div>
                    <p className='min-w-0 truncate text-sm font-medium sm:text-base'>{team1Name}</p>
                  </div>
                  {
                    matchScore?.team1Score ? <p className='text-sm font-semibold sm:text-base'>{matchScore?.team1Score?.inngs1.runs}/{matchScore?.team1Score?.inngs1.wickets}({matchScore?.team1Score?.inngs1.overs})</p> : ""
                  }
                </div>
                <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
                  <div className='flex min-w-0 items-center gap-3'>
                    <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 p-1 sm:h-9 sm:w-9'>
                      { team2Name !=="TBC" ? <img className='h-full w-full object-contain' src={`https://res.cloudinary.com/digkgdovw/image/upload/v1715267905/iplTeamLogo/${teamImageIds[team2Name]}`}/> : "" }
                    </div>
                    <p className='min-w-0 truncate text-sm font-medium sm:text-base'>{team2Name}</p>
                  </div>
                  {
                    matchScore?.team2Score ? <p className='text-sm font-semibold sm:text-base'>{matchScore?.team2Score?.inngs1.runs}/{matchScore?.team2Score?.inngs1.wickets}({matchScore?.team2Score?.inngs1.overs})</p> : ""
                  }
                </div>
              </div>
              <p className='text-sm leading-6 text-white/75 sm:text-base'>{status}</p>
            </div>
          </Link>
          
        )})
      ))}
    </div>
  )      
}

export default Home

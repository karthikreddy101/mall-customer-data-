/* CUSTOMER SEGMENTS */

new Chart(

  document.getElementById("clusterChart"),

  {

    type:"scatter",

    data:{

      datasets:[

        {
          label:"Cluster 1",

          data:[
            {x:15,y:39},
            {x:20,y:81},
            {x:16,y:6},
            {x:23,y:77}
          ],

          backgroundColor:"#ff1744"
        },

        {
          label:"Cluster 2",

          data:[
            {x:45,y:55},
            {x:48,y:60},
            {x:52,y:58},
            {x:50,y:62}
          ],

          backgroundColor:"#00c853"
        },

        {
          label:"Cluster 3",

          data:[
            {x:80,y:20},
            {x:85,y:25},
            {x:78,y:18},
            {x:90,y:30}
          ],

          backgroundColor:"#2196f3"
        }

      ]

    },

    options:{

      scales:{

        x:{
          title:{
            display:true,
            text:"Annual Income"
          }
        },

        y:{
          title:{
            display:true,
            text:"Spending Score"
          }
        }

      }

    }

  }

);

/* SPENDING SCORE */

new Chart(

  document.getElementById("spendingChart"),

  {

    type:"bar",

    data:{

      labels:[
        "Cluster 1",
        "Cluster 2",
        "Cluster 3",
        "Cluster 4",
        "Cluster 5"
      ],

      datasets:[{

        label:"Average Spending",

        data:[85,60,30,75,50],

        backgroundColor:[
          "#ff1744",
          "#00c853",
          "#2196f3",
          "#ff9800",
          "#7c4dff"
        ],

        borderRadius:10

      }]

    }

  }

);

/* INCOME ANALYSIS */

new Chart(

  document.getElementById("incomeChart"),

  {

    type:"line",

    data:{

      labels:[
        "Low",
        "Medium",
        "High",
        "Premium"
      ],

      datasets:[{

        label:"Customers",

        data:[45,80,55,20],

        borderColor:"#00bcd4",

        backgroundColor:
        "rgba(0,188,212,0.2)",

        fill:true,

        tension:0.4

      }]

    }

  }

);

/* CLUSTER DISTRIBUTION */

new Chart(

  document.getElementById("distributionChart"),

  {

    type:"doughnut",

    data:{

      labels:[
        "Cluster 1",
        "Cluster 2",
        "Cluster 3",
        "Cluster 4",
        "Cluster 5"
      ],

      datasets:[{

        data:[40,35,50,45,30],

        backgroundColor:[
          "#ff1744",
          "#00c853",
          "#2196f3",
          "#ff9800",
          "#7c4dff"
        ]

      }]

    }

  }

);
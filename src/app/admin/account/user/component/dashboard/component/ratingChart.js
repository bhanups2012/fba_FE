import React, { Component, Fragment } from "react";
import { Line } from 'react-chartjs-2';


class RatingChart extends React.Component {



  months = ratingWithMonth => {
    var months = [];
    Object.keys(ratingWithMonth).map(key => {
      months.push(key);
    })
    return months
  }

  rating = ratingWithMonth => {
    var rating = [];
    Object.keys(ratingWithMonth).map(key => {
      rating.push(ratingWithMonth[key]);
    })
    return rating
  }


  render() {

    let options = {
    scales: {
        yAxes: [{
            ticks: {
                max: 5,
                min: 0,
                stepSize: 0.5
            }
        }]
    }
};

    return (


      <Line data={{
        labels: this.props.dashboard && this.months(this.props.dashboard.ratingWithMonths),
        datasets: [
          {
            label: 'FBA Rating Graph',
            fill: false,
            lineTension: 0.1,
            backgroundColor: 'rgba(75,192,192,0.4)',
            borderColor: 'rgba(75,192,192,1)',
            borderCapStyle: 'butt',
            borderDash: [],
            borderDashOffset: 0.0,
            borderJoinStyle: 'miter',
            pointBorderColor: 'rgba(75,192,192,1)',
            pointBackgroundColor: '#fff',
            pointBorderWidth: 1,
            pointHoverRadius: 5,
            pointHoverBackgroundColor: 'rgba(75,192,192,1)',
            pointHoverBorderColor: 'rgba(220,220,220,1)',
            pointHoverBorderWidth: 2,
            pointRadius: 1,
            pointHitRadius: 10,
            data: this.props.dashboard && this.rating(this.props.dashboard.ratingWithMonths)
          }
        ]

      }}
        option={options}
      />
    )
  }
}
export default RatingChart;
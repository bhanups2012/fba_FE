import React, { Component, Fragment } from "react";
import { Bar } from 'react-chartjs-2';


class BarChart extends React.Component {
    render() {
        const options = {
          
            responsive: true,
            legend: {
                display: true,
                position: 'top'
            },
            maintainAspectRatio: false,
            scales: { 
                xAxes: [ 
                    { ticks: { autoSkip: false }, barPercentage: 0.7 }
                 ], 
                 yAxes: [ { ticks: { beginAtZero: true, max: 10 } } ] 
                } 

        };


        return (

           
            <Bar
                data={{
                    labels: ['Q1: Imagination', 'Q2: Extraversion', 'Q3: Emotionality',
                        'Q4: Adventurousness', 'Q5: Conscientiousness', 'Q6: Liberalism', 'Q7: Conscientiousness', 'Q8: Agreeableness', 'Q9: Neuroticism', 'Q10: Achievement-striving'],
                    datasets: [
                        {
                            label: 'FBA Rating',
                            backgroundColor: '#71B37C',
                            borderColor: '#71B37C',
                            hoverBackgroundColor: '#71B37C',
                            hoverBorderColor: '#71B37C',
                            data: this.props.dashboard && this.props.dashboard.ratingOfQuestion.questionRating,
                            minBarLength: 0,
                            maxBarLength: 10,
                            maxBarThickness: 50
                        }
                    ]
                }}
                options={options}
                width={100}
                height={100}
            />
        )
    }
}
export default BarChart;
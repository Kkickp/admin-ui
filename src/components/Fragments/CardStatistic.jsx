import React from "react";
import Card from "../Elements/Card";
import BarsDataset from "../Elements/BarsDataset";

function CardStatistic(props) {
  const { data } = props;

  return (
    <>
      <Card
        title="Statistics"
        desc={
          <>
            <select className="font-bold text-2xl mb-4 focus:outline-none">
              <option value="weekly">Weekly Comparison</option>
              <option value="monthly">Monthly Comparison</option>
            </select>
            <BarsDataset dataset={data} />
          </>
        }
      />
    </>
  );
}

export default CardStatistic;

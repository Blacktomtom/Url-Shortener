// Assignment
import { useParams } from "react-router-dom";
import { linkService } from "../services/link.service";
import { useEffect, useState } from "react";

export default function Link() {
  const param = useParams();
  const [linkData, setData] = useState(null);
  const [detail, setDetail] = useState("");

  useEffect(() => {
    async function linkCard() {
      if (!param.id) return;
      try {
        const res = await linkService.getUrl(param.id);
        setData(res.data);
        console.log("Retrieved data:", res.data);
      } catch (error) {
        console.error("Error:", error.message);
      }
    }
    linkCard();
  }, [param.id]);

  useEffect(() => {
    async function details() {
      if (!param.id) return;
      try {
        const response = await linkService.getUrl(param.id);
        setDetail(response);
        console.log(response);
      } catch (error) {
        console.error("Error:", error);
      }
    }
    details();
  }, [param.id]);

  return (
    <>
      <section className="status-card">
        <div className="octagon">Status Code: {detail?.statusCode}</div>
        <div className="case">
          <h2 className="message">{detail?.message}</h2>
          <h3 className="total">Total Clicks: {linkData?.totalClicks || 0}</h3>
          <div className="timeline">
            <h3 className="time-activity">Timeline Activity: </h3>
            {linkData?.timeline.map((item, index) => (
              <li key={index}>
                <span className="day">Date: {item.date}</span>
                <span className="clicks">Clicks: {item.clicks}</span>
              </li>
            ))}
          </div>
          <div className="referrers">
            <h3 className="ref">Referrers:</h3>
            {linkData?.referrers.map((item, index) => (
              <li key={index}>
                <span className="refer">Name: {item.name}</span>
                <span className="detail">Count: {item.count}</span>
              </li>
            ))}
          </div>
          <div className="browser">
            <h3 className="load">Browsers:</h3>
            {linkData?.browsers.map((item, index) => (
              <li key={index}>
                <span className="browse">Name: {item.name}</span>
                <span className="xtraDetails">Count: {item.count}</span>
              </li>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { faith } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <h2>About GCBI</h2>
      <p>
        GCBI exists to train young people in God’s Word so that they are “thoroughly equipped for every
        good work” (2 Timothy 3:17). GCBI Blantyre shares this vision, bringing together solid Bible
        teaching, discipleship, community life and hands-on ministry in the local church.
      </p>
      <p>
        Our aim goes beyond making disciples: we want to raise people who will go on to make disciples
        themselves.
      </p>
      {/* <p className="text-muted">[Add GCBI Blantyre’s own history here: when it started and who founded it.]</p> */}

      <h2>Mission &amp; Philosophy</h2>
      <h3>Our Mission</h3>
      <p>
        GCBI is a Bible institute that exists to produce people of godly character who are grounded in
        Scripture and effective in practical Christian ministry. We measure effectiveness by how much we
        influence others to come to Christ and grow toward spiritual maturity.
      </p>
      <h3>Our Philosophy of Education</h3>
      <p>
        Our main concern is that students build strong biblical convictions through guided, personal
        study of God’s Word. We believe Scripture is God’s plan for producing effective and holy
        disciples, and we want students to master what they study and be changed by it in their lives,
        work and ministries.
      </p>
      <p>
        The curriculum rests on biblical studies, leadership development, personal discipleship and
        evangelism, and it joins classroom learning with real service. Training is closely tied to the
        local church, because the church is God’s chosen setting for ministry, and students work together
        as a team.
      </p>

      <h2>Statement of Faith</h2>
      <p>
        Our study is built on careful interpretation of Scripture. We read the Bible literally and
        grammatically, paying close attention to its historical and cultural setting.
      </p>
      <div className="card-grid">
        {faith.map((item) => (
          <div key={item.title} className="card">
            <h3>{item.title}</h3>
            <p className="my-0 text-[.9rem] text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

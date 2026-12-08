import type { Metadata } from "next";

export const metadata: Metadata = { title: "Academics" };

export default function AcademicsPage() {
  return (
    <>
      <h2>The Program</h2>
      <p>
        The program is built around the Bible itself. Students study God’s Word book by book, looking at
        its original meaning, its cultural setting and how it applies to life today. Alongside the
        classroom, they take part in ministry with local churches and live in real community with other
        believers.
      </p>
      <p>
        The curriculum covers biblical studies, leadership development, personal discipleship and
        evangelism. Throughout the program, students are mentored by leaders who walk with them and help
        them apply what they learn.
      </p>
      <p>The program runs from August to the following June.</p>

      <h2>Requirements</h2>
      <p>To be admitted, applicants should:</p>
      <ul>
        <li>Be at least 18 years old</li>
        <li>Have completed secondary school or an equivalent qualification</li>
      </ul>
      <p>The application includes:</p>
      <ul>
        <li>A completed application form, with a short essay</li>
        <li>Two personal reference forms</li>
        <li>One pastoral reference form</li>
      </ul>
      

      <h2>Learning Experiences</h2>
      <div className="card-grid">
        <div className="card">
          <h3>On Campus</h3>
          <p className="my-0 text-[.9rem] text-muted">
            Live on campus with your classmates and learn to build meaningful relationships in daily
            community.
          </p>
        </div>
        <div className="card">
          <h3>Off Campus</h3>
          <p className="my-0 text-[.9rem] text-muted">
            For students who live nearby and want to stay at home while still joining every part of the
            program.
          </p>
        </div>
      </div>
    </>
  );
}

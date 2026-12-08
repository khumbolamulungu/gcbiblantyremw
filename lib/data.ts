import type { Cohort, Slide, Volunteer } from "./types";

const g = (n: number) => `/images/graduation/graduation-${String(n).padStart(2, "0")}.jpg`;
const c = (n: number) => `/images/campus/campus-${String(n).padStart(2, "0")}.jpg`;

export const graduationSlides: Slide[] = [
  { src: g(1), alt: "Graduands at the ceremony", caption: "Graduands at the ceremony", fit: true },
  { src: g(2), alt: "Graduands at the ceremony", caption: "Graduands at the ceremony" },
  { src: g(3), alt: "Class of 2026", caption: "Class of 2026" },
  { src: g(4), alt: "Graduands at the ceremony", caption: "Graduands at the ceremony" },
  {
    src: g(5),
    alt: "Graduates with their certificates, together with leaders and guests",
    caption: "Graduates with their certificates, together with leaders and guests",
    fit: true,
  },
  { src: g(6), alt: "Graduates with their certificates", caption: "Graduates with their certificates", fit: true },
  {
    src: g(7),
    alt: "Graduates after receiving their certificates",
    caption: "Graduates after receiving their certificates",
  },
  {
    src: g(8),
    alt: "Graduates with their certificates and gifts",
    caption: "Graduates with their certificates and gifts",
  },
  { src: g(9), alt: "Moments after the ceremony", caption: "Moments after the ceremony" },
  { src: g(10), alt: "Graduates and guests celebrating", caption: "Graduates and guests celebrating" },
];

export const campusSlides: Slide[] = [
  { src: c(1), alt: "Group photo of students outdoors on campus", caption: "The students with Madam Alpha" },
  {
    src: c(2),
    alt: "Second group photo of students outdoors on campus",
    caption: "The students with Madam Alpha",
  },
  { src: c(3), alt: "Female students standing outdoors on campus", caption: "The students with Madam Alpha" },
  { src: c(4), alt: "Female students walking together on campus", caption: "The students with Madam Alpha" },
  { src: c(5), alt: "Male students seated under the trees on campus", caption: "Students under the trees" },
  {
    src: c(6),
    alt: "Male students seated under the trees shaking hands",
    caption: "The students with the Chaplain",
  },
  {
    src: c(7),
    alt: "Male students smiling together under the trees",
    caption: "The students with the Chaplain",
  },
  {
    src: c(8),
    alt: "Two students seated under the trees",
    caption: "The students with the Chaplain",
    position: "50% 35%",
  },
  {
    src: c(9),
    alt: "Group photo of the students on campus with the director",
    caption: "The students on campus with the director",
    fit: true,
  },
];

export const volunteers: Volunteer[] = [
  {
    name: "Mr Dalitso Numeri",
    role: "Director",
    bio: "Leads the vision and overall direction of GCBI Blantyre.",
    initials: "DN",
  },
  {
    name: "Mr Happy Chirwa",
    role: "Dean of Academics",
    bio: "Oversees the curriculum, teaching and academic standards.",
    initials: "HC",
  },
  {
    name: "Mrs Evelyn Numeri",
    role: "Finance Director and Students Matron",
    bio: "Manages the institute’s finances and budgeting. As Students Matron, she looks after the welfare, care and daily needs of students in the GCBI community.",
    initials: "EN",
    photo: "/images/volunteers/evelyn-numeri.jpg",
  },
  {
    name: "Mrs Jacqueline Kapanga",
    role: "Assistant Finance Director",
    bio: "Assists with financial records and reporting.",
    initials: "JK",
  },
  {
    name: "Miss Chifundo Mapiri",
    role: "Health and Student Welfare Representative",
    bio: "Looks after the health and welfare of students in the GCBI community.",
    initials: "CM",
    photo: "/images/volunteers/chifundo-mapiri.jpg",
  },
  {
    name: "Miss Alpha Bekelesi",
    role: "Assistant Administrator and Writing Skills Lecturer",
    bio: "Supports daily administration and teaches Writing Skills.",
    initials: "AB",
  },
  {
    name: "Mr Miracle Kadzakumanja",
    role: "Chaplain",
    bio: "Provides spiritual care and guidance to students.",
    initials: "MK",
    photo: "/images/volunteers/miracle-kadzakumanja.jpg",
  },
  {
    name: "Mr Khumbo Chilamwa",
    role: "Registrar, Computer Applications Lecturer and ICT support",
    bio: "Keeps student records, teaches Computer Applications and supports the institute’s ICT.",
    initials: "KC",
    photo: "/images/volunteers/khumbo-chilamwa.jpg",
  },
];

export const faith = [
  {
    title: "The Scriptures",
    text: "The 66 books of the Bible were given by God without error in the original languages, and He preserved them through the centuries. They are the supreme and final authority on faith and life. (2 Timothy 3:16-17; 2 Peter 1:19-21)",
  },
  {
    title: "The Godhead",
    text: "There is one God, eternally existing as three distinct but fully united persons: Father, Son and Holy Spirit. The Father is eternal and the Creator of all things. (Matthew 28:19-20; Genesis 1:1)",
  },
  {
    title: "The Son",
    text: "Jesus Christ is the eternal Son, God in human form, conceived by the Holy Spirit. He died for the sins of the whole world, rose again and ascended, and now serves as our Intercessor, Advocate and Mediator. (Philippians 2:6-11; 1 Timothy 2:5)",
  },
  {
    title: "The Holy Spirit",
    text: "The Holy Spirit lives in every believer. He convicts people of sin, restrains evil, gives new birth, and empowers believers for holy living and service through spiritual gifts. (John 16:7-15; Titus 3:5)",
  },
  {
    title: "Humanity",
    text: "God created male and female in His image. Adam and Eve’s sin brought physical and spiritual death, and every person is born with a fallen nature and is accountable for sin. The answer is to be born again. (John 3:3-7; Romans 5:12)",
  },
  {
    title: "Salvation",
    text: "Christ’s completed work on the cross provides salvation for the whole world. It cannot be earned. It is received by humbly asking Jesus to forgive our sin, and believers become children of God. (John 3:16; Ephesians 2:8-9)",
  },
  {
    title: "The Church",
    text: "The Church is everyone who has been born again, seen in local congregations led by biblical leaders for worship, teaching, fellowship and evangelism. We are committed to being actively involved in a local church. (Acts 2:42-47)",
  },
  {
    title: "The Future",
    text: "Jesus will return as He promised. We believe God is not finished with Israel, and that their Savior will come to rescue them in their darkest hour. (Romans 11; 1 Thessalonians 4:13-18)",
  },
];

/** Add a new object here for each new cohort. Newest first looks best. */
export const cohorts: Cohort[] = [
  {
    title: "2025 Cohort",
    photo: {
      src: "/images/alumni/2025-cohort.jpg",
      alt: "Graduates seated with their certificates",
      caption: "Graduates with their certificates",
      width: 1400,
      height: 537,
    },
    names: [
      "Tupokiwe",
      "Ruth",
      "Mwayiwawo",
      "Jessy",
      "Veronica",
      "Reginna",
      "Monica",
      "Alinafe",
      "Forster",
      "Gospel",
      "Ditsapel",
      "Hillary",
      "Hope",
    ],
  },
];

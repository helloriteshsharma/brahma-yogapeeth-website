/* ===============================
   dummyCourses.js (JS ONLY)
   Images from src/assets/images
================================ */

import yoga1 from "../assets/images/yoga1.webp";
import yoga2 from "../assets/images/yoga2.webp";
import yoga3 from "../assets/images/yoga3.webp";
import instructorImg from "../assets/images/jade.webp";
import sharedImg from "../assets/images/room2.jpg";
import privateImg from "../assets/images/room1.jpg";


export const dummyCourses = [
  {
    id: 1,
    title: "Yoga for Beginners",
    images: [yoga1, yoga2, yoga3],
    instructorImage: instructorImg,
    shortDescription: "Learn the fundamentals of yoga and start your journey to wellness.",
    longDescription: `This 5-day beginner-friendly yoga course helps you build a strong foundation. 
                      You will learn basic asanas, breathing exercises, and meditation techniques. 
                      The course is designed to improve flexibility, posture, and mental focus. 
                      Each session is interactive and guided by experienced instructors. 
                      By the end of the course, you will have a solid understanding of yoga fundamentals. 
                      Suitable for all ages and fitness levels. 
                      Includes tips on home practice and maintaining consistency. 
                      Enhances relaxation, reduces stress, and promotes overall wellbeing.`,
    instructor: "Emma Johnson",
    instructorRole: "Certified Yoga Instructor", // ✅ Added property
    instructorDescription: `Emma Johnson is a certified yoga instructor with over 10 years of experience. 
                          She specializes in beginner yoga, meditation, and holistic wellness. 
                          Emma's teaching style is gentle, encouraging, and focused on personal growth. 
                          She believes yoga is for everyone, regardless of age or fitness level. 
                          Her students appreciate her ability to make complex poses easy to understand.`,
    duration: "5 Days",
    schedule: "Dec 25 – Dec 29, 2025",
    category: "Yoga",
    rating: 4.8,
    price: 2000,
    accommodation: [
      { type: "Shared Room", price: 50, image: sharedImg },
      { type: "Private Room", price: 100, image: privateImg },
      { type: "No Accommodation", price: 0, image: null },
    ],
  },

  {
    id: 2,
    title: "Yoga for Beginners",
    images: [yoga1, yoga2, yoga3],
    instructorImage: instructorImg,
    shortDescription: "Learn the fundamentals of yoga and start your journey to wellness.",
    longDescription: `Musk attended Queen’s University in Kingston, Ontario, and in 1992 he transferred to the University of Pennsylvania, Philadelphia, where he received bachelor’s degrees in physics and economics in 1997. He enrolled in graduate school in physics at Stanford University in California, but he left after only two days because he felt that the Internet had much more potential to change society than work in physics. In 1995, he founded Zip2, a company that provided maps and business directories to online newspapers. In 1999, Zip2 was bought by the computer manufacturer Compaq for $307 million, and Musk then founded an online financial services company, X.com, which later became PayPal, 
    which specialized in transferring money online. The online auction eBay bought PayPal in 2002 for $1.5 billion.`,
    instructor: "Emma Johnson",
    instructorRole: "Certified Yoga Instructor", // ✅ Added property
    instructorDescription: `Musk attended Queen’s University in Kingston, Ontario, and in 1992 he transferred to the University of Pennsylvania, Philadelphia, where he received bachelor’s degrees in physics and economics in 1997. He enrolled in graduate school in physics at Stanford University in California, but he left after only two days because he felt that the Internet had much more potential to change society than work in physics. In 1995, he founded Zip2, a company that provided maps and business directories to online newspapers. In 1999, Zip2 was bought by the computer manufacturer Compaq for $307 million, and Musk then founded an online financial services company, X.com, which later became PayPal, which specialized 
    in transferring money online. The online auction eBay bought PayPal in 2002 for $1.5 billion.` ,

    duration: "5 Days",
    schedule: "Dec 25 – Dec 29, 2025",
    category: "Yoga",
    rating: 4.8,
    price: 2000,
    accommodation: [
      { type: "Shared Room", price: 50, image: sharedImg },
      { type: "Private Room", price: 100, image: privateImg },
      { type: "No Accommodation", price: 0, image: null },
    ],
  },
   {
    id: 3,
    title: "Yoga for Beginners",
    images: [yoga1, yoga2, yoga3],
    instructorImage: instructorImg,
    shortDescription: "Learn the fundamentals of yoga and start your journey to wellness.",
    longDescription: `This 5-day beginner-friendly yoga course helps you build a strong foundation. 
                      You will learn basic asanas, breathing exercises, and meditation techniques. 
                      The course is designed to improve flexibility, posture, and mental focus. 
                      Each session is interactive and guided by experienced instructors. 
                      By the end of the course, you will have a solid understanding of yoga fundamentals. 
                      Suitable for all ages and fitness levels. 
                      Includes tips on home practice and maintaining consistency. 
                      Enhances relaxation, reduces stress, and promotes overall wellbeing.`,
    instructor: "Emma Johnson",
    instructorRole: "Certified Yoga Instructor", // ✅ Added property
    instructorDescription: `Emma Johnson is a certified yoga instructor with over 10 years of experience. 
                          She specializes in beginner yoga, meditation, and holistic wellness. 
                          Emma's teaching style is gentle, encouraging, and focused on personal growth. 
                          She believes yoga is for everyone, regardless of age or fitness level. 
                          Her students appreciate her ability to make complex poses easy to understand.`,
    duration: "5 Days",
    schedule: "Dec 25 – Dec 29, 2025",
    category: "Yoga",
    rating: 4.8,
    price: 2000,
    accommodation: [
      { type: "Shared Room", price: 50, image: sharedImg },
      { type: "Private Room", price: 100, image: privateImg },
      { type: "No Accommodation", price: 0, image: null },
    ],
  },

  {
    id: 4,
    title: "Yoga for Beginners",
    images: [yoga1, yoga2, yoga3],
    instructorImage: instructorImg,
    shortDescription: "Learn the fundamentals of yoga and start your journey to wellness.",
    longDescription: `Musk attended Queen’s University in Kingston, Ontario, and in 1992 he transferred to the University of Pennsylvania, Philadelphia, where he received bachelor’s degrees in physics and economics in 1997. He enrolled in graduate school in physics at Stanford University in California, but he left after only two days because he felt that the Internet had much more potential to change society than work in physics. In 1995, he founded Zip2, a company that provided maps and business directories to online newspapers. In 1999, Zip2 was bought by the computer manufacturer Compaq for $307 million, and Musk then founded an online financial services company, X.com, which later became PayPal, 
    which specialized in transferring money online. The online auction eBay bought PayPal in 2002 for $1.5 billion.`,
    instructor: "Emma Johnson",
    instructorRole: "Certified Yoga Instructor", // ✅ Added property
    instructorDescription: `Musk attended Queen’s University in Kingston, Ontario, and in 1992 he transferred to the University of Pennsylvania, Philadelphia, where he received bachelor’s degrees in physics and economics in 1997. He enrolled in graduate school in physics at Stanford University in California, but he left after only two days because he felt that the Internet had much more potential to change society than work in physics. In 1995, he founded Zip2, a company that provided maps and business directories to online newspapers. In 1999, Zip2 was bought by the computer manufacturer Compaq for $307 million, and Musk then founded an online financial services company, X.com, which later became PayPal, which specialized 
    in transferring money online. The online auction eBay bought PayPal in 2002 for $1.5 billion.` ,

    duration: "5 Days",
    schedule: "Dec 25 – Dec 29, 2025",
    category: "Yoga",
    rating: 4.8,
    price: 2000,
    accommodation: [
      { type: "Shared Room", price: 50, image: sharedImg },
      { type: "Private Room", price: 100, image: privateImg },
      { type: "No Accommodation", price: 0, image: null },
    ],
  },
   {
    id: 5,
    title: "Yoga for Beginners",
    images: [yoga1, yoga2, yoga3],
    instructorImage: instructorImg,
    shortDescription: "Learn the fundamentals of yoga and start your journey to wellness.",
    longDescription: `This 5-day beginner-friendly yoga course helps you build a strong foundation. 
                      You will learn basic asanas, breathing exercises, and meditation techniques. 
                      The course is designed to improve flexibility, posture, and mental focus. 
                      Each session is interactive and guided by experienced instructors. 
                      By the end of the course, you will have a solid understanding of yoga fundamentals. 
                      Suitable for all ages and fitness levels. 
                      Includes tips on home practice and maintaining consistency. 
                      Enhances relaxation, reduces stress, and promotes overall wellbeing.`,
    instructor: "Emma Johnson",
    instructorRole: "Certified Yoga Instructor", // ✅ Added property
    instructorDescription: `Emma Johnson is a certified yoga instructor with over 10 years of experience. 
                          She specializes in beginner yoga, meditation, and holistic wellness. 
                          Emma's teaching style is gentle, encouraging, and focused on personal growth. 
                          She believes yoga is for everyone, regardless of age or fitness level. 
                          Her students appreciate her ability to make complex poses easy to understand.`,
    duration: "5 Days",
    schedule: "Dec 25 – Dec 29, 2025",
    category: "Yoga",
    rating: 4.8,
    price: 2000,
    accommodation: [
      { type: "Shared Room", price: 50, image: sharedImg },
      { type: "Private Room", price: 100, image: privateImg },
      { type: "No Accommodation", price: 0, image: null },
    ],
  },

  {
    id: 6,
    title: "Yoga for Beginners",
    images: [yoga1, yoga2, yoga3],
    instructorImage: instructorImg,
    shortDescription: "Learn the fundamentals of yoga and start your journey to wellness.",
    longDescription: `Musk attended Queen’s University in Kingston, Ontario, and in 1992 he transferred to the University of Pennsylvania, Philadelphia, where he received bachelor’s degrees in physics and economics in 1997. He enrolled in graduate school in physics at Stanford University in California, but he left after only two days because he felt that the Internet had much more potential to change society than work in physics. In 1995, he founded Zip2, a company that provided maps and business directories to online newspapers. In 1999, Zip2 was bought by the computer manufacturer Compaq for $307 million, and Musk then founded an online financial services company, X.com, which later became PayPal, 
    which specialized in transferring money online. The online auction eBay bought PayPal in 2002 for $1.5 billion.`,
    instructor: "Emma Johnson",
    instructorRole: "Certified Yoga Instructor", // ✅ Added property
    instructorDescription: `Musk attended Queen’s University in Kingston, Ontario, and in 1992 he transferred to the University of Pennsylvania, Philadelphia, where he received bachelor’s degrees in physics and economics in 1997. He enrolled in graduate school in physics at Stanford University in California, but he left after only two days because he felt that the Internet had much more potential to change society than work in physics. In 1995, he founded Zip2, a company that provided maps and business directories to online newspapers. In 1999, Zip2 was bought by the computer manufacturer Compaq for $307 million, and Musk then founded an online financial services company, X.com, which later became PayPal, which specialized 
    in transferring money online. The online auction eBay bought PayPal in 2002 for $1.5 billion. `,

    duration: "5 Days",
    schedule: "Dec 25 – Dec 29, 2025",
    category: "Yoga",
    rating: 4.8,
    price: 2000,
    accommodation: [
      { type: "Shared Room", price: 50, image: sharedImg },
      { type: "Private Room", price: 100, image: privateImg },
      { type: "No Accommodation", price: 0, image: null },
    ],
  },
];


ব্লগ-১ ঃ  Interface ও Types এর মদ্ধে পার্থক্য ঃ

       => ইন্টারফেস শুধু অবজেক্টের ধরন নির্ধারণ করে, কিন্তু টাইপ অবজেক্ট, টাপল, প্রিমিটিভ, ইউনিয়ন ইত্যাদির আলিয়াস তৈরি করতে ব্যবহার করা হয়।

       =>ইন্টারফেস দিয়ে ইউনিয়ন টাইপ ডিফাইন করা যায় না, যেখানে টাইপ দিয়ে ইউনিয়ন ও ইন্টারসেকশন টাইপ ডিফাইন করা যায়।

       => ইন্টারফেসকে এক্সটেন্ড বা মার্জ করা যায়, কিন্তু টাইপ একবার ডিফাইন হয়ে গেলে তা আর এক্সটেন্ড বা মার্জ করা যায় না | টাইপকে কেবল ইন্টারসেকশন (&) দিয়ে কম্বাইন করা যায়।

       => ইন্টারফেসকে ক্লাসে ইমপ্লিমেন্ট করা যায়, কিন্তু টাইপকে তা করা যায় না। 

       =>অবজেক্ট মডেলিং-এর জন্য ইন্টারফেস ভালো, কিন্তু টাইপ ফ্লেক্সিবল এবং জটিল টাইপ তৈরির জন্য ভালো।







ব্লগ-2 ঃ  নিচে একটি উদাহরণ দেখানো হলো যেখানে ইউনিয়ন এবং ইন্টারসেকশন টাইপ ব্যবহার করা হয়েছে ঃ
      প্রথমে Human টাইপের সাথে কিছু অতিরিক্ত তথ্য intersection ব্যবহার করে নতুন Student এবং JobHolder টাইপ তৈরি করা হলো। এরপর এই দুইটি টাইপকে ব্যবহার করে আরেকটি নতুন টাইপ তৈরি করা হলো union (|) চিহ্ন ব্যবহার করে। isEligibleForMarriage ফাংশনের প্যারামিটার হিসেবে যে টাইপটি আসবে, তা এই নতুন টাইপ (person) দ্বারা নির্ধারিত হবে।


      type human = {
    name: string;
    age: number;
}

type Student = human & {
    id: number;

};
type JobHolder = human & {
    job: boolean
};
type person = Student | JobHolder;


const person1: person = {
    name: "Taplu",
    age: 29,
    job: false
};
const person2: person = {
    name: "Bablu",
    age: 31,
    job: true
};
const person3: person = {
    id: 12345,
    name: "Jhontu",
    age: 22,
};

const isEligibleForMarrige = (personValue: person): boolean => {
    if ("job" in personValue) {
        return (personValue.age >= 23) && personValue.job;
    } else {
        return false;
    }

};

console.log(isEligibleForMarrige(person1));
console.log(isEligibleForMarrige(person2));
console.log(isEligibleForMarrige(person3));



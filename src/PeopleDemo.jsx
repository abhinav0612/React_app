import React from "react";
import "./PeopleDemo.css";

// Base class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  getRole() {
    return "Person";
  }
  getInfo() {
    return `${this.name} (${this.age}) - ${this.getRole()}`;
  }
}

// Student subclass
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }
  getRole() {
    return "Student";
  }
  getInfo() {
    return `${super.getInfo()} | Course: ${this.course}`;
  }
}

// Teacher subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }
  getRole() {
    return "Teacher";
  }
  getInfo() {
    return `${super.getInfo()} | Subject: ${this.subject}`;
  }
}

export default function PeopleDemo() {
  // polymorphism: same method call (getInfo) works for all types
  const people = [
    new Person("Ravi", 22),
    new Student("Abhinav", 18, "DSA"),
    new Teacher("Neha", 30, "DBMS"),
  ];

  return (
    <section className="people">
      <h2 className="people__title">👤 Person / Student / Teacher (OOP Demo)</h2>

      <div className="people__grid">
        {people.map((p, idx) => (
          <article key={idx} className="personCard">
            <h3 className="personCard__role">{p.getRole()}</h3>
            <p className="personCard__text">{p.getInfo()}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

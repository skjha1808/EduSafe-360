require('dotenv').config();

const mongoose = require('mongoose');
const Student = require('../models/student');
const connectDB = require('../config/db');

// Dummy students
const dummyStudents = [
  // 1-10: JECRC College
  { name:"Alice JECRC", email:"alice.jecrc@student.com", phoneNo:"9111000001", password:"student123", classId:"BTech-1", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"Bob JECRC", email:"bob.jecrc@student.com", phoneNo:"9111000002", password:"student123", classId:"BTech-1", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"Charlie JECRC", email:"charlie.jecrc@student.com", phoneNo:"9111000003", password:"student123", classId:"BTech-2", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"David JECRC", email:"david.jecrc@student.com", phoneNo:"9111000004", password:"student123", classId:"BTech-2", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"Eve JECRC", email:"eve.jecrc@student.com", phoneNo:"9111000005", password:"student123", classId:"BTech-3", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"Frank JECRC", email:"frank.jecrc@student.com", phoneNo:"9111000006", password:"student123", classId:"BTech-3", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"Grace JECRC", email:"grace.jecrc@student.com", phoneNo:"9111000007", password:"student123", classId:"BTech-4", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"Hannah JECRC", email:"hannah.jecrc@student.com", phoneNo:"9111000008", password:"student123", classId:"BTech-4", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"Ian JECRC", email:"ian.jecrc@student.com", phoneNo:"9111000009", password:"student123", classId:"BTech-5", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  { name:"Judy JECRC", email:"judy.jecrc@student.com", phoneNo:"9111000010", password:"student123", classId:"BTech-5", location:{latitude:26.8853,longitude:75.7855}, college:"JECRC College" },
  // 11-20: JECRC University
  { name:"Alice Uni", email:"alice.uni@student.com", phoneNo:"9111000011", password:"student123", classId:"BTech-1", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"Bob Uni", email:"bob.uni@student.com", phoneNo:"9111000012", password:"student123", classId:"BTech-1", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"Charlie Uni", email:"charlie.uni@student.com", phoneNo:"9111000013", password:"student123", classId:"BTech-2", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"David Uni", email:"david.uni@student.com", phoneNo:"9111000014", password:"student123", classId:"BTech-2", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"Eve Uni", email:"eve.uni@student.com", phoneNo:"9111000015", password:"student123", classId:"BTech-3", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"Frank Uni", email:"frank.uni@student.com", phoneNo:"9111000016", password:"student123", classId:"BTech-3", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"Grace Uni", email:"grace.uni@student.com", phoneNo:"9111000017", password:"student123", classId:"BTech-4", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"Hannah Uni", email:"hannah.uni@student.com", phoneNo:"9111000018", password:"student123", classId:"BTech-4", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"Ian Uni", email:"ian.uni@student.com", phoneNo:"9111000019", password:"student123", classId:"BTech-5", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  { name:"Judy Uni", email:"judy.uni@student.com", phoneNo:"9111000020", password:"student123", classId:"BTech-5", location:{latitude:26.9124,longitude:75.7873}, college:"JECRC University" },
  // 21-30: Arya College
  { name:"Alice Arya", email:"alice.arya@student.com", phoneNo:"9111000021", password:"student123", classId:"BTech-1", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"Bob Arya", email:"bob.arya@student.com", phoneNo:"9111000022", password:"student123", classId:"BTech-1", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"Charlie Arya", email:"charlie.arya@student.com", phoneNo:"9111000023", password:"student123", classId:"BTech-2", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"David Arya", email:"david.arya@student.com", phoneNo:"9111000024", password:"student123", classId:"BTech-2", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"Eve Arya", email:"eve.arya@student.com", phoneNo:"9111000025", password:"student123", classId:"BTech-3", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"Frank Arya", email:"frank.arya@student.com", phoneNo:"9111000026", password:"student123", classId:"BTech-3", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"Grace Arya", email:"grace.arya@student.com", phoneNo:"9111000027", password:"student123", classId:"BTech-4", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"Hannah Arya", email:"hannah.arya@student.com", phoneNo:"9111000028", password:"student123", classId:"BTech-4", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"Ian Arya", email:"ian.arya@student.com", phoneNo:"9111000029", password:"student123", classId:"BTech-5", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  { name:"Judy Arya", email:"judy.arya@student.com", phoneNo:"9111000030", password:"student123", classId:"BTech-5", location:{latitude:26.8340,longitude:75.8226}, college:"Arya College" },
  // 31-40: MNIT Jaipur
  { name:"Alice MNIT", email:"alice.mnit@student.com", phoneNo:"9111000031", password:"student123", classId:"BTech-1", location:{latitude:26.9124,longitude:75.7873}, college:"MNIT Jaipur" },
  { name:"Bob MNIT", email:"bob.mnit@student.com", phoneNo:"9111000032", password:"student123", classId:"BTech-1", location:{latitude:26.9124,longitude:75.7873}, college:"MNIT Jaipur" },
  { name:"Charlie MNIT", email:"charlie.mnit@student.com", phoneNo:"9111000033", password:"student123", classId:"BTech-2", location:{latitude:26.9124,longitude:75.7873}, college:"MNIT Jaipur" },
  { name:"David MNIT", email:"david.mnit@student.com", phoneNo:"9111000034", password:"student123", classId:"BTech-2", location:{latitude:26.9124,longitude:75.7873}, college:"MNIT Jaipur" },
  { name:"Eve MNIT", email:"eve.mnit@student.com", phoneNo:"9111000035", password:"student123", classId:"BTech-3", location:{latitude:26.9124,longitude:75.7873}, college:"MNIT Jaipur" },
  { name:"Frank MNIT", email:"frank.mnit@student.com", phoneNo:"9111000036", password:"student123", classId:"BTech-3", location:{latitude:26.9124,longitude:75.7873}, college:"MNIT Jaipur" },
  { name:"Grace MNIT", email:"grace.mnit@student.com", phoneNo:"9111000037", password:"student123", classId:"BTech-4", location:{latitude:26.9124,longitude:75.7873}, college:"MNIT Jaipur" },
  { name:"Hannah MNIT", email:"hannah.mnit@student.com", phoneNo:"9111000038", password:"student123", classId:"BTech-4", location:{latitude:26.9124,longitude:75.7873}, college:"MNIT Jaipur" },
];

const seedStudents = async () => {
    let insertedCount = 0;
    let skippedCount = 0;

    try {
        await connectDB();

        for (const studentData of dummyStudents) {
            // Exclude college because it is not defined in the Student schema
            const { college, ...studentFields } = studentData;

            // Skip students that already exist
            const existingStudent = await Student.exists({
                email: studentFields.email
            });

            if (existingStudent) {
                skippedCount++;
                continue;
            }

            // save() triggers the password hashing pre-save hook
            const student = new Student(studentFields);
            await student.save();

            insertedCount++;
        }

        console.log('Student seeding completed successfully!');
        console.log(`Inserted: ${insertedCount}`);
        console.log(`Skipped: ${skippedCount}`);

    } catch (error) {
        console.error('Student seeding failed:', error.message);
        process.exitCode = 1;

    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
            console.log('MongoDB connection closed.');
        }
    }
};

seedStudents();
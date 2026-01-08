import React from 'react';
import CourseCard from './CourseCard';
import { courses } from '../data/courses';
import './CourseGrid.css';

const CourseGrid = () => {
    return (
        <section id="courses" className="course-grid-section container">
            <h2 className="section-title">
                Featured <span className="text-gradient">Gravity</span> Courses
            </h2>
            <div className="course-grid">
                {courses.map(course => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>
        </section>
    );
};

export default CourseGrid;

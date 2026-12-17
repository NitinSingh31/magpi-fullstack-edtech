import React from 'react';
import './StatsBar.css';
import { useSiteMedia } from '../context/MediaContext';
import { useSiteStats } from '../context/StatsContext';

export default function StatsBar() {
  const { getMedia } = useSiteMedia();
  const { getStat } = useSiteStats();

  const studentsStat = getStat('students');
  const teachersStat = getStat('teachers');
  const coursesStat = getStat('courses');

  return (
    <section className="psittacus-stats-banner">
      <div className="container stats-banner-inner">
        <div className="stats-counters-group">
          <div className="stat-counter-item">
            <span className="stat-number">{studentsStat.value}</span>
            <span className="stat-title">{studentsStat.label}</span>
          </div>

          <div className="stat-separator"></div>

          <div className="stat-counter-item">
            <span className="stat-number">{teachersStat.value}</span>
            <span className="stat-title">{teachersStat.label}</span>
          </div>

          <div className="stat-separator"></div>

          <div className="stat-counter-item">
            <span className="stat-number">{coursesStat.value}</span>
            <span className="stat-title">{coursesStat.label}</span>
          </div>
        </div>

        <div className="stats-student-visual">
          <img 
            src={getMedia('stats_student', '/assets/psittacus/stats-student.png')} 
            alt="Student with laptop" 
            className="stats-student-img" 
          />
        </div>
      </div>
    </section>
  );
}

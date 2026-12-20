import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Professional and Academic Journey So Far</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid white' }}
            date="April 2025 - Present"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Research Assistant — Robotics Software</h3>
            <h4 className="vertical-timeline-element-subtitle">Hochschule Schmalkalden · Germany</h4>
            <p>
              Robotics software research across two funded projects: MARTA, a
              semi-humanoid medical assistance robot built with Bauhaus University
              Weimar, BMFTR, and WeCare; and a Docker-based remote robotics
              laboratory, developed with TU Freiburg, now in active use in the
              university teaching lab.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="April 2025 - August 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Project Assistant</h3>
            <h4 className="vertical-timeline-element-subtitle">Eviotec Technologieentwicklung · Schmalkalden, Germany</h4>
            <p>
              Led concept development for a sensor-driven electromechanical UVC
              system, from requirements analysis (Lastenheft/Pflichtenheft) through
              cost-benefit and feasibility study. Simulation and 3D-CAD models cut
              operation time from 15 to 5 minutes while holding ~95% system
              efficiency. Programmed the STM32 over I2C/CAN to drive the UV,
              temperature, and current sensing, then validated a scaled demonstrator
              on-site with under 10% deviation between simulated and measured
              behaviour &mdash; documented and presented in German.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="October 2023 - March 2027 (expected)"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">M.Eng. Mechatronics and Robotics</h3>
            <h4 className="vertical-timeline-element-subtitle">Hochschule Schmalkalden · Germany</h4>
            <p>
              Graduate studies focused on robotics, embedded systems, intelligent
              control, simulation, and applied machine learning.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="August 2022 - September 2023"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Production Engineer — PPC</h3>
            <h4 className="vertical-timeline-element-subtitle">Prime Graphite Pvt. Ltd. · Nashik, India</h4>
            <p>
              Built custom AutoCAD macros (AutoLISP/VBA) to automate
              CAD-to-manufacturing workflows, cutting model processing from 40 to
              15 minutes per part &mdash; a 62% reduction. Assessed CAD models for CNC
              feasibility and modified 3D geometry to integrate workholding
              fixtures, coordinating design, CAM, production, and quality teams
              across the end-to-end process.
            </p>
          </VerticalTimelineElement>

          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="June 2017 - May 2021"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">B.Eng. Mechanical Engineering</h3>
            <h4 className="vertical-timeline-element-subtitle">K. K. Wagh Institute · Nashik, India</h4>
            <p>
              Built a multidisciplinary foundation in mechanical design and
              engineering, culminating in a disaster-response robot thesis project.
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;

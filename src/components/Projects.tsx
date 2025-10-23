import React from 'react';

const projects = [
    {
        title: 'Project One',
        description: 'This is a brief description of Project One.',
        link: 'https://link-to-project-one.com'
    },
    {
        title: 'Project Two',
        description: 'This is a brief description of Project Two.',
        link: 'https://link-to-project-two.com'
    },
    {
        title: 'Project Three',
        description: 'This is a brief description of Project Three.',
        link: 'https://link-to-project-three.com'
    }
];

const Projects: React.FC = () => {
    return (
        <section id="projects">
            <h2>My Projects</h2>
            <div className="project-list">
                {projects.map((project, index) => (
                    <div key={index} className="project-item">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
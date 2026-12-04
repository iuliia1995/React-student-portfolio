import ProjectCard from "./ProjectCard";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "WPF Приложение с ИИ",
      description: "Клиент-серверное приложение для анализа заметок с использованием локальной нейросети и оплатой через ЮKassa."
    },
    {
      id: 2,
      title: "Лабораторная работа по API",
      description: "Разработка REST API на ASP.NET Core для работы с коллекциями данных без базы данных."
    },
    {
      id: 3,
      title: "Сайт с фильмами",
      description: "Одностраничный сайт на HTML/CSS/JS с подборкой фильмов и описанием."
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Мои проекты</h2>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard 
            key={project.id} 
            title={project.title} 
            description={project.description} 
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
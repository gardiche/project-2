import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProjectCard } from "@/components/ProjectCard";
import { CreateProjectModal } from "@/components/CreateProjectModal";
import { Project } from "@/types/project";
import heroImage from "@/assets/hero-illustration.jpg";
import { useNavigate } from "react-router-dom";

// Sample data for initial projects
const sampleProjects: Project[] = [
  {
    id: "1",
    name: "Sophie's Wedding",
    description: "Planning the perfect wedding day with all our loved ones",
    date: "2024-07-15",
    coverImage: "/api/placeholder/400/200?text=Wedding",
    members: [
      { id: "1", name: "Sophie", email: "sophie@example.com" },
      { id: "2", name: "Paul", email: "paul@example.com" },
      { id: "3", name: "Julie", email: "julie@example.com" }
    ],
    tasks: [
      { id: "1", title: "Book the venue", completed: true, createdAt: "2024-01-15" },
      { id: "2", title: "Choose the menu", completed: false, createdAt: "2024-01-16" },
      { id: "3", title: "Send invitations", completed: false, createdAt: "2024-01-17" }
    ],
    info: { documents: [], links: [], addresses: [] },
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    name: "Christmas Holidays",
    description: "Organizing the family Christmas celebration",
    date: "2024-12-25",
    coverImage: "/api/placeholder/400/200?text=Christmas",
    members: [
      { id: "1", name: "Mom", email: "mom@example.com" },
      { id: "2", name: "Dad", email: "dad@example.com" }
    ],
    tasks: [
      { id: "1", title: "Buy Christmas tree", completed: false, createdAt: "2024-01-20" },
      { id: "2", title: "Prepare gift list", completed: true, createdAt: "2024-01-21" }
    ],
    info: { documents: [], links: [], addresses: [] },
    createdAt: "2024-01-20"
  }
];

const Home = () => {
  const [projects, setProjects] = useState<Project[]>(sampleProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const navigate = useNavigate();

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateProject = (projectData: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...projectData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setProjects(prev => [...prev, newProject]);
  };

  const handleProjectClick = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="mobile-header sticky top-0 z-40">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Project</h1>
              <p className="text-base text-muted-foreground">Organize life together</p>
            </div>
            <Button size="lg" variant="outline" className="relative mobile-touch-target">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></span>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mobile-section-padding">
          <div className="text-center space-y-6">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-foreground leading-tight">
                Organize life's special moments together
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed px-2">
                From weddings to holidays, birthdays to moving day - plan every project with the people you love.
              </p>
            </div>
            
            <div className="max-w-sm mx-auto">
              <img 
                src={heroImage} 
                alt="Families organizing projects together"
                className="w-full h-auto rounded-3xl shadow-elevated"
              />
            </div>
            
            <Button 
              onClick={() => setIsCreateModalOpen(true)}
              className="gradient-warm shadow-elevated hover:shadow-glow transition-spring w-full max-w-xs mx-auto"
              size="lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Start New Project
            </Button>
          </div>
        </div>
      </section>

      {/* Mobile Search and Projects */}
      <section className="mobile-section-padding">
        {/* Mobile Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 text-base rounded-2xl"
          />
        </div>

        {/* Mobile Projects List */}
        <div className="mobile-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => handleProjectClick(project.id)}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 space-y-4">
            <div className="w-24 h-24 bg-muted rounded-full mx-auto flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-lg text-muted-foreground mb-6">No projects found</p>
            <Button 
              onClick={() => setIsCreateModalOpen(true)}
              className="gradient-warm w-full max-w-xs mx-auto"
              size="lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Your First Project
            </Button>
          </div>
        )}
        
        {/* Bottom spacing for floating button */}
        <div className="h-24"></div>
      </section>

      {/* Mobile Floating Action Button */}
      <Button
        onClick={() => setIsCreateModalOpen(true)}
        className="floating-button rounded-full w-16 h-16 shadow-glow"
      >
        <Plus className="w-7 h-7" />
      </Button>

      {/* Create Project Modal */}
      <CreateProjectModal
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        onCreateProject={handleCreateProject}
      />
    </div>
  );
};

export default Home;
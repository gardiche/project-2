import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  ArrowLeft, 
  Plus, 
  Users, 
  CheckCircle2, 
  Circle, 
  Calendar,
  FileText,
  Link as LinkIcon,
  MapPin,
  Share2,
  UserPlus,
  Target,
  Heart,
  TrendingUp,
  Trophy
} from "lucide-react";
import { Project, Task } from "@/types/project";
import { useToast } from "@/hooks/use-toast";
import { ProjectLeaderboard } from "@/components/ProjectLeaderboard";
import { StatusBadge } from "@/components/StatusBadge";
import { getProjectLeaderboard } from "@/utils/statusCalculator";

// This would normally come from a context or API
const sampleProject: Project = {
  id: "1",
  name: "Sophie's Wedding",
  description: "Planning the perfect wedding day with all our loved ones",
  date: "2024-07-15",
  coverImage: "/api/placeholder/600/300?text=Wedding",
  members: [
    { id: "1", name: "Sophie", email: "sophie@example.com" },
    { id: "2", name: "Paul", email: "paul@example.com" },
    { id: "3", name: "Julie", email: "julie@example.com" },
    { id: "4", name: "Marc", email: "marc@example.com" },
    { id: "5", name: "Lisa", email: "lisa@example.com" }
  ],
  tasks: [
    { id: "1", title: "Réserver le lieu", completed: true, createdAt: "2024-01-15", assignedTo: "1", completedAt: "2024-01-20", completedBy: "1" },
    { id: "2", title: "Choisir le menu", completed: true, createdAt: "2024-01-16", assignedTo: "2", completedAt: "2024-01-22", completedBy: "2" },
    { id: "3", title: "Envoyer les invitations", completed: false, createdAt: "2024-01-17", assignedTo: "3" },
    { id: "4", title: "Acheter les alliances", completed: false, createdAt: "2024-01-18", assignedTo: "1" },
    { id: "5", title: "Réserver le photographe", completed: true, createdAt: "2024-01-19", assignedTo: "3", completedAt: "2024-01-25", completedBy: "3" },
    { id: "6", title: "Décoration florale", completed: true, createdAt: "2024-01-20", assignedTo: "4", completedAt: "2024-01-26", completedBy: "4" },
    { id: "7", title: "Musique et DJ", completed: false, createdAt: "2024-01-21", assignedTo: "5" },
    { id: "8", title: "Transport invités", completed: true, createdAt: "2024-01-22", assignedTo: "2", completedAt: "2024-01-28", completedBy: "1" }, // Paul's task completed by Sophie (helping)
    { id: "9", title: "Gâteau de mariage", completed: false, createdAt: "2024-01-23", assignedTo: "4" }
  ],
  info: { 
    documents: [
      { id: "1", name: "Contrat du lieu", url: "#", type: "pdf" },
      { id: "2", name: "Liste des invités", url: "#", type: "excel" }
    ], 
    links: [
      { id: "1", title: "Site du lieu de mariage", url: "https://example.com" },
      { id: "2", title: "Portfolio du photographe", url: "https://example.com" }
    ], 
    addresses: [
      { id: "1", label: "Lieu de mariage", address: "123 Rue des Mariés, Ville, État 12345" }
    ] 
  },
  createdAt: "2024-01-15"
};

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [project, setProject] = useState<Project | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  useEffect(() => {
    // In a real app, fetch project by id
    setProject(sampleProject);
  }, [id]);

  const handleToggleTask = (taskId: string) => {
    if (!project) return;
    
    const updatedTasks = project.tasks.map(task =>
      task.id === taskId 
        ? { ...task, completed: !task.completed, completedAt: task.completed ? undefined : new Date().toISOString() }
        : task
    );
    
    setProject({ ...project, tasks: updatedTasks });
    
    const task = project.tasks.find(t => t.id === taskId);
    const member = project.members.find(m => m.id === task?.assignedTo);
    
    toast({
      title: task?.completed ? "Tâche décochée" : "Tâche terminée ! 🎉",
      description: task?.completed 
        ? `"${task.title}" est de nouveau en cours`
        : `${member?.name || "Quelqu'un"} a terminé "${task?.title}"`,
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
      createdAt: new Date().toISOString()
    };

    setProject({
      ...project,
      tasks: [...project.tasks, newTask]
    });

    setNewTaskTitle("");
    toast({
      title: "Tâche ajoutée !",
      description: `"${newTaskTitle}" a été ajoutée au projet`,
    });
  };

  const handleInvite = () => {
    toast({
      title: "Lien d'invitation copié !",
      description: "Partage ce lien avec tes proches pour qu'ils rejoignent le projet",
    });
  };

  if (!project) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Chargement...</div>;
  }

  const completedTasks = project.tasks.filter(task => task.completed).length;
  const totalTasks = project.tasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="mobile-header sticky top-0 z-40">
        <div className="px-4 py-4">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="lg" 
              onClick={() => navigate("/")}
              className="mobile-touch-target hover:bg-primary/10 -ml-2"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <div className="flex-1">
              <h1 className="font-bold text-xl text-foreground">{project.name}</h1>
              <p className="text-base text-muted-foreground">
                {completedTasks}/{totalTasks} tâches terminées
              </p>
            </div>
            <Button 
              onClick={handleInvite}
              size="lg" 
              className="gradient-warm mobile-touch-target"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Inviter
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Project Hero */}
      <section className="relative">
        <div className="h-56 overflow-hidden">
          <img 
            src={project.coverImage} 
            alt={project.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        </div>
        
        <div className="absolute bottom-6 left-4 right-4">
          <div className="flex items-center gap-3 text-white mb-4">
            <Calendar className="w-5 h-5" />
            <span className="text-base font-medium">{new Date(project.date).toLocaleDateString('fr-FR')}</span>
          </div>
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </section>

      {/* Mobile Content */}
      <div className="mobile-section-padding">
        <Tabs defaultValue="tasks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-12">
            <TabsTrigger value="tasks" className="text-base">Tâches</TabsTrigger>
            <TabsTrigger value="members" className="text-base">Équipe</TabsTrigger>
            <TabsTrigger value="info" className="text-base">Infos</TabsTrigger>
          </TabsList>

          {/* Mobile Tasks Tab */}
          <TabsContent value="tasks" className="space-y-6">
            {/* Add Task Form */}
            <Card className="mobile-card p-5">
              <form onSubmit={handleAddTask} className="flex gap-3">
                <Input
                  placeholder="Ajouter une nouvelle tâche..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="flex-1 h-12 text-base"
                />
                <Button type="submit" size="lg" className="gradient-warm mobile-touch-target">
                  <Plus className="w-5 h-5" />
                </Button>
              </form>
            </Card>

            {/* Mobile Tasks List */}
            <div className="space-y-4">
              {project.tasks.map((task) => {
                const assignedMember = project.members.find(m => m.id === task.assignedTo);
                
                return (
                  <Card key={task.id} className="mobile-card p-5">
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => handleToggleTask(task.id)}
                        className="text-primary hover:text-primary-glow transition-colors mobile-touch-target mt-1"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-6 h-6" />
                        ) : (
                          <Circle className="w-6 h-6" />
                        )}
                      </button>
                      
                      <div className="flex-1 min-w-0">
                        <p className={`font-semibold text-lg mb-1 ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {task.title}
                        </p>
                        {assignedMember && (
                          <p className="text-base text-muted-foreground">
                            Assigné à {assignedMember.name}
                          </p>
                        )}
                      </div>
                      
                      {task.completed && (
                        <Badge variant="secondary" className="text-sm px-3 py-1">
                          ✅ Terminé
                        </Badge>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Mobile Members Tab */}
          <TabsContent value="members" className="space-y-6">
            <Button className="w-full gradient-warm h-14 text-base" onClick={handleInvite}>
              <UserPlus className="w-5 h-5 mr-3" />
              Inviter Plus de Personnes
            </Button>
            
            {/* Fun Leaderboard Section */}
            <ProjectLeaderboard project={project} compact />
            
            {/* All Members List */}
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-foreground flex items-center gap-2">
                <Users className="w-5 h-5" />
                Tous les participants
              </h3>
              
              {(() => {
                const leaderboard = getProjectLeaderboard(project);
                
                return leaderboard.map((stats) => {
                  const member = project.members.find(m => m.id === stats.userId)!;
                  
                  return (
                    <Card key={member.id} className="mobile-card p-5">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Avatar className="w-14 h-14">
                            <AvatarFallback className="font-bold text-lg bg-primary/10 text-primary">
                              {member.name.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          
                          {/* Status Badge on Avatar */}
                          <div className="absolute -bottom-1 -right-1">
                            <StatusBadge status={stats.status} size="sm" showTitle={false} />
                          </div>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="font-bold text-lg text-foreground">{member.name}</h4>
                            <StatusBadge status={stats.status} size="sm" />
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-2">
                            {stats.status.description}
                          </p>
                          
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Target className="w-4 h-4" />
                              <span>{stats.completedTasks}/{stats.assignedTasks} tâches</span>
                            </div>
                            
                            {stats.helpedOthers > 0 && (
                              <div className="flex items-center gap-1 text-green-600">
                                <Heart className="w-4 h-4" />
                                <span>+{stats.helpedOthers} aide{stats.helpedOthers > 1 ? 's' : ''}</span>
                              </div>
                            )}
                            
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <TrendingUp className="w-4 h-4" />
                              <span>{stats.completionRate}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                });
              })()}
            </div>
          </TabsContent>

          {/* Mobile Info Tab */}
          <TabsContent value="info" className="space-y-8">
            {/* Documents */}
            <div>
              <h3 className="font-bold text-xl mb-4 flex items-center gap-3">
                <FileText className="w-6 h-6" />
                Documents
              </h3>
              <div className="space-y-3">
                {project.info.documents.map((doc) => (
                  <Card key={doc.id} className="mobile-card p-4">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-muted-foreground" />
                      <span className="text-base font-medium">{doc.name}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-bold text-xl mb-4 flex items-center gap-3">
                <LinkIcon className="w-6 h-6" />
                Liens
              </h3>
              <div className="space-y-3">
                {project.info.links.map((link) => (
                  <Card key={link.id} className="mobile-card p-4">
                    <div className="flex items-center gap-3">
                      <LinkIcon className="w-5 h-5 text-muted-foreground" />
                      <span className="text-base text-primary font-medium">{link.title}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Addresses */}
            <div>
              <h3 className="font-bold text-xl mb-4 flex items-center gap-3">
                <MapPin className="w-6 h-6" />
                Adresses
              </h3>
              <div className="space-y-3">
                {project.info.addresses.map((address) => (
                  <Card key={address.id} className="mobile-card p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground mt-1" />
                      <div>
                        <p className="text-base font-semibold mb-1">{address.label}</p>
                        <p className="text-base text-muted-foreground leading-relaxed">{address.address}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            
            {/* Bottom spacing */}
            <div className="h-8"></div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProjectDetail;
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar, Image, Sparkles } from "lucide-react";
import { Project } from "@/types/project";

interface CreateProjectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
}

const sampleCoverImages = [
  "/api/placeholder/400/200?text=Wedding",
  "/api/placeholder/400/200?text=Holiday",
  "/api/placeholder/400/200?text=Birthday",
  "/api/placeholder/400/200?text=Moving",
];

export const CreateProjectModal = ({ open, onOpenChange, onCreateProject }: CreateProjectModalProps) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    date: "",
    coverImage: sampleCoverImages[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newProject: Omit<Project, 'id' | 'createdAt'> = {
      ...formData,
      members: [],
      tasks: [],
      info: {
        documents: [],
        links: [],
        addresses: []
      }
    };
    
    onCreateProject(newProject);
    onOpenChange(false);
    setFormData({ name: "", description: "", date: "", coverImage: sampleCoverImages[0] });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg gradient-card mx-4 rounded-3xl">
        <DialogHeader className="pb-2">
          <DialogTitle className="flex items-center gap-3 text-xl">
            <Sparkles className="w-6 h-6 text-primary" />
            Create New Project
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-3">
            <Label htmlFor="name" className="text-base font-semibold">Project Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Sophie's Wedding, Christmas Holidays"
              required
              className="h-12 text-base"
            />
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="description" className="text-base font-semibold">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Tell us more about this project..."
              rows={3}
              className="text-base resize-none"
            />
          </div>
          
          <div className="space-y-3">
            <Label htmlFor="date" className="flex items-center gap-2 text-base font-semibold">
              <Calendar className="w-5 h-5" />
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
              required
              className="h-12 text-base"
            />
          </div>
          
          <div className="space-y-3">
            <Label className="flex items-center gap-2 text-base font-semibold">
              <Image className="w-5 h-5" />
              Cover Image
            </Label>
            <div className="grid grid-cols-2 gap-3">
              {sampleCoverImages.map((image, index) => (
                <div
                  key={index}
                  className={`relative cursor-pointer rounded-2xl overflow-hidden border-3 transition-all ${
                    formData.coverImage === image 
                      ? 'border-primary shadow-glow scale-105' 
                      : 'border-transparent hover:border-primary/50 hover:scale-102'
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, coverImage: image }))}
                >
                  <img src={image} alt={`Cover ${index + 1}`} className="w-full h-20 object-cover" />
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)} 
              className="flex-1 h-12 text-base"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1 gradient-warm h-12 text-base font-semibold"
            >
              Create Project
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
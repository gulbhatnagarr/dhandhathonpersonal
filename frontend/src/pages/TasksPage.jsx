import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth, API } from "../App";
import axios from "axios";
import { toast } from "sonner";
import {
  Code,
  Megaphone,
  Share2,
  Globe,
  Smartphone,
  Filter,
  Search,
  ChevronRight,
  Clock,
  Star,
  Trophy,
  ArrowLeft,
  LogOut,
  User,
  ExternalLink,
  Send,
  X,
  CheckCircle
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Textarea } from "../components/ui/textarea";

const categoryIcons = {
  coding: Code,
  marketing: Megaphone,
  social_media: Share2,
  web_dev: Globe,
  app_dev: Smartphone
};

const categoryColors = {
  coding: "#6366F1",
  marketing: "#EC4899",
  social_media: "#F59E0B",
  web_dev: "#10B981",
  app_dev: "#8B5CF6"
};

const categoryNames = {
  coding: "Coding",
  marketing: "Marketing",
  social_media: "Social Media",
  web_dev: "Web Dev",
  app_dev: "App Dev"
};

const difficultyColors = {
  easy: "#50C878",
  medium: "#FFB700",
  hard: "#E10098"
};

const TasksPage = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedTask, setSelectedTask] = useState(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    fetchTasks();
    fetchMySubmissions();
  }, []);

  useEffect(() => {
    filterTasks();
  }, [tasks, searchQuery, selectedCategory, selectedDifficulty]);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API}/tasks`);
      setTasks(response.data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const fetchMySubmissions = async () => {
    try {
      const response = await axios.get(`${API}/submissions/my`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSubmissions(response.data);
    } catch (error) {
      console.error("Failed to fetch submissions:", error);
    }
  };

  const filterTasks = () => {
    let filtered = [...tasks];

    if (searchQuery) {
      filtered = filtered.filter(task => 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter(task => task.category === selectedCategory);
    }

    if (selectedDifficulty !== "all") {
      filtered = filtered.filter(task => task.difficulty === selectedDifficulty);
    }

    setFilteredTasks(filtered);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", category);
    }
    setSearchParams(searchParams);
  };

  const isTaskSubmitted = (taskId) => {
    return submissions.some(sub => sub.task_id === taskId);
  };

  const categories = [
    { id: "all", name: "All Tasks", icon: Filter },
    { id: "coding", name: "Coding", icon: Code },
    { id: "marketing", name: "Marketing", icon: Megaphone },
    { id: "social_media", name: "Social Media", icon: Share2 },
    { id: "web_dev", name: "Web Dev", icon: Globe },
    { id: "app_dev", name: "App Dev", icon: Smartphone },
  ];

  return (
    <div className="min-h-screen bg-[#FFFBF0]" data-testid="tasks-page">
      {/* Header */}
      <header className="bg-[#FFB700] border-b-4 border-[#1A1A2E] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                className="text-[#1A1A2E] hover:bg-[#1A1A2E]/10"
                data-testid="back-btn"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
              <div className="hidden md:flex items-center gap-2">
                <div className="w-10 h-10 bg-[#E10098] border-3 border-[#1A1A2E] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">ध</span>
                </div>
                <span className="font-bold text-xl text-[#1A1A2E]">Contest Arena</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 bg-[#FFFBF0] px-4 py-2 border-2 border-[#1A1A2E]">
                <User className="w-4 h-4 text-[#E10098]" />
                <span className="font-medium text-[#1A1A2E] text-sm">{user?.name}</span>
              </div>
              <Button
                variant="ghost"
                onClick={logout}
                className="text-[#1A1A2E] hover:bg-[#1A1A2E]/10"
                data-testid="logout-btn"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mb-2" style={{ fontFamily: 'Rozha One, serif' }}>
            Browse Challenges
          </h1>
          <p className="text-[#1A1A2E] opacity-70">
            Pick a challenge, submit your work, and win big!
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A2E] opacity-50" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search challenges..."
              className="pl-12 h-12 bg-white border-4 border-[#1A1A2E] focus:ring-0 focus:border-[#E10098]"
              data-testid="search-input"
            />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const IconComponent = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 font-bold border-3 border-[#1A1A2E] transition-all ${
                    isActive 
                      ? "bg-[#1A1A2E] text-white shadow-none translate-y-1" 
                      : "bg-white text-[#1A1A2E] shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(26,26,46,1)]"
                  }`}
                  data-testid={`filter-${cat.id}`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="text-sm">{cat.name}</span>
                </button>
              );
            })}
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-2">
            <span className="text-[#1A1A2E] font-medium text-sm">Difficulty:</span>
            {["all", "easy", "medium", "hard"].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1 text-sm font-bold border-2 border-[#1A1A2E] transition-all capitalize ${
                  selectedDifficulty === diff
                    ? "bg-[#1A1A2E] text-white"
                    : "bg-white text-[#1A1A2E] hover:bg-[#1A1A2E]/10"
                }`}
                data-testid={`difficulty-${diff}`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white border-4 border-[#1A1A2E] p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-4 w-1/2"></div>
                <div className="flex gap-2">
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-16 bg-white border-4 border-[#1A1A2E] shadow-[8px_8px_0px_0px_rgba(26,26,46,1)]">
            <div className="w-20 h-20 bg-[#FFB700] border-4 border-[#1A1A2E] rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-[#1A1A2E]" />
            </div>
            <h3 className="text-2xl font-bold text-[#1A1A2E] mb-2">No challenges found</h3>
            <p className="text-[#1A1A2E] opacity-70">Try adjusting your filters or search query</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task) => {
              const CategoryIcon = categoryIcons[task.category] || Code;
              const submitted = isTaskSubmitted(task.id);
              
              return (
                <div
                  key={task.id}
                  className="bg-white border-4 border-[#1A1A2E] p-6 shadow-[6px_6px_0px_0px_rgba(26,26,46,1)] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(26,26,46,1)] transition-all cursor-pointer group relative"
                  onClick={() => setSelectedTask(task)}
                  data-testid={`task-card-${task.id}`}
                >
                  {/* Submitted Badge */}
                  {submitted && (
                    <div className="absolute -top-3 -right-3 bg-[#50C878] border-3 border-[#1A1A2E] px-3 py-1 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-white" />
                      <span className="text-white font-bold text-xs">Submitted</span>
                    </div>
                  )}

                  {/* Category Icon */}
                  <div
                    className="w-14 h-14 flex items-center justify-center border-3 border-[#1A1A2E] mb-4 group-hover:rotate-6 transition-transform"
                    style={{ backgroundColor: categoryColors[task.category] }}
                  >
                    <CategoryIcon className="w-7 h-7 text-white" strokeWidth={2.5} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-2 line-clamp-2">{task.title}</h3>

                  {/* Description */}
                  <p className="text-[#1A1A2E] opacity-70 text-sm mb-4 line-clamp-2">{task.description}</p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span
                      className="px-3 py-1 text-white text-xs font-bold border-2 border-[#1A1A2E]"
                      style={{ backgroundColor: categoryColors[task.category] }}
                    >
                      {categoryNames[task.category]}
                    </span>
                    <span
                      className="px-3 py-1 text-[#1A1A2E] text-xs font-bold border-2 border-[#1A1A2E] capitalize"
                      style={{ backgroundColor: difficultyColors[task.difficulty] }}
                    >
                      {task.difficulty}
                    </span>
                  </div>

                  {/* Points & Deadline */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-[#E10098] font-bold">
                      <Star className="w-4 h-4" fill="#E10098" />
                      {task.points} pts
                    </div>
                    {task.deadline && (
                      <div className="flex items-center gap-1 text-[#1A1A2E] opacity-70">
                        <Clock className="w-4 h-4" />
                        {new Date(task.deadline).toLocaleDateString()}
                      </div>
                    )}
                  </div>

                  {/* Arrow */}
                  <div className="absolute bottom-4 right-4 w-8 h-8 bg-[#FFB700] border-2 border-[#1A1A2E] flex items-center justify-center group-hover:bg-[#E10098] transition-colors">
                    <ChevronRight className="w-5 h-5 text-[#1A1A2E] group-hover:text-white" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Task Detail Modal */}
      <TaskDetailModal
        task={selectedTask}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onSubmit={() => {
          setShowSubmitModal(true);
        }}
        isSubmitted={selectedTask ? isTaskSubmitted(selectedTask.id) : false}
      />

      {/* Submit Modal */}
      <SubmitModal
        task={selectedTask}
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        token={token}
        onSuccess={() => {
          fetchMySubmissions();
          setShowSubmitModal(false);
          setSelectedTask(null);
        }}
      />
    </div>
  );
};

// Task Detail Modal
const TaskDetailModal = ({ task, isOpen, onClose, onSubmit, isSubmitted }) => {
  if (!task) return null;

  const CategoryIcon = categoryIcons[task.category] || Code;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#FFFBF0] border-4 border-[#1A1A2E] shadow-[12px_12px_0px_0px_rgba(26,26,46,1)] max-w-2xl p-0 overflow-hidden max-h-[90vh] overflow-y-auto" data-testid="task-detail-modal">
        {/* Header */}
        <div
          className="p-6 border-b-4 border-[#1A1A2E]"
          style={{ backgroundColor: categoryColors[task.category] }}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white border-4 border-[#1A1A2E] flex items-center justify-center">
                <CategoryIcon className="w-8 h-8" style={{ color: categoryColors[task.category] }} strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-white/80 text-sm font-medium">{categoryNames[task.category]}</span>
                <h2 className="text-2xl font-bold text-white">{task.title}</h2>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Meta Info */}
          <div className="flex flex-wrap gap-4">
            <div className="bg-white border-3 border-[#1A1A2E] px-4 py-2 flex items-center gap-2">
              <Star className="w-5 h-5 text-[#E10098]" fill="#E10098" />
              <span className="font-bold text-[#1A1A2E]">{task.points} Points</span>
            </div>
            <div
              className="border-3 border-[#1A1A2E] px-4 py-2 capitalize font-bold text-[#1A1A2E]"
              style={{ backgroundColor: difficultyColors[task.difficulty] }}
            >
              {task.difficulty}
            </div>
            {task.deadline && (
              <div className="bg-white border-3 border-[#1A1A2E] px-4 py-2 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#1A1A2E]" />
                <span className="font-medium text-[#1A1A2E]">Due: {new Date(task.deadline).toLocaleDateString()}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="font-bold text-[#1A1A2E] mb-2 text-lg">Challenge Description</h3>
            <div className="bg-white border-4 border-[#1A1A2E] p-4">
              <p className="text-[#1A1A2E] leading-relaxed whitespace-pre-wrap">{task.description}</p>
            </div>
          </div>

          {/* Submit Button */}
          {isSubmitted ? (
            <div className="bg-[#50C878] border-4 border-[#1A1A2E] p-4 flex items-center justify-center gap-2">
              <CheckCircle className="w-6 h-6 text-white" />
              <span className="text-white font-bold text-lg">Already Submitted!</span>
            </div>
          ) : (
            <Button
              onClick={onSubmit}
              className="w-full py-6 bg-[#E10098] text-white text-lg font-bold border-4 border-[#1A1A2E] shadow-[6px_6px_0px_0px_rgba(26,26,46,1)] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] transition-all uppercase tracking-wider"
              data-testid="submit-task-btn"
            >
              <Send className="w-5 h-5 mr-2" />
              Submit Your Work
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Submit Modal
const SubmitModal = ({ task, isOpen, onClose, token, onSuccess }) => {
  const [submissionUrl, setSubmissionUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!submissionUrl.trim()) {
      toast.error("Please provide a submission URL");
      return;
    }

    setLoading(true);
    try {
      await axios.post(
        `${API}/submissions`,
        {
          task_id: task.id,
          submission_url: submissionUrl,
          notes: notes
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      toast.success("Submission successful! Good luck!");
      setSubmissionUrl("");
      setNotes("");
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.detail || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  if (!task) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#FFFBF0] border-4 border-[#1A1A2E] shadow-[12px_12px_0px_0px_rgba(26,26,46,1)] max-w-md p-0" data-testid="submit-modal">
        {/* Header */}
        <div className="bg-[#FFB700] border-b-4 border-[#1A1A2E] p-6">
          <DialogTitle className="text-2xl font-bold text-[#1A1A2E]" style={{ fontFamily: 'Rozha One, serif' }}>
            Submit Your Work
          </DialogTitle>
          <p className="text-[#1A1A2E] opacity-80 text-sm mt-1">
            For: {task.title}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-[#1A1A2E] font-bold mb-2">Submission URL *</label>
            <div className="relative">
              <ExternalLink className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#1A1A2E] opacity-50" />
              <Input
                value={submissionUrl}
                onChange={(e) => setSubmissionUrl(e.target.value)}
                placeholder="https://github.com/..."
                required
                className="pl-10 bg-white border-4 border-[#1A1A2E] focus:ring-0 focus:border-[#E10098] h-12"
                data-testid="submission-url-input"
              />
            </div>
            <p className="text-xs text-[#1A1A2E] opacity-60 mt-1">
              GitHub repo, Google Drive, Figma, or any relevant link
            </p>
          </div>

          <div>
            <label className="block text-[#1A1A2E] font-bold mb-2">Notes (Optional)</label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional information..."
              className="bg-white border-4 border-[#1A1A2E] focus:ring-0 focus:border-[#E10098] min-h-[100px]"
              data-testid="submission-notes-input"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-[#50C878] text-white text-lg font-bold border-4 border-[#1A1A2E] shadow-[6px_6px_0px_0px_rgba(26,26,46,1)] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(26,26,46,1)] transition-all uppercase tracking-wider disabled:opacity-50"
            data-testid="confirm-submit-btn"
          >
            {loading ? "Submitting..." : "Confirm Submission"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TasksPage;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  BookOpen,
  FileText,
  Target,
  Languages,
  Settings,
  LogOut,
  Loader2,
  Plus,
  Trash2,
  Upload,
  Trophy,
  ShoppingBag,
  Volume2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import {
  useIsAdmin,
  useAdminUsers,
  useLanguages,
  useCreateLanguage,
  useUnits,
  useCreateUnit,
  useDeleteUnit,
  useLessons,
  useCreateLesson,
  useDeleteLesson,
  useQuestions,
  useCreateQuestion,
  useDeleteQuestion,
  useUnitNotes,
  useCreateUnitNote,
  useDeleteUnitNote,
} from "@/hooks/useAdmin";
import { BulkImport } from "@/components/admin/BulkImport";
import { BulkImportNotes } from "@/components/admin/BulkImportNotes";
import { QuestManager } from "@/components/admin/QuestManager";
import { LeagueThresholdsManager } from "@/components/admin/LeagueThresholdsManager";
import { ShopManager } from "@/components/admin/ShopManager";
import { SoundManager } from "@/components/admin/SoundManager";
import { AdminEditDialog, EditField } from "@/components/admin/AdminEditDialog";
import { LogoutConfirmDialog } from "@/components/LogoutConfirmDialog";
import { LanguageIcon } from "@/components/LanguageIcon";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import {
  useUpdateLanguage,
  useUpdateUnit,
  useUpdateLesson,
  useUpdateQuestion,
} from "@/hooks/useAdmin";
import { useTriggerWeeklyReset } from "@/hooks/useLeague";

export default function Admin() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signOut, loading: authLoading } = useAuth();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const triggerWeeklyReset = useTriggerWeeklyReset();

  const [activeTab, setActiveTab] = useState("users");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");
  const [selectedLesson, setSelectedLesson] = useState("");

  // Edit mutations
  const updateLanguage = useUpdateLanguage();
  const updateUnit = useUpdateUnit();
  const updateLesson = useUpdateLesson();
  const updateQuestion = useUpdateQuestion();

  // Data hooks
  const { data: adminUsers = [], isLoading: usersLoading } = useAdminUsers();
  const { data: languages = [], isLoading: languagesLoading } = useLanguages();
  const { data: units = [], isLoading: unitsLoading } = useUnits(selectedLanguage);
  const { data: lessons = [], isLoading: lessonsLoading } = useLessons(selectedUnit);
  const { data: questions = [], isLoading: questionsLoading } = useQuestions(selectedLesson);
  const { data: notes = [], isLoading: notesLoading } = useUnitNotes(selectedUnit);

  // Create mutations
  const createLanguage = useCreateLanguage();
  const createUnit = useCreateUnit();
  const createLesson = useCreateLesson();
  const createQuestion = useCreateQuestion();
  const createUnitNote = useCreateUnitNote();

  // Delete mutations
  const deleteUnit = useDeleteUnit();
  const deleteLesson = useDeleteLesson();
  const deleteQuestion = useDeleteQuestion();
  const deleteUnitNote = useDeleteUnitNote();

  // Edit state
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [editType, setEditType] = useState("");

  // Form states
  const [newLanguage, setNewLanguage] = useState({ name: "", description: "", icon: "" });
  const [newUnit, setNewUnit] = useState({ title: "", description: "", order_index: 0 });
  const [newLesson, setNewLesson] = useState({ title: "", description: "", order_index: 0 });
  const [newQuestion, setNewQuestion] = useState({ 
    type: "multiple-choice", 
    instruction: "", 
    code: "", 
    answer: "", 
    options: [], 
    xp_reward: 10,
    order_index: 0 
  });
  const [newNote, setNewNote] = useState({ title: "", content: "" });

  // Loading state
  const isLoading = authLoading || adminLoading || usersLoading || languagesLoading || unitsLoading || lessonsLoading || questionsLoading || notesLoading;

  useEffect(() => {
    if (!isLoading && !isAdmin) {
      navigate("/login");
    }
  }, [isAdmin, isLoading, navigate]);

  const handleEdit = (item, type) => {
    setEditItem(item);
    setEditType(type);
    setEditDialogOpen(true);
  };

  const handleSaveEdit = async (updatedData) => {
    try {
      switch (editType) {
        case "language":
          await updateLanguage.mutateAsync({ id: editItem.id, ...updatedData });
          break;
        case "unit":
          await updateUnit.mutateAsync({ id: editItem.id, ...updatedData });
          break;
        case "lesson":
          await updateLesson.mutateAsync({ id: editItem.id, ...updatedData });
          break;
        case "question":
          await updateQuestion.mutateAsync({ id: editItem.id, ...updatedData });
          break;
      }
      setEditDialogOpen(false);
      toast({
        title: "Success",
        description: "Item updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update item",
        variant: "destructive",
      });
    }
  };

  const handleCreateLanguage = async () => {
    try {
      await createLanguage.mutateAsync(newLanguage);
      setNewLanguage({ name: "", description: "", icon: "" });
      toast({
        title: "Success",
        description: "Language created successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create language",
        variant: "destructive",
      });
    }
  };

  const handleCreateUnit = async () => {
    try {
      await createUnit.mutateAsync({ ...newUnit, language_id: selectedLanguage });
      setNewUnit({ title: "", description: "", order_index: 0 });
      toast({
        title: "Success",
        description: "Unit created successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create unit",
        variant: "destructive",
      });
    }
  };

  const handleCreateLesson = async () => {
    try {
      await createLesson.mutateAsync({ ...newLesson, unit_id: selectedUnit });
      setNewLesson({ title: "", description: "", order_index: 0 });
      toast({
        title: "Success",
        description: "Lesson created successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create lesson",
        variant: "destructive",
      });
    }
  };

  const handleCreateQuestion = async () => {
    try {
      await createQuestion.mutateAsync({ ...newQuestion, lesson_id: selectedLesson });
      setNewQuestion({ 
        type: "multiple-choice", 
        instruction: "", 
        code: "", 
        answer: "", 
        options: [], 
        xp_reward: 10,
        order_index: 0 
      });
      toast({
        title: "Success",
        description: "Question created successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create question",
        variant: "destructive",
      });
    }
  };

  const handleCreateNote = async () => {
    try {
      await createUnitNote.mutateAsync({ ...newNote, unit_id: selectedUnit });
      setNewNote({ title: "", content: "" });
      toast({
        title: "Success",
        description: "Note created successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create note",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id, type) => {
    try {
      switch (type) {
        case "unit":
          await deleteUnit.mutateAsync(id);
          break;
        case "lesson":
          await deleteLesson.mutateAsync(id);
          break;
        case "question":
          await deleteQuestion.mutateAsync(id);
          break;
        case "note":
          await deleteUnitNote.mutateAsync(id);
          break;
      }
      toast({
        title: "Success",
        description: "Item deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete item",
        variant: "destructive",
      });
    }
  };

  const handleWeeklyReset = async () => {
    try {
      await triggerWeeklyReset.mutateAsync();
      toast({
        title: "Success",
        description: "Weekly reset triggered successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to trigger weekly reset",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <div className="flex items-center gap-4">
              <Button onClick={handleWeeklyReset} variant="outline">
                <Trophy className="h-4 w-4 mr-2" />
                Weekly Reset
              </Button>
              <LogoutConfirmDialog />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="users">
              <Users className="h-4 w-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="languages">
              <Languages className="h-4 w-4 mr-2" />
              Languages
            </TabsTrigger>
            <TabsTrigger value="units">
              <BookOpen className="h-4 w-4 mr-2" />
              Units
            </TabsTrigger>
            <TabsTrigger value="lessons">
              <FileText className="h-4 w-4 mr-2" />
              Lessons
            </TabsTrigger>
            <TabsTrigger value="questions">
              <Target className="h-4 w-4 mr-2" />
              Questions
            </TabsTrigger>
            <TabsTrigger value="notes">
              <Settings className="h-4 w-4 mr-2" />
              Notes
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">Users Management</h2>
              <div className="space-y-4">
                {adminUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded">
                    <div>
                      <h3 className="font-medium">{user.display_name || user.email}</h3>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <p className="text-xs text-gray-500">Level {user.level} • {user.xp} XP</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "px-2 py-1 rounded text-xs font-medium",
                        user.is_admin ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                      )}>
                        {user.is_admin ? "Admin" : "User"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Languages Tab */}
          <TabsContent value="languages" className="space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">Languages Management</h2>
              
              {/* Create Language */}
              <div className="mb-6 p-4 border rounded">
                <h3 className="font-medium mb-4">Create New Language</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="lang-name">Name</Label>
                    <Input
                      id="lang-name"
                      value={newLanguage.name}
                      onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
                      placeholder="Language name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lang-description">Description</Label>
                    <Input
                      id="lang-description"
                      value={newLanguage.description}
                      onChange={(e) => setNewLanguage({ ...newLanguage, description: e.target.value })}
                      placeholder="Description"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lang-icon">Icon</Label>
                    <Input
                      id="lang-icon"
                      value={newLanguage.icon}
                      onChange={(e) => setNewLanguage({ ...newLanguage, icon: e.target.value })}
                      placeholder="Icon emoji"
                    />
                  </div>
                </div>
                <Button onClick={handleCreateLanguage} className="mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Language
                </Button>
              </div>

              {/* Languages List */}
              <div className="space-y-4">
                {languages.map((language) => (
                  <div key={language.id} className="flex items-center justify-between p-4 border rounded">
                    <div className="flex items-center gap-3">
                      <LanguageIcon language={language} className="w-8 h-8" />
                      <div>
                        <h3 className="font-medium">{language.name}</h3>
                        <p className="text-sm text-gray-600">{language.description}</p>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleEdit(language, "language")}
                      variant="outline"
                      size="sm"
                    >
                      Edit
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Units Tab */}
          <TabsContent value="units" className="space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Units Management</h2>
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((language) => (
                      <SelectItem key={language.id} value={language.id}>
                        {language.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedLanguage && (
                <>
                  {/* Create Unit */}
                  <div className="mb-6 p-4 border rounded">
                    <h3 className="font-medium mb-4">Create New Unit</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="unit-title">Title</Label>
                        <Input
                          id="unit-title"
                          value={newUnit.title}
                          onChange={(e) => setNewUnit({ ...newUnit, title: e.target.value })}
                          placeholder="Unit title"
                        />
                      </div>
                      <div>
                        <Label htmlFor="unit-description">Description</Label>
                        <Input
                          id="unit-description"
                          value={newUnit.description}
                          onChange={(e) => setNewUnit({ ...newUnit, description: e.target.value })}
                          placeholder="Description"
                        />
                      </div>
                      <div>
                        <Label htmlFor="unit-order">Order</Label>
                        <Input
                          id="unit-order"
                          type="number"
                          value={newUnit.order_index}
                          onChange={(e) => setNewUnit({ ...newUnit, order_index: parseInt(e.target.value) || 0 })}
                          placeholder="Order index"
                        />
                      </div>
                    </div>
                    <Button onClick={handleCreateUnit} className="mt-4">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Unit
                    </Button>
                  </div>

                  {/* Units List */}
                  <div className="space-y-4">
                    {units.map((unit) => (
                      <div key={unit.id} className="flex items-center justify-between p-4 border rounded">
                        <div>
                          <h3 className="font-medium">{unit.title}</h3>
                          <p className="text-sm text-gray-600">{unit.description}</p>
                          <p className="text-xs text-gray-500">Order: {unit.order_index}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => handleEdit(unit, "unit")}
                            variant="outline"
                            size="sm"
                          >
                            Edit
                          </Button>
                          <Button
                            onClick={() => handleDelete(unit.id, "unit")}
                            variant="destructive"
                            size="sm"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </TabsContent>

          {/* Other tabs would follow similar patterns */}
        </Tabs>
      </div>

      {/* Edit Dialog */}
      <AdminEditDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        item={editItem}
        type={editType}
        onSave={handleSaveEdit}
      />
    </div>
  );
}

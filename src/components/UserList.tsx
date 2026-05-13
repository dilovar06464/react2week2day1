import { useUsersStore } from "@/model/users";
import { useEffect, useState } from "react";
import { IMAGE_URL } from "@/config/config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes"; // Хук переключения тем
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  MoreHorizontal, 
  ArrowUpDown, 
  Search, 
  Plus, 
  List, 
  Moon,
  Sun // Добавили иконку солнца
} from "lucide-react";

interface UserListProps {
  onAddClick: () => void;
}

export default function UserList({ onAddClick }: UserListProps) {
  const { users, fetchUsers, isLoading, error, deleteUser } = useUsersStore();
  const [search, setSearch] = useState("");
  // Извлекаем текущую тему и функцию её изменения
  const { theme, setTheme } = useTheme(); 

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (error) return <div className="p-4 text-destructive">Error existing</div>;
  if (isLoading) return <div className="p-4 text-muted-foreground">Loading...</div>;

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    // Изменили bg-white на динамические классы Tailwind для поддержки темной темы
    <div className="w-full p-6 space-y-6 bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-xl shadow-sm transition-colors">
      
      {/* ВЕРХНЯЯ ПАНЕЛЬ */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">User List</h1>
        <div className="flex items-center gap-3">
          <Button 
            onClick={onAddClick} 
            className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
          >
            <Plus className="w-4 h-4" /> New
          </Button>
          <Button variant="outline" className="gap-2 dark:border-slate-700 dark:text-slate-200">
            <List className="w-4 h-4" /> List
          </Button>
          
          {/* КНОПКА ПЕРЕКЛЮЧЕНИЯ ТЕМЫ */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-yellow-500" /> // Если темно — показываем солнце
            ) : (
              <Moon className="w-4 h-4" /> // Если светло — показываем луну
            )}
          </Button>
        </div>
      </div>

      {/* ПАНЕЛЬ ФИЛЬТРОВ И ПОИСКА */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full max-w-md">
          <select className="w-full max-w-[180px] p-2 border dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All status</option>
          </select>
          <select className="w-full max-w-[180px] p-2 border dark:border-slate-700 rounded-lg text-sm bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All cities</option>
          </select>
        </div>
        
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Name, email, etc..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-slate-50 dark:bg-slate-800 border-none text-slate-900 dark:text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-blue-500"
          />
        </div>
      </div>

      {/* ТАБЛИЦА ПОЛЬЗОВАТЕЛЕЙ */}
      <div className="border dark:border-slate-800 rounded-lg overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50 dark:bg-slate-800/50">
            <TableRow className="dark:border-slate-800">
              <TableHead className="w-[300px] text-slate-500 dark:text-slate-400 font-semibold">Name</TableHead>
              <TableHead className="text-slate-500 dark:text-slate-400 font-semibold">Role</TableHead>
              <TableHead className="text-slate-500 dark:text-slate-400 font-semibold">
                <div className="flex items-center gap-1 cursor-pointer select-none">
                  Status <ArrowUpDown className="w-3 h-3" />
                </div>
              </TableHead>
              <TableHead className="text-slate-500 dark:text-slate-400 font-semibold">Phone</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-slate-400">
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 dark:border-slate-800 transition-colors">
                  <TableCell className="py-3">
                    <div className="flex items-center gap-3">
                      <img
                        className="object-cover rounded-full bg-slate-100 dark:bg-slate-800 border dark:border-slate-700"
                        width={40}
                        height={40}
                        src={user.images?.[0]?.imageName ? `${IMAGE_URL}${user.images[0].imageName}` : "/placeholder-avatar.png"}
                        alt={user.name}
                      />
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-900 dark:text-white">{user.name}</span>
                        <span className="text-xs text-slate-400 dark:text-slate-500 max-w-[200px] truncate">
                          {user.description || "no-email@example.com"}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell className="text-slate-600 dark:text-slate-300 font-medium">Subscriber</TableCell>
                  
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-bold tracking-wide uppercase bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400">
                      Active
                    </span>
                  </TableCell>
                  
                  <TableCell className="text-slate-600 dark:text-slate-300 font-medium">00000 0000</TableCell>
                  
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                     <DropdownMenuContent align="end" className="dark:bg-slate-800 dark:border-slate-700 min-w-[140px]">
  {/* Кнопка Информация */}
  <DropdownMenuItem 
    className="cursor-pointer dark:text-slate-200 focus:bg-slate-100 dark:focus:bg-slate-700"
    onClick={() => {
      console.log("Инфо пользователя:", user.id);
      // Сюда можно добавить открытие модального окна просмотра
    }}
  >
    Info
  </DropdownMenuItem>

  {/* Кнопка Редактировать */}
  <DropdownMenuItem 
    className="cursor-pointer dark:text-slate-200 focus:bg-slate-100 dark:focus:bg-slate-700"
    onClick={() => {
      console.log("Редактировать пользователя:", user.id);
      // Сюда можно добавить вызов функции изменения
    }}
  >
    Edit
  </DropdownMenuItem>

  {/* Разделительная линия shadcn/ui */}
  <div className="h-px bg-slate-100 dark:bg-slate-700 my-1" />

  {/* Кнопка Удалить (Destructive) */}
  <DropdownMenuItem 
    className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer font-medium"
    onClick={() => deleteUser(user.id)}
  >
    Delete
  </DropdownMenuItem>
</DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

    </div>
  );
}
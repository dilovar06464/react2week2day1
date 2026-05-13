import { useState } from "react";
import UserList from "./components/UserList";
import { AddModal } from "./components/AddModal";

const App = () => {
  // Общий стейт для открытия/закрытия модального окна
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* Передаем функцию открытия в таблицу */}
      <UserList onAddClick={() => setIsModalOpen(true)} />
      
      {/* Передаем стейт и функцию закрытия в модалку */}
      <AddModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
};

export default App;
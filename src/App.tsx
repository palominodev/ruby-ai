import { useState } from 'react'
import { Esfera } from "./components/esfera/Esfera"
import { Sidebar } from "./components/sidebar/Sidebar"
import { SidebarToggle } from "./components/sidebar/SidebarToggle"

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleOpenSidebar = () => {
    setSidebarOpen(true);
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={handleCloseSidebar} />
      
      {/* Área de detección de gestos para abrir el sidebar */}
      <SidebarToggle onOpen={handleOpenSidebar} />
      
      {/* Main Content */}
      <div className="flex justify-center items-center h-full">
        <Esfera />
      </div>
    </div>
  )
}

export default App

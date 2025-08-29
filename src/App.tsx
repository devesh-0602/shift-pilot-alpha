import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ChatBot from "react-chatbotify";



const queryClient = new QueryClient();
// const flow = {
//   start: {
//   options: ["Dog", "Cat", "Rabbit"],
//     path: "next_path"
//   },
//   next_path: {
//     message: (params) => `Hi ${params.userInput}!`,
//     options: ["Dog2", "2Cat", "2Rabbit"],
//     path: "end"
//   },
//   end: {
//     message: (params) => `Bye ${params.userInput}!`,
//     options: ["Dog3", "2Ca3", "2Rabbit"],
//     path: "end"
//   ,
//   }
// }
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />\
          <Route path="/report/:key" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      {/* <ChatBot flow={flow} /> */}

    </TooltipProvider>

  </QueryClientProvider>
);

export default App;

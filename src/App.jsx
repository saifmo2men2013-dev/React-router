// import LibraryContainer from './Tasks/Task 01/LibraryContainer.jsx';
// import BookCard from './Tasks/Task 01/BookCard.jsx';
// import code from './Tasks/Task 02/code.jsx';

// const App = () => {
//     // const books = [
//     //     {
//     //         id: 1,
//     //         title: 'تعلم JavaScript من الصفر',
//     //         author: 'أحمد علي',
//     //         isAvailable: true,
//     //         categories: ['برمجة ,', 'تطوير ويب ,', 'JS ']
//     //     },
//     //     {
//     //         id: 2,
//     //         title: 'احترف React و Next.js',
//     //         author: 'سارة خالد',
//     //         isAvailable: false,
//     //         categories: ['تطوير ويب ,', 'مكتبات برمجة ']
//     //     },
//     //     {
//     //         id: 3,
//     //         title: 'أساسيات قواعد البيانات',
//     //         author: 'محمد عمر',
//     //         isAvailable: true,
//     //         categories: ['برمجة ,', 'قواعد بيانات ']
//     //     },
//     //     {
//     //         id: 4,
//     //         title: 'مدخل إلى الذكاء الاصطناعي',
//     //         author: 'فاطمة حسن',
//     //         isAvailable: false,
//     //         categories: ['ذكاء اصطناعي ', 'علوم حاسوب ']
//     //     }
//     // ];

//     return (
//         <div className="App">
//             {/* <LibraryContainer title="مكتبتي البرمجية">

//                 {books.map((book) => (
//                     <BookCard
//                         key={book.id}{...book}/>
//                 ))}
//             </LibraryContainer> */}
//             <code />
//         </div>
//     );
// };

// export default App;

// import { useState, useEffect, useRef } from 'react';

// function UserSearch({ initialId = 1 }) {
//     const [userId, setUserId] = useState(initialId);
//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState(null);
//     const renderCount = useRef(0);

//     useEffect(() => {
//         renderCount.current += 1;
//         console.log(`Render رقم: ${renderCount.current}`);
//     });

//     useEffect(() => {
//         let ignore = false;

//         setLoading(true);
//         setError(null);

//         const load = async () => {
//             try {
//                 const res = await fetch(
//                     `https://jsonplaceholder.typicode.com/users/${userId}`
//                 );

//                 if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);

//                 const data = await res.json();

//                 if (!ignore) {
//                     setUser(data);
//                     setLoading(false);
//                 }
//             } catch (err) {
//                 if (!ignore) {
//                     setError(err.message);
//                     setLoading(false);
//                 }
//             }
//         };

//         load();

//         return () => {
//             ignore = true;
//         };
//     }, [userId]);

//     useEffect(() => {
//         if (user) document.title = `بروفايل: ${user.name}`;
//         return () => {
//             document.title = 'التطبيق';
//         };
//     }, [user]);

//     return (
//         <div>
//             <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
//                 {[1, 2, 3, 4, 5].map(id => (
//                     <button
//                         key={id}
//                         onClick={() => setUserId(id)}
//                         style={{ fontWeight: userId === id ? 'bold' : 'normal' }}
//                     >
//                         يوزر {id}
//                     </button>
//                 ))}
//             </div>

//             {loading && <p>جاري التحميل...</p>}

//             {error && <p style={{ color: 'red' }}>خطأ: {error}</p>}

//             {user && !loading && (
//                 <div>
//                     <h2>{user.name}</h2>
//                     <p>{user.email}</p>
//                     <p>{user.phone}</p>
//                 </div>
//             )}
//         </div>
//     );
// }
// export default UserSearch;

// import { createContext, useContext, useState } from 'react';

// const UserContext = createContext(null);

// export function UserProvider({ children }) {
//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(false);

//     const login = async (credentials) => {
//         setLoading(true);
//         const data = await loginApi(credentials);
//         setUser(data);
//         setLoading(false);
//     };

//     const logout = () => setUser(null);

//     return (
//         <UserContext.Provider value={{ user, loading, login, logout }}>
//             {children}
//         </UserContext.Provider>
//     );
// }

// export function useUser() {
//     const context = useContext(UserContext);
//     if (context === null) {
//         throw new Error('useUser must be used within a UserProvider');
//     };
//     return context;
// }

// function App() {
//     return (
//         <UserProvider>
//             <Layout />
//         </UserProvider>
//     );
// }

// function Navbar() {
//     const { user, logout } = useUser();
//     return <button onClick={logout}>خروج؟ {user?.name}</button>;
// }

// export default App;

import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./Tasks/Task 02/home.jsx";
import Products from "./Tasks/Task 02/products.jsx";
import About from "./Tasks/Task 02/about.jsx";
import Contact from "./Tasks/Task 02/contact.jsx";

const App = () => {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
  );
};

export default App;
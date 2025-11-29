1. What are some differences between interfaces and types in TypeScript?
   
   Answer: Interface বারবার ঘোষণা করলে merge হয়, আর Type merge হয় না কিন্তু বেশি flexible (union ইত্যাদি সাপোর্ট করে)।


2. What is the use of the keyof keyword in TypeScript? Provide an example.

   Answer: keyof কোনো টাইপের সব key-কে string literal union হিসেবে দেয়।
           Example:
                   interface User{
                    id: number;
                    name: string;
                   }

                   type userKey = keyof User;
                   // "id" | "name"
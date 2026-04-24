// generate-hash.js
import bcrypt from "bcrypt";

const run = async () => {
  const plainPassword = "123456"; // هنا كلمة المرور الجديدة
  const hash = await bcrypt.hash(plainPassword, 10);
  console.log("New hash:", hash);
};

run();

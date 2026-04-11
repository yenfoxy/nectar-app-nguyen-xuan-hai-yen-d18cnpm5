Nguyễn Xuân Hải Yên - 22810310434 - D18CNPM5


--------------------------------------------------

app netac chức năng đặt giao đồ ăn, lưu thông tin đăng nhập, lưu thông tin 
giỏ hàng và đơn hàng.(hiện tại vẫn còn lỗi ở phần đặt hàng vẫn đang khắc phục)

--------------------------------------------------

cách chạy npx expo start

---------------------------------------------------
hình ảnh demo: (nằm trong thư mục screenshot)

![alt text](Screenshot_20260411-200600.jpg) 
[alt text](Sc reenshot_20260411-200603.jpg) 
![alt text](Screenshot_20260411-200609.jpg) 
![alt text](Screenshot_20260411-200615.jpg) 
![alt text](Screenshot_20260411-200618.jpg) 
![alt text](Screenshot_20260411-200621.jpg)


---------------------------------------------------

video demo: (nằm trong thư mục VideoDemo)

---------------------------------------------------
PHẦN TRẢ LỜI CÂU HỎI:

1. AsyncStorage hoạt động như thế nào?

AsyncStorage là một cơ chế lưu trữ dữ liệu cục bộ trong ứng dụng React Native theo mô hình key–value và hoạt động bất đồng bộ (asynchronous).

Dữ liệu được lưu dưới dạng chuỗi (string).
Các thao tác đọc/ghi sử dụng Promise hoặc async/await.
Dữ liệu được lưu trực tiếp vào bộ nhớ thiết bị (persistent storage), không phụ thuộc vào vòng đời của ứng dụng.

Ví dụ:

import AsyncStorage from '@react-native-async-storage/async-storage';

// Lưu dữ liệu
await AsyncStorage.setItem('user', JSON.stringify({ name: 'Yen' }));

// Lấy dữ liệu
const user = JSON.parse(await AsyncStorage.getItem('user'));

Đặc điểm chính:

Lưu trữ lâu dài (persistent)
Không bị mất khi ứng dụng bị đóng hoặc khởi động lại
Phù hợp với các dữ liệu như token đăng nhập, cấu hình người dùng
2. Vì sao dùng AsyncStorage thay vì biến state?

Trong React, state được dùng để quản lý dữ liệu trong quá trình render giao diện, nhưng có các hạn chế:

State:
Lưu trong bộ nhớ RAM
Bị mất khi:
reload ứng dụng
đóng ứng dụng
Chỉ phù hợp với dữ liệu tạm thời
AsyncStorage:
Lưu trong bộ nhớ thiết bị
Dữ liệu vẫn tồn tại sau khi đóng ứng dụng
Phù hợp với dữ liệu cần duy trì lâu dài

So sánh:

Tiêu chí	State	AsyncStorage
Vị trí lưu	RAM	Bộ nhớ thiết bị
Tính lâu dài	Không	Có
Tốc độ	Nhanh	Chậm hơn (do bất đồng bộ)
Mục đích	UI tạm thời	Lưu trữ lâu dài

Kết luận: AsyncStorage được sử dụng khi cần lưu dữ liệu bền vững, trong khi state chỉ dùng cho dữ liệu tạm thời phục vụ giao diện.

3. So sánh với Context API

React Context API là cơ chế quản lý state ở phạm vi toàn ứng dụng, giúp chia sẻ dữ liệu giữa nhiều component mà không cần truyền props qua nhiều cấp.

Đặc điểm Context API:
Lưu dữ liệu trong bộ nhớ (giống state)
Dữ liệu mất khi ứng dụng reload
Dùng để quản lý state toàn cục (global state)
So sánh tổng hợp:
Tiêu chí	State	Context API	AsyncStorage
Phạm vi sử dụng	1 component	Toàn ứng dụng	Toàn ứng dụng
Lưu lâu dài	Không	Không	Có
Sau khi reload	Mất	Mất	Vẫn còn
Mục đích chính	UI cục bộ	State toàn cục	Lưu trữ dữ liệu
4. Mối quan hệ và cách sử dụng trong thực tế

Trong thực tế, ba cơ chế này thường được sử dụng kết hợp:

AsyncStorage dùng để lưu dữ liệu lâu dài (ví dụ: token đăng nhập)
Context API dùng để giữ dữ liệu đó trong runtime của ứng dụng
State dùng để quản lý UI tại từng component

Quy trình phổ biến:

Người dùng đăng nhập → lưu token vào AsyncStorage
Khi ứng dụng khởi động → đọc dữ liệu từ AsyncStorage
Đưa dữ liệu vào Context API → sử dụng trong toàn bộ ứng dụng
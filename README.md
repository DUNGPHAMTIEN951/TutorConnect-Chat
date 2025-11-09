
# TutorConnect Chat - Kênh Chat & Tư vấn Gia sư

Ứng dụng này là một nền tảng trò chuyện và tư vấn, giúp kết nối học sinh với gia sư một cách hiệu quả. Điểm đặc biệt của hệ thống là sự tích hợp của một Tư vấn viên AI (AI Consultant) thông minh, có khả năng hỗ trợ học sinh xây dựng lộ trình học tập và tìm kiếm gia sư phù hợp nhất.

## I. Tổng quan về Hệ thống (System Overview)

### 1.1. Bài toán (The Problem)

Trong lĩnh vực giáo dục, học sinh thường gặp phải những thách thức sau:
- **Khó khăn trong việc tìm kiếm gia sư:** Việc tìm một gia sư không chỉ giỏi về chuyên môn mà còn phù hợp với trình độ, mục tiêu và lịch học của cá nhân là một quá trình tốn nhiều thời gian và công sức.
- **Thiếu định hướng học tập:** Nhiều học sinh không biết bắt đầu từ đâu, học những gì và lộ trình học như thế nào để đạt được mục tiêu của mình một cách hiệu quả.
- **Rào cản giao tiếp ban đầu:** Việc liên hệ và trao đổi trực tiếp với nhiều gia sư để tìm ra người phù hợp có thể gây tâm lý e ngại cho học sinh.

### 1.2. Giải pháp (The Solution)

**TutorConnect Chat** được xây dựng để giải quyết những vấn đề trên bằng cách cung cấp một nền tảng tập trung với các giải pháp:
- **Trang chủ trực quan:** Hiển thị danh sách các gia sư có sẵn, giúp học sinh dễ dàng duyệt và lựa chọn.
- **Kênh chat 1-1:** Cho phép học sinh trò chuyện trực tiếp với gia sư để trao đổi thông tin, giải đáp thắc mắc và tạo sự kết nối trước khi bắt đầu học.
- **Tư vấn viên AI thông minh:**
    - **Tạo lộ trình học:** AI có thể đưa ra các kế hoạch học tập chi tiết dựa trên mục tiêu và trình độ của học sinh.
    - **Tìm kiếm và đề xuất gia sư:** AI chủ động hỏi và lọc ra gia sư phù hợp nhất dựa trên các tiêu chí (môn học, trình độ, đánh giá).
    - **Hỗ trợ đặt lịch:** AI có thể thay mặt học sinh gửi yêu cầu đặt lịch học đến gia sư, giúp quá trình diễn ra nhanh chóng và tiện lợi.

## II. Các Tác nhân trong Hệ thống (System Actors)

Hệ thống có 3 tác nhân chính:

1.  **Học sinh (Student):** Người dùng cuối, có nhu cầu tìm kiếm gia sư và hỗ trợ học tập.
2.  **Gia sư (Tutor):** Chuyên gia cung cấp dịch vụ dạy học và tư vấn kiến thức.
3.  **Tư vấn viên AI (AI Consultant):** Một chatbot thông minh, đóng vai trò là trợ lý ảo hỗ trợ học sinh.

## III. Chức năng chi tiết theo Tác nhân (Actor-Specific Functionalities)

### 3.1. Đối với Học sinh (For the Student)

-   **Xem danh sách Gia sư:**
    -   Truy cập trang chủ để xem thông tin các gia sư có sẵn, bao gồm hình ảnh, tên, và mô tả chuyên môn.
-   **Chat 1-1 với Gia sư:**
    -   Nhấn nút "Message" trên thẻ thông tin của gia sư để bắt đầu một cuộc trò chuyện trực tiếp.
    -   Gửi và nhận tin nhắn văn bản.
-   **Tương tác với Tư vấn viên AI:**
    -   **Tư vấn Lộ trình học (Roadmap):** Yêu cầu AI tạo một kế hoạch học tập cho một môn học hoặc mục tiêu cụ thể.
    -   **Tìm kiếm Gia sư:**
        -   Yêu cầu AI tìm gia sư.
        -   Cung cấp các tiêu chí cho AI như: Môn học, Trình độ yêu cầu (ví dụ: "Đại học", "THPT"), và Mức đánh giá tối thiểu (ví dụ: từ 4.5 sao trở lên).
    -   **Đặt lịch học qua AI:**
        -   Sau khi AI đề xuất một gia sư phù hợp, học sinh có thể xác nhận để tiến hành đặt lịch.
        -   Cung cấp thời gian học mong muốn cho AI.
        -   AI sẽ tự động gửi một tin nhắn yêu cầu đặt lịch vào phòng chat của gia sư đó và chuyển hướng học sinh đến cuộc trò chuyện để hoàn tất.

### 3.2. Đối với Gia sư (For the Tutor)

-   **Nhận tin nhắn từ Học sinh:**
    -   Nhận và trả lời các tin nhắn trực tiếp từ những học sinh quan tâm.
-   **Nhận yêu cầu Đặt lịch:**
    -   Nhận một tin nhắn tự động trong cuộc trò chuyện khi có học sinh gửi yêu cầu đặt lịch thông qua Tư vấn viên AI.
-   **Trao đổi và xác nhận lịch học:**
    -   Trò chuyện với học sinh để xác nhận thời gian, nội dung và các chi tiết khác của buổi học.

### 3.3. Đối với Tư vấn viên AI (For the AI Consultant)

-   **Tư vấn tự động:**
    -   Bắt đầu cuộc trò chuyện bằng cách giới thiệu các chức năng chính.
    -   Dựa vào yêu cầu của người dùng để thực hiện chức năng tương ứng (tạo lộ trình hoặc tìm gia sư).
-   **Sử dụng Tools (Function Calling):**
    -   **`findMatchingTutors`:** Khi được yêu cầu tìm gia sư, AI sẽ gọi hàm này với các tham số (môn học, trình độ, đánh giá) để tìm kiếm trong danh sách gia sư của hệ thống.
    -   **`initiateBooking`:** Sau khi người dùng xác nhận gia sư và cung cấp thời gian, AI sẽ gọi hàm này để gửi tin nhắn đặt lịch tự động.
-   **Dẫn dắt cuộc trò chuyện:**
    -   Chủ động đặt câu hỏi theo một quy trình định sẵn để thu thập đủ thông tin từ người dùng trước khi thực hiện chức năng.
    -   Thông báo cho người dùng về kết quả (tìm thấy/không tìm thấy gia sư, đã gửi yêu cầu thành công).

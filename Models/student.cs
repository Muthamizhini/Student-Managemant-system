namespace StudentManagementAPI.Models
{
    public class Student
    {
        public int StudentId { get; set; }
        public string StudentCode { get; set; } = string.Empty;

        public string FullName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public int? Age { get; set; }

        public string? Department { get; set; }

        public string? PhoneNumber { get; set; }
    }
}
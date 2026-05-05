using System;
using System.ComponentModel.DataAnnotations;

namespace ActiveBreaksApi.Models
{
    public class ActiveBreak
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(150)]
        public string ExerciseName { get; set; }

        [Required]
        [MaxLength(255)]
        public string PersonInCharge { get; set; }

        [Required]
        public DateTime StartDate { get; set; } 
        
        [Required]
        public DateTime EndDate { get; set; }

        public int Duration { get; set; }

        public string Notes { get; set; }
        
        public bool IsCompleted { get; set; } = false;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}

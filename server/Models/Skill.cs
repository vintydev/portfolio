using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

// Technical skill (can be used in multiple projects)
[Index(nameof(Name), IsUnique = true)]
public class Skill
{
    [Key]
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;

    // Many-to-many: Links to projects via ProjectSkill
    public List<ProjectSkill> ProjectSkills { get; set; } = new();

    // Many-to-many: Links to experience entries via ExperienceSkill
    public List<ExperienceSkill> ExperienceSkills { get; set; } = new();
}
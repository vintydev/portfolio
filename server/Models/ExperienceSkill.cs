using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations.Schema;

// Junction table: links Experience to Skill (many-to-many)
[PrimaryKey(nameof(ExperienceId), nameof(SkillId))]
public class ExperienceSkill
{
    [ForeignKey(nameof(Experience))]
    public int ExperienceId { get; set; }
    public Experience Experience { get; set; } = new();

    [ForeignKey(nameof(Skill))]
    public int SkillId { get; set; }
    public Skill Skill { get; set; } = new();
}

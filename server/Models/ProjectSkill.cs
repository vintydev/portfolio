using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations.Schema;

// Junction table: links Project to Skill (many-to-many)
[PrimaryKey(nameof(ProjectId), nameof(SkillId))]
public class ProjectSkill
{
    [ForeignKey(nameof(Project))]
    public int ProjectId { get; set; }
    public Project Project { get; set; } = new();

    [ForeignKey(nameof(Skill))]
    public int SkillId { get; set; }
    public Skill Skill { get; set; } = new();
}

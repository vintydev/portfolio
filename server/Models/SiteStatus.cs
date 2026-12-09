using System.ComponentModel.DataAnnotations;

// Site-wide status flags, single row
public class SiteStatus
{
    [Key]
    public int Id { get; set; }
    public bool IsLookingForWork { get; set; }
}

var studentData = []
var input = "y"

while (input == "y") {
    showOptions()
    input = prompt("If continue enter y")
}

function showOptions() {
    var input = prompt(`
        Select Any Option
         1) Add New Entry
         2) Edit
         3) Delete
         4) Search
         5) View
    `)

    if (input == 1) {
        AddNew()
    }
    else if (input == 2) {
        EditEntry()
    }
    else if (input == 3) {
        DeleteEntry()
    }
    else if (input == 4) {
        SearchEntry()
    }
    else if (input == 5) {
        ViewAll()
    }
}

// ✅ Add new record with validation
function AddNew() {
    var name = prompt("Enter Name")
    var contact = prompt("Enter Contact Number")

    // Check: only digits allowed
    if (isNaN(contact)) {
        alert("Contact number must contain digits only!")
        return AddNew()
    }

    // Check: must be exactly 11 digits
    if (contact.length !== 11) {
        alert("Contact number must be exactly 11 digits!")
        return AddNew()
    }

    // Check: contact already exists
    for (var i = 0; i < studentData.length; i++) {
        if (contact == studentData[i].contact) {
            alert("Contact already exists!")
            return AddNew()
        }
    }

    var relation = prompt("Enter Relation (Father, Mother, etc.)")

    studentData.push({
        name: name,
        contact: contact,
        relation: relation
    })

    alert("Record Added Successfully!")
}

// ✅ Edit record
function EditEntry() {
    var contactSearch = prompt("Enter contact number to edit")
    var indexNumber = -1

    for (var i = 0; i < studentData.length; i++) {
        if (contactSearch == studentData[i].contact) {
            indexNumber = i
        }
    }

    if (indexNumber !== -1) {
        var newName = prompt("Update name", studentData[indexNumber].name)
        var newRelation = prompt("Update relation", studentData[indexNumber].relation)
        studentData[indexNumber].name = newName
        studentData[indexNumber].relation = newRelation
        alert("Record Updated Successfully!")
    } else {
        alert("Contact not found!")
    }
}

// ✅ Delete record
function DeleteEntry() {
    var contactSearch = prompt("Enter contact number to delete")
    var indexNumber = -1

    for (var i = 0; i < studentData.length; i++) {
        if (contactSearch == studentData[i].contact) {
            indexNumber = i
        }
    }

    if (indexNumber !== -1) {
        studentData.splice(indexNumber, 1)
        alert("Record Deleted Successfully!")
    } else {
        alert("Contact not found!")
    }
}

// ✅ Search record
function SearchEntry() {
    var contactSearch = prompt("Enter contact number to search")
    var found = false

    for (var i = 0; i < studentData.length; i++) {
        if (contactSearch == studentData[i].contact) {
            found = true
            alert(
                "Name: " + studentData[i].name +
                "\nContact: " + studentData[i].contact +
                "\nRelation: " + studentData[i].relation
            )
        }
    }

    if (!found) {
        alert("Contact not found!")
    }
}

// ✅ View all records
function ViewAll() {
    if (studentData.length === 0) {
        document.writeln("<h2>No records found.</h2>")
    } else {
        for (var i = 0; i < studentData.length; i++) {
            document.writeln(  "<h1>personal details</h1>")
            document.writeln("<h3>Name: " + studentData[i].name + "</h3>")
            document.writeln("<h3>Contact: " + studentData[i].contact + "</h3>")
            document.writeln("<h3>Relation: " + studentData[i].relation + "</h3>")
            document.writeln("<hr>")
        }
    }
}

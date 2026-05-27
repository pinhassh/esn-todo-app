$(document).ready(function () {

    $('#task-form').on('submit', function (e) {
        e.preventDefault();

        const taskTitle = $('#task-title').val();

        $.ajax({
            url: '/tasks',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ title: taskTitle }),
            success: function (newTask) {
                $('#tasks-list').prepend(`
                    <li id="task-${newTask.id}" class="list-group-item d-flex justify-content-between align-items-center">
                        <span class="task-text">${newTask.title}</span>
                        <div>
                            <button class="btn btn-sm btn-success toggle-btn" data-id="${newTask.id}">בוצע</button>
                            <button class="btn btn-sm btn-danger delete-btn" data-id="${newTask.id}">מחק</button>
                        </div>
                    </li>
                `);
                $('#task-title').val('');
            },
            error: function (err) {
                alert('שגיאה בהוספת המשימה');
            }
        });
    });

    $('#tasks-list').on('click', '.toggle-btn', function () {
        const button = $(this);
        const taskId = button.data('id');
        const taskSpan = button.closest('li').find('.task-text');

        $.ajax({
            url: `/tasks/${taskId}/toggle`,
            method: 'POST',
            success: function (updatedTask) {
                if (updatedTask.isCompleted) {
                    taskSpan.addClass('completed');
                    button.text('החזר').removeClass('btn-success').addClass('btn-secondary');
                } else {
                    taskSpan.removeClass('completed');
                    button.text('בוצע').removeClass('btn-secondary').addClass('btn-success');
                }
            },
            error: function () {
                alert('שגיאה בעדכון המשימה');
            }
        });
    });

    $('#tasks-list').on('click', '.delete-btn', function () {
        const button = $(this);
        const taskId = button.data('id');
        const listItem = $(`#task-${taskId}`);
        if (confirm('האם אתה בטוח שברצונך למחוק משימה זו?')) {
            $.ajax({
                url: `/tasks/${taskId}`,
                method: 'DELETE',
                success: function (response) {
                    if (response.success) {
                        listItem.remove();
                    }
                },
                error: function () {
                    alert('שגיאה במחיקת המשימה');
                }
            }); 
        }
    });
});

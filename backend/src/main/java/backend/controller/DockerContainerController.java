
package backend.controller;

import java.util.Arrays;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.github.dockerjava.api.DockerClient;
import com.github.dockerjava.api.model.Container;

@RestController
@RequestMapping("/api")
public class DockerContainerController {

    private final DockerClient dockerClient;

    public DockerContainerController(DockerClient dockerClient) {
        this.dockerClient = dockerClient;
    }

    @GetMapping("/containers")
    public List<ContainerInfo> getContainers() {

        List<Container> containers = dockerClient
                .listContainersCmd()
                .withShowAll(true)
                .exec();

        return containers.stream()
                .map(container -> new ContainerInfo(
                        container.getId(),
                        Arrays.asList(container.getNames()),
                        container.getImage(),
                        container.getState(),
                        container.getStatus()
                ))
                .toList();
    }

    public record ContainerInfo(
            String id,
            List<String> names,
            String image,
            String state,
            String status
    ) {}
}
